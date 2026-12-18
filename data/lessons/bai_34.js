// Bài 34: Limphôm không Hodgkin ở amiđan — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '34',
  title: 'Limphôm không Hodgkin ở amiđan',
  subtitle: 'DLBCL — Limphôm không Hodgkin lan tỏa tế bào B lớn',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Limphôm không Hodgkin chiếm ~70% các limphôm (tế bào B &gt; T/NK). Trong hốc miệng hay gặp nhất ở <strong>amiđan</strong> (vòng Waldeyer). Trường hợp này là <strong>limphôm không Hodgkin lan tỏa tế bào B lớn (DLBCL)</strong> — tế bào tương ứng bình thường là nguyên bào B ngoài nang, độ ác tính cao, tiến triển nhanh.',

  objectives: [
    { key: 'mt1', label: 'MT1 Xóa cấu trúc amiđan', color: '#881337', text: 'Cấu trúc amiđan bị xóa.' },
    { key: 'mt2', label: 'MT2 Tế bào B lớn lan tỏa', color: '#1d4ed8', text: 'Thấm nhập lan tỏa các tế bào limphô kích thước lớn (giống với limphô bào B ngoài nang: tế bào lớn gấp 3–5 lần limphô bào nhỏ, nhân lớn hình tròn hay bầu dục, có 1–2 hạch nhân to).' },
    { key: 'mt3', label: 'MT3 Phân bào cao', color: '#0f766e', text: 'Tỷ lệ phân bào cao, phân bào bất thường.' }
  ],

  pages: [
    {
      pageNumber: 1,
      heading: null,
      subHeading: null,
      showHeader: true,
      figures: [
        {
          id: 'fig-1',
          title: 'Hình 1 · Lâm sàng & Đại thể limphôm không Hodgkin ở amiđan',
          time: '01:49',
          src: 'Hinh_anh_Giai_phau_benh/02_Anh_dau_hieu_lam_sang/Bai_34_Limphom_khong_Hodgkin_o_amidan/Bai34_AnhDauHieu_01_AmiDan_LimphomKhongHodgkin.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng & Đại thể: amiđan sưng to, bề mặt trơn láng (có thể loét nhỏ); mặt cắt đặc đồng nhất như thịt cá'
          },
          annotations: [
            {
              id: '34-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 162, py: 180, rx: 38, ry: 36 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Lâm sàng:</strong> amiđan sưng to (có thể gây khó thở, đau họng), bề mặt trơn láng'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 124, toPy: 180, curve: -14 }]
            },
            {
              id: '34-1b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 422, py: 192, rx: 64, ry: 86 }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                html: '<strong>Đại thể:</strong> mật độ chắc, mặt cắt đặc đồng nhất màu hồng nhạt <em>như thịt cá</em>, mất các khe rãnh bình thường'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 486, toPy: 192, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh amiđan ở độ phóng đại nhỏ nhất',
          time: '02:50 – 03:47',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_34_Limphom_khong_Hodgkin_o_amidan/Bai34_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cấu trúc amiđan bình thường bị xóa hoàn toàn (mất nang limphô & khe rãnh); vùng trống dấu X là lỗi kỹ thuật vùi mô'
          },
          annotations: [
            {
              id: '34-2a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 215, py: 165, rx: 68, ry: 54 },
                { type: 'ellipse', px: 392, py: 256, rx: 66, ry: 52 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc amiđan bị xóa:</strong> mất các nang limphô thứ cấp, thành mảng mô tím đồng nhất do tăng sinh đơn dạng'
              },
              leaders: [{ fromX: 158, fromY: 175, toPx: 147, toPy: 165, curve: -16 }]
            },
            {
              id: '34-2b',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 354, py: 102, r: 66 }],
              note: {
                x: 822,
                y: 112,
                w: 150,
                html: '<strong>Lỗi kỹ thuật (dấu X đỏ):</strong> mất vùng mô do vùi mô không đúng khi cắt lát'
              },
              leaders: [{ fromX: 822, fromY: 145, toPx: 420, toPy: 102, curve: -16 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xóa mào biểu mô phủ, Tế bào B lớn lan tỏa & Phân bào',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:48 – 05:20)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Biểu mô phủ amiđan & Mô u lan tỏa đồng nhất',
          time: '03:48 – 04:42',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_34_Limphom_khong_Hodgkin_o_amidan/Bai34_AnhViThe_02.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bên trái mô u chưa chạm tới biểu mô nên còn thấy mào biểu bì; bên phải mô u lan sát biểu mô làm phẳng mất mào'
          },
          annotations: [
            {
              id: '34-3a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 62, py: 105, rx: 34, ry: 26 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                html: '<strong>Mào biểu bì còn sót</strong> bên trái (do mô u chưa tiến sát lên lớp biểu mô)'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 28, toPy: 105, curve: -16 }]
            },
            {
              id: '34-3b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 548, py: 186, rx: 52, ry: 32, rot: 22 }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô bị phẳng mất mào</strong> (vòng tròn đen) do mô u lan lên sát bề mặt'
              },
              leaders: [{ fromX: 822, fromY: 192, toPx: 600, toPy: 186, curve: -14 }]
            },
            {
              id: '34-3c',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 132, py: 205, rx: 46, ry: 32 },
                { type: 'ellipse', px: 492, py: 265, rx: 46, ry: 32 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Mô u lan tỏa đồng nhất</strong> (dấu * trắng): tăng sinh đơn dạng tế bào limphô ác tính'
              },
              leaders: [{ fromX: 430, fromY: 452, toPx: 492, toPy: 297, curve: 18 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Độ phóng đại lớn nhất: Tế bào limphô B lớn đơn dạng & Phân bào',
          time: '04:43 – 05:20',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_34_Limphom_khong_Hodgkin_o_amidan/Bai34_AnhViThe_03.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tăng sinh đơn dạng lan tỏa tế bào limphô B kích thước lớn (DLBCL) kèm tỷ lệ phân bào cao:'
          },
          annotations: [
            {
              id: '34-4a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 188, py: 112, r: 17 },
                { type: 'circle', px: 308, py: 206, r: 17 },
                { type: 'circle', px: 544, py: 266, r: 17 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u limphô B lớn:</strong> lớn gấp 3–5× limphô bào nhỏ, nhân tròn/bầu dục, <strong>1–2 hạch nhân to rõ</strong> nằm giữa nhân (mũi tên xanh nhạt)'
              },
              leaders: [
                { fromX: 822, fromY: 185, toPx: 325, toPy: 206, curve: -26 },
                { fromX: 822, fromY: 215, toPx: 561, toPy: 266, curve: 18 }
              ]
            },
            {
              id: '34-4b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 74, py: 194, r: 15 },
                { type: 'circle', px: 110, py: 240, r: 15 },
                { type: 'circle', px: 264, py: 322, r: 15 }
              ],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT3',
                html: '<strong>Phân bào &amp; phân bào bất thường</strong> (tỷ lệ phân bào cao — các mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 158, fromY: 215, toPx: 59, toPy: 194, curve: -18 },
                { fromX: 158, fromY: 235, toPx: 95, toPy: 240, curve: 14 },
                { fromX: 158, fromY: 255, toPx: 249, toPy: 322, curve: 22 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Limphôm không Hodgkin ở amiđan (DLBCL)',
    items: [
      {
        color: '#881337',
        html: '<strong style="color:#881337">1. Cấu trúc amiđan bị xóa:</strong> mất các nang limphô thứ cấp và các khe rãnh bề mặt; mào biểu bì bị xóa phẳng khi u tiến sát biểu mô.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Tăng sinh lan tỏa đơn dạng:</strong> dân số tế bào limphô kích thước lớn (gấp 3–5× limphô bào nhỏ), nhân tròn/bầu dục, <strong>1–2 hạch nhân to rõ</strong>.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Tỷ lệ phân bào cao:</strong> nhiều hình ảnh phân bào &amp; phân bào bất thường phù hợp độ ác tính cao.'
      },
      {
        color: '#475569',
        html: '<strong style="color:#475569">4. Phân biệt với tăng sản lành tính:</strong> hạch tăng sản giữ nguyên cấu trúc &amp; đa dạng tế bào; còn DLBCL xóa hoàn toàn cấu trúc &amp; đơn dạng tế bào lớn.'
      }
    ]
  }
};
