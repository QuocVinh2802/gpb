// Bài 11: Conđilôm sùi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '11',
  title: 'Conđilôm sùi',
  subtitle: 'Tổn thương tăng sinh tạo nhú do nhiễm HPV nguy cơ thấp (Condyloma acuminatum)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Conđilôm sùi</strong> là bệnh lây truyền qua đường tình dục do nhiễm <strong>virus HPV type nguy cơ thấp</strong> (thường gặp nhất là <strong>type 6 và 11</strong>), ít gặp ở hốc miệng hơn so với bộ phận sinh dục. HPV xâm nhập qua vết rách sang chấn niêm mạc vào lớp đáy biểu mô; <strong>gen E4</strong> của virus phá hủy khung xương tế bào gai tạo nên <strong>tế bào rỗng</strong> đặc trưng giúp virus dễ phóng thích. Đại thể dạng sùi như mào gà, nhiều khối nhú ngắn màu hồng, đáy rộng không có cuống, giới hạn rõ (1–1,5 cm). Cần cắt bỏ bằng phẫu thuật hoặc laser để tránh lây lan tại chỗ và lây nhiễm cho người khác.',

  objectives: [
    { key: 'mt1', label: 'MT1 Biểu mô tạo nhú & Trục mạch', color: '#1d4ed8', text: 'Biểu mô tăng sản tạo nhú có trục liên kết mạch máu.' },
    { key: 'mt2', label: 'MT2 Tăng sản lớp đáy', color: '#0f766e', text: 'Tăng sản lớp đáy.' },
    { key: 'mt3', label: 'MT3 Tế bào rỗng', color: '#881337', text: 'Tế bào rỗng trong các lớp trung gian và lớp bề mặt.' },
    { key: 'mt4', label: 'MT4 Mô đệm viêm', color: '#b45309', text: 'Mô đệm thấm nhập tế bào viêm.' }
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
          title: 'Hình 1 · Lâm sàng conđilôm sùi ở hốc miệng (môi trên & bụng lưỡi)',
          time: '00:38 – 01:05',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_01.jpg',
          cropTop: 79,
          cropH: 234,
          imgY: 68,
          stageH: 342,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: dạng sùi như mào gà gồm nhiều khối tạo bởi các nhú ngắn màu hồng, đáy rộng không có cuống, giới hạn rõ, kích thước 1–1,5 cm'
          },
          annotations: [
            {
              id: '11-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 248, py: 136, rx: 28, ry: 30 },
                { type: 'ellipse', px: 176, py: 202, rx: 52, ry: 48 }
              ],
              note: {
                x: 8,
                y: 110,
                w: 150,
                html: '<strong>Conđilôm sùi ở niêm mạc môi trên</strong> (ảnh A): nhiều khối sùi màu hồng nhô lên bề mặt, gồm các nhú ngắn, đáy rộng không có cuống'
              },
              leaders: [
                { fromX: 158, fromY: 134, toPx: 220, toPy: 136, curve: -12 },
                { fromX: 158, fromY: 174, toPx: 124, toPy: 202, curve: 12 }
              ]
            },
            {
              id: '11-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 472, py: 158, rx: 46, ry: 66, rot: -15 },
                { type: 'ellipse', px: 528, py: 208, rx: 24, ry: 28 }
              ],
              note: {
                x: 822,
                y: 110,
                w: 150,
                html: '<strong>Conđilôm sùi ở bụng lưỡi</strong> (ảnh B): các khối sùi dạng mào gà giới hạn rõ, cần cắt bỏ bằng phẫu thuật hoặc laser tránh lây lan'
              },
              leaders: [
                { fromX: 822, fromY: 142, toPx: 516, toPy: 144, curve: -12 },
                { fromX: 822, fromY: 180, toPx: 552, toPy: 208, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Toàn cảnh độ phóng đại nhỏ nhất: nhú rộng mập ngắn & biểu mô bình thường kế cận',
          time: '01:38 – 02:02',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất (pha 1): tổn thương trồi lên niêm mạc tạo các nhú rộng, mập, ngắn kèm đối chiếu với biểu mô lát tầng bình thường'
          },
          annotations: [
            {
              id: '11-2a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 96, py: 112, rx: 58, ry: 34, rot: -14 },
                { type: 'ellipse', px: 162, py: 256, rx: 94, ry: 52, rot: -26 },
                { type: 'ellipse', px: 542, py: 166, rx: 56, ry: 88, rot: 12 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô tăng sinh tạo nhú rộng, mập và ngắn</strong> trồi lên khỏi bề mặt niêm mạc, có trục liên kết mạch máu nâng đỡ'
              },
              leaders: [
                { fromX: 158, fromY: 150, toPx: 42, toPy: 120, curve: -12 },
                { fromX: 158, fromY: 186, toPx: 76, toPy: 252, curve: 14 }
              ]
            },
            {
              id: '11-2a2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 414, py: 102, rx: 32, ry: 14, rot: 22 }],
              note: {
                x: 822,
                y: 65,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng bình thường</strong> của niêm mạc kế cận tổn thương giúp đối chiếu mức độ tăng sản'
              },
              leaders: [{ fromX: 822, fromY: 98, toPx: 444, toPy: 102, curve: -10 }]
            },
            {
              id: '11-2a3',
              mt: 'mt4',
              color: '#64748b',
              shapes: [{ type: 'ellipse', px: 392, py: 288, rx: 116, ry: 52, dashed: true }],
              note: {
                x: 822,
                y: 245,
                w: 150,
                html: '<strong>Vùng khuyết biểu mô giả tạo</strong> do lỗi kỹ thuật cắt lọc bệnh phẩm (không nhầm với ổ loét thực sự)'
              },
              leaders: [{ fromX: 822, fromY: 288, toPx: 508, toPy: 288, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Tổn thương đáy rộng & Cấu trúc nhú có trục liên kết mạch máu',
      subHeading: 'Mục tiêu 1 & Mục tiêu 4 · (02:03 – 02:33)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2b · Đáy rộng không cuống của tổn thương & mô đệm liên kết giàu mạch máu',
          time: '02:03 – 02:11',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_02.jpg',
          imgY: 72,
          stageH: 466,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất (pha 2): tổn thương bám đáy rộng trên mô đệm liên kết giàu mạch máu, tổn thương chỉ khu trú trong biểu mô'
          },
          annotations: [
            {
              id: '11-2b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 228, py: 162, rx: 22, ry: 78, rot: -38, dashed: true },
                { type: 'ellipse', px: 424, py: 196, rx: 18, ry: 66, rot: -10, dashed: true }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tổn thương có đáy rộng, không có cuống</strong>; quá trình tăng sản chỉ giới hạn hoàn toàn trong lớp biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 182, toPx: 184, toPy: 164, curve: -12 }]
            },
            {
              id: '11-2b2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 336, py: 182, rx: 74, ry: 58 }],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm liên kết giàu mạch máu</strong> nằm ngay bên dưới phần đáy rộng của tổn thương'
              },
              leaders: [{ fromX: 822, fromY: 192, toPx: 410, toPy: 182, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-3',
          title: 'Hình 3 · Biểu mô tăng sinh dày & trục liên kết mạch máu cắt dọc, cắt ngang',
          time: '02:12 – 02:33',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_03.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: đặc điểm cấu trúc đặc trưng là biểu mô tăng sinh dày nhiều lớp phủ trên các trục liên kết mạch máu cắt dọc và cắt ngang'
          },
          annotations: [
            {
              id: '11-3a',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 266, py: 230, r: 20 },
                { type: 'circle', px: 226, py: 332, r: 18 }
              ],
              note: {
                x: 8,
                y: 220,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu cắt ngang</strong> tạo thành các đảo mô liên kết nhỏ chứa mao mạch nằm giữa lòng biểu mô tăng sinh'
              },
              leaders: [
                { fromX: 158, fromY: 250, toPx: 246, toPy: 230, curve: -10 },
                { fromX: 158, fromY: 282, toPx: 208, toPy: 332, curve: 14 }
              ]
            },
            {
              id: '11-3b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 456, py: 89, rx: 38, ry: 26 },
                { type: 'ellipse', px: 319, py: 142, rx: 38, ry: 26 },
                { type: 'ellipse', px: 497, py: 241, rx: 36, ry: 26 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô gai tăng sinh dày lên</strong> gồm rất nhiều lớp tế bào phủ bên trên các trục liên kết mạch máu'
              },
              leaders: [{ fromX: 822, fromY: 112, toPx: 494, toPy: 89, curve: -12 }]
            },
            {
              id: '11-3c',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 374, py: 184, rx: 14, ry: 34, rot: 14 },
                { type: 'ellipse', px: 314, py: 276, rx: 14, ry: 36, rot: -10 },
                { type: 'ellipse', px: 368, py: 278, rx: 14, ry: 32, rot: 24 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu cắt dọc</strong> chạy sâu vào trung tâm các nhú để nâng đỡ phần biểu mô tăng sản'
              },
              leaders: [{ fromX: 822, fromY: 278, toPx: 384, toPy: 278, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Nhú rộng mập ngắn, Tăng sản lớp đáy & Tế bào rỗng trên toàn vùng nhú',
      subHeading: 'Mục tiêu 1, Mục tiêu 2 & Mục tiêu 3 · (02:34 – 03:35)',
      figures: [
        {
          id: 'fig-4a',
          title: 'Hình 4a · Nhú rộng, mập, ngắn & trục liên kết mạch máu kéo lên từ mô đệm',
          time: '02:34 – 02:51',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_04.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vị trí khác của tổn thương (pha 1): trục liên kết mạch máu nâng đỡ các nhú chính là mô liên kết được kéo lên từ mô đệm bên dưới'
          },
          annotations: [
            {
              id: '11-4a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 256, py: 164, rx: 16, ry: 52, rot: -38 },
                { type: 'ellipse', px: 234, py: 298, rx: 14, ry: 44, rot: -52 },
                { type: 'ellipse', px: 486, py: 196, rx: 14, ry: 40, rot: -26 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu</strong> nâng đỡ các nhú tăng sản, xuất phát trực tiếp từ lớp mô đệm liên kết bên dưới đi lên theo biểu mô'
              },
              leaders: [
                { fromX: 158, fromY: 156, toPx: 224, toPy: 154, curve: -12 },
                { fromX: 158, fromY: 190, toPx: 202, toPy: 290, curve: 16 }
              ]
            },
            {
              id: '11-4a2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 356, py: 118, rx: 98, ry: 68, dashed: true }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nhú rộng, mập và ngắn</strong> (đầu nhú tù tròn, khác với nhú thon dài như ngón tay ở u nhú đơn thuần)'
              },
              leaders: [{ fromX: 822, fromY: 172, toPx: 454, toPy: 118, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4b · Tăng sản lớp đáy & các tế bào rỗng trong lớp trung gian và bề mặt',
          time: '02:52 – 03:35',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_04.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vị trí khác của tổn thương (pha 2): lớp đáy tăng sinh dày đậm màu; lớp trung gian và bề mặt dày đặc tế bào rỗng do nhiễm HPV'
          },
          annotations: [
            {
              id: '11-4b1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 266, py: 60, r: 22 },
                { type: 'circle', px: 425, py: 88, r: 22 },
                { type: 'circle', px: 343, py: 166, r: 24 },
                { type: 'circle', px: 202, py: 201, r: 24 },
                { type: 'circle', px: 133, py: 288, r: 24 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tế bào rỗng trong lớp trung gian và bề mặt:</strong> bào tương trống sáng kèm chấm nhân đậm màu méo mó ở giữa (gen E4 của HPV phá hủy khung xương tế bào)'
              },
              leaders: [
                { fromX: 158, fromY: 145, toPx: 244, toPy: 62, curve: -16 },
                { fromX: 158, fromY: 180, toPx: 178, toPy: 201, curve: 10 }
              ]
            },
            {
              id: '11-4b2',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 500, py: 204, rx: 14, ry: 32, rot: -24 },
                { type: 'ellipse', px: 436, py: 256, rx: 14, ry: 30, rot: -16 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tăng sản lớp đáy:</strong> lớp đáy biểu mô tăng sinh dày lên nhiều hàng tế bào có nhân bắt màu hơi đậm'
              },
              leaders: [
                { fromX: 822, fromY: 224, toPx: 516, toPy: 204, curve: -10 },
                { fromX: 822, fromY: 254, toPx: 452, toPy: 256, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Phân tầng chi tiết từ trục liên kết mạch máu đến bề mặt biểu mô',
      subHeading: 'Mục tiêu 1, 2, 3 & 4 · (03:36 – 04:56)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Trục liên kết thấm nhập lymphô bào, tăng sản lớp đáy & lớp trung gian',
          time: '03:36 – 04:22',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_05.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (ảnh ghép 3 khung — khung trái & giữa): mô đệm trục nhú viêm mạn, tăng sản lớp đáy đậm màu và lớp tế bào trung gian'
          },
          annotations: [
            {
              id: '11-5a1',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 96, py: 186, rx: 16, ry: 78, rot: -22 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT4',
                html: '<strong>Trục liên kết mạch máu thấm nhập tế bào viêm</strong> (khung trái): gồm nguyên bào sợi, sợi collagen, mạch máu nhỏ và nhiều <strong>lymphô bào</strong>'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 68, toPy: 140, curve: -10 }]
            },
            {
              id: '11-5a2',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 68, py: 204, rx: 14, ry: 34, rot: -18 },
                { type: 'ellipse', px: 100, py: 152, rx: 14, ry: 28, rot: -20 },
                { type: 'ellipse', px: 244, py: 52, rx: 24, ry: 18, rot: -32 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tăng sản lớp đáy:</strong> vài hàng tế bào hình vuông ít bào tương nên bắt màu đậm hơn rõ rệt ngay phía trên màng đáy'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 54, toPy: 210, curve: -10 }]
            },
            {
              id: '11-5a3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 294, py: 122, rx: 64, ry: 44, dashed: true }],
              note: {
                x: 822,
                y: 110,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào trung gian</strong> (khung giữa): từ lớp đáy đi lên, tế bào trở nên đa diện, bào tương nhiều và bắt màu hồng'
              },
              leaders: [{ fromX: 822, fromY: 148, toPx: 358, toPy: 122, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Các lớp nông giàu tế bào rỗng & lớp tế bào cận sừng hóa tăng sản',
          time: '04:23 – 04:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_05.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (ảnh ghép 3 khung — khung giữa & phải): càng gần bề mặt càng dày đặc tế bào rỗng, trên cùng là lớp cận sừng tăng sản'
          },
          annotations: [
            {
              id: '11-5b1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 318, py: 278, rx: 84, ry: 68, dashed: true },
                { type: 'ellipse', px: 492, py: 184, rx: 52, ry: 96, dashed: true }
              ],
              note: {
                x: 8,
                y: 215,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các lớp nông chứa rất nhiều tế bào rỗng</strong> (khung giữa và phải): vòng sáng lớn quanh nhân có kích thước to nhỏ và đậm độ nhân thay đổi rõ rệt'
              },
              leaders: [{ fromX: 158, fromY: 262, toPx: 234, toPy: 278, curve: -10 }]
            },
            {
              id: '11-5b2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 566, py: 72, rx: 14, ry: 30, rot: 22 },
                { type: 'ellipse', px: 564, py: 166, rx: 14, ry: 34, rot: 6 },
                { type: 'ellipse', px: 580, py: 262, rx: 14, ry: 30, rot: -26 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào cận sừng hóa tăng sản</strong> trên cùng (khung phải): tế bào dẹt dần, bào tương đỏ hơn do chứa nhiều chất sừng nhưng <strong>vẫn còn thấy rõ nhân</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 176, toPx: 578, toPy: 166, curve: -10 },
                { fromX: 822, fromY: 212, toPx: 594, toPy: 260, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Đặc điểm vi thể điển hình của Tế bào rỗng ở độ phóng đại lớn nhất',
      subHeading: 'Mục tiêu 3 · (04:57 – 05:22)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Tế bào rỗng điển hình & tế bào rỗng 2 nhân do nhiễm HPV',
          time: '04:57 – 05:22',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_11/Bai11_Clean_06.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: nhận diện chi tiết nhân thô méo mó, đậm độ thay đổi, tế bào 2 nhân và vòng sáng quanh nhân sắc nét'
          },
          annotations: [
            {
              id: '11-6a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 100, py: 294, rx: 18, ry: 14 },
                { type: 'circle', px: 152, py: 320, r: 15 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tế bào rỗng 2 nhân:</strong> hai nhân tăng sắc nằm cạnh nhau bên trong vòng sáng quanh nhân sắc nét — hình ảnh đặc trưng của nhiễm HPV'
              },
              leaders: [
                { fromX: 158, fromY: 278, toPx: 82, toPy: 294, curve: -10 },
                { fromX: 158, fromY: 308, toPx: 137, toPy: 320, curve: 12 }
              ]
            },
            {
              id: '11-6b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 340, py: 50, r: 16 },
                { type: 'circle', px: 260, py: 96, r: 16 },
                { type: 'circle', px: 436, py: 108, r: 16 }
              ],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các tế bào rỗng điển hình:</strong> nhân thô, méo mó, tăng sắc với đậm độ khác nhau, nằm trong <strong>vòng sáng quanh nhân sắc nét</strong> to nhỏ không đều'
              },
              leaders: [
                { fromX: 822, fromY: 118, toPx: 356, toPy: 52, curve: -18 },
                { fromX: 822, fromY: 138, toPx: 452, toPy: 108, curve: 10 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Conđilôm sùi (04:57 – 05:22)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Biểu mô tăng sản tạo nhú có trục liên kết mạch máu:</strong> tổn thương đáy rộng gồm các nhú rộng, mập, ngắn phủ biểu mô gai tăng sinh dày, nâng đỡ bởi trục liên kết mạch máu cắt dọc và cắt ngang, trên cùng có lớp cận sừng hóa.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">2. Tăng sản lớp đáy:</strong> lớp đáy biểu mô tăng sinh thành vài hàng tế bào hình vuông ít bào tương, nhân đậm màu nằm trên màng đáy.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Tế bào rỗng trong lớp trung gian và bề mặt:</strong> nhiều tế bào có 1 hoặc 2 nhân thô, méo mó, tăng sắc nằm trong vòng sáng quanh nhân sắc nét to nhỏ không đều.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Mô đệm thấm nhập tế bào viêm:</strong> trục liên kết mạch máu và mô đệm bên dưới giàu mạch máu, thấm nhập tế bào viêm mạn tính chủ yếu là lymphô bào.'
      }
    ]
  }
};
