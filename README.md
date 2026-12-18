# Thực tập Giải phẫu bệnh — Khoanh mục tiêu & Ghi chú (GitHub Pages)

Trang web tĩnh ôn tập **38 bài thực tập Giải phẫu bệnh** (Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch), thiết kế theo phong cách giấy ô vuông GoodNotes: khoanh vùng mục tiêu khóa tọa độ trực tiếp trên ảnh vi thể/đại thể, ghi chú lề ngoài không che mô, lọc theo từng mục tiêu, chế độ tự kiểm tra và in PDF.

---

## 1. Cấu trúc thư mục

```text
.
├── index.html                        # Trang mục lục 38 bài (tìm kiếm, lọc nhóm, lưu tiến độ)
├── lesson.html                       # Trình xem bài học dùng chung (?id=01..38)
├── .nojekyll                         # Tắt Jekyll khi deploy GitHub Pages
├── .gitignore                        # Loại trừ Video/, _stt/, _md_build/, Chép lời/, PDF/MP4 nặng
├── .github/workflows/pages.yml       # GitHub Actions tự động đóng gói & deploy Pages
├── assets/
│   ├── styles.css                    # Giao diện mục lục, giấy ô vuông GoodNotes, lightbox & print PDF
│   ├── home.js                       # Logic trang mục lục
│   └── viewer.js                     # Logic trình xem bài học, vẽ SVG khoanh vùng & đường dẫn cong
├── data/
│   ├── manifest.js                   # Danh mục 38 bài (mục tiêu, ảnh đại diện, trạng thái ready)
│   └── lessons/
│       └── bai_30.js                 # Dữ liệu khoanh chi tiết Bài 30 (Bọc chân răng)
└── Hinh_anh_Giai_phau_benh/          # 355 ảnh tiêu bản 640×360 (~31 MB)
```

> Tất cả đường dẫn đều là **relative path** và nạp dữ liệu qua `<script>` (`window.LESSON_MANIFEST`, `window.LESSON_DATA`), nên chạy tốt cả khi mở trực tiếp file `index.html` trên máy lẫn khi deploy dưới subpath `/<ten-repo>/` trên GitHub Pages.

---

## 2. Xem trước trên máy (Local)

- **Cách nhanh nhất:** mở trực tiếp `index.html` (hoặc `lesson.html?id=30`) bằng trình duyệt.
- **Hoặc chạy local server** (ví dụ Node hoặc Python nếu có):
  ```bash
  npx serve .
  # hoặc: python -m http.server 8080
  ```

---

## 3. Hướng dẫn Deploy lên GitHub Pages

File `.gitignore` đã loại trừ sẵn các thư mục nặng (`Video/`, `_stt/`, `_md_build/`, `Chép lời/`, `*.pdf`, `*.mp4`), nên khi đẩy lên GitHub repo chỉ nặng khoảng **~31 MB** (chủ yếu là 355 ảnh JPG).

### Bước 1: Tạo repository trên GitHub & đẩy code lên nhánh `main`

Chạy trong PowerShell tại thư mục dự án:

```powershell
git init -b main
git add .
git status   # Kiểm tra chỉ có index.html, lesson.html, assets/, data/, Hinh_anh_Giai_phau_benh/, .github/, README.md
git commit -m "Setup GitHub Pages site for Giai phau benh (38 lessons + Lesson 30)"
git remote add origin https://github.com/<TEN_TAI_KHOAN>/<TEN_REPO>.git
git push -u origin main
```

### Bước 2: Bật GitHub Pages bằng GitHub Actions (Khuyên dùng)

1. Vào repository trên GitHub → chọn tab **Settings** → mục **Pages** (thanh bên trái).
2. Ở phần **Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/pages.yml` sẽ tự động chạy mỗi khi bạn `git push` lên nhánh `main` (hoặc bạn vào tab **Actions** → bấm **Run workflow**).
4. Sau ~30–60 giây, trang web sẽ hoạt động tại:
   `https://<TEN_TAI_KHOAN>.github.io/<TEN_REPO>/`

*(Cách dự phòng nếu không dùng Actions: trong **Settings → Pages → Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)` — nhờ có `.nojekyll` trang vẫn chạy trực tiếp bình thường.)*

---

## 4. Cách bổ sung bài mới (Bài 01–29, 31–38)

Kiến trúc tách riêng phần giao diện (`assets/`) và phần dữ liệu (`data/`):

1. Tạo file `data/lessons/bai_XX.js` (theo đúng cấu trúc `window.LESSON_DATA` như `data/lessons/bai_30.js`).
2. Mở `data/manifest.js`, tìm bài có `"id": "XX"` và đổi `"ready": false` thành `"ready": true`.
3. `git add`, `git commit`, `git push` — GitHub Actions sẽ tự cập nhật trang web.
