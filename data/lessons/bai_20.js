// Bài 20: Carcinôm nhầy bì tuyến nước bọt — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '20',
  title: 'Carcinôm nhầy bì tuyến nước bọt',
  subtitle: 'U ác tính thường gặp nhất của tuyến nước bọt (Mucoepidermoid carcinoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> U ác tính tuyến nước bọt hiếm gặp (~0,5% tất cả ung thư); tuyến kích thước càng nhỏ tỷ lệ ác tính càng cao (tuyến mang tai 25%, tuyến dưới hàm 40%, tuyến nước bọt phụ 50%). <strong>Carcinôm nhầy bì</strong> là u ác tính thường gặp nhất ở cả tuyến nước bọt chính (50%, chủ yếu tuyến mang tai) và tuyến nước bọt phụ (thường gặp nhất ở vòm khẩu cái), ở cả người lớn và trẻ em, nữ nhiều hơn nam. Tiên lượng phụ thuộc độ mô học (u grát thấp nhiều bọc, giới hạn khá rõ; u grát cao ít bọc, xâm lấn mạnh); tỷ lệ sống thêm 5 năm chung ~70%.',

  objectives: [
    { key: 'mt1', label: 'MT1 Bọc chứa chất nhầy', color: '#0369a1', text: 'Các bọc chứa chất nhầy lót bởi tế bào u.' },
    { key: 'mt2', label: 'MT2 Tế bào gai & Tiết nhầy', color: '#1d4ed8', text: 'Các lớp tế bào gai (viền ngoài) và tế bào tiết nhầy (lớp trong) lót vách bọc.' },
    { key: 'mt3', label: 'MT3 Tăng sinh tạo nhú', color: '#881337', text: 'Hiện tượng tế bào u tăng sinh tạo thành các nhú trong lòng bọc.' },
    { key: 'mt4', label: 'MT4 Mô đệm sợi & Trung tâm mầm', color: '#b45309', text: 'Mô đệm sợi tăng sản thấm nhập lymphô bào, hình thành các trung tâm mầm.' },
    { key: 'mt5', label: 'MT5 Xâm nhập mô lành', color: '#15803d', text: 'U không vỏ bao, xâm nhập phá hủy mô tuyến nước bọt lành xung quanh.' }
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
          title: 'Hình 1 · Lâm sàng & đại thể carcinôm nhầy bì tuyến nước bọt',
          time: '01:06 – 01:34',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_01.jpg',
          cropTop: 75,
          cropH: 232,
          imgY: 66,
          stageH: 430,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Kích thước u 1–8 cm: lâm sàng tại tuyến mang tai, vòm khẩu cái & mặt cắt đại thể u grát thấp chứa bọc nhầy'
          },
          annotations: [
            {
              id: '20-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 80, py: 192, rx: 18, ry: 24 }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                html: '<strong>U tuyến mang tai:</strong> có thể biểu hiện thành hai khối cục, di động kém do xâm nhiễm ra mô xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 142, toPx: 62, toPy: 192, curve: -10 }]
            },
            {
              id: '20-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 286, py: 214, rx: 38, ry: 42, rot: 22 }],
              note: {
                x: 250,
                y: 314,
                w: 320,
                html: '<strong>U vòm khẩu cái:</strong> vị trí thường gặp nhất của tuyến nước bọt phụ, có vết loét lớn trên bề mặt niêm mạc'
              },
              leaders: [{ fromX: 410, fromY: 314, toPx: 286, toPy: 256, curve: -12 }]
            },
            {
              id: '20-1c',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 564, py: 146, rx: 32, ry: 46 }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                html: '<strong>Đại thể u grát thấp:</strong> không vỏ bao, giới hạn khá rõ, mặt cắt trắng xám với các bọc chứa chất nhầy'
              },
              leaders: [{ fromX: 822, fromY: 142, toPx: 596, toPy: 146, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Toàn cảnh tiêu bản: u không vỏ bao xâm nhập mô lành',
          time: '02:09 – 02:22',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_02.jpg',
          imgY: 70,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại rất nhỏ: khối u không có vỏ bao, giới hạn không rõ, xâm nhập trực tiếp vào mô tuyến nước bọt lành'
          },
          annotations: [
            {
              id: '20-2a1',
              mt: 'mt5',
              color: '#15803d',
              shapes: [
                { type: 'circle', px: 150, py: 208, r: 15 },
                { type: 'circle', px: 208, py: 240, r: 14 },
                { type: 'circle', px: 206, py: 338, r: 15 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT5',
                html: '<strong>Mô tuyến nước bọt lành xung quanh u:</strong> phân bố dọc bờ ngoài mảnh mô, tiếp giáp trực tiếp mô u không có vỏ bao ngăn cách'
              },
              leaders: [
                { fromX: 158, fromY: 185, toPx: 135, toPy: 208, curve: -10 },
                { fromX: 158, fromY: 208, toPx: 194, toPy: 240, curve: -10 },
                { fromX: 158, fromY: 235, toPx: 191, toPy: 338, curve: 26 }
              ]
            },
            {
              id: '20-2a2',
              mt: 'mt5',
              color: '#881337',
              shapes: [{ type: 'circle', px: 228, py: 284, r: 44 }],
              note: {
                x: 240,
                y: 446,
                w: 320,
                badge: 'MT5',
                html: '<strong>Vùng xâm nhập mô lành:</strong> mô u ác tính giới hạn không rõ, lấn sâu phá hủy nhu mô tuyến nước bọt bình thường'
              },
              leaders: [{ fromX: 398, fromY: 446, toPx: 228, toPy: 328, curve: 0 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Bọc chứa chất nhầy & Ranh giới xâm nhập mô tuyến nước bọt',
      subHeading: 'Mục tiêu 1, 4 & 5 · (02:23 – 02:51)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2b · Toàn cảnh tiêu bản: các bọc chứa chất nhầy & mô đệm sợi',
          time: '02:23 – 02:33',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_02.jpg',
          imgY: 72,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trong khối u có nhiều bọc chứa chất nhầy kích thước đa dạng nằm rải rác trên nền mô đệm sợi tăng sản màu hồng'
          },
          annotations: [
            {
              id: '20-2b1',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 304, py: 106, r: 14 },
                { type: 'circle', px: 232, py: 194, r: 15 },
                { type: 'circle', px: 424, py: 203, r: 15 },
                { type: 'circle', px: 242, py: 302, r: 16 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các bọc chứa chất nhầy:</strong> nhiều hốc sáng rải rác trong khối u, lòng bọc chứa dịch nhầy do tế bào u tiết ra'
              },
              leaders: [
                { fromX: 158, fromY: 175, toPx: 290, toPy: 106, curve: -14 },
                { fromX: 158, fromY: 205, toPx: 217, toPy: 194, curve: -8 },
                { fromX: 158, fromY: 235, toPx: 226, toPy: 302, curve: 14 }
              ]
            },
            {
              id: '20-2b2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 298, py: 174, rx: 28, ry: 42, rot: -15, dashed: true }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm sợi tăng sản:</strong> vùng mô sợi đặc bắt màu hồng chiếm tỷ lệ lớn bao quanh các bọc chứa chất nhầy'
              },
              leaders: [{ fromX: 822, fromY: 192, toPx: 326, toPy: 168, curve: -28 }]
            }
          ]
        },
        {
          id: 'fig-3a',
          title: 'Hình 3a · Ranh giới xâm nhập tiểu thùy tuyến & bể chất nhầy tự do',
          time: '02:34 – 02:51',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_03.jpg',
          imgY: 70,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ — ranh giới u và mô lành: tiểu thùy tuyến nước bọt bị phá hủy một phần cùng bể chất nhầy tự do'
          },
          annotations: [
            {
              id: '20-3a1',
              mt: 'mt5',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 68, py: 282, rx: 34, ry: 52 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT5',
                html: '<strong>Tiểu thùy tuyến nước bọt lành bị xâm lấn:</strong> các nang tuyến bình thường bị mô u phá hủy một phần ở vùng ranh giới'
              },
              leaders: [{ fromX: 158, fromY: 285, toPx: 34, toPy: 282, curve: -8 }]
            },
            {
              id: '20-3a2',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 192, py: 260, rx: 58, ry: 32, rot: -10, dashed: true }],
              note: {
                x: 240,
                y: 446,
                w: 320,
                badge: 'MT1',
                html: '<strong>Bể chất nhầy tự do trong mô đệm:</strong> chất nhầy thoát ra ngoài nằm tự do trong mô đệm, trên đó có vài đám tế bào u'
              },
              leaders: [{ fromX: 382, fromY: 446, toPx: 192, toPy: 292, curve: 0 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Bọc chứa chất nhầy lót hai loại tế bào & Mô đệm sợi',
      subHeading: 'Mục tiêu 1, 2 & 4 · (02:52 – 03:20)',
      figures: [
        {
          id: 'fig-3b',
          title: 'Hình 3b · Các bọc chứa chất nhầy & mô đệm sợi tăng sinh xung quanh',
          time: '02:52 – 03:05',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_03.jpg',
          imgY: 72,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phần còn lại của quang trường: các bọc to nhỏ chứa đầy chất nhầy bao quanh bởi mô đệm sợi tăng sinh màu hồng'
          },
          annotations: [
            {
              id: '20-3b1',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 126, py: 36, rx: 46, ry: 26 },
                { type: 'circle', px: 408, py: 48, r: 18 },
                { type: 'ellipse', px: 466, py: 205, rx: 118, ry: 72, rot: 20 }
              ],
              note: {
                x: 822,
                y: 175,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các bọc to nhỏ chứa chất nhầy:</strong> vách bọc lót tế bào u, lòng bọc chứa nhiều dịch nhầy do tế bào u tiết ra'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 426, toPy: 52, curve: -18 },
                { fromX: 822, fromY: 224, toPx: 580, toPy: 214, curve: 10 }
              ]
            },
            {
              id: '20-3b2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 132, py: 92, rx: 40, ry: 16, rot: -12, dashed: true },
                { type: 'ellipse', px: 530, py: 26, rx: 30, ry: 16, dashed: true },
                { type: 'ellipse', px: 403, py: 308, rx: 34, ry: 18, rot: 35, dashed: true }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm sợi tăng sinh:</strong> các dải mô sợi đặc màu hồng tăng sinh dày bao quanh các bọc chứa chất nhầy'
              },
              leaders: [{ fromX: 158, fromY: 178, toPx: 92, toPy: 96, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4a · Bọc chứa chất nhầy lót lớp tế bào gai & tế bào tiết nhầy',
          time: '03:06 – 03:20',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_04.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: nhận diện song song bọc nhầy, lớp tế bào gai đậm màu phía ngoài & tế bào tiết nhầy sáng phía trong'
          },
          annotations: [
            {
              id: '20-4a1',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 144, py: 158, rx: 56, ry: 42 },
                { type: 'circle', px: 354, py: 76, r: 28 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các bọc chứa chất nhầy:</strong> lòng bọc rộng chứa dịch nhầy hồng nhạt, vách lót đồng thời hai loại tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 168, toPx: 88, toPy: 158, curve: -10 }]
            },
            {
              id: '20-4a2',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 292, py: 68, r: 10 },
                { type: 'circle', px: 272, py: 178, r: 12 }
              ],
              note: {
                x: 8,
                y: 280,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào gai (lớp ngoài):</strong> các tế bào đậm màu hơn, viền thành lớp ở mặt ngoài vách bọc'
              },
              leaders: [{ fromX: 158, fromY: 318, toPx: 260, toPy: 178, curve: 24 }]
            },
            {
              id: '20-4a3',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 306, py: 86, r: 10 },
                { type: 'circle', px: 298, py: 160, r: 11 },
                { type: 'circle', px: 330, py: 186, r: 11 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào tiết nhầy (lớp trong):</strong> các tế bào có bào tương sáng nằm phía trong hướng vào lòng bọc'
              },
              leaders: [
                { fromX: 822, fromY: 196, toPx: 309, toPy: 160, curve: -14 },
                { fromX: 822, fromY: 224, toPx: 341, toPy: 186, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Tăng sản trung tâm mầm & Tăng sinh tạo nhú trong bọc',
      subHeading: 'Mục tiêu 1, 3 & 4 · (03:21 – 04:00)',
      figures: [
        {
          id: 'fig-4b',
          title: 'Hình 4b · Mô đệm sợi tăng sản thấm nhập lymphô tạo trung tâm mầm',
          time: '03:21 – 03:41',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_04.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u xâm nhập kích thích tăng sinh mô sợi đặc màu hồng & tăng sản mô lymphô hình thành các trung tâm mầm'
          },
          annotations: [
            {
              id: '20-4b1',
              mt: 'mt4',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 464, py: 54, rx: 46, ry: 44 },
                { type: 'ellipse', px: 620, py: 268, rx: 18, ry: 28 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nang lymphô &amp; trung tâm mầm:</strong> mô lymphô tăng sản mạnh trong nền mô sợi xơ tạo thành các trung tâm mầm rõ rệt'
              },
              leaders: [
                { fromX: 822, fromY: 142, toPx: 510, toPy: 54, curve: -14 },
                { fromX: 822, fromY: 190, toPx: 636, toPy: 268, curve: 14 }
              ]
            },
            {
              id: '20-4b2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 254, py: 130, rx: 28, ry: 22, dashed: true },
                { type: 'ellipse', px: 414, py: 108, rx: 18, ry: 22, rot: -20, dashed: true },
                { type: 'ellipse', px: 476, py: 308, rx: 32, ry: 22, dashed: true }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm sợi đặc tăng sản:</strong> bắt màu hồng do giàu các bó sợi collagen và nguyên bào sợi nằm xen quanh đám tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 188, toPx: 226, toPy: 130, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Biểu mô lót bọc tăng sinh tạo nhú & vỡ vách bọc thoát nhầy',
          time: '03:42 – 04:00',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_05.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Biểu mô lót bọc gồm tế bào gai & tiết nhầy tăng sinh mạnh tạo các nhú nhô vào lòng bọc; vách bọc vỡ làm nhầy thoát ra mô đệm'
          },
          annotations: [
            {
              id: '20-5a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 32, py: 124, rx: 30, ry: 40 }],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vách bọc bị vỡ:</strong> chất nhầy bắt đầu thoát ra khỏi lòng bọc, nằm tự do trong mô đệm xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 185, toPx: 2, toPy: 124, curve: -8 }]
            },
            {
              id: '20-5b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 124, py: 106, rx: 18, ry: 40, rot: -28 },
                { type: 'ellipse', px: 248, py: 126, rx: 16, ry: 30, rot: -32 },
                { type: 'ellipse', px: 274, py: 240, rx: 28, ry: 16, rot: -8 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT3',
                html: '<strong>Hiện tượng tăng sinh tạo nhú:</strong> biểu mô lót bọc (tế bào gai &amp; tế bào tiết nhầy) tăng sinh mạnh nhô vào lòng bọc thành nhiều nhú'
              },
              leaders: [
                { fromX: 822, fromY: 168, toPx: 264, toPy: 126, curve: -14 },
                { fromX: 822, fromY: 218, toPx: 302, toPy: 240, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Chi tiết tế bào gai, tế bào tiết nhầy & mô đệm sợi ở vật kính lớn',
      subHeading: 'Mục tiêu 2 & 4 · (04:01 – 05:15)',
      figures: [
        {
          id: 'fig-6a',
          title: 'Hình 6a · Tế bào gai nhiều lớp & tế bào trụ tiết nhầy ở độ phóng đại lớn nhất',
          time: '04:01 – 04:37',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_06.jpg',
          imgY: 70,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: phân biệt rõ đặc điểm hình thái tế bào gai xếp nhiều lớp phía ngoài & tế bào trụ tiết nhầy trên bề mặt'
          },
          annotations: [
            {
              id: '20-6a1',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 166, py: 158, rx: 32, ry: 28 },
                { type: 'ellipse', px: 452, py: 256, rx: 22, ry: 18 }
              ],
              note: {
                x: 8,
                y: 140,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào gai (xếp nhiều lớp):</strong> kích thước trung bình (dạng tế bào trung gian), hình bầu dục đến đa diện, bào tương hồng, nhân tròn nằm giữa tế bào'
              },
              leaders: [{ fromX: 158, fromY: 195, toPx: 134, toPy: 158, curve: -10 }]
            },
            {
              id: '20-6a2',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 192, py: 266, rx: 24, ry: 18, rot: -42 },
                { type: 'ellipse', px: 306, py: 284, rx: 62, ry: 20, rot: -14, dashed: true }
              ],
              note: {
                x: 240,
                y: 446,
                w: 360,
                badge: 'MT2',
                html: '<strong>Tế bào trụ tiết nhầy (trên bề mặt lớp tế bào gai):</strong> nhân nhỏ hình tròn bị ép sát cực đáy do túi chất nhầy sáng lớn ở cực đỉnh'
              },
              leaders: [
                { fromX: 362, fromY: 446, toPx: 192, toPy: 286, curve: -8 },
                { fromX: 476, fromY: 446, toPx: 306, toPy: 304, curve: 8 }
              ]
            }
          ]
        },
        {
          id: 'fig-6b',
          title: 'Hình 6b · Mô đệm sợi tăng sản giàu sợi collagen & nguyên bào sợi',
          time: '04:38 – 05:15',
          src: 'Hinh_anh_Web/Bai_20/Bai20_Clean_06.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tình trạng tăng sinh mô sợi đặc giàu collagen & nguyên bào sợi là đặc điểm mô đệm nổi bật của carcinôm nhầy bì'
          },
          annotations: [
            {
              id: '20-6b1',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 52, py: 74, rx: 30, ry: 22, dashed: true },
                { type: 'ellipse', px: 356, py: 42, rx: 38, ry: 24, rot: 25, dashed: true }
              ],
              note: {
                x: 8,
                y: 100,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm sợi collagen tăng sản:</strong> các bó sợi collagen dày bắt màu hồng bao quanh các bọc và đám tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 142, toPx: 22, toPy: 74, curve: -12 }]
            },
            {
              id: '20-6b2',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 428, py: 134, rx: 24, ry: 13, rot: 24 },
                { type: 'ellipse', px: 506, py: 158, rx: 24, ry: 13, rot: 26 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nguyên bào sợi:</strong> các tế bào nhân thon dài nằm dọc theo các bó sợi collagen của mô đệm sợi tăng sản'
              },
              leaders: [
                { fromX: 822, fromY: 165, toPx: 452, toPy: 134, curve: -14 },
                { fromX: 822, fromY: 215, toPx: 530, toPy: 158, curve: 14 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm nhầy bì tuyến nước bọt (04:51 – 05:15)',
    items: [
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">1. Xâm nhập mô lành:</strong> u ác tính không có vỏ bao, giới hạn không rõ, xâm lấn phá hủy các tiểu thùy tuyến nước bọt bình thường xung quanh.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">2. Bọc chứa chất nhầy &amp; Tạo nhú:</strong> nhiều bọc to nhỏ chứa chất nhầy, biểu mô lót bọc có thể tăng sinh tạo nhú hoặc vỡ vách thoát chất nhầy ra mô đệm.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">3. Hai loại tế bào u lót vách bọc:</strong> lớp tế bào gai đa diện bào tương hồng (nhân tròn giữa tế bào) xếp nhiều lớp ở ngoài và tế bào trụ tiết nhầy (túi nhầy cực đỉnh, nhân ép cực đáy) ở bề mặt trong.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Mô đệm sợi &amp; Trung tâm mầm:</strong> nền mô sợi đặc tăng sản giàu collagen, nguyên bào sợi và thấm nhập lymphô bào tạo các trung tâm mầm.'
      }
    ]
  }
};
