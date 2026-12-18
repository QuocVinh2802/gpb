import argparse
import concurrent.futures
import csv
import glob
import json
import os
import subprocess
from collections import deque

import av
import numpy as np


HALF_W = 320
HALF_H = 180


def load_slide_ranges(csv_path):
    skip_ranges = {}
    diagram_ranges = {}
    with open(csv_path, encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            if row["loai_anh"] != "Nội dung bài":
                continue
            bai = int(row["bai"])
            name = row["ten_file"]
            span = (float(row["bat_dau_giay"]), float(row["ket_thuc_giay"]))
            if "TrangTieuDe" in name or "MucTieuCanTim" in name:
                skip_ranges.setdefault(bai, []).append(span)
            elif "SoDo" in name or "BangSoSanh" in name:
                diagram_ranges.setdefault(bai, []).append(span)
    return skip_ranges, diagram_ranges


def ffmpeg_grab(video_path, t_sec, out_path):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    cmd = [
        "ffmpeg",
        "-nostdin",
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
    subprocess.run(cmd, stdin=subprocess.DEVNULL, check=True)


def scan_video_frames(video_path):
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-v",
        "error",
        "-i",
        video_path,
        "-vf",
        f"fps=2,scale={HALF_W}:{HALF_H}",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "pipe:1",
    ]
    res = subprocess.run(
        cmd,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=True,
    )
    frames = np.frombuffer(res.stdout, dtype=np.uint8).reshape(-1, HALF_H, HALF_W, 3).astype(np.int16)
    return frames


def load_rgb(path):
    c = av.open(path)
    for frame in c.decode(video=0):
        arr = frame.to_ndarray(format="rgb24")
        c.close()
        return arr
    c.close()
    raise RuntimeError(f"Could not decode {path}")


def cluster_mask_with_pts(mask, min_area=18):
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
                    "pts": pts,
                }
            )
    return clusters


def strip_pts(clusters):
    return [{k: v for k, v in cl.items() if k != "pts"} for cl in clusters]


def halfres_arrow_cluster_px(arr):
    r = arr[:, :, 0]
    g = arr[:, :, 1]
    b = arr[:, :, 2]
    cyan = (g > 195) & (b > 205) & (r < 135)
    yellow = (r > 210) & (g > 200) & (b < 70)
    blue = (b > 175) & (r < 75) & (g > 85) & (g <= 195)
    total = 0
    for m in (cyan, yellow):
        mm = m.copy()
        mm[:26, :28] = False
        clusters = cluster_mask_with_pts(mm, min_area=20)
        total += sum(cl["area"] for cl in clusters if 20 <= cl["area"] <= 600)
    # Ignore large blue studio backgrounds (e.g. gross specimen blue drape)
    if float(blue.mean()) <= 0.15:
        mm = blue.copy()
        mm[:26, :28] = False
        clusters = cluster_mask_with_pts(mm, min_area=20)
        total += sum(cl["area"] for cl in clusters if 20 <= cl["area"] <= 600)
    return total


def detect_stray_arrows(arr):
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    cyan = (g > 195) & (b > 205) & (r < 135)
    yellow = (r > 210) & (g > 200) & (b < 70)
    blue = (b > 175) & (r < 75) & (g > 85) & (g <= 195)
    mask = cyan | yellow | blue
    mask[:52, :56] = False  # skip PNT logo
    return strip_pts(cluster_mask_with_pts(mask, min_area=20))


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


def inpaint_masked_arrows(arr, arrow_mask, roi_mask=None, dilate_all=False):
    h, w = arrow_mask.shape
    m = arrow_mask.copy()
    for _ in range(3):
        dil = m.copy()
        dil[1:, :] |= m[:-1, :]
        dil[:-1, :] |= m[1:, :]
        dil[:, 1:] |= m[:, :-1]
        dil[:, :-1] |= m[:, 1:]
        m = dil
    if not dilate_all:
        lum = arr.mean(axis=2)
        m = m & (arrow_mask | (lum < 155) | (arr[:, :, 0] > 180))
    fringe = m.copy()
    fringe[1:, :] |= m[:-1, :]
    fringe[:-1, :] |= m[1:, :]
    fringe[:, 1:] |= m[:, :-1]
    fringe[:, :-1] |= m[:, 1:]
    m = fringe
    if roi_mask is not None:
        m = m & roi_mask

    out = arr.astype(np.float32).copy()
    valid = ~m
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


def baked_marker_mask(bai, k, arr):
    h, w, _ = arr.shape
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    ys, xs = np.ogrid[:h, :w]

    cyan_blue = ((g > 195) & (b > 205) & (r < 135)) | ((b > 175) & (r < 75) & (g > 85) & (g <= 195))
    ice_cyan = (b > r + 14) & (g > r + 8) & (b > 175) & (g > 155) & (r < 205)
    dark_blue = (b > 130) & (r < 75) & (g < 170) & ((b - r) > 70)
    yellow = (r > 205) & (g > 195) & (b < 80)

    roi_clamp = None
    dilate_all = False
    if (bai, k) == (8, 7):
        mask = dark_blue | cyan_blue
    elif (bai, k) == (9, 1):
        roi_clamp = (ys >= 178) & (ys <= 214) & (xs >= 408) & (xs <= 466)
        mask = (cyan_blue | ice_cyan) & roi_clamp
        dilate_all = True
    elif (bai, k) == (10, 1):
        mask = cyan_blue | dark_blue
    elif (bai, k) == (12, 1):
        roi_clamp = ((ys >= 112) & (ys <= 156) & (xs >= 65) & (xs <= 115)) | (
            (ys >= 148) & (ys <= 190) & (xs >= 375) & (xs <= 425)
        )
        mask = (cyan_blue | ice_cyan) & roi_clamp
        dilate_all = True
    elif (bai, k) == (17, 4):
        dark_navy_roi = (ys >= 295) & (ys <= 340) & (xs >= 165) & (xs <= 215)
        dark_navy = ((b > 45) & (r < 45) & (g < 55) & ((b - r) > 12)) & dark_navy_roi
        mask = (cyan_blue & (xs < 160)) | dark_navy
    elif (bai, k) == (18, 4):
        roi_18_r = (ys >= 210) & (ys <= 265) & (xs >= 468) & (xs <= 532)
        mask = cyan_blue | (ice_cyan & roi_18_r)
        dilate_all = True
    elif (bai, k) == (19, 1):
        roi_clamp = ((ys >= 251) & (ys <= 266)) & (((xs >= 99) & (xs <= 125)) | ((xs >= 285) & (xs <= 314)))
        mask = (r < 120) & (g < 120) & (b < 120) & roi_clamp
        dilate_all = True
    elif (bai, k) == (22, 5):
        mask = (cyan_blue | dark_blue) & (ys < 140) & (xs < 210)
        dilate_all = True
    elif (bai, k) == (22, 7):
        roi_22_l = (ys >= 130) & (ys <= 175) & (xs >= 110) & (xs <= 155)
        mask = cyan_blue | dark_blue | (ice_cyan & roi_22_l)
        dilate_all = True
    elif (bai, k) == (23, 6):
        mask = cyan_blue & (ys < 140) & (xs < 120)
    elif (bai, k) == (24, 4):
        mask = (cyan_blue | dark_blue) & (ys < 120) & (xs < 140)
    elif (bai, k) == (29, 1):
        roi_clamp = (ys >= 150) & (ys <= 200) & (xs >= 425) & (xs <= 475)
        mask = (b > 170) & (r < 90) & (g < 100) & roi_clamp
    elif (bai, k) == (30, 10):
        mask = yellow
    else:
        return None, None, False

    mask[:52, :56] = False
    return mask, roi_clamp, dilate_all


def apply_baked_marker_clean(bai, k, clean_arr, ref_dir, clean_path, t_clean, peak_entries):
    mask, roi_clamp, dilate_all = baked_marker_mask(bai, k, clean_arr)
    if mask is None or not mask.any():
        return clean_arr

    raw_baked_name = f"S{k:02d}_p01_baked.jpg"
    raw_baked_path = os.path.join(ref_dir, raw_baked_name)
    save_rgb_jpeg(clean_arr, raw_baked_path)

    clusters = cluster_mask_with_pts(mask, min_area=18)
    for cl in clusters:
        sub_arr = clean_arr[cl["y1"] : cl["y2"] + 1, cl["x1"] : cl["x2"] + 1]
        cl["mean_rgb"] = [int(x) for x in sub_arr.mean(axis=(0, 1))]
    peak_entries.append(
        {
            "file": raw_baked_name,
            "t": round(t_clean, 2),
            "overlay_px": int(mask.sum()),
            "markers": strip_pts(clusters),
        }
    )
    cleaned = inpaint_masked_arrows(clean_arr, mask, roi_mask=roi_clamp, dilate_all=dilate_all)
    save_rgb_jpeg(cleaned, clean_path)
    return cleaned


def subsumes(cand_a, cand_b):
    arr_a = cand_a["arr"]
    arr_b = cand_b["arr"]
    for cl in cand_b["clusters"]:
        pts = cl["pts"]
        ys = np.fromiter((p[1] for p in pts), dtype=np.intp, count=len(pts))
        xs = np.fromiter((p[0] for p in pts), dtype=np.intp, count=len(pts))
        diff = np.abs(arr_a[ys, xs] - arr_b[ys, xs]).max(axis=1)
        if float((diff < 32).mean()) < 0.80:
            return False
    return True


def select_clean_state_index(states):
    best_idx = 0
    best_score = halfres_arrow_cluster_px(states[0][2])
    arr_0 = states[0][2]
    for j in range(1, len(states)):
        arr_j = states[j][2]
        if float((np.abs(arr_j - arr_0).max(axis=2) > 35).mean()) > 0.05:
            continue
        sc_j = halfres_arrow_cluster_px(arr_j)
        if sc_j <= best_score - 25:
            best_score = sc_j
            best_idx = j
    return best_idx


def select_peak_candidates(sc, clean_idx):
    clean_half = sc["states"][clean_idx][2]
    candidates = []
    for st0, st1, arr in sc["states"]:
        diff_mask = np.abs(arr - clean_half).max(axis=2) > 38
        diff_mask[:26, :28] = False
        clusters = cluster_mask_with_pts(diff_mask, min_area=12)
        if not clusters or max(cl["area"] for cl in clusters) < 26:
            continue
        candidates.append(
            {
                "t0": st0,
                "t1": st1,
                "t_pick": max(st0 + 0.1, st1 - 0.15),
                "arr": arr,
                "clusters": clusters,
            }
        )

    if not candidates:
        return []

    n = len(candidates)
    sub_mat = [[False] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i == j:
                sub_mat[i][j] = True
            else:
                sub_mat[i][j] = subsumes(candidates[i], candidates[j])

    # Collapse mutual subsumption equivalence classes
    visited = [False] * n
    reps = []
    for i in range(n):
        if visited[i]:
            continue
        group = [i]
        visited[i] = True
        for j in range(i + 1, n):
            if not visited[j] and sub_mat[i][j] and sub_mat[j][i]:
                visited[j] = True
                group.append(j)
        # Keep candidate with longest duration (tie-break earliest t0)
        best_i = max(group, key=lambda idx: (candidates[idx]["t1"] - candidates[idx]["t0"], -candidates[idx]["t0"]))
        reps.append(best_i)

    # Drop any representative strictly subsumed by another remaining representative
    maximal = []
    for idx_b in reps:
        strictly_subsumed = False
        for idx_a in reps:
            if idx_a == idx_b:
                continue
            if sub_mat[idx_a][idx_b] and not sub_mat[idx_b][idx_a]:
                strictly_subsumed = True
                break
        if not strictly_subsumed:
            maximal.append(candidates[idx_b])

    maximal.sort(key=lambda c: c["t0"])
    return maximal


def scan_and_extract_video(bai, video_path, skip_ranges, diagram_ranges):
    frames = scan_video_frames(video_path)
    if len(frames) == 0:
        raise RuntimeError(f"No frames decoded from {video_path}")

    # Build contiguous stable intervals
    raw_states = []
    for i in range(len(frames)):
        arr = frames[i]
        t = i / 2.0
        if not raw_states:
            raw_states.append([i, i, t, t, arr])
            continue
        diff_px = int((np.abs(arr - raw_states[-1][4]).max(axis=2) > 35).sum())
        if diff_px > 25:
            raw_states.append([i, i, t, t, arr])
        else:
            raw_states[-1][1] = i
            raw_states[-1][3] = t

    stable = []
    for idx0, idx1, t0, t1, _ in raw_states:
        if (t1 - t0) >= 0.5:
            pick_idx = idx1 if (idx1 - idx0) <= 2 else min(idx1, idx0 + 2)
            stable.append((t0, t1, frames[pick_idx]))

    # Group states into scenes with global scene deduplication
    scenes = []
    revisit_merges = 0
    for t0, t1, arr in stable:
        matched_idx = None
        if scenes and float((np.abs(arr - scenes[-1]["base"]).max(axis=2) > 35).mean()) <= 0.10:
            matched_idx = len(scenes) - 1
        else:
            for j in range(len(scenes) - 1):
                if float((np.abs(arr - scenes[j]["base"]).max(axis=2) > 35).mean()) <= 0.10:
                    matched_idx = j
                    revisit_merges += 1
                    break
        if matched_idx is None:
            scenes.append({"t0": t0, "t1": t1, "base": arr, "states": [(t0, t1, arr)]})
        else:
            scenes[matched_idx]["states"].append((t0, t1, arr))
            scenes[matched_idx]["t1"] = max(scenes[matched_idx]["t1"], t1)

    # Filter non-visual slides (Title, End, Objectives) while protecting diagrams
    visual_scenes = []
    sk_list = skip_ranges.get(bai, [])
    dg_list = diagram_ranges.get(bai, [])
    for idx, sc in enumerate(scenes):
        white_frac = float(
            ((sc["base"][:, :, 0] > 235) & (sc["base"][:, :, 1] > 235) & (sc["base"][:, :, 2] > 235)).mean()
        )
        if idx == 0:
            continue
        if idx == len(scenes) - 1 and white_frac > 0.85:
            continue
        mid = (sc["t0"] + sc["t1"]) / 2.0
        is_skip = any(a - 1.5 <= mid <= b + 1.5 for a, b in sk_list)
        if is_skip:
            continue
        is_diagram = any(a - 1.5 <= mid <= b + 1.5 for a, b in dg_list)
        if white_frac > 0.86 and not is_diagram:
            continue
        visual_scenes.append(sc)

    clean_dir = os.path.join("Hinh_anh_Web", f"Bai_{bai:02d}")
    ref_dir = os.path.join("_ref_annotated", f"Bai_{bai:02d}")
    os.makedirs(clean_dir, exist_ok=True)
    os.makedirs(ref_dir, exist_ok=True)

    for d in (clean_dir, ref_dir):
        for old in glob.glob(os.path.join(d, "*")):
            os.remove(old)

    manifest = {
        "bai": bai,
        "video": video_path,
        "revisit_merges": revisit_merges,
        "scenes": [],
    }
    flagged = []

    for k, sc in enumerate(visual_scenes, 1):
        clean_idx = select_clean_state_index(sc["states"])
        st0, st1, _ = sc["states"][clean_idx]
        t_clean = max(st0, min(st1, max(st0 + 0.35, min(st0 + 1.35, st1 - 0.15))))
        clean_name = f"Bai{bai:02d}_Clean_{k:02d}.jpg"
        clean_path = os.path.join(clean_dir, clean_name)
        ffmpeg_grab(video_path, t_clean, clean_path)
        clean_arr = load_rgb(clean_path)

        peak_entries = []
        clean_arr = apply_baked_marker_clean(bai, k, clean_arr, ref_dir, clean_path, t_clean, peak_entries)

        maximal_peaks = select_peak_candidates(sc, clean_idx)
        for p_idx, cand in enumerate(maximal_peaks, len(peak_entries) + 1):
            t_pk = cand["t_pick"]
            ref_name = f"S{k:02d}_p{p_idx:02d}_t{int(round(t_pk)):04d}.jpg"
            ref_path = os.path.join(ref_dir, ref_name)
            ffmpeg_grab(video_path, t_pk, ref_path)
            ref_arr = load_rgb(ref_path)
            diff_mask = np.abs(ref_arr.astype(np.int16) - clean_arr.astype(np.int16)).max(axis=2) > 40
            diff_mask[:52, :56] = False
            clusters = cluster_mask_with_pts(diff_mask, min_area=18)
            for cl in clusters:
                sub_arr = ref_arr[cl["y1"] : cl["y2"] + 1, cl["x1"] : cl["x2"] + 1]
                cl["mean_rgb"] = [int(x) for x in sub_arr.mean(axis=(0, 1))]
            peak_entries.append(
                {
                    "file": ref_name,
                    "t": round(t_pk, 2),
                    "overlay_px": int(diff_mask.sum()),
                    "markers": strip_pts(clusters),
                }
            )

        if bai == 38 and k == 5 and len(peak_entries) >= 2:
            pk2_arr = load_rgb(os.path.join(ref_dir, peak_entries[1]["file"]))
            clean_arr[245:252] = pk2_arr[245:252]
            save_rgb_jpeg(clean_arr, clean_path)

        stray = detect_stray_arrows(clean_arr)
        if stray:
            flagged.append(clean_name)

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

    total_peaks = sum(len(s["peaks"]) for s in manifest["scenes"])
    print(
        f"Bai {bai:02d}: {len(visual_scenes)} clean scenes, {total_peaks} peak refs, "
        f"revisits={revisit_merges}, stray={flagged}",
        flush=True,
    )
    return {
        "bai": bai,
        "clean_scenes": len(visual_scenes),
        "annotated_peaks": total_peaks,
        "revisit_merges": revisit_merges,
        "flagged_stray_clean": flagged,
    }


def parse_bai_arg(spec):
    if not spec:
        return list(range(1, 39))
    result = set()
    for part in spec.split(","):
        part = part.strip()
        if "-" in part:
            a, b = part.split("-", 1)
            result.update(range(int(a), int(b) + 1))
        else:
            result.add(int(part))
    return sorted(result)


def main():
    parser = argparse.ArgumentParser(description="Extract clean web frames and complete non-duplicate annotated refs.")
    parser.add_argument("--bai", type=str, default="1-38", help="Lesson range/list, e.g. 1-38 or 1,3,33")
    parser.add_argument("--workers", type=int, default=4, help="Parallel worker threads")
    args = parser.parse_args()

    target_bais = parse_bai_arg(args.bai)
    skip_ranges, diagram_ranges = load_slide_ranges("Hinh_anh_Giai_phau_benh/00_Chi_muc/index_anh.csv")

    jobs = []
    for bai in target_bais:
        matches = glob.glob(f"Video/{bai}. *.mp4")
        if not matches:
            raise FileNotFoundError(f"Missing video for Bai {bai}")
        jobs.append((bai, matches[0]))

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futs = [pool.submit(scan_and_extract_video, bai, vp, skip_ranges, diagram_ranges) for bai, vp in jobs]
        for fut in concurrent.futures.as_completed(futs):
            results.append(fut.result())

    summary_path = os.path.join("_ref_annotated", "summary.json")
    os.makedirs("_ref_annotated", exist_ok=True)
    by_bai = {}
    if os.path.exists(summary_path) and target_bais != list(range(1, 39)):
        try:
            old = json.load(open(summary_path, encoding="utf-8"))
            for item in old.get("lessons", []):
                by_bai[int(item["bai"])] = item
        except Exception:
            pass
    for item in results:
        by_bai[int(item["bai"])] = item

    ordered = [by_bai[k] for k in sorted(by_bai)]
    summary = {
        "total_lessons": len(ordered),
        "total_clean_scenes": sum(x["clean_scenes"] for x in ordered),
        "total_annotated_peaks": sum(x["annotated_peaks"] for x in ordered),
        "total_revisit_merges": sum(x["revisit_merges"] for x in ordered),
        "total_flagged_clean": sum(len(x["flagged_stray_clean"]) for x in ordered),
        "lessons": ordered,
    }
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print(
        f"DONE: {summary['total_lessons']} lessons, {summary['total_clean_scenes']} clean frames, "
        f"{summary['total_annotated_peaks']} annotated peak refs, {summary['total_revisit_merges']} revisit merges.",
        flush=True,
    )


if __name__ == "__main__":
    main()
