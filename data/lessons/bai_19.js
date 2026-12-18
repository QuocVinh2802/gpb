// Bài 19: U Warthin — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ 9 pha từ video
window.LESSON_DATA = {
  id: '19',
  title: 'U Warthin',
  subtitle: 'U tuyến bọc tạo nhú có mô lympho (Papillary cystadenoma lymphomatosum)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> U lành tính thường gặp <strong>thứ hai</strong> ở tuyến nước bọt (sau u tuyến đa dạng). Khác với u tuyến đa dạng, u Warthin <strong>chỉ xảy ra ở tuyến mang tai</strong> (một hoặc cả hai bên), chủ yếu ở <strong>nam giới lớn tuổi (&gt; 50 tuổi) hút thuốc lá</strong> (tỉ lệ nam/nữ có thể tới 10/1). Giả thuyết bệnh sinh cho rằng u xuất phát từ tế bào ống tuyến nước bọt bị vùi trong mô hạch tuyến mang tai thời kỳ phôi thai, tạo hình ảnh đặc trưng gồm <strong>biểu mô tuyến 2 lớp ái toan tạo nhú</strong> nằm trên nền <strong>mô đệm giàu lympho bào</strong>. Điều trị cắt u đủ rộng, tái phát thấp (~2%); cần <strong>chẩn đoán phân biệt với carcinoma di căn hạch</strong>.',

  objectives: [
    { key: 'mt1', label: 'MT1 Bọc chứa dịch tiết', color: '#0369a1', text: 'Bọc chứa dịch tiết.' },
    { key: 'mt2', label: 'MT2 Biểu mô 2 lớp & Nhú', color: '#db2777', text: 'Biểu mô lót bọc với 2 lớp tế bào, tạo nhú thò vào lòng bọc.' },
    { key: 'mt3', label: 'MT3 Mô đệm lympho & Trung tâm mầm', color: '#6d28d9', text: 'Mô đệm lympho, trung tâm mầm.' },
    { key: 'mt4', label: 'MT4 Vỏ bao sợi', color: '#b45309', text: 'Vỏ bao sợi.' },
    { key: 'mt5', label: 'MT5 Tuyến nước bọt bình thường', color: '#0f766e', text: 'Mô tuyến nước bọt bình thường ngoài vỏ bao u.' }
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
          title: 'Hình 1 · Lâm sàng u tuyến mang tai hai bên & Đại thể u Warthin',
          time: '01:01 – 01:40',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_01.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng & đại thể: khối tròn/bầu dục 2–5 cm, có vỏ bao, mặt cắt đặc màu vàng nâu lổm nhổm dạng hạt do nhiều chòi nhú'
          },
          annotations: [
            {
              id: '19-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 138, py: 262, rx: 16, ry: 26 },
                { type: 'ellipse', px: 272, py: 262, rx: 16, ry: 26 }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                html: '<strong>U tuyến mang tai hai bên</strong> ở bệnh nhân nam lớn tuổi: hai khối tròn, giới hạn rõ vùng góc hàm hai bên'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 122, toPy: 262, curve: 12 }]
            },
            {
              id: '19-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 400, py: 62, rx: 52, ry: 44, rot: -16 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                html: '<strong>Khối u thứ hai</strong> nằm sát cạnh khối u chính (u Warthin có thể đa ổ hoặc gồm nhiều khối cạnh nhau)'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 450, toPy: 62, curve: -14 }]
            },
            {
              id: '19-1c',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 414, py: 262, rx: 22, ry: 16 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                html: '<strong>Bọc nhỏ chứa dịch vàng nâu</strong> trên mặt cắt u đặc vàng nâu có bề mặt lổm nhổm dạng hạt do nhiều chòi nhú'
              },
              leaders: [{ fromX: 822, fromY: 278, toPx: 436, toPy: 262, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2A · Toàn cảnh lát cắt ngang khối u: Vỏ bao sợi & Tuyến nước bọt bình thường',
          time: '02:36 – 02:57',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: lát cắt ngang qua toàn bộ mô u có giới hạn rất rõ với nhu mô tuyến nước bọt lành bên ngoài'
          },
          annotations: [
            {
              id: '19-2a1',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 173, py: 206, rx: 10, ry: 34, rot: 4 },
                { type: 'ellipse', px: 452, py: 262, rx: 12, ry: 34, rot: 28 }
              ],
              note: {
                x: 8,
                y: 160,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vỏ bao sợi màu hồng</strong> bao quanh toàn bộ khối u, tạo ranh giới rõ ràng với mô xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 163, toPy: 206, curve: 10 }]
            },
            {
              id: '19-2a2',
              mt: 'mt5',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 510, py: 184, rx: 18, ry: 44, rot: 14 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT5',
                html: '<strong>Mô tuyến nước bọt bình thường</strong> nằm ngay bên ngoài vỏ bao sợi của khối u'
              },
              leaders: [{ fromX: 822, fromY: 190, toPx: 528, toPy: 184, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Kiến trúc tổng thể bên trong khối u ở độ phóng đại nhỏ',
      subHeading: 'Mục tiêu 1, 2 & 3 · (02:58 – 03:40)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2B · Bên trong vỏ bao sợi: Khoang bọc chứa dịch & Mô đệm giàu lympho bào',
          time: '02:58 – 03:20',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hai thành phần đặc trưng của u Warthin ở độ phóng đại nhỏ: nhiều khoang bọc chứa dịch hồng xen giữa nền mô đệm tím đậm'
          },
          annotations: [
            {
              id: '19-2b1',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 286, py: 148, rx: 22, ry: 16 },
                { type: 'ellipse', px: 314, py: 306, rx: 18, ry: 20 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm giàu lympho bào:</strong> những dải và mảng mô bắt màu tím đậm nằm xen giữa các khoang bọc'
              },
              leaders: [
                { fromX: 158, fromY: 180, toPx: 264, toPy: 148, curve: -14 },
                { fromX: 158, fromY: 215, toPx: 296, toPy: 306, curve: 18 }
              ]
            },
            {
              id: '19-2b2',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 414, py: 72, r: 16 },
                { type: 'ellipse', px: 466, py: 126, rx: 12, ry: 18 },
                { type: 'circle', px: 454, py: 194, r: 14 },
                { type: 'ellipse', px: 436, py: 248, rx: 18, ry: 28, rot: 14 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhiều khoang hay bọc nhỏ chứa chất dịch</strong> bắt màu hồng nằm rải rác khắp bên trong vỏ bao sợi'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 478, toPy: 126, curve: -12 },
                { fromX: 822, fromY: 195, toPx: 454, toPy: 248, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-2c',
          title: 'Hình 2C · Phân bố không đồng đều giữa thành phần biểu mô & mô đệm lympho',
          time: '03:21 – 03:40',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tỉ lệ biểu mô và mô đệm lympho thay đổi tùy vùng trong cùng một khối u: có vùng giàu biểu mô hồng, có vùng giàu mô đệm tím'
          },
          annotations: [
            {
              id: '19-2c1',
              mt: 'mt2',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 291, py: 64, rx: 64, ry: 48 }],
              note: {
                x: 8,
                y: 90,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng chủ yếu là biểu mô màu hồng:</strong> các bọc và ống tuyến xếp dày đặc, mô đệm lympho xen giữa rất ít'
              },
              leaders: [{ fromX: 158, fromY: 130, toPx: 227, toPy: 64, curve: -14 }]
            },
            {
              id: '19-2c2',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'circle', px: 457, py: 167, r: 74 }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng nhiều mô đệm màu tím:</strong> tập trung dày đặc mô đệm giàu lympho bào bao quanh các khoang bọc chứa dịch'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 531, toPy: 167, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Vỏ bao sợi, Tuyến nước bọt lành & Cấu trúc bọc – trung tâm mầm',
      subHeading: 'Mục tiêu 1, 2, 3, 4 & 5 · (03:41 – 04:46)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vỏ bao sợi collagen đặc & Tiểu thùy tuyến nước bọt bình thường có tế bào mỡ',
          time: '03:41 – 04:10',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình vùng rìa khối u: quan sát rõ vỏ bao sợi đặc và mô tuyến nước bọt bình thường ở người lớn tuổi'
          },
          annotations: [
            {
              id: '19-3a',
              mt: 'mt5',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 156, py: 54, rx: 46, ry: 16, rot: -12 },
                { type: 'ellipse', px: 502, py: 54, rx: 56, ry: 18, rot: 14 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT5',
                html: '<strong>Tiểu thùy tuyến nước bọt bình thường</strong> ngoài vỏ bao; ở bệnh nhân lớn tuổi có nhiều <strong>tế bào mỡ</strong> (hốc sáng tròn) xâm nhập xen giữa các nang tuyến'
              },
              leaders: [{ fromX: 158, fromY: 115, toPx: 110, toPy: 58, curve: -14 }]
            },
            {
              id: '19-3b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 62, py: 95, rx: 32, ry: 10, rot: -18 },
                { type: 'ellipse', px: 312, py: 94, rx: 36, ry: 12, rot: 20 },
                { type: 'ellipse', px: 598, py: 214, rx: 32, ry: 14, rot: 36 }
              ],
              note: {
                x: 822,
                y: 175,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vỏ bao sợi bao quanh u:</strong> lớp mô liên kết sợi đặc, giàu sợi collagen bắt màu hồng đậm phân tách rõ mô u với tuyến lành'
              },
              leaders: [{ fromX: 822, fromY: 215, toPx: 624, toPy: 224, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Bọc chứa dịch tiết dạng hạt mịn, Biểu mô lót & Trung tâm mầm',
          time: '04:11 – 04:46',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_04.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bên trong vỏ bao là mô u: nhiều khoang bọc chứa dịch tiết hồng hạt mịn, lót biểu mô hồng và nền mô đệm lympho có trung tâm mầm'
          },
          annotations: [
            {
              id: '19-4a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 112, py: 186, rx: 32, ry: 24, rot: 24 },
                { type: 'ellipse', px: 516, py: 294, rx: 58, ry: 34 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoang bọc chứa chất tiết màu hồng dạng hạt mịn</strong> do dịch tiết có lẫn hồng cầu vỡ từ xuất huyết cũ'
              },
              leaders: [{ fromX: 158, fromY: 175, toPx: 82, toPy: 184, curve: 10 }]
            },
            {
              id: '19-4b',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 422, py: 166, rx: 16, ry: 18 },
                { type: 'ellipse', px: 238, py: 244, rx: 16, ry: 14 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp biểu mô màu hồng</strong> ái toan lót đều mặt trong thành các bọc và tạo chồi nhú vào lòng bọc'
              },
              leaders: [{ fromX: 822, fromY: 160, toPx: 438, toPy: 166, curve: -10 }]
            },
            {
              id: '19-4c',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'circle', px: 348, py: 186, r: 16 }],
              note: {
                x: 310,
                y: 448,
                w: 360,
                badge: 'MT3',
                html: '<strong>Trung tâm mầm</strong> (vùng tròn sáng hơn ở giữa nang lympho) nằm trong mô đệm rất giàu lympho bào xen giữa các bọc'
              },
              leaders: [{ fromX: 518, fromY: 448, toPx: 348, toPy: 202, curve: -8 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Cấu trúc nhú thò vào lòng bọc, Tinh thể cholesterol & Trung tâm mầm lớn',
      subHeading: 'Mục tiêu 1, 2 & 3 · (04:47 – 06:11)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Nhú có mô đệm lympho, Bọc chứa dịch tiết lẫn hồng cầu vỡ & Tinh thể cholesterol',
          time: '04:47 – 05:38',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_05.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nửa phải có bọc lớn với nhú giàu mô đệm lympho; nửa trái gồm nhiều bọc lớn nhỏ ít mô đệm, có chất tiết hạt mịn và tinh thể cholesterol'
          },
          annotations: [
            {
              id: '19-5a',
              mt: 'mt2',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 432, py: 100, rx: 48, ry: 36 }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT2 · MT3',
                html: '<strong>Biểu mô tạo nhú lớn thò vào lòng bọc:</strong> nhú có lõi <strong>mô đệm giàu lympho bào</strong> dày đặc bên trong'
              },
              leaders: [{ fromX: 822, fromY: 140, toPx: 480, toPy: 100, curve: -12 }]
            },
            {
              id: '19-5b',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 156, py: 164, r: 22 },
                { type: 'ellipse', px: 88, py: 244, rx: 50, ry: 54, rot: -14 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Bọc chứa chất tiết dạng hạt mịn</strong> do lẫn với hồng cầu vỡ (vùng nửa trái chủ yếu nhiều bọc lớn nhỏ, rất ít mô đệm xen giữa)'
              },
              leaders: [
                { fromX: 158, fromY: 185, toPx: 134, toPy: 164, curve: -10 },
                { fromX: 158, fromY: 225, toPx: 38, toPy: 244, curve: 12 }
              ]
            },
            {
              id: '19-5c',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 175, py: 200, rx: 10, ry: 28, rot: 14 }],
              note: {
                x: 240,
                y: 448,
                w: 340,
                badge: 'MT1',
                html: '<strong>Tinh thể cholesterol</strong> hình khe kim sáng lắng đọng ngoại bào ngay bên trong chất tiết lòng bọc'
              },
              leaders: [{ fromX: 345, fromY: 448, toPx: 175, toPy: 228, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Nhú nhỏ ít mô đệm, Nhú to giàu lympho bào & Hai trung tâm mầm lớn',
          time: '05:39 – 06:11',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_06.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nhiều dạng cấu trúc nhú thò vào lòng bọc (nhú nhỏ ít mô đệm & nhú to lõi lympho) cùng hai trung tâm mầm lớn rất rõ'
          },
          annotations: [
            {
              id: '19-6a',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 184, py: 206, rx: 18, ry: 12 },
                { type: 'ellipse', px: 180, py: 242, rx: 16, ry: 12 },
                { type: 'ellipse', px: 144, py: 294, rx: 16, ry: 12 }
              ],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các nhú nhỏ thò vào lòng bọc:</strong> cấu tạo mảnh, chỉ gồm lớp biểu mô tuyến với rất ít mô đệm bên trong'
              },
              leaders: [
                { fromX: 158, fromY: 220, toPx: 166, toPy: 206, curve: -10 },
                { fromX: 158, fromY: 260, toPx: 128, toPy: 294, curve: 12 }
              ]
            },
            {
              id: '19-6b',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 338, py: 274, rx: 40, ry: 48, rot: -16 }],
              note: {
                x: 285,
                y: 448,
                w: 350,
                badge: 'MT2 · MT3',
                html: '<strong>Nhú to thò vào lòng bọc:</strong> biểu mô tuyến phủ trọn bên ngoài lõi mô đệm giàu lympho bào kích thước lớn'
              },
              leaders: [{ fromX: 508, fromY: 448, toPx: 338, toPy: 322, curve: -8 }]
            },
            {
              id: '19-6c',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 568, py: 28, rx: 24, ry: 22 },
                { type: 'circle', px: 468, py: 326, r: 26 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT3',
                html: '<strong>Hai trung tâm mầm lớn</strong> nằm trong mô đệm giàu lympho bào, khẳng định rõ nền mô dạng hạch đặc trưng'
              },
              leaders: [
                { fromX: 822, fromY: 150, toPx: 592, toPy: 28, curve: -16 },
                { fromX: 822, fromY: 195, toPx: 494, toPy: 326, curve: 18 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Độ phóng đại lớn: Cấu trúc biểu mô hai lớp tế bào ái toan đặc trưng',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (06:12 – 07:32)',
      figures: [
        {
          id: 'fig-7',
          title: 'Hình 7 · Biểu mô lót bọc gồm hai lớp tế bào ái toan & Mô đệm giàu lympho bào',
          time: '06:12 – 07:32',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_19/Bai19_Clean_07.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tiêu chuẩn vàng xác định u Warthin & loại trừ carcinoma di căn hạch: biểu mô lành tính gồm 2 lớp tế bào ái toan rõ rệt'
          },
          annotations: [
            {
              id: '19-7a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 180, py: 210, rx: 14, ry: 12, rot: 18 }],
              note: {
                x: 8,
                y: 90,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp tế bào phía dưới (lớp đáy sát mô đệm):</strong> tế bào hình vuông hay đa diện, nhân tròn đều, hạch nhân rõ'
              },
              leaders: [{ fromX: 158, fromY: 138, toPx: 168, toPy: 206, curve: -12 }]
            },
            {
              id: '19-7b',
              mt: 'mt2',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 172, py: 230, rx: 14, ry: 16, rot: 18 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp tế bào phía trên (hướng lòng bọc):</strong> tế bào hình trụ cao, bào tương ái toan có hạt mịn, nhân tròn nằm giữa tế bào, hạch nhân rõ'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 158, toPy: 232, curve: 12 }]
            },
            {
              id: '19-7c',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 252, py: 106, rx: 112, ry: 78, dashed: true }],
              note: {
                x: 822,
                y: 100,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm giàu lympho bào</strong> dày đặc các lympho bào trưởng thành nằm ngay bên dưới lớp biểu mô lót bọc'
              },
              leaders: [{ fromX: 822, fromY: 142, toPx: 364, toPy: 106, curve: -12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán & Phân biệt: U Warthin (06:48 – 07:32)',
    items: [
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">1. Bọc chứa dịch tiết &amp; Vỏ bao sợi:</strong> khối u có vỏ bao sợi rõ (ngoài vỏ bao là mô tuyến nước bọt bình thường có tế bào mỡ), bên trong gồm nhiều khoang bọc chứa dịch tiết hồng dạng hạt mịn (có thể lẫn hồng cầu vỡ, tinh thể cholesterol).'
      },
      {
        color: '#db2777',
        html: '<strong style="color:#db2777">2. Biểu mô lót bọc 2 lớp tế bào ái toan tạo nhú:</strong> lớp trên hình trụ bào tương ái toan hạt mịn, nhân tròn nằm giữa có hạch nhân rõ; lớp dưới hình vuông/đa diện; tạo nhú nhỏ hoặc nhú to thò vào lòng bọc.'
      },
      {
        color: '#6d28d9',
        html: '<strong style="color:#6d28d9">3. Mô đệm giàu lympho bào &amp; Trung tâm mầm:</strong> nền mô đệm dày đặc lympho bào có trung tâm mầm; phân bố không đều giữa vùng giàu mô đệm và vùng giàu biểu mô.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">4. Chẩn đoán phân biệt carcinoma di căn hạch:</strong> cùng có biểu mô tuyến trên nền mô lympho, nhưng hình thái tế bào lành tính và cấu trúc <strong>2 lớp tế bào ái toan</strong> đặc trưng giúp loại trừ di căn và xác định u Warthin.'
      }
    ]
  }
};
