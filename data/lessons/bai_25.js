// Bài 25: U lành mạch máu dạng hang ở lưỡi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '25',
  title: 'U lành mạch máu dạng hang ở lưỡi',
  subtitle: 'U trung mô lành tính gồm các khoang mạch máu giãn rộng thông nối (Cavernous Hemangioma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>U mạch máu</strong> là u trung mô lành tính thường gặp ở trẻ em, nhiều nhất ở da nhưng cũng gặp ở niêm mạc và nội tạng; vùng hốc miệng chiếm ~14% (thường ở môi, niêm mạc má và lưỡi). Dựa vào vi thể chia 2 loại: <em>dạng mao mạch</em> (khoang mạch nhỏ) và <strong>dạng hang</strong> (các khoang mạch lớn giãn rộng ngoằn ngoèo thông nối nhau). Do máu chảy chậm trong các khoang hang nên dễ hình thành <strong>cục huyết khối mới</strong> và <strong>cục huyết khối tổ chức hóa</strong> có chân đính vào thành mạch.',

  objectives: [
    { key: 'mt1', label: 'MT1 Khoang mạch máu giãn rộng', color: '#1d4ed8', text: 'Các khoang mạch máu giãn rộng.' },
    { key: 'mt2', label: 'MT2 Cục huyết khối mới hình thành', color: '#b45309', text: 'Cục huyết khối mới hình thành.' },
    { key: 'mt3', label: 'MT3 Cục huyết khối tổ chức hóa', color: '#881337', text: 'Cục huyết khối tổ chức hóa.' },
    { key: 'mt4', label: 'MT4 Cơ vân & Tuyến nước bọt phụ', color: '#0f766e', text: 'Bó cơ vân và tuyến nước bọt phụ tiết nhầy.' }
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
          title: 'Hình 1 · Lâm sàng u mạch máu dạng hang ở lưỡi',
          time: '00:46 – 00:58',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_01.jpg',
          imgY: 66,
          stageH: 452,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể lâm sàng: khối gồ trên bề mặt lưỡi, màu đỏ tím, mềm hơi xốp, giới hạn không rõ, kích thước có thể lên đến vài cm'
          },
          annotations: [
            {
              id: '25-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 264, py: 168, rx: 38, ry: 52, rot: 4 }],
              note: {
                x: 8,
                y: 145,
                w: 150,
                html: '<strong>U mạch máu dạng hang ở lưỡi:</strong> khối gồ lên bề mặt lưng lưỡi, màu đỏ tím, mật độ mềm, hơi xốp, giới hạn không rõ'
              },
              leaders: [{ fromX: 158, fromY: 192, toPx: 226, toPy: 168, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Toàn cảnh 2 mảnh mô lưỡi ở độ phóng đại nhỏ (cấu trúc mô lành)',
          time: '01:37 – 01:58',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_02.jpg',
          imgY: 72,
          stageH: 525,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hai mảnh mô sinh thiết từ 2 vị trí của u ở lưỡi: nhận diện biểu mô lát tầng bề mặt, lớp mô liên kết mỏng và khối cơ vân bên dưới'
          },
          annotations: [
            {
              id: '25-2a-1',
              mt: 'mt4',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 84, py: 76, rx: 32, ry: 9, rot: -10 },
                { type: 'ellipse', px: 356, py: 118, rx: 28, ry: 9, rot: -40 },
                { type: 'ellipse', px: 556, py: 82, rx: 32, ry: 9, rot: 28 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Lớp biểu mô lát tầng</strong> (cận sừng hóa hoặc không sừng hóa) phủ bề mặt cả hai mảnh mô lưỡi'
              },
              leaders: [{ fromX: 158, fromY: 115, toPx: 52, toPy: 76, curve: -14 }]
            },
            {
              id: '25-2a-2',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 86, py: 90, r: 12 },
                { type: 'circle', px: 217, py: 122, r: 12 },
                { type: 'circle', px: 562, py: 99, r: 12 }
              ],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Lớp mô liên kết mỏng</strong> (mô đệm niêm mạc) nằm ngay bên dưới biểu mô lát tầng'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 574, toPy: 99, curve: 12 }]
            },
            {
              id: '25-2a-3',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 70, py: 226, rx: 30, ry: 18, rot: 22 },
                { type: 'ellipse', px: 492, py: 232, rx: 38, ry: 32, rot: -14 }
              ],
              note: {
                x: 220,
                y: 448,
                w: 500,
                badge: 'MT4',
                html: '<strong>Khối cơ vân màu đỏ đậm</strong> của lưỡi nằm ở lớp sâu bên dưới biểu mô và mô đệm niêm mạc'
              },
              leaders: [
                { fromX: 340, fromY: 448, toPx: 76, toPy: 244, curve: -18 },
                { fromX: 590, fromY: 448, toPx: 492, toPy: 264, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Phân bố khoang mạch dạng hang & cục huyết khối trong lòng mạch',
      subHeading: 'Mục tiêu 1, 2 & 3 · (01:59 – 02:49)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2b · Phân bố các khoang mạch máu giãn rộng trên cả 2 mảnh mô',
          time: '01:59 – 02:11',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Các khoang mạch máu của u nằm ngay trong mô đệm dưới biểu mô lát tầng và lan sâu xuống khối cơ vân bên dưới'
          },
          annotations: [
            {
              id: '25-2b-1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 52, py: 114, rx: 24, ry: 20, rot: -20 },
                { type: 'ellipse', px: 162, py: 116, rx: 32, ry: 22, rot: 12 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoang mạch giãn rộng (mảnh trái):</strong> nằm ngay dưới biểu mô, trong lòng chứa nhiều hồng cầu và các cục huyết khối'
              },
              leaders: [
                { fromX: 158, fromY: 168, toPx: 28, toPy: 114, curve: -14 },
                { fromX: 158, fromY: 192, toPx: 132, toPy: 122, curve: 14 }
              ]
            },
            {
              id: '25-2b-2',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 494, py: 82, rx: 28, ry: 16, rot: -10 },
                { type: 'ellipse', px: 392, py: 180, rx: 22, ry: 30 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoang mạch giãn rộng (mảnh phải):</strong> lan từ lớp mô đệm nông xuống sâu trong khối cơ vân, chứa đầy hồng cầu và huyết khối'
              },
              leaders: [
                { fromX: 822, fromY: 165, toPx: 522, toPy: 82, curve: -16 },
                { fromX: 822, fromY: 200, toPx: 414, toPy: 180, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-3',
          title: 'Hình 3 · Các khoang mạch máu dạng hang thông nối & cục huyết khối lớn tổ chức hóa',
          time: '02:12 – 02:49',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_03.jpg',
          imgY: 72,
          stageH: 478,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: các khoang mạch giãn rộng thành hang hốc ngoằn ngoèo thông nối nhau, giữa các khoang là mô sợi và cơ vân'
          },
          annotations: [
            {
              id: '25-3a',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 222, py: 86, rx: 72, ry: 32, rot: -26 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Cục huyết khối lớn đã tổ chức hóa</strong> nằm trong khoang mạch phía trên, bên trong có nhiều lòng mạch nhỏ mới thành lập'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 158, toPy: 106, curve: -10 }]
            },
            {
              id: '25-3b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 176, py: 266, rx: 32, ry: 44, rot: 12 },
                { type: 'ellipse', px: 246, py: 248, rx: 32, ry: 54 },
                { type: 'ellipse', px: 478, py: 112, rx: 28, ry: 42, rot: -10 }
              ],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các cục huyết khối trong khoang mạch:</strong> hình thành do máu chảy chậm trong các khoang hang (nhiều cục đang tổ chức hóa)'
              },
              leaders: [
                { fromX: 158, fromY: 288, toPx: 144, toPy: 266, curve: -12 },
                { fromX: 158, fromY: 312, toPx: 214, toPy: 256, curve: 18 }
              ]
            },
            {
              id: '25-3c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 476, py: 42, rx: 52, ry: 22, rot: -12 },
                { type: 'ellipse', px: 364, py: 150, rx: 26, ry: 22, rot: -25 },
                { type: 'ellipse', px: 118, py: 206, rx: 28, ry: 32, rot: 18 }
              ],
              note: {
                x: 822,
                y: 100,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các khoang mạch máu giãn rộng dạng hang</strong> ngoằn ngoèo thông nối nhau, lòng chứa hồng cầu; xen giữa là mô sợi và cơ vân'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 526, toPy: 44, curve: -16 },
                { fromX: 822, fromY: 165, toPx: 390, toPy: 150, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chân bám huyết khối, bó cơ vân lưỡi & tuyến nước bọt phụ tiết nhầy',
      subHeading: 'Mục tiêu 3 & Mục tiêu 4 · (02:50 – 03:56)',
      figures: [
        {
          id: 'fig-4',
          title: 'Hình 4 · Chân bám cục huyết khối tổ chức hóa & bó cơ vân lưỡi đan vuông góc',
          time: '02:50 – 03:18',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_04.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cục huyết khối đang tổ chức hóa có chân đính vào thành mạch; các khoang mạch nằm sát các bó cơ vân lưỡi chạy đan vuông góc nhau'
          },
          annotations: [
            {
              id: '25-4a',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 186, py: 218, r: 22 },
                { type: 'circle', px: 472, py: 78, r: 22 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Chân đính vào thành mạch</strong> của hai cục huyết khối đang tổ chức hóa (vị trí gắn cố định vào thành khoang mạch)'
              },
              leaders: [
                { fromX: 158, fromY: 138, toPx: 164, toPy: 214, curve: 14 },
                { fromX: 158, fromY: 106, toPx: 450, toPy: 78, curve: -32 }
              ]
            },
            {
              id: '25-4b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 95, py: 295, rx: 34, ry: 22, rot: 25 },
                { type: 'ellipse', px: 424, py: 200, rx: 26, ry: 16 }
              ],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT4',
                html: '<strong>Các bó cơ vân lưỡi</strong> nằm sát cạnh và len giữa các khoang mạch máu dạng hang'
              },
              leaders: [{ fromX: 158, fromY: 295, toPx: 64, toPy: 295, curve: 10 }]
            },
            {
              id: '25-4c',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 454, py: 290, rx: 46, ry: 18, rot: -52 },
                { type: 'ellipse', px: 548, py: 292, rx: 58, ry: 44 }
              ],
              note: {
                x: 822,
                y: 220,
                w: 150,
                badge: 'MT4',
                html: '<strong>Phóng đại cơ vân lưỡi đan vuông góc:</strong> bó cắt dọc gồm các dải sợi cơ chạy dài và bó cắt ngang gồm những sợi cơ hình tròn nằm cạnh nhau'
              },
              leaders: [
                { fromX: 822, fromY: 278, toPx: 606, toPy: 292, curve: 12 },
                { fromX: 822, fromY: 250, toPx: 478, toPy: 258, curve: -18 }
              ]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Mảnh mô còn lại: huyết khối tổ chức hóa, bó cơ vân & tuyến nước bọt phụ',
          time: '03:19 – 03:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_05.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô liên kết tiến vào cục huyết khối từ chân gắn thành mạch tạo vùng màu tím; sâu trong khối cơ vân có các nang tuyến nước bọt phụ tiết nhầy'
          },
          annotations: [
            {
              id: '25-5a',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 382, py: 152, rx: 56, ry: 34, rot: -10, dashed: true },
                { type: 'circle', px: 335, py: 140, r: 16 },
                { type: 'circle', px: 342, py: 272, r: 16 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT3',
                html: '<strong>Cục huyết khối tổ chức hóa &amp; chân gắn thành mạch:</strong> mô liên kết tiến từ chân bám vào trong cục huyết khối tạo vùng bắt màu tím'
              },
              leaders: [
                { fromX: 822, fromY: 162, toPx: 438, toPy: 152, curve: -12 },
                { fromX: 822, fromY: 208, toPx: 358, toPy: 272, curve: 18 }
              ]
            },
            {
              id: '25-5b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 164, py: 150, rx: 14, ry: 30, rot: -8 },
                { type: 'ellipse', px: 222, py: 254, rx: 16, ry: 26, rot: 8 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Các bó cơ vân của lưỡi</strong> nằm chen giữa các khoang mạch máu giãn rộng'
              },
              leaders: [
                { fromX: 158, fromY: 122, toPx: 150, toPy: 150, curve: 10 },
                { fromX: 158, fromY: 112, toPx: 222, toPy: 228, curve: -40 }
              ]
            },
            {
              id: '25-5c',
              mt: 'mt4',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 147, py: 231, rx: 34, ry: 38 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT4',
                html: '<strong>Các nang tuyến nước bọt phụ tiết nhầy</strong> (bào tương sáng ánh tím nhạt) nằm sâu trong khối cơ vân lưỡi'
              },
              leaders: [{ fromX: 158, fromY: 282, toPx: 113, toPy: 231, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Thành khoang mạch dạng hang & Phân biệt huyết khối mới — tổ chức hóa',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:57 – 05:02)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Khoang mạch dạng hang lót tế bào nội mô dẹt & chứa đầy hồng cầu',
          time: '03:57 – 04:15',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_06.jpg',
          imgY: 76,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn: khoang mạch dạng hang thông nối nhau được lót bởi một lớp tế bào nội mô dẹt, lòng chứa nhiều hồng cầu'
          },
          annotations: [
            {
              id: '25-6a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 162, py: 264, r: 14 },
                { type: 'circle', px: 218, py: 264, r: 14 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Một lớp tế bào nội mô dẹt</strong> lót đều dọc mặt trong thành các khoang mạch máu giãn rộng dạng hang'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 152, toPy: 254, curve: 14 },
                { fromX: 158, fromY: 150, toPx: 216, toPy: 250, curve: -18 }
              ]
            },
            {
              id: '25-6b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 184, py: 294, rx: 16, ry: 22, rot: -15 }],
              note: {
                x: 8,
                y: 265,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô liên kết chen vài sợi cơ vân</strong> (bắt màu hồng đậm) nằm trong vách ngăn giữa các khoang mạch'
              },
              leaders: [{ fromX: 158, fromY: 315, toPx: 168, toPy: 298, curve: 10 }]
            },
            {
              id: '25-6c',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 365, py: 188, rx: 94, ry: 56, rot: -12, dashed: true }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lòng khoang mạch dạng hang thông nối nhau</strong> giãn rộng, chứa rất nhiều hồng cầu'
              },
              leaders: [{ fromX: 822, fromY: 198, toPx: 458, toPy: 182, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · So sánh cục huyết khối mới hình thành và cục huyết khối tổ chức hóa',
          time: '04:16 – 05:02',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_07.jpg',
          imgY: 76,
          stageH: 492,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'So sánh trực tiếp 2 giai đoạn huyết khối trong hai khoang mạch kề nhau: mới hình thành (trên) và đã tổ chức hóa (dưới)'
          },
          annotations: [
            {
              id: '25-7a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 392, py: 172, rx: 146, ry: 72, rot: 4 }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cục huyết khối mới hình thành:</strong> khối màu hồng và đỏ xen kẽ lơ lửng (hồng cầu, bạch cầu, tiểu cầu lèn chặt trong lưới fibrin; chưa có mô liên kết; lát cắt không qua chân bám)'
              },
              leaders: [{ fromX: 822, fromY: 156, toPx: 538, toPy: 172, curve: -12 }]
            },
            {
              id: '25-7b',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 406, py: 322, rx: 122, ry: 34 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                badge: 'MT3',
                html: '<strong>Cục huyết khối đã tổ chức hóa:</strong> hình thành nhiều mạch máu nhỏ tân sinh cùng các đốm nâu đậm là <strong>đại thực bào ứ đọng hemosiderin</strong>'
              },
              leaders: [{ fromX: 822, fromY: 315, toPx: 528, toPy: 322, curve: 14 }]
            },
            {
              id: '25-7c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 194, py: 172, rx: 28, ry: 54, dashed: true }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoang mạch máu giãn rộng</strong> bị cục huyết khối choán phần lớn lòng mạch'
              },
              leaders: [{ fromX: 158, fromY: 196, toPx: 166, toPy: 172, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Cấu tạo vi thể cục huyết khối tổ chức hóa ở độ phóng đại lớn nhất',
      subHeading: 'Mục tiêu 3 · (05:03 – 05:54)',
      figures: [
        {
          id: 'fig-8',
          title: 'Hình 8 · Cục huyết khối tổ chức hóa với mạch máu tân sinh trên nền collagen hồng',
          time: '05:03 – 05:13',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_08.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình cục huyết khối tổ chức hóa: thấy các mạch máu tân sinh nhỏ nằm trên nền mô liên kết có sợi collagen màu hồng'
          },
          annotations: [
            {
              id: '25-8a',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 405, py: 245, rx: 86, ry: 62, rot: -18 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Cục huyết khối tổ chức hóa:</strong> xuất hiện nhiều <strong>mạch máu tân sinh nhỏ</strong> nằm trên nền mô liên kết chứa sợi collagen màu hồng'
              },
              leaders: [{ fromX: 822, fromY: 248, toPx: 486, toPy: 258, curve: 12 }]
            },
            {
              id: '25-8b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 192, py: 288, rx: 64, ry: 22, rot: 26, dashed: true }],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lòng khoang mạch máu dạng hang</strong> còn lại bao quanh khối huyết khối tổ chức hóa, chứa hồng cầu và dịch hồng'
              },
              leaders: [{ fromX: 158, fromY: 235, toPx: 140, toPy: 274, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Chi tiết cục huyết khối tổ chức hóa: mạch tân sinh, mô sợi & hemosiderin',
          time: '05:14 – 05:54',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_25/Bai25_Clean_09.jpg',
          imgY: 76,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất trong cục huyết khối tổ chức hóa: mạch máu tân sinh nội mô phồng to, mô sợi collagen & đại thực bào hemosiderin'
          },
          annotations: [
            {
              id: '25-9a',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 248, py: 86, rx: 38, ry: 42, rot: 10 },
                { type: 'circle', px: 316, py: 196, r: 24 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đại thực bào ứ đọng hemosiderin:</strong> chứa nhiều hạt sắc tố màu nâu đậm do thực bào các hồng cầu vỡ trong cục huyết khối'
              },
              leaders: [
                { fromX: 158, fromY: 152, toPx: 210, toPy: 86, curve: -14 },
                { fromX: 158, fromY: 186, toPx: 292, toPy: 196, curve: 14 }
              ]
            },
            {
              id: '25-9b',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 454, py: 155, r: 28 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mạch máu tân sinh</strong> trong mô liên kết của cục huyết khối tổ chức hóa, lót bởi các <strong>tế bào nội mô phồng to</strong>'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 482, toPy: 150, curve: -12 }]
            },
            {
              id: '25-9c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 554, py: 196, rx: 32, ry: 68, rot: -6 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi</strong> gồm nhiều <strong>sợi collagen</strong> bắt màu hồng đậm và các <strong>nguyên bào sợi</strong> tăng sinh thay thế huyết khối'
              },
              leaders: [{ fromX: 822, fromY: 278, toPx: 586, toPy: 205, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U lành mạch máu dạng hang ở lưỡi (05:14 – 05:54)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Các khoang mạch máu giãn rộng dạng hang:</strong> ngoằn ngoèo thông nối nhau trong mô đệm dưới biểu mô và len sâu giữa các bó cơ vân lưỡi, lót bởi một lớp tế bào nội mô dẹt, lòng chứa nhiều hồng cầu.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Cục huyết khối mới hình thành:</strong> khối màu hồng và đỏ xen kẽ gồm hồng cầu, bạch cầu, tiểu cầu lèn chặt trong lưới sợi fibrin, chưa có mô liên kết tiến vào.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Cục huyết khối tổ chức hóa:</strong> có chân đính vào thành mạch nơi mô liên kết (sợi collagen, nguyên bào sợi) tiến vào, kèm nhiều mạch máu tân sinh nội mô phồng to và đại thực bào ứ đọng hemosiderin màu nâu đậm.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Mô lưỡi bình thường kế cận:</strong> phủ bề mặt bởi biểu mô lát tầng, bên dưới là các bó cơ vân chạy đan vuông góc nhau (cắt dọc và cắt ngang) cùng các nang tuyến nước bọt phụ tiết nhầy.'
      }
    ]
  }
};
