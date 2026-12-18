// Bài 24: U mỡ nướu răng — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '24',
  title: 'U mỡ nướu răng',
  subtitle: 'U phần mềm lành tính biệt hóa theo hướng tế bào mỡ trưởng thành (Lipoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>U mỡ</strong> là loại u phần mềm lành tính thường gặp nhất bên ngoài hốc miệng nhưng ít gặp trong hốc miệng (chủ yếu ở niêm mạc miệng, lưỡi, sàn miệng); <strong>u mỡ ở nướu răng rất hiếm gặp</strong>, thường ở bệnh nhân trên 40 tuổi và không gây triệu chứng lâm sàng. U xuất phát từ tế bào gốc trung mô biệt hóa theo hướng tế bào mỡ trưởng thành, nằm ngay trong mô đệm niêm mạc nướu răng, có giới hạn rõ và vỏ bao sợi mỏng bao quanh.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào u giống tế bào mỡ trưởng thành', color: '#1d4ed8', text: 'Các tế bào u có hình dạng giống tế bào mỡ trưởng thành.' },
    { key: 'mt2', label: 'MT2 Vách sợi (nguyên bào sợi & collagen)', color: '#b45309', text: 'Các vách sợi có nguyên bào sợi và sợi collagen.' },
    { key: 'mt3', label: 'MT3 Vỏ bao sợi mỏng', color: '#0f766e', text: 'Vỏ bao sợi mỏng.' },
    { key: 'mt4', label: 'MT4 Biểu mô lát tầng cận sừng hóa', color: '#881337', text: 'Biểu mô lát tầng kiểu cận sừng hóa của niêm mạc nướu răng.' }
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
          title: 'Hình 1 · Lâm sàng & Đại thể u mỡ nướu răng',
          time: '00:25 – 00:46',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_01.jpg',
          cropTop: 55,
          cropH: 268,
          imgY: 66,
          stageH: 390,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng & đại thể: khối cục màu vàng, không cuống ở nướu hàm dưới (< 1 cm), giới hạn rõ, có vỏ bao, mật độ mềm đồng nhất'
          },
          annotations: [
            {
              id: '24-1a',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 228, py: 192, rx: 34, ry: 38, rot: -15 }],
              note: {
                x: 8,
                y: 125,
                w: 150,
                html: '<strong>U mỡ nướu răng hàm dưới:</strong> dạng cục màu vàng, không cuống, kích thước &lt; 1 cm, bề mặt trơn láng nổi rõ mạch máu nông'
              },
              leaders: [{ fromX: 158, fromY: 168, toPx: 194, toPy: 192, curve: -12 }]
            },
            {
              id: '24-1b',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 513, py: 196, rx: 95, ry: 106 }],
              note: {
                x: 822,
                y: 125,
                w: 150,
                html: '<strong>Bệnh phẩm đại thể:</strong> khối u giới hạn rõ, có vỏ bao mỏng, mật độ mềm, đồng nhất, màu vàng giống mô mỡ'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 608, toPy: 196, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh khối u mỡ ở độ phóng đại nhỏ nhất',
          time: '01:13 – 01:34',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_02.jpg',
          imgY: 72,
          stageH: 525,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: thấy trọn khối u giống mô mỡ bình thường nhưng có giới hạn rõ, vỏ bao sợi mỏng và phủ bởi biểu mô nướu'
          },
          annotations: [
            {
              id: '24-2a',
              mt: 'mt4',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 198, py: 92, rx: 34, ry: 12, rot: -48 }],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT4',
                html: '<strong>Biểu mô lát tầng của niêm mạc nướu răng</strong> phủ dọc theo mặt ngoài khối u'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 174, toPy: 102, curve: -12 }]
            },
            {
              id: '24-2b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 300, py: 28, rx: 32, ry: 10, rot: -12 },
                { type: 'ellipse', px: 196, py: 314, rx: 28, ry: 10, rot: 26 },
                { type: 'ellipse', px: 324, py: 340, rx: 30, ry: 10, rot: -6 }
              ],
              note: {
                x: 220,
                y: 448,
                w: 500,
                badge: 'MT3',
                html: '<strong>Vỏ bao sợi mỏng bao quanh khối u</strong> tạo giới hạn rõ (phân biệt rõ với mô đệm niêm mạc ở độ phóng đại lớn hơn)'
              },
              leaders: [
                { fromX: 360, fromY: 448, toPx: 196, toPy: 326, curve: -14 },
                { fromX: 500, fromY: 448, toPx: 324, toPy: 350, curve: 12 }
              ]
            },
            {
              id: '24-2c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 358, py: 185, rx: 118, ry: 95, dashed: true }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Toàn bộ khối mô u mỡ:</strong> cấu trúc giống mô mỡ trưởng thành, chia thành nhiều tiểu thùy có giới hạn rõ'
              },
              leaders: [{ fromX: 822, fromY: 215, toPx: 476, toPy: 185, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Biểu mô nướu răng, mô đệm niêm mạc & vỏ bao sợi mỏng',
      subHeading: 'Mục tiêu 1, 2, 3 & 4 · (01:35 – 02:14)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Biểu mô lát tầng cận sừng hóa bị đẩy phẳng, xóa mất mào biểu mô',
          time: '01:35 – 01:56',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_04.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'U phát triển ngay trong mô đệm niêm mạc nướu răng, đẩy lớp biểu mô lên cao làm xóa mất các mào biểu mô bình thường'
          },
          annotations: [
            {
              id: '24-3a',
              mt: 'mt4',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 102, py: 90, rx: 46, ry: 13, rot: -34 }],
              note: {
                x: 8,
                y: 90,
                w: 150,
                badge: 'MT4',
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa</strong> của niêm mạc nướu răng phủ lên bề mặt u'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 68, toPy: 108, curve: -12 }]
            },
            {
              id: '24-3b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 190, py: 245, rx: 72, ry: 55, dashed: true }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô u mỡ bên dưới</strong> phát triển trong mô đệm niêm mạc, chèn ép và đẩy lớp biểu mô lên cao'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 118, toPy: 245, curve: 12 }]
            },
            {
              id: '24-3c',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 422, py: 274, rx: 32, ry: 14, rot: -34 },
                { type: 'ellipse', px: 546, py: 186, rx: 34, ry: 14, rot: -34 }
              ],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT4',
                html: '<strong>Phóng đại biểu mô nướu:</strong> ranh giới đáy biểu mô bị ép phẳng, <strong>xóa mất các cấu trúc mào biểu mô</strong> vốn đi sâu xuống mô đệm'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 575, toPy: 176, curve: -14 },
                { fromX: 822, fromY: 236, toPx: 448, toPy: 266, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Mô đệm niêm mạc, vỏ bao sợi mỏng & tiểu thùy mô u mỡ',
          time: '01:57 – 02:14',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_03.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Từ ngoài vào trong: biểu mô lát tầng → mô đệm niêm mạc → vỏ bao sợi mỏng → mô u mỡ xếp tiểu thùy ngăn cách bởi vách sợi mỏng'
          },
          annotations: [
            {
              id: '24-4a',
              mt: 'mt4',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 64, py: 138, rx: 28, ry: 11, rot: -44 },
                { type: 'ellipse', px: 232, py: 44, rx: 32, ry: 10, rot: -18 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm của niêm mạc</strong> nằm ngay bên dưới lớp biểu mô lát tầng của nướu răng'
              },
              leaders: [
                { fromX: 158, fromY: 122, toPx: 44, toPy: 146, curve: 10 },
                { fromX: 158, fromY: 104, toPx: 200, toPy: 48, curve: -22 }
              ]
            },
            {
              id: '24-4b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 304, py: 34, rx: 34, ry: 10, rot: -12 },
                { type: 'ellipse', px: 44, py: 164, rx: 24, ry: 10, rot: -45 }
              ],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vỏ bao sợi mỏng của khối u</strong> bao bọc bên ngoài, ngăn cách khối u mỡ với mô đệm niêm mạc'
              },
              leaders: [{ fromX: 822, fromY: 108, toPx: 338, toPy: 34, curve: -18 }]
            },
            {
              id: '24-4c',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 224, py: 192, rx: 20, ry: 12, rot: -20 },
                { type: 'ellipse', px: 278, py: 278, rx: 20, ry: 12, rot: -35 },
                { type: 'ellipse', px: 306, py: 118, rx: 22, ry: 11, rot: -25 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các vách sợi mỏng</strong> chạy len giữa mô u, ngăn cách các tế bào mỡ thành từng tiểu thùy'
              },
              leaders: [
                { fromX: 158, fromY: 268, toPx: 206, toPy: 196, curve: -14 },
                { fromX: 158, fromY: 295, toPx: 260, toPy: 278, curve: 12 }
              ]
            },
            {
              id: '24-4d',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 382, py: 244, rx: 74, ry: 56, dashed: true }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô u mỡ:</strong> tập hợp các tế bào u giống tế bào mỡ trưởng thành sắp xếp thành từng tiểu thùy'
              },
              leaders: [{ fromX: 822, fromY: 280, toPx: 456, toPy: 244, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Phân biệt vỏ bao sợi mỏng với mô đệm niêm mạc nướu răng',
      subHeading: 'Mục tiêu 2, 3 & 4 · (02:15 – 03:04)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Biểu mô lát tầng cận sừng hóa & mào biểu mô thu ngắn',
          time: '02:15 – 02:28',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_05.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn hơn: quan sát lớp biểu mô lát tầng cận sừng hóa của niêm mạc nướu răng với các mào biểu mô trở nên ngắn và nhỏ'
          },
          annotations: [
            {
              id: '24-5a-1',
              mt: 'mt4',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 526, py: 94, rx: 56, ry: 22, rot: 44 }],
              note: {
                x: 822,
                y: 88,
                w: 150,
                badge: 'MT4',
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa</strong> của niêm mạc nướu răng (các tế bào lớp bề mặt dẹt còn giữ nhân)'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 566, toPy: 98, curve: -12 }]
            },
            {
              id: '24-5a-2',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [{ type: 'circle', px: 444, py: 174, r: 22 }],
              note: {
                x: 822,
                y: 238,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mào biểu mô ngắn và nhỏ:</strong> bị ép thu ngắn đáng kể do khối u mỡ phát triển ở mô đệm bên dưới'
              },
              leaders: [{ fromX: 822, fromY: 274, toPx: 466, toPy: 178, curve: 18 }]
            },
            {
              id: '24-5a-3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 150, py: 235, rx: 88, ry: 68, dashed: true }],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tiểu thùy mô u mỡ</strong> gồm các tế bào mỡ trưởng thành nằm bên dưới lớp vỏ bao sợi mỏng'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 62, toPy: 235, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Phân biệt mô đệm niêm mạc giàu collagen với vỏ bao sợi mỏng của u',
          time: '02:29 – 03:04',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_05.jpg',
          imgY: 72,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nướu răng bình thường không có lớp dưới niêm mạc; phân biệt vỏ bao sợi mỏng với mô đệm nhờ dải sợi collagen dài xếp song song'
          },
          annotations: [
            {
              id: '24-5b-1',
              mt: 'mt4',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 329, py: 111, rx: 52, ry: 22, rot: -44 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm niêm mạc giàu sợi collagen</strong> (giữ niêm mạc nướu gắn chặt vào xương hàm bên dưới; không có lớp dưới niêm mạc)'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 366, toPy: 86, curve: -18 }]
            },
            {
              id: '24-5b-2',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 364, py: 134, r: 16 },
                { type: 'circle', px: 356, py: 222, r: 16 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mạch máu và mạch bạch huyết</strong> hiện diện phong phú trong lớp mô đệm niêm mạc'
              },
              leaders: [
                { fromX: 822, fromY: 265, toPx: 380, toPy: 136, curve: -20 },
                { fromX: 822, fromY: 288, toPx: 372, toPy: 224, curve: 14 }
              ]
            },
            {
              id: '24-5b-3',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 196, py: 124, rx: 64, ry: 17, rot: 43 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vỏ bao sợi mỏng của khối u:</strong> các dải sợi collagen dài hơn, <strong>xếp song song nhau</strong> chạy vòng quanh khối u'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 152, toPy: 96, curve: -12 }]
            },
            {
              id: '24-5b-4',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 112, py: 292, rx: 28, ry: 12, rot: 68 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vách sợi mỏng ngăn cách các tiểu thùy</strong> tế bào mỡ trưởng thành trong mô u'
              },
              leaders: [{ fromX: 158, fromY: 292, toPx: 98, toPy: 292, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Hình thái tế bào u mỡ trưởng thành & vách sợi ở độ phóng đại lớn nhất',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (03:05 – 03:44)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Tế bào mỡ trưởng thành, mao mạch nhỏ & vách sợi có nguyên bào sợi',
          time: '03:05 – 03:44',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_24/Bai24_Clean_06.jpg',
          imgY: 76,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: tế bào mỡ trưởng thành đồng đều có không bào mỡ lớn đẩy nhân dẹt ra sát màng, mao mạch nhỏ & vách sợi collagen'
          },
          annotations: [
            {
              id: '24-6a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 141, py: 248, r: 16 },
                { type: 'ellipse', px: 148, py: 162, rx: 32, ry: 58, rot: 12, dashed: true }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vách mô liên kết mỏng ngăn cách tiểu thùy:</strong> chứa nhiều <strong>sợi collagen</strong> bắt màu hồng và các <strong>nguyên bào sợi</strong> nhân hình thoi dẹt'
              },
              leaders: [
                { fromX: 158, fromY: 196, toPx: 116, toPy: 162, curve: -12 },
                { fromX: 158, fromY: 232, toPx: 125, toPy: 248, curve: 12 }
              ]
            },
            {
              id: '24-6b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 422, py: 136, rx: 56, ry: 44, rot: 8 },
                { type: 'circle', px: 445, py: 251, r: 14 }
              ],
              note: {
                x: 822,
                y: 88,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u giống tế bào mỡ trưởng thành:</strong> kích thước đồng đều, một <strong>không bào mỡ lớn</strong> choáng bào tương đẩy <strong>nhân dẹt lệch sát màng bào tương</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 136, toPx: 478, toPy: 136, curve: -12 },
                { fromX: 822, fromY: 185, toPx: 459, toPy: 251, curve: 16 }
              ]
            },
            {
              id: '24-6c',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 318, py: 282, rx: 28, ry: 14, rot: -12 }],
              note: {
                x: 822,
                y: 245,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mao mạch nhỏ</strong> thành mỏng nằm xen giữa các tế bào mỡ trưởng thành'
              },
              leaders: [{ fromX: 822, fromY: 282, toPx: 346, toPy: 282, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U mỡ nướu răng (03:05 – 03:44)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Tế bào u giống tế bào mỡ trưởng thành:</strong> kích thước khá đồng đều, một không bào chứa mỡ lớn choáng chỗ bào tương đẩy nhân dẹt lệch sát màng bào tương, xếp thành các tiểu thùy có mao mạch nhỏ xen giữa.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Các vách sợi mỏng:</strong> ngăn cách các tiểu thùy mô u, cấu tạo từ nhiều sợi collagen bắt màu hồng và các nguyên bào sợi.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Vỏ bao sợi mỏng:</strong> bao xung quanh tạo giới hạn rõ, phân biệt với mô đệm niêm mạc giàu collagen nhờ các dải sợi collagen dài hơn và xếp song song nhau chạy vòng quanh khối u.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">4. Biểu mô lát tầng kiểu cận sừng hóa:</strong> phủ niêm mạc nướu răng; do u phát triển trong mô đệm đẩy lên cao nên các mào biểu mô trở nên ngắn nhỏ hoặc bị xóa phẳng.'
      }
    ]
  }
};
