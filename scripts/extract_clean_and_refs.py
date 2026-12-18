import csv
import glob
import json
import os
import subprocess
from collections import deque

import av
import numpy as np


def load_non_visual_ranges(csv_path):
    ranges = {}
    with open(csv_path, encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            if row["loai_anh"] == "Nội dung bài":
                bai = int(row["bai"])
                ranges.setdefault(bai, []).append(
                    (float(row["bat_dau_giay"]), float(row["ket_thuc_giay"]))
                )
    return ranges


def ffmpeg_grab(video_path, t_sec, out_path):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-loglevel",
        "error",
        "-ss",
        f"{t_sec:.2f}",
        "-i",
        video_path,
        "-frames:v",
        "1",
        "-q:v",
        "2",
        out_path,
    ]
    subprocess.run(cmd, check=True)


def load_rgb(path):
    c = av.open(path)
    for frame in c.decode(video=0):
        arr = frame.to_ndarray(format="rgb24")
        c.close()
        return arr
    c.close()
    raise RuntimeError(f"Could not decode {path}")


def cluster_mask(mask, min_area=18):
    h, w = mask.shape
    visited = np.zeros((h, w), dtype=bool)
    clusters = []
    ys, xs = np.where(mask)
    for y0, x0 in zip(ys, xs):
        if visited[y0, x0]:
            continue
        q = deque([(int(x0), int(y0))])
        visited[y0, x0] = True
        pts = []
        while q:
            x, y = q.popleft()
            pts.append((x, y))
            for dx in (-2, -1, 0, 1, 2):
                for dy in (-2, -1, 0, 1, 2):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and not visited[ny, nx] and mask[ny, nx]:
                        visited[ny, nx] = True
                        q.append((nx, ny))
        if len(pts) >= min_area:
            pxs = [p[0] for p in pts]
            pys = [p[1] for p in pts]
            clusters.append(
                {
                    "area": len(pts),
                    "cx": round(sum(pxs) / len(pts)),
                    "cy": round(sum(pys) / len(pts)),
                    "x1": min(pxs),
                    "y1": min(pys),
                    "x2": max(pxs),
                    "y2": max(pys),
                }
            )
    return clusters


def detect_stray_arrows(arr):
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    cyan = (g > 195) & (b > 205) & (r < 135)
    yellow = (r > 210) & (g > 200) & (b < 70)
    blue = (b > 175) & (r < 75) & (g > 85) & (g <= 195)
    mask = cyan | yellow | blue
    mask[:52, :56] = False  # skip PNT logo
    return cluster_mask(mask, min_area=20)


def save_rgb_jpeg(arr, out_path):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    h, w, _ = arr.shape
    c = av.open(out_path, mode="w", format="mjpeg")
    st = c.add_stream("mjpeg", rate=1)
    st.width = w
    st.height = h
    st.pix_fmt = "yuvj420p"
    st.qscale = True
    st.codec_context.qmin = 2
    st.codec_context.qmax = 2
    fr = av.VideoFrame.from_ndarray(arr, format="rgb24")
    for pkt in st.encode(fr):
        c.mux(pkt)
    for pkt in st.encode():
        c.mux(pkt)
    c.close()


def inpaint_masked_arrows(arr, arrow_mask):
    # Dilate mask slightly to cover dark outline of lecturer arrows
    h, w = arrow_mask.shape
    m = arrow_mask.copy()
    for _ in range(3):
        dil = m.copy()
        dil[1:, :] |= m[:-1, :]
        dil[:-1, :] |= m[1:, :]
        dil[:, 1:] |= m[:, :-1]
        dil[:, :-1] |= m[:, 1:]
        m = dil
    # Also include dark outline pixels immediately adjacent to bright arrow core
    lum = arr.mean(axis=2)
    m = m & ((arrow_mask) | (lum < 155) | (arr[:, :, 0] > 180))
    # Dilate 1 more pixel for anti-aliased fringe
    fringe = m.copy()
    fringe[1:, :] |= m[:-1, :]
    fringe[:-1, :] |= m[1:, :]
    fringe[:, 1:] |= m[:, :-1]
    fringe[:, :-1] |= m[:, 1:]
    m = fringe

    # Initialize masked pixels with local valid neighbor average, then diffuse 40 iterations
    out = arr.astype(np.float32).copy()
    valid = ~m
    # Iterative diffusion from valid boundary inward
    for _ in range(45):
        acc = np.zeros_like(out)
        cnt = np.zeros((h, w), dtype=np.float32)
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)):
            sy0, sy1 = max(0, -dy), min(h, h - dy)
            sx0, sx1 = max(0, -dx), min(w, w - dx)
            ty0, ty1 = max(0, dy), min(h, h + dy)
            tx0, tx1 = max(0, dx), min(w, w + dx)
            nbr_valid = valid[sy0:sy1, sx0:sx1]
            acc[ty0:ty1, tx0:tx1] += np.where(nbr_valid[:, :, None], out[sy0:sy1, sx0:sx1], 0.0)
            cnt[ty0:ty1, tx0:tx1] += nbr_valid.astype(np.float32)
        fill_now = m & (cnt > 0)
        out[fill_now] = acc[fill_now] / cnt[fill_now, None]
        valid = valid | fill_now
    return np.clip(np.round(out), 0, 255).astype(np.uint8)


def scan_and_extract_video(bai, video_path, non_visual_ranges):
    c = av.open(video_path)
    s = c.streams.video[0]
    states = []
    last_t = -99.0
    for frame in c.decode(video=0):
        t = float(frame.pts * s.time_base)
        if t - last_t < 0.5:
            continue
        last_t = t
        arr = frame.to_ndarray(format="rgb24")[::2, ::2].astype(np.int16)
        if not states:
            states.append([t, t, arr])
            continue
        diff_px = int((np.abs(arr - states[-1][2]).max(axis=2) > 35).sum())
        if diff_px > 45:
            states.append([t, t, arr])
        else:
            states[-1][1] = t
    c.close()

    stable = [st for st in states if (st[1] - st[0]) >= 0.9]
    scenes = []
    for t0, t1, arr in stable:
        if not scenes or (np.abs(arr - scenes[-1]["base"]).max(axis=2) > 35).mean() > 0.10:
            scenes.append({"t0": t0, "t1": t1, "t_base_end": t1, "base": arr, "sub": []})
        else:
            ov = int((np.abs(arr - scenes[-1]["base"]).max(axis=2) > 35).sum())
            scenes[-1]["sub"].append((t0, t1, ov))
            scenes[-1]["t1"] = t1

    # Filter out Title (first), End slide (last), and Objectives slide
    visual_scenes = []
    nv_list = non_visual_ranges.get(bai, [])
    for idx, sc in enumerate(scenes):
        if idx == 0 or idx == len(scenes) - 1:
            continue
        mid = (sc["t0"] + sc["t1"]) / 2.0
        # Check if inside any "Nội dung bài" interval from index_anh.csv
        is_nv = any(a - 1.5 <= mid <= b + 1.5 for a, b in nv_list)
        # Also check bright-white slide (>72% white pixels)
        white_frac = ((sc["base"][:, :, 0] > 235) & (sc["base"][:, :, 1] > 235) & (sc["base"][:, :, 2] > 235)).mean()
        if is_nv or white_frac > 0.72:
            continue
        visual_scenes.append(sc)

    clean_dir = os.path.join("Hinh_anh_Web", f"Bai_{bai:02d}")
    ref_dir = os.path.join("_ref_annotated", f"Bai_{bai:02d}")
    os.makedirs(clean_dir, exist_ok=True)
    os.makedirs(ref_dir, exist_ok=True)

    # Clear old files in clean_dir / ref_dir so re-runs stay clean
    for d in (clean_dir, ref_dir):
        for old in glob.glob(os.path.join(d, "*")):
            os.remove(old)

    manifest = {"bai": bai, "video": video_path, "scenes": []}
    for k, sc in enumerate(visual_scenes, 1):
        # Pick end of static base plateau (past any transition wipe, before first arrow)
        t_clean = max(sc["t0"] + 0.35, min(sc["t0"] + 1.35, sc["t_base_end"] - 0.15))
        clean_name = f"Bai{bai:02d}_Clean_{k:02d}.jpg"
        clean_path = os.path.join(clean_dir, clean_name)
        ffmpeg_grab(video_path, t_clean, clean_path)
        clean_arr = load_rgb(clean_path)
        stray = detect_stray_arrows(clean_arr)
        if bai == 30 and k == 10 and stray:
            r = clean_arr[:, :, 0].astype(np.int16)
            g = clean_arr[:, :, 1].astype(np.int16)
            b = clean_arr[:, :, 2].astype(np.int16)
            yel = (r > 205) & (g > 195) & (b < 80)
            yel[:52, :56] = False
            clean_arr = inpaint_masked_arrows(clean_arr, yel)
            save_rgb_jpeg(clean_arr, clean_path)
            stray = detect_stray_arrows(clean_arr)

        # Peak sub-states
        ovs = [x[2] for x in sc["sub"]]
        peaks = []
        for m, (st0, st1, ov) in enumerate(sc["sub"]):
            nxt = ovs[m + 1] if m + 1 < len(ovs) else -1
            if ov > 30 and (m == len(ovs) - 1 or nxt < ov - 25):
                t_pk = max(st0 + 0.1, st1 - 0.15)
                peaks.append((t_pk, ov))

        peak_entries = []
        for p_idx, (t_pk, ov) in enumerate(peaks, 1):
            ref_name = f"S{k:02d}_p{p_idx:02d}_t{int(round(t_pk)):04d}.jpg"
            ref_path = os.path.join(ref_dir, ref_name)
            ffmpeg_grab(video_path, t_pk, ref_path)
            ref_arr = load_rgb(ref_path)
            diff_mask = np.abs(ref_arr.astype(np.int16) - clean_arr.astype(np.int16)).max(axis=2) > 40
            diff_mask[:52, :56] = False
            clusters = cluster_mask(diff_mask, min_area=18)
            for cl in clusters:
                sub_arr = ref_arr[cl["y1"] : cl["y2"] + 1, cl["x1"] : cl["x2"] + 1]
                cl["mean_rgb"] = [int(x) for x in sub_arr.mean(axis=(0, 1))]
            peak_entries.append(
                {
                    "file": ref_name,
                    "t": round(t_pk, 2),
                    "overlay_px": ov,
                    "markers": clusters,
                }
            )

        manifest["scenes"].append(
            {
                "scene": k,
                "clean_file": clean_name,
                "t0": round(sc["t0"], 2),
                "t1": round(sc["t1"], 2),
                "t_clean": round(t_clean, 2),
                "stray_arrows_in_clean": stray,
                "peaks": peak_entries,
            }
        )

    with open(os.path.join(ref_dir, "markers.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    flagged = [s["clean_file"] for s in manifest["scenes"] if s["stray_arrows_in_clean"]]
    print(f"Bai {bai:02d}: {len(visual_scenes)} clean scenes, {sum(len(s['peaks']) for s in manifest['scenes'])} peak refs, stray={flagged}")


def main():
    nv = load_non_visual_ranges("Hinh_anh_Giai_phau_benh/00_Chi_muc/index_anh.csv")
    for bai in range(30, 39):
        matches = glob.glob(f"Video/{bai}. *.mp4")
        if not matches:
            raise FileNotFoundError(f"Missing video for Bai {bai}")
        scan_and_extract_video(bai, matches[0], nv)


if __name__ == "__main__":
    main()
