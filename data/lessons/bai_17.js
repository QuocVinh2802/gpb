// Bài 17: Bọc nhầy do thoát dịch — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '17',
  title: 'Bọc nhầy do thoát dịch',
  subtitle: 'Tổn thương giả u dạng bọc chứa chất nhầy của tuyến nước bọt phụ (Mucus Extravasation Mucocele)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Bọc nhầy</strong> là tổn thương giả u thường gặp nhất của tuyến nước bọt, gồm 2 loại: bọc nhầy do ứ đọng (thường do sỏi tắc ống dẫn, ít gặp hơn, hay ở người lớn tuổi) và <strong>bọc nhầy do thoát dịch</strong> (thường gặp nhất). Cơ chế do <strong>chấn thương tại chỗ</strong> (thường do cắn phải) làm vỡ các túi tuyến nước bọt phụ khiến chất nhầy tràn vào mô liên kết, kích thích phản ứng viêm tạo vách mô sợi (<strong>không có biểu mô lót</strong>). Thường gặp ở người trẻ (<strong>&lt; 20 tuổi</strong>), ~<strong>80% ở môi dưới</strong>; dạng khối sưng hình vòm, mềm, phập phồng, không đau, kích thước vài mm đến gần 1 cm.',

  objectives: [
    { key: 'mt1', label: 'MT1 Bọc chất nhầy mô đệm', color: '#1d4ed8', text: 'Bọc chứa chất nhầy trong mô đệm niêm mạc hốc miệng.' },
    { key: 'mt2', label: 'MT2 Đại thực bào ăn chất nhầy', color: '#db2777', text: 'Đại thực bào ăn chất nhầy.' },
    { key: 'mt3', label: 'MT3 Vách bọc thấm nhập viêm', color: '#b45309', text: 'Vách bọc thấm nhập limphô bào, tương bào, đại thực bào.' },
    { key: 'mt4', label: 'MT4 Mô tuyến nước bọt phụ', color: '#0f766e', text: 'Mô tuyến nước bọt phụ.' }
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
          title: 'Hình 1 · Lâm sàng bọc nhầy do thoát dịch ở các vị trí & diễn tiến',
          time: '00:57 – 02:09',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_01.jpg',
          imgY: 70,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: bọc nằm nông trong suốt (môi dưới, khẩu cái), bọc nằm sâu đục hơn (bụng lưỡi), bọc sàn miệng màu xanh (bọc nhái); có thể thủng rỉ dịch hoặc tự vỡ'
          },
          annotations: [
            {
              id: '17-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 132, py: 124, rx: 32, ry: 40, rot: -18 },
                { type: 'ellipse', px: 362, py: 82, rx: 38, ry: 30 }
              ],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Môi dưới (~80%) &amp; Bụng lưỡi:</strong> bọc môi dưới (trên trái) nằm nông, dạng vòm trong suốt; bọc bụng lưỡi (trên giữa) nằm sâu nên đục hơn'
              },
              leaders: [
                { fromX: 158, fromY: 118, toPx: 100, toPy: 124, curve: -10 },
                { fromX: 158, fromY: 92, toPx: 324, toPy: 82, curve: -18 }
              ]
            },
            {
              id: '17-1b',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 86, py: 278, r: 15 },
                { type: 'ellipse', px: 342, py: 276, rx: 38, ry: 38 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                html: '<strong>Khẩu cái &amp; Sàn miệng (bọc nhái):</strong> bọc khẩu cái (dưới trái) nằm nông trong suốt; bọc sàn miệng (dưới giữa) có màu xanh giống da bụng ếch'
              },
              leaders: [
                { fromX: 158, fromY: 286, toPx: 71, toPy: 278, curve: -10 },
                { fromX: 158, fromY: 324, toPx: 304, toPy: 288, curve: 18 }
              ]
            },
            {
              id: '17-1c',
              mt: 'clinical',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 526, py: 136, rx: 38, ry: 34 },
                { type: 'circle', px: 519, py: 109, r: 15 }
              ],
              note: {
                x: 822,
                y: 74,
                w: 150,
                html: '<strong>Bọc thủng rỉ dịch (trên phải):</strong> bọc có lỗ thủng nhỏ trên bề mặt làm rỉ ra một giọt chất nhầy ứ đọng màu trắng đục'
              },
              leaders: [
                { fromX: 822, fromY: 116, toPx: 534, toPy: 109, curve: -10 },
                { fromX: 822, fromY: 146, toPx: 564, toPy: 136, curve: 10 }
              ]
            },
            {
              id: '17-1d',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 568, py: 280, rx: 24, ry: 18 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                html: '<strong>Bọc nông tự vỡ (dưới phải):</strong> bọc tự vỡ xẹp xuống, thường tự lành không cần điều trị; bọc lớn cần phẫu thuật cắt trọn'
              },
              leaders: [{ fromX: 822, fromY: 280, toPx: 592, toPy: 280, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:52 – 03:39',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_02.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Toàn bộ mẫu mô niêm mạc hốc miệng: khoang bọc lớn chứa chất nhầy đẩy căng biểu mô phủ, vách mô sợi viêm & tuyến nước bọt phụ kế cận'
          },
          annotations: [
            {
              id: '17-2a',
              mt: 'mt1',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 158, py: 122, rx: 56, ry: 16, rot: -42 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Biểu mô lát tầng phủ bề mặt:</strong> bị bọc nhầy đẩy căng phồng làm màng đáy phẳng ra, mất hết các mào biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 122, toPy: 148, curve: -12 }]
            },
            {
              id: '17-2b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 158, py: 318, r: 15 }],
              note: {
                x: 8,
                y: 248,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tiểu thùy tuyến nước bọt phụ</strong> nằm trong mô đệm niêm mạc ngay bên cạnh bọc nhầy'
              },
              leaders: [{ fromX: 158, fromY: 300, toPx: 143, toPy: 318, curve: 12 }]
            },
            {
              id: '17-2c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 246, py: 185, rx: 112, ry: 82, dashed: true }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khoang dạng bọc lớn chứa đầy chất nhầy</strong> nằm nông trong mô đệm niêm mạc bên dưới biểu mô phủ'
              },
              leaders: [{ fromX: 822, fromY: 128, toPx: 358, toPy: 185, curve: -14 }]
            },
            {
              id: '17-2d',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 318, py: 86, rx: 38, ry: 12 },
                { type: 'ellipse', px: 215, py: 300, rx: 52, ry: 12 }
              ],
              note: {
                x: 822,
                y: 270,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vách bọc không có biểu mô lót:</strong> là lớp mô sợi thâm nhập nhiều tế bào viêm mạn tính bao quanh khoang bọc'
              },
              leaders: [{ fromX: 822, fromY: 332, toPx: 267, toPy: 300, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Lòng bọc, Vách bọc, Biểu mô cận sừng hóa & Mô tuyến nước bọt phụ',
      subHeading: 'Mục tiêu 1, 2, 3 & 4 · (03:40 – 05:04)',
      figures: [
        {
          id: 'fig-3a',
          title: 'Hình 3a · Pha 1 & 2: Chất nhầy — Bọng bào trong lòng bọc & Vách mô sợi phản ứng',
          time: '03:40 – 04:08',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_03.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ — trung bình: trong khoang bọc chứa đầy chất nhầy kèm nhiều bọng bào, bao quanh bởi vách mô sợi phản ứng viêm'
          },
          annotations: [
            {
              id: '17-3a1',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 325, py: 72, rx: 56, ry: 48, dashed: true },
                { type: 'ellipse', px: 540, py: 112, rx: 64, ry: 44, dashed: true }
              ],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chất nhầy &amp; nhiều bọng bào:</strong> bọng bào là đại thực bào ăn chất nhầy, bào tương chứa nhiều không bào nhỏ giống các bọng/bọt'
              },
              leaders: [
                { fromX: 822, fromY: 114, toPx: 604, toPy: 112, curve: -10 },
                { fromX: 822, fromY: 94, toPx: 381, toPy: 72, curve: -18 }
              ]
            },
            {
              id: '17-3a2',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 185, py: 66, rx: 34, ry: 38 },
                { type: 'ellipse', px: 300, py: 215, rx: 46, ry: 18, rot: 20 },
                { type: 'ellipse', px: 530, py: 266, rx: 64, ry: 22 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vách bọc là mô sợi phản ứng</strong> không có biểu mô lót, thâm nhập dày đặc nhiều tế bào viêm mạn tính'
              },
              leaders: [
                { fromX: 822, fromY: 268, toPx: 594, toPy: 266, curve: 10 },
                { fromX: 822, fromY: 292, toPx: 344, toPy: 224, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-3b',
          title: 'Hình 3b · Pha 3: Biểu mô lát tầng cận sừng hóa & Tiểu thùy tuyến nước bọt phụ',
          time: '04:09 – 04:40',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_03.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 3 cùng quang trường: quan sát kiểu biểu mô phủ cận sừng hóa của niêm mạc miệng và tiểu thùy tuyến nước bọt phụ sát bên dưới'
          },
          annotations: [
            {
              id: '17-3b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 98, py: 216, rx: 28, ry: 68, rot: -26 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa:</strong> lớp bề mặt có chất sừng bắt màu đỏ nhưng tế bào vẫn còn nhân dẹp — phù hợp vị trí hay bị chấn thương ở môi, miệng'
              },
              leaders: [{ fromX: 158, fromY: 168, toPx: 76, toPy: 200, curve: -12 }]
            },
            {
              id: '17-3b2',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 244, py: 316, r: 38 }],
              note: {
                x: 8,
                y: 268,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tiểu thùy tuyến nước bọt phụ</strong> nằm trong mô đệm niêm mạc, gần sát với biểu mô phủ'
              },
              leaders: [{ fromX: 158, fromY: 316, toPx: 206, toPy: 316, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phóng to tiểu thùy tuyến nước bọt phụ: Túi tuyến tiết nhầy & Ống dẫn',
          time: '04:41 – 05:04',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_04.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng to tiểu thùy tuyến nước bọt phụ: các túi tuyến xếp thành tiểu thùy không có vỏ bao, gồm túi tuyến tiết nhầy và ống dẫn'
          },
          annotations: [
            {
              id: '17-4a',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 244, py: 316, r: 38, dashed: true },
                { type: 'ellipse', px: 474, py: 156, rx: 94, ry: 96, dashed: true }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tiểu thùy tuyến nước bọt phụ:</strong> các túi tuyến tập hợp thành tiểu thùy trong mô đệm nhưng <strong>không có vỏ bao sợi</strong> bao quanh'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 210, toPy: 300, curve: 14 }]
            },
            {
              id: '17-4b',
              mt: 'mt4',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 423, py: 118, rx: 12, ry: 15 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT4',
                html: '<strong>Ống dẫn tuyến nước bọt:</strong> lót bởi tế bào kích thước nhỏ hơn tế bào tuyến, bào tương màu hồng và nhân đậm màu'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 435, toPy: 118, curve: -10 }]
            },
            {
              id: '17-4c',
              mt: 'mt4',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 438, py: 233, rx: 18, ry: 15 }],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT4',
                html: '<strong>Túi tuyến tiết nhầy:</strong> tế bào chứa không bào tiết nhầy sáng ở cực đỉnh, đẩy nhân dẹp lệch sát đáy'
              },
              leaders: [{ fromX: 822, fromY: 265, toPx: 456, toPy: 233, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chi tiết các lớp cấu tạo thành bọc nhầy & Bọng bào trong lòng bọc',
      subHeading: 'Mục tiêu 1, 2 & 3 · (05:05 – 05:45)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Pha 1: Biểu mô lát tầng cận sừng hóa & Mô đệm niêm mạc giàu collagen',
          time: '05:05 – 05:25',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_05.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1 độ phóng đại lớn (từ trái sang phải): lớp biểu mô lát tầng cận sừng hóa và ngay bên dưới là lớp mô đệm niêm mạc'
          },
          annotations: [
            {
              id: '17-5a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 68, py: 59, r: 15 },
                { type: 'circle', px: 38, py: 322, r: 15 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                html: '<strong>Biểu mô lát tầng cận sừng hóa:</strong> tế bào lớp bề mặt có bào tương bắt màu đỏ, vẫn còn rải rác một số tế bào mang <strong>nhân dẹp</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 142, toPx: 55, toPy: 66, curve: -14 },
                { fromX: 158, fromY: 205, toPx: 26, toPy: 312, curve: 16 }
              ]
            },
            {
              id: '17-5a2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 168, py: 165, rx: 18, ry: 52, rot: 12 }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                html: '<strong>Mô đệm niêm mạc:</strong> nằm ngay dưới biểu mô phủ, là mô liên kết đặc giàu các bó sợi collagen màu hồng'
              },
              leaders: [{ fromX: 822, fromY: 184, toPx: 186, toPy: 165, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Pha 2: Vách bọc mô sợi tăng sinh phản ứng & Bọng bào trong lòng bọc',
          time: '05:26 – 05:45',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_05.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 cùng quang trường: bên dưới mô đệm niêm mạc là vách bọc mô sợi phản ứng thấm nhập viêm, tiếp giáp lòng bọc chứa nhiều bọng bào'
          },
          annotations: [
            {
              id: '17-5b1',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 256, py: 112, rx: 28, ry: 34, rot: 22 },
                { type: 'ellipse', px: 218, py: 260, rx: 28, ry: 34, rot: 16 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vách của bọc nhầy:</strong> mô sợi tăng sinh phản ứng kèm thâm nhập dày đặc tế bào viêm, hoàn toàn không có biểu mô lót'
              },
              leaders: [
                { fromX: 158, fromY: 182, toPx: 230, toPy: 112, curve: -14 },
                { fromX: 158, fromY: 234, toPx: 192, toPy: 260, curve: 14 }
              ]
            },
            {
              id: '17-5b2',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 342, py: 182, rx: 24, ry: 22 },
                { type: 'circle', px: 555, py: 216, r: 16 }
              ],
              note: {
                x: 822,
                y: 160,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bọng bào trong lòng bọc:</strong> đại thực bào ăn chất nhầy có bào tương rộng chứa đầy không bào nhỏ sáng dạng bọt, nhân nhỏ đậm màu'
              },
              leaders: [
                { fromX: 822, fromY: 186, toPx: 366, toPy: 182, curve: -18 },
                { fromX: 822, fromY: 216, toPx: 571, toPy: 216, curve: 10 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Thành phần mô sợi & Các tế bào viêm mạn tính trên vách bọc',
      subHeading: 'Mục tiêu 3 · (05:46 – 06:19)',
      figures: [
        {
          id: 'fig-6a',
          title: 'Hình 6a · Pha 1: Mô sợi tăng sinh gồm nguyên bào sợi & nền sợi collagen hồng',
          time: '05:46 – 06:00',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_06.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1 độ phóng đại lớn nhất: vách bọc cấu tạo từ mô sợi tăng sinh với các nguyên bào sợi hình thoi trên nền sợi collagen màu hồng'
          },
          annotations: [
            {
              id: '17-6a1',
              mt: 'mt3',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 252, py: 92, rx: 28, ry: 18 },
                { type: 'ellipse', px: 342, py: 295, rx: 26, ry: 18 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nền sợi collagen màu hồng</strong> xếp thành dải sợi lượn sóng nâng đỡ các tế bào trên vách bọc'
              },
              leaders: [
                { fromX: 158, fromY: 146, toPx: 224, toPy: 92, curve: -14 },
                { fromX: 158, fromY: 188, toPx: 316, toPy: 295, curve: -18 }
              ]
            },
            {
              id: '17-6a2',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 154, py: 233, rx: 18, ry: 11 },
                { type: 'ellipse', px: 552, py: 181, rx: 12, ry: 18, rot: -22 },
                { type: 'ellipse', px: 526, py: 315, rx: 12, ry: 14, rot: -20 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nguyên bào sợi:</strong> tế bào hình thoi thuôn dài, nhân bầu dục mảnh tăng sinh tạo khung mô sợi vách bọc'
              },
              leaders: [
                { fromX: 822, fromY: 226, toPx: 564, toPy: 181, curve: -12 },
                { fromX: 822, fromY: 265, toPx: 538, toPy: 315, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-6b',
          title: 'Hình 6b · Pha 2: Nhận diện tương bào, limphô bào & đại thực bào trên vách bọc',
          time: '06:01 – 06:19',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_17/Bai17_Clean_06.jpg',
          imgY: 74,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 độ phóng đại lớn nhất: bộ ba tế bào viêm mạn tính thấm nhập trên vách mô sợi — tương bào, limphô bào và đại thực bào'
          },
          annotations: [
            {
              id: '17-6b1',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'circle', px: 173, py: 121, r: 13 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tương bào:</strong> hình bầu dục, nhân tròn đậm màu nằm lệch một phía, bào tương bắt màu hồng tím'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 160, toPy: 121, curve: -12 }]
            },
            {
              id: '17-6b2',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 201, py: 121, r: 12 }],
              note: {
                x: 245,
                y: 448,
                w: 300,
                badge: 'MT3',
                html: '<strong>Limphô bào:</strong> tế bào nhỏ, nhân tròn đậm màu chiếm gần trọn tế bào, viền bào tương rất mỏng'
              },
              leaders: [{ fromX: 371, fromY: 448, toPx: 201, toPy: 133, curve: 12 }]
            },
            {
              id: '17-6b3',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 462, py: 133, r: 15 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đại thực bào:</strong> kích thước lớn hơn limphô bào, nhân bầu dục nhạt màu hơn, bào tương rộng hồng nhạt'
              },
              leaders: [{ fromX: 822, fromY: 166, toPx: 477, toPy: 133, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Bọc nhầy do thoát dịch (06:01 – 06:19)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Khoang bọc chứa chất nhầy:</strong> nằm nông trong mô đệm niêm mạc hốc miệng (phía trên là biểu mô lát tầng cận sừng hóa bị đẩy phẳng), <strong>không có biểu mô lót</strong> vách bọc.'
      },
      {
        color: '#db2777',
        html: '<strong style="color:#db2777">2. Bọng bào (đại thực bào ăn chất nhầy):</strong> hiện diện nhiều trong lòng bọc cùng chất nhầy, bào tương chứa dày đặc không bào nhỏ sáng.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">3. Vách bọc mô sợi viêm &amp; Tuyến nước bọt phụ:</strong> vách là mô sợi tăng sinh (nguyên bào sợi, sợi collagen hồng) thấm nhập limphô bào, tương bào, đại thực bào; bên cạnh có tiểu thùy tuyến nước bọt phụ không có vỏ bao (túi tuyến tiết nhầy &amp; ống dẫn).'
      }
    ]
  }
};
