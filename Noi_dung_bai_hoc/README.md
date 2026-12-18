# Nội dung 38 bài thực tập Giải phẫu bệnh

Bộ tài liệu Markdown phục vụ xây dựng trang web học tập cá nhân cho môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch.

## Cấu trúc

- `index.md`: mục lục 38 bài, có liên kết tới từng file bài học.
- `bai_01.md` … `bai_38.md`: mỗi bài gồm:
  - Frontmatter YAML: số bài, tiêu đề, slug, nhóm, đường dẫn video, thời lượng, nguồn nội dung.
  - Thông tin bài và mục tiêu cần tìm trên tiêu bản.
  - Nội dung bài giảng đầy đủ, chia theo mốc thời gian trong video.
  - Thư viện ảnh minh họa (ảnh nội dung bài, lâm sàng, đại thể, vi thể) liên kết tới `../Hinh_anh_Giai_phau_benh/`.

## Nguồn nội dung

- **Bài 19–38:** trích từ 20 bản chép lời PDF đã hiệu đính thuật ngữ y khoa trong thư mục `Chép lời/`.
- **Bài 1–18:** chưa có bản chép lời PDF. Nội dung được nhận dạng giọng nói tự động từ video bằng Whisper (large-v3-turbo; riêng bài 8 dùng large-v3), sau đó được làm sạch một số lỗi thuật ngữ thường gặp. Vẫn có thể còn sai sót về thuật ngữ chuyên môn; cần đối chiếu với slide và giáo trình khi sử dụng chính thức.
- Mục tiêu của bài 1–18 được ghi lại từ slide “Mục tiêu cần tìm” trong video.

## Ghi chú

- Mốc thời gian trong mỗi bài tương ứng với vị trí trong video nguồn ở thư mục `Video/`.
- Ảnh minh họa nằm trong `../Hinh_anh_Giai_phau_benh/`; danh mục ảnh đầy đủ ở `../Hinh_anh_Giai_phau_benh/00_Chi_muc/index_anh.csv`.
- Tổng cộng 38 file bài học và 1 file mục lục.
