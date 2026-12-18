// Bài 31: U nguyên bào tạo men — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '31',
  title: 'U nguyên bào tạo men',
  subtitle: 'Ameloblastoma — U biểu mô sinh răng lành tính xâm nhập tại chỗ',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> U biểu mô sinh răng lành tính nhưng xâm nhập tại chỗ, dễ tái phát nếu cắt không đủ rộng (cách u ≥ 1 cm). Chiếm ~12% u do răng (đứng thứ 2 sau u răng), hay gặp ở phần sau &amp; cành lên xương hàm dưới, tuổi TB ~30. Mô học bắt chước <strong>cơ quan men</strong> trong quá trình tạo răng.',

  objectives: [
    { key: 'mt1', label: 'MT1 Dạng nang / rối / gai', color: '#1d4ed8', text: 'Đám tế bào u dạng nang, dạng đám rối, dạng gai.' },
    { key: 'mt2', label: 'MT2 Phân cực ngược', color: '#0284c7', text: 'Hiện tượng phân cực ngược của nhân tế bào u ngoại vi.' },
    { key: 'mt3', label: 'MT3 Thoái hóa bọc', color: '#7e22ce', text: 'Hiện tượng thoái hóa bọc.' },
    { key: 'mt4', label: 'MT4 Xương chết', color: '#b45309', text: 'Mảnh xương chết.' }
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
          title: 'Hình 1 · Lâm sàng, Đại thể & X-quang u nguyên bào tạo men',
          time: '00:42',
          src: 'Hinh_anh_Giai_phau_benh/02_Anh_dau_hieu_lam_sang/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhDauHieu_01_XuongHam_UNguyenBaoTaoMen.jpg',
          imgY: 74,
          stageH: 485,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'U hay ở phần sau & cành lên xương hàm dưới: làm phồng xương, thủng vỏ xương và thấu quang dạng bọt xà phòng'
          },
          annotations: [
            {
              id: '31-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 215, py: 85, rx: 32, ry: 28 }],
              note: {
                x: 8,
                y: 82,
                w: 150,
                html: '<strong>Lâm sàng:</strong> u phát triển lớn làm phồng xương hàm, gây biến dạng mặt'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 183, toPy: 85, curve: -14 }]
            },
            {
              id: '31-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 390, py: 105, rx: 40, ry: 32 }],
              note: {
                x: 822,
                y: 86,
                w: 150,
                html: '<strong>Đại thể:</strong> u không vỏ bao, dạng đặc &amp; bọc xen lẫn, làm thủng vỏ xương ăn lan ra ngoài'
              },
              leaders: [{ fromX: 822, fromY: 130, toPx: 430, toPy: 105, curve: 14 }]
            },
            {
              id: '31-1c',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 205, py: 290, rx: 44, ry: 32 }],
              note: {
                x: 8,
                y: 265,
                w: 150,
                html: '<strong>X-quang:</strong> hốc thấu quang bờ rõ (nhiều hốc giống <strong>bọt xà phòng / tổ ong</strong>), đẩy lệch R8 &amp; tiêu chân R6–R7'
              },
              leaders: [{ fromX: 158, fromY: 320, toPx: 161, toPy: 290, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '01:54',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: niêm mạc miệng phủ trên mô đệm sợi đặc chứa các đám tế bào u to nhỏ không đều & mảnh xương chết'
          },
          annotations: [
            {
              id: '31-2a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 245, py: 42, rx: 48, ry: 18 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> của niêm mạc miệng phủ phía trên'
              },
              leaders: [{ fromX: 158, fromY: 108, toPx: 197, toPy: 42, curve: -18 }]
            },
            {
              id: '31-2b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 492, py: 123, r: 15 },
                { type: 'ellipse', px: 262, py: 182, rx: 20, ry: 14 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mảnh xương chết</strong> nằm trong mô đệm sợi đặc cạnh các đám tế bào u'
              },
              leaders: [{ fromX: 822, fromY: 178, toPx: 507, toPy: 123, curve: -18 }]
            },
            {
              id: '31-2c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 380, py: 140, rx: 52, ry: 40 },
                { type: 'ellipse', px: 240, py: 240, rx: 60, ry: 42 }
              ],
              note: {
                x: 205,
                y: 452,
                w: 470,
                badge: 'MT1',
                html: '<strong>Các đám tế bào u</strong> to nhỏ không đều (có vùng thoái hóa bọc tạo khoang trống) nằm trong mô đệm sợi giàu collagen'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 240, toPy: 282, curve: -18 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Cấu trúc dạng nang, Phân cực ngược & Chuyển sản gai',
      subHeading: 'Mục tiêu 1, 2 & 4 · (02:14 – 03:48)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Biểu mô niêm mạc miệng & Các đám tế bào u dạng nang',
          time: '02:14',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_02.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Niêm mạc miệng có mào biểu bì nhọn cắm sâu vào mô đệm; bên dưới là các đám tế bào u dạng nang to nhỏ không đều'
          },
          annotations: [
            {
              id: '31-3a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 495, py: 55, rx: 36, ry: 22 },
                { type: 'ellipse', px: 575, py: 150, rx: 32, ry: 22 }
              ],
              note: {
                x: 822,
                y: 112,
                w: 150,
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> của niêm mạc miệng với các mào biểu bì nhọn'
              },
              leaders: [
                { fromX: 822, fromY: 148, toPx: 531, toPy: 55, curve: -22 },
                { fromX: 822, fromY: 168, toPx: 607, toPy: 150, curve: 14 }
              ]
            },
            {
              id: '31-3b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 252, py: 88, rx: 46, ry: 26, rot: 36 },
                { type: 'ellipse', px: 125, py: 145, rx: 34, ry: 50 },
                { type: 'ellipse', px: 326, py: 315, rx: 38, ry: 20 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u dạng nang:</strong> viền ngoài tế bào trụ xếp hàng rào, trung tâm sắp xếp lỏng lẻo hơn'
              },
              leaders: [
                { fromX: 158, fromY: 185, toPx: 91, toPy: 145, curve: -16 },
                { fromX: 158, fromY: 168, toPx: 206, toPy: 88, curve: -24 }
              ]
            },
            {
              id: '31-3c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 108, py: 326, rx: 36, ry: 24 }],
              note: {
                x: 205,
                y: 452,
                w: 440,
                badge: 'MT1',
                html: '<strong>Các đám dạng nang nhỏ</strong> nằm rải rác sâu trong mô đệm giàu sợi collagen'
              },
              leaders: [
                { fromX: 330, fromY: 452, toPx: 144, toPy: 326, curve: -22 },
                { fromX: 430, fromY: 452, toPx: 326, toPy: 335, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Mào biểu bì, Mảnh xương chết & Đám tế bào u dạng nang',
          time: '02:40',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường khác: biểu mô niêm mạc miệng (trái), mảnh xương chết tím đậm bờ nham nhở (phải) & đám tế bào u (dưới)'
          },
          annotations: [
            {
              id: '31-4a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 282, py: 126, rx: 48, ry: 22, rot: -28 },
                { type: 'ellipse', px: 96, py: 245, rx: 44, ry: 22, rot: -38 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                html: '<strong>Biểu mô lát tầng niêm mạc miệng</strong> (có các mào biểu bì nhọn cắm vào mô đệm)'
              },
              leaders: [{ fromX: 158, fromY: 200, toPx: 62, toPy: 245, curve: 16 }]
            },
            {
              id: '31-4b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 595, py: 198, rx: 22, ry: 20 }],
              note: {
                x: 822,
                y: 175,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mảnh xương chết</strong> — bắt màu tím đậm, bờ nham nhở nằm trong mô đệm'
              },
              leaders: [{ fromX: 822, fromY: 215, toPx: 617, toPy: 198, curve: 16 }]
            },
            {
              id: '31-4c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 326, py: 295, rx: 46, ry: 32 },
                { type: 'ellipse', px: 212, py: 310, rx: 24, ry: 22 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT1',
                html: '<strong>Đám tế bào u dạng nang:</strong> tế bào ngoại vi hình trụ xếp hàng rào, trung tâm sắp xếp lỏng lẻo'
              },
              leaders: [
                { fromX: 350, fromY: 452, toPx: 212, toPy: 332, curve: -18 },
                { fromX: 460, fromY: 452, toPx: 326, toPy: 327, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Phóng đại lớn đám dạng nang: Phân cực ngược & Chuyển sản gai',
          time: '03:06',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_04.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cấu trúc dạng nang điển hình (thường gặp nhất): giống cơ quan men, có phân cực ngược & tế bào chuyển sản gai'
          },
          annotations: [
            {
              id: '31-5a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 222, py: 190, rx: 48, ry: 34 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào trung tâm hình sao / hình thoi</strong> — liên kết tạo mạng lưới lỏng lẻo (lưới sao)'
              },
              leaders: [{ fromX: 158, fromY: 165, toPx: 174, toPy: 190, curve: -16 }]
            },
            {
              id: '31-5b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 104, py: 64, rx: 24, ry: 18 },
                { type: 'ellipse', px: 205, py: 319, rx: 26, ry: 18 }
              ],
              note: {
                x: 8,
                y: 268,
                w: 150,
                html: '<strong>Mô đệm sợi</strong> giàu collagen, nguyên bào sợi &amp; thấm nhập tế bào viêm (dấu *)'
              },
              leaders: [{ fromX: 158, fromY: 312, toPx: 179, toPy: 319, curve: 14 }]
            },
            {
              id: '31-5c',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 538, py: 224, rx: 30, ry: 18 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chuyển sản gai:</strong> tế bào đa diện, bào tương nhiều màu hồng, có <strong>cầu liên bào</strong>'
              },
              leaders: [{ fromX: 822, fromY: 235, toPx: 568, toPy: 224, curve: 16 }]
            },
            {
              id: '31-5d',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 472, py: 270, rx: 38, ry: 16, rot: -15 }],
              note: {
                x: 340,
                y: 458,
                w: 470,
                badge: 'MT2',
                html: '<strong>Hiện tượng phân cực ngược:</strong> tế bào ngoại vi hình trụ xếp hàng rào, <strong>nhân lệch vào phía trong</strong> (xa màng đáy) giống nguyên bào tạo men'
              },
              leaders: [{ fromX: 590, fromY: 458, toPx: 472, toPy: 286, curve: 18 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Thoái hóa bọc, Đám dạng gai & Đám dạng đám rối',
      subHeading: 'Mục tiêu 1 & Mục tiêu 3 · (03:49 – 04:48)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Hiện tượng thoái hóa bọc trong đám tế bào u dạng nang',
          time: '03:49',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trong đám dạng nang có nhân phân cực ngược & mạng lưới sao trung tâm, xuất hiện các hốc trống do tế bào u thoái hóa bọc'
          },
          annotations: [
            {
              id: '31-6a',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 228, py: 155, rx: 26, ry: 18 },
                { type: 'ellipse', px: 305, py: 232, rx: 40, ry: 32 }
              ],
              note: {
                x: 8,
                y: 168,
                w: 150,
                badge: 'MT3',
                html: '<strong>Hiện tượng thoái hóa bọc:</strong> các tế bào u trung tâm thoái hóa để lại hốc trống chứa dịch'
              },
              leaders: [
                { fromX: 158, fromY: 205, toPx: 202, toPy: 155, curve: -18 },
                { fromX: 158, fromY: 226, toPx: 265, toPy: 232, curve: 20 }
              ]
            },
            {
              id: '31-6b',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 160, py: 278, rx: 42, ry: 18, rot: 45 }],
              note: {
                x: 245,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Viền tế bào ngoại vi hình trụ</strong> xếp hàng rào, nhân phân cực ngược bao quanh đám u'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 160, toPy: 296, curve: -22 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Đám tế bào u dạng gai (chuyển sản gai rộng) & Thoái hóa bọc nhỏ',
          time: '04:12',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_06.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đám dạng nang có nhiều tế bào chuyển sản gai thay thế phần lớn tế bào hình sao/thoi → gọi là đám dạng gai'
          },
          annotations: [
            {
              id: '31-7a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 238, py: 178, rx: 48, ry: 28 }],
              note: {
                x: 8,
                y: 158,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u dạng gai:</strong> chuyển sản gai thay thế phần lớn vùng trung tâm'
              },
              leaders: [{ fromX: 158, fromY: 196, toPx: 190, toPy: 178, curve: -16 }]
            },
            {
              id: '31-7b',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 406, py: 102, rx: 24, ry: 20 }],
              note: {
                x: 822,
                y: 122,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thoái hóa bọc nhỏ</strong> nằm ngay góc trên phải của đám tế bào u'
              },
              leaders: [{ fromX: 822, fromY: 158, toPx: 430, toPy: 102, curve: -18 }]
            },
            {
              id: '31-7c',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 68, py: 312, rx: 24, ry: 26 }],
              note: {
                x: 195,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Tế bào ngoại vi hình trụ</strong> vẫn giữ rõ hiện tượng phân cực ngược của nhân'
              },
              leaders: [{ fromX: 330, fromY: 452, toPx: 92, toPy: 312, curve: -22 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Đám tế bào u dạng đám rối (các dải tế bào thông nối nhau)',
          time: '04:30',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_31_U_nguyen_bao_tao_men/Bai31_AnhViThe_07.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cấu trúc dạng đám rối: các đám lớn tế bào u gồm những dải tế bào thông nối nhau chằng chịt như mạng lưới'
          },
          annotations: [
            {
              id: '31-8a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 165, py: 245, rx: 46, ry: 36 },
                { type: 'ellipse', px: 292, py: 305, rx: 42, ry: 26 }
              ],
              note: {
                x: 8,
                y: 205,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u dạng đám rối:</strong> các dải tế bào u thông nối nhau trong mô đệm mạch máu'
              },
              leaders: [{ fromX: 158, fromY: 252, toPx: 119, toPy: 245, curve: -14 }]
            },
            {
              id: '31-8b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 420, py: 120, rx: 58, ry: 44 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám dạng nang &amp; thoái hóa bọc</strong> ở vùng kế cận trong cùng tiêu bản'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 478, toPy: 120, curve: -18 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U nguyên bào tạo men (04:30)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Kiểu sắp xếp đặc trưng:</strong> các đám tế bào u giống cơ quan men, gặp nhiều nhất là <strong>dạng nang</strong>; ngoài ra có <strong>dạng đám rối</strong> (dải thông nối) và <strong>dạng gai</strong> (chuyển sản gai ở trung tâm).'
      },
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">2. Phân cực ngược (tiêu chuẩn cốt lõi):</strong> lớp tế bào ngoại vi hình trụ xếp hàng rào, nhân bị đẩy lệch về cực đỉnh (vào trong, xa màng đáy).'
      },
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">3. Thoái hóa bọc:</strong> các tế bào hình sao/thoi ở trung tâm đám u thoái hóa để lại các hốc bọc nhỏ.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Xâm nhập xương:</strong> u không có vỏ bao, xâm nhập đục thủng xương hàm để lại các <strong>mảnh xương chết</strong> tím đậm, bờ nham nhở.'
      }
    ]
  }
};
