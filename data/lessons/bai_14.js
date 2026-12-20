// Bài 14: Carcinôm tế bào đáy của da — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '14',
  title: 'Carcinôm tế bào đáy của da',
  subtitle: 'Ung thư biểu mô ác tính xuất phát từ tế bào lớp đáy biểu bì (Basal Cell Carcinoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Là loại ung thư thường gặp nhất ở da, hay gặp ở người sau 50 tuổi tại vùng da phơi nắng (liên quan tổn thương do tia cực tím). Xuất phát từ tế bào gốc tiềm năng ở <strong>lớp đáy biểu bì</strong> biệt hóa theo hướng tế bào đáy; u phát triển chậm, có thể <strong>xâm lấn phá hủy tại chỗ</strong> rất rộng nhưng <strong>rất hiếm di căn xa</strong>. Trên đại thể có dạng nốt cục màu nâu đen (1–2 cm) do sắc tố melanin từ các hắc tố bào bình thường bị kéo theo đám tế bào u khi xâm nhập mô đệm.',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám tế bào đáy ung thư', color: '#1d4ed8', text: 'Các đám tế bào đáy ung thư xâm nhập mô đệm.' },
    { key: 'mt2', label: 'MT2 Hiện tượng xếp hàng rào', color: '#0f766e', text: 'Hiện tượng xếp hàng rào của các tế bào u ở ngoại vi đám ung thư.' },
    { key: 'mt3', label: 'MT3 Thoái hóa bọc', color: '#881337', text: 'Hiện tượng thoái hóa bọc trong lòng đám tế bào ung thư.' },
    { key: 'mt4', label: 'MT4 Sắc tố mêlanin', color: '#b45309', text: 'Sắc tố mêlanin trong đám tế bào u và đại thực bào mô đệm.' },
    { key: 'mt5', label: 'MT5 Phần phụ da bình thường', color: '#15803d', text: 'Các phần phụ bình thường của da: nang lông, tuyến bã, tuyến mồ hôi.' }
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
          title: 'Hình 1 · Hình ảnh lâm sàng đại thể carcinôm tế bào đáy của da',
          time: '00:41 – 01:05',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_01.jpg',
          cropTop: 43,
          cropH: 274,
          imgY: 68,
          stageH: 396,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: dạng nốt cục sắc tố đen (trái) hoặc thể lan tràn xâm lấn phá hủy cấu trúc vùng mặt tại chỗ (phải)'
          },
          annotations: [
            {
              id: '14-1a',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 162, py: 222, rx: 88, ry: 66 }],
              note: {
                x: 8,
                y: 176,
                w: 150,
                html: '<strong>Khối u dạng nốt cục màu đen</strong> (1–2 cm): sắc tố melanin do hắc tố bào bình thường bị kéo theo u tạo ra'
              },
              leaders: [{ fromX: 158, fromY: 226, toPx: 74, toPy: 222, curve: -10 }]
            },
            {
              id: '14-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 472, py: 150, rx: 92, ry: 82 }],
              note: {
                x: 822,
                y: 126,
                w: 150,
                html: '<strong>Thể xâm lấn lan tràn tại chỗ:</strong> loét phá hủy rộng các cấu trúc da mặt, có thể ăn mòn tới xương sọ nhưng rất hiếm di căn xa'
              },
              leaders: [{ fromX: 822, fromY: 174, toPx: 564, toPy: 150, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ',
          time: '01:48 – 02:11',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_02.jpg',
          imgY: 70,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Toàn cảnh da vùng mặt: khối u dạng nốt cục trồi lên bề mặt, hai bên là da bình thường giàu nang lông và tuyến bã'
          },
          annotations: [
            {
              id: '14-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 252, py: 162, rx: 140, ry: 66, dashed: true }],
              note: {
                x: 205,
                y: 446,
                w: 360,
                badge: 'MT1',
                html: '<strong>Khối u dạng nốt cục trồi lên bề mặt da:</strong> tập hợp các đám tế bào đáy ung thư màu tím đậm xâm nhập mô đệm bên dưới'
              },
              leaders: [{ fromX: 385, fromY: 446, toPx: 252, toPy: 228, curve: -10 }]
            },
            {
              id: '14-2b',
              mt: 'mt5',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 48, py: 136, rx: 38, ry: 16 }],
              note: {
                x: 8,
                y: 148,
                w: 150,
                badge: 'MT5',
                html: '<strong>Biểu bì bình thường (bờ trái):</strong> lớp biểu mô lát tầng sừng hóa bình thường kế cận khối u'
              },
              leaders: [{ fromX: 158, fromY: 196, toPx: 12, toPy: 136, curve: -10 }]
            },
            {
              id: '14-2c',
              mt: 'mt5',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 446, py: 176, rx: 38, ry: 16, rot: -20 }],
              note: {
                x: 822,
                y: 86,
                w: 150,
                badge: 'MT5',
                html: '<strong>Biểu bì bình thường (bờ phải):</strong> lớp biểu mô lát tầng sừng hóa liên tiếp với rìa khối u'
              },
              leaders: [{ fromX: 822, fromY: 144, toPx: 482, toPy: 168, curve: -14 }]
            },
            {
              id: '14-2d',
              mt: 'mt5',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 526, py: 254, rx: 86, ry: 52, dashed: true }],
              note: {
                x: 822,
                y: 240,
                w: 150,
                badge: 'MT5',
                html: '<strong>Phần phụ da bình thường vùng mặt:</strong> mô đệm dưới biểu bì chứa rất nhiều <strong>tuyến bã</strong> sáng màu và <strong>nang lông</strong>'
              },
              leaders: [{ fromX: 822, fromY: 296, toPx: 612, toPy: 254, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Đám tế bào đáy ung thư, Thoái hóa bọc & Sắc tố mêlanin',
      subHeading: 'Mục tiêu 1, 3 & 4 · (02:12 – 03:16)',
      figures: [
        {
          id: 'fig-3a',
          title: 'Hình 3A · Các đám tế bào đáy ung thư, thoái hóa bọc & khe sáng tách mô đệm',
          time: '02:12 – 02:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_03.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình tập trung vào vùng u: nhiều bọc thoái hóa nhỏ hợp thành bọc lớn & hiện tượng tách rời mô đệm'
          },
          annotations: [
            {
              id: '14-3a-1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 112, py: 163, r: 16 },
                { type: 'circle', px: 236, py: 92, r: 16 },
                { type: 'circle', px: 274, py: 202, r: 16 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thoái hóa bọc (nhiều bọc nhỏ):</strong> tế bào ung thư thoái hóa tạo nhiều khoang sáng nhỏ bên trong đám tế bào u bên trái'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 96, toPy: 163, curve: -12 }]
            },
            {
              id: '14-3a-2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 185, py: 152, rx: 108, ry: 96, dashed: true }],
              note: {
                x: 8,
                y: 236,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào đáy ung thư xâm nhập:</strong> các ổ tế bào bắt màu tím đậm xâm nhập sâu vào trong mô đệm lớp bì'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 112, toPy: 224, curve: 14 }]
            },
            {
              id: '14-3a-3',
              mt: 'mt3',
              color: '#9f1239',
              shapes: [{ type: 'ellipse', px: 454, py: 164, rx: 42, ry: 44 }],
              note: {
                x: 822,
                y: 84,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thoái hóa bọc lớn:</strong> ổ bọc sáng kích thước lớn nằm trong đám tế bào ung thư bên phải, hình thành do nhiều bọc nhỏ kết hợp lại'
              },
              leaders: [{ fromX: 822, fromY: 138, toPx: 496, toPy: 164, curve: -12 }]
            },
            {
              id: '14-3a-4',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 482, py: 232, rx: 16, ry: 36, rot: 42 },
                { type: 'circle', px: 124, py: 91, r: 12 },
                { type: 'circle', px: 91, py: 200, r: 12 }
              ],
              note: {
                x: 822,
                y: 238,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoảng trống sáng tách mô đệm:</strong> đám tế bào ung thư như tách rời khỏi mô đệm xung quanh, tạo khe sáng đặc trưng'
              },
              leaders: [{ fromX: 822, fromY: 290, toPx: 498, toPy: 232, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-3b',
          title: 'Hình 3B · Sắc tố mêlanin & Vùng xuất phát từ lớp đáy biểu bì',
          time: '02:57 – 03:16',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_03.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Sắc tố melanin phân bố trong ổ u và mô đệm; vùng góc trên trái cho thấy sự liên tiếp từ lớp đáy biểu bì xuống mô đệm'
          },
          annotations: [
            {
              id: '14-3b-1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 119, py: 51, r: 44, dashed: true }],
              note: {
                x: 8,
                y: 84,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng xuất phát từ lớp đáy biểu bì:</strong> vị trí tế bào ung thư phát sinh từ lớp đáy xâm nhập xuống mô đệm (phóng đại ở Hình 4)'
              },
              leaders: [{ fromX: 158, fromY: 124, toPx: 75, toPy: 51, curve: -10 }]
            },
            {
              id: '14-3b-2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 536, py: 111, r: 18 },
                { type: 'ellipse', px: 382, py: 114, rx: 18, ry: 24 }
              ],
              note: {
                x: 822,
                y: 116,
                w: 150,
                badge: 'MT4',
                html: '<strong>Các đám sắc tố mêlanin màu nâu đậm:</strong> hiện diện ngay bên trong đám tế bào ung thư và trong mô đệm giữa các đám tế bào u'
              },
              leaders: [
                { fromX: 822, fromY: 162, toPx: 554, toPy: 111, curve: -10 },
                { fromX: 822, fromY: 186, toPx: 400, toPy: 118, curve: 26 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Nguồn gốc từ lớp đáy biểu bì & Mô đệm sợi niêm',
      subHeading: 'Mục tiêu 1, 2, 3 & 4 · (03:17 – 04:32)',
      figures: [
        {
          id: 'fig-4a',
          title: 'Hình 4A · Kết nối giữa biểu bì bề mặt với đám tế bào ung thư & Đại thực bào chứa mêlanin',
          time: '03:17 – 04:08',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_04.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Carcinôm tế bào đáy khởi phát từ lớp đáy và xâm nhập xuống mô đệm, không chiếm trọn các lớp trên của biểu bì như carcinôm tế bào gai'
          },
          annotations: [
            {
              id: '14-4a-1',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 196, py: 48, rx: 105, ry: 16, rot: -5 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp biểu bì bề mặt mỏng, bình thường:</strong> không có tế bào ung thư ở các lớp trên của biểu bì'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 92, toPy: 52, curve: -10 }]
            },
            {
              id: '14-4a-2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 282, py: 132, rx: 74, ry: 30, rot: -18 }],
              note: {
                x: 822,
                y: 114,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chân nhú biểu bì chứa tế bào bất thường:</strong> bằng chứng trực tiếp cho thấy sự kết nối từ lớp đáy biểu bì xuống các đám ung thư bên dưới'
              },
              leaders: [{ fromX: 822, fromY: 166, toPx: 352, toPy: 114, curve: -14 }]
            },
            {
              id: '14-4a-3',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 236, py: 82, rx: 46, ry: 22, rot: -16 },
                { type: 'ellipse', px: 66, py: 194, rx: 36, ry: 20 }
              ],
              note: {
                x: 8,
                y: 224,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đại thực bào ứ đọng sắc tố mêlanin:</strong> tập trung thành đám mảng màu nâu đậm trong mô đệm giữa các đám tế bào ung thư'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 30, toPy: 194, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4B · Thoái hóa bọc nhỏ, xếp hàng rào & mô đệm sợi niêm co rút',
          time: '04:08 – 04:32',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_04.jpg',
          imgY: 72,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô đệm sợi niêm do mô u tạo ra dễ bị co rút khi xử lý bệnh phẩm, tạo khe sáng tách đám tế bào ung thư khỏi mô đệm'
          },
          annotations: [
            {
              id: '14-4b-1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 106, py: 278, r: 16 },
                { type: 'circle', px: 70, py: 321, r: 15 }
              ],
              note: {
                x: 8,
                y: 280,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thoái hóa bọc với nhiều bọc nhỏ:</strong> các khoang sáng nhỏ nằm rải rác trong đám tế bào đáy ung thư xâm nhập'
              },
              leaders: [
                { fromX: 158, fromY: 332, toPx: 90, toPy: 278, curve: -10 },
                { fromX: 158, fromY: 360, toPx: 55, toPy: 321, curve: 10 }
              ]
            },
            {
              id: '14-4b-2',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 368, py: 322, rx: 22, ry: 28, rot: 22 }],
              note: {
                x: 260,
                y: 448,
                w: 320,
                badge: 'MT2',
                html: '<strong>Hiện tượng xếp hàng rào:</strong> các tế bào u ngoại vi sắp xếp đều đặn song song nhau dọc rìa đám ung thư'
              },
              leaders: [{ fromX: 420, fromY: 448, toPx: 368, toPy: 350, curve: -10 }]
            },
            {
              id: '14-4b-3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 438, py: 298, rx: 18, ry: 34, rot: -26 }],
              note: {
                x: 822,
                y: 286,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô đệm sợi niêm:</strong> do mô u tạo thành bao quanh đám ung thư, dễ co rút khi làm tiêu bản tạo khoảng sáng tách khỏi đám u'
              },
              leaders: [{ fromX: 822, fromY: 342, toPx: 456, toPy: 298, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Hiện tượng xếp hàng rào, Thoái hóa bọc lớn & Phần phụ da bình thường',
      subHeading: 'Mục tiêu 1, 2, 3, 4 & 5 · (04:33 – 06:12)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Đám tế bào đáy ung thư lớn có bọc hoại tử rộng, xếp hàng rào & sắc tố mêlanin',
          time: '04:33 – 05:12',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_05.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường hội tụ đầy đủ 4 dấu hiệu chẩn đoán: đám tế bào đáy lớn, xếp hàng rào, bọc hoại tử trung tâm và sắc tố melanin'
          },
          annotations: [
            {
              id: '14-5a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 492, py: 180, rx: 140, ry: 174, dashed: true }],
              note: {
                x: 8,
                y: 82,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào đáy ung thư kích thước lớn:</strong> xâm nhập mô đệm, chiếm gần một nửa bên phải quang trường'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 356, toPy: 128, curve: -12 }]
            },
            {
              id: '14-5b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 378, py: 140, r: 16 },
                { type: 'circle', px: 572, py: 134, r: 16 }
              ],
              note: {
                x: 8,
                y: 234,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đám sắc tố mêlanin màu nâu đậm:</strong> do các hắc tố bào bị kéo xuống cùng tế bào u sản xuất, nằm dọc rìa ổ u và quanh lòng bọc'
              },
              leaders: [{ fromX: 158, fromY: 274, toPx: 362, toPy: 146, curve: 16 }]
            },
            {
              id: '14-5c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 506, py: 132, rx: 72, ry: 82 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thoái hóa bọc lớn:</strong> tế bào u hoại tử tách rời nhau tạo thành một ổ khoang rộng nằm ngay giữa đám tế bào ung thư'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 578, toPy: 132, curve: -10 }]
            },
            {
              id: '14-5d',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 516, py: 282, rx: 32, ry: 14, rot: -26 },
                { type: 'ellipse', px: 584, py: 254, rx: 34, ry: 12, rot: -46 }
              ],
              note: {
                x: 822,
                y: 234,
                w: 150,
                badge: 'MT2',
                html: '<strong>Xếp hàng rào &amp; khe sáng tách mô đệm:</strong> tế bào u ngoại vi xếp song song bắt chước lớp đáy bình thường, sát bên là khoảng sáng tách khỏi mô đệm'
              },
              leaders: [
                { fromX: 822, fromY: 294, toPx: 544, toPy: 288, curve: 14 },
                { fromX: 822, fromY: 268, toPx: 606, toPy: 240, curve: -10 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Độ phóng đại lớn nhất: Xếp hàng rào, sắc tố mêlanin & phần phụ da bình thường',
          time: '05:13 – 06:12',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_14/Bai14_Clean_06.jpg',
          imgY: 72,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: đối chiếu hàng rào đều đặn ở ngoại vi với các tế bào xếp lộn xộn ở trung tâm đám u cùng nang lông, tuyến bã kế cận'
          },
          annotations: [
            {
              id: '14-6a',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 114, py: 176, r: 16 },
                { type: 'circle', px: 188, py: 144, r: 16 },
                { type: 'ellipse', px: 82, py: 264, rx: 56, ry: 60, dashed: true }
              ],
              note: {
                x: 8,
                y: 150,
                w: 150,
                badge: 'MT4',
                html: '<strong>Sắc tố mêlanin &amp; bọc thoái hóa:</strong> một phần khoang bọc thoái hóa bên trái chứa các đám sắc tố melanin nâu đậm trong lòng bọc và xen giữa tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 196, toPx: 172, toPy: 144, curve: -12 },
                { fromX: 158, fromY: 224, toPx: 98, toPy: 176, curve: 10 }
              ]
            },
            {
              id: '14-6b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 472, py: 82, rx: 94, ry: 54, dashed: true }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào đáy ung thư trong lòng đám u:</strong> sắp xếp lộn xộn không theo trật tự, nhân hình bầu dục bắt màu tím đậm, ít bào tương, giống tế bào lớp đáy'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 566, toPy: 82, curve: -10 }]
            },
            {
              id: '14-6c',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 445, py: 180, rx: 48, ry: 16, rot: -6 },
                { type: 'ellipse', px: 316, py: 222, rx: 14, ry: 26, rot: -10 }
              ],
              note: {
                x: 822,
                y: 218,
                w: 150,
                badge: 'MT2',
                html: '<strong>Hiện tượng xếp hàng rào điển hình:</strong> các tế bào u ngoại vi của cả hai đám ung thư xếp song song thẳng hàng dọc bờ ngoài'
              },
              leaders: [{ fromX: 822, fromY: 260, toPx: 492, toPy: 180, curve: -12 }]
            },
            {
              id: '14-6d',
              mt: 'mt5',
              color: '#15803d',
              shapes: [
                { type: 'ellipse', px: 530, py: 294, rx: 44, ry: 34, rot: -20 },
                { type: 'ellipse', px: 486, py: 334, rx: 26, ry: 16, rot: -10 }
              ],
              note: {
                x: 340,
                y: 448,
                w: 380,
                badge: 'MT5',
                html: '<strong>Phần phụ da &amp; biểu bì bình thường (góc dưới phải):</strong> vài <strong>nang lông bình thường</strong>, một <strong>tuyến bã nhỏ</strong> sáng màu đi kèm nang lông và một phần biểu bì bình thường'
              },
              leaders: [
                { fromX: 550, fromY: 448, toPx: 530, toPy: 328, curve: 10 },
                { fromX: 495, fromY: 448, toPx: 486, toPy: 350, curve: -8 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tế bào đáy của da (05:50 – 06:12)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Đám tế bào đáy ung thư xâm nhập:</strong> các tế bào u giống tế bào lớp đáy (nhân bầu dục đậm màu, ít bào tương) phát sinh từ lớp đáy biểu bì xâm nhập xuống mô đệm sợi niêm, thường có khoảng sáng tách mô đệm.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">2. Hiện tượng xếp hàng rào:</strong> các tế bào u ở ngoại vi đám ung thư xếp song song đều đặn bắt chước lớp đáy, trong khi tế bào ở trung tâm sắp xếp lộn xộn.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Thoái hóa bọc &amp; Sắc tố mêlanin:</strong> tế bào u hoại tử tạo bọc thoái hóa (từ nhiều bọc nhỏ kết hợp thành bọc lớn), kèm sắc tố melanin màu nâu đậm trong đám u, trong lòng bọc và trong đại thực bào mô đệm.'
      },
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">4. Phần phụ da bình thường:</strong> nhận diện biểu bì lát tầng sừng hóa, nang lông và tuyến bã bình thường kế cận giúp xác định bệnh phẩm da vùng mặt.'
      }
    ]
  }
};
