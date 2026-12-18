# Hình ảnh trích xuất từ 38 video Giải phẫu bệnh

## Cấu trúc

- `01_Noi_dung_bai/`: trang tiêu đề, mục tiêu cần tìm, sơ đồ/bảng minh họa.
- `02_Anh_dau_hieu_lam_sang/`: ảnh dấu hiệu lâm sàng, ảnh kết hợp lâm sàng – đại thể – X-quang.
- `03_Anh_dai_the/`: ảnh đại thể bệnh phẩm.
- `04_Anh_vi_the/`: ảnh vi thể/tiêu bản nhuộm H&E, kể cả ảnh vi thể kèm chú thích.
- `00_Chi_muc/index_anh.csv`: bảng chỉ mục toàn bộ ảnh (bài, loại ảnh, số thứ tự, tên file, thư mục, mốc thời gian trong video, mô tả, video nguồn).

Trong mỗi thư mục loại ảnh có thư mục con theo từng bài, ví dụ `Bai_01_Not_tophi_benh_gut`.

## Quy tắc đặt tên

- Nội dung bài: `BaiXX_NoiDung_YY_<TieuDe|MucTieuCanTim|SoDo...>.jpg`
- Dấu hiệu lâm sàng: `BaiXX_AnhDauHieu_YY_<VungTonThuong_ChanDoan>.jpg`
- Đại thể: `BaiXX_AnhDaiThe_YY_<CoQuan_TonThuong>.jpg`
- Vi thể: `BaiXX_AnhViThe_YY.jpg`

Trong đó `XX` là số bài (01–38), `YY` là số thứ tự ảnh cùng loại trong bài, xếp theo thời gian xuất hiện trong video.

## Số lượng

Tổng: 355 ảnh.

| Loại ảnh | Số lượng |
|---|---:|
| Nội dung bài | 81 |
| Dấu hiệu lâm sàng | 28 |
| Đại thể | 10 |
| Vi thể | 236 |

## Ghi chú

- Mỗi video được lấy mẫu 1 khung hình/giây. Ảnh được chọn là khung cuối của mỗi giai đoạn trình chiếu ổn định, nên thường chứa đầy đủ chú thích/mũi tên của giai đoạn đó.
- Trang kết thúc "HẾT TIỂU BẢN" được bỏ qua.
- Toàn bộ ảnh giữ độ phân giải gốc 640×360 và định dạng JPG.
- Bảng chỉ mục dùng mã hóa UTF-8 (có BOM) để mở trực tiếp bằng Excel.
