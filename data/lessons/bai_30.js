// Bài 30: Bọc chân răng — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '30',
  title: 'Bọc chân răng',
  subtitle: 'Nang quanh chóp',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế bệnh sinh:</strong> Bọc do răng liên quan phản ứng viêm thường gặp nhất (nang quanh chóp). Xảy ra quanh chóp răng chết tủy (đa số do sâu răng) → viêm hoại tử lan quanh chóp kích thích <strong>đám tế bào biểu mô Malassez</strong> còn sót tăng sản → các tế bào trung tâm thoái triển, hoại tử tạo lòng bọc. Xương hàm trên &gt; hàm dưới; thường &lt; 1 cm.',

  objectives: [
    {
      key: 'mt1',
      label: 'MT1 Biểu mô',
      color: '#1d4ed8',
      text: 'Biểu mô lát tầng lót vách bọc. Một số tế bào chuyển sản thành tế bào đài tiết nhầy và tế bào trụ có lông chuyển.'
    },
    {
      key: 'mt2',
      label: 'MT2 Lòng bọc',
      color: '#0284c7',
      text: 'Lòng bọc chứa dịch và tinh thể cholesterol.'
    },
    {
      key: 'mt3',
      label: 'MT3 Viêm & Sợi',
      color: '#881337',
      text: 'Mô sợi vách bọc tăng sinh, thấm nhập limphô bào, tương bào, đại thực bào.'
    },
    {
      key: 'mt4',
      label: 'MT4 Xương & Tạo cốt bào',
      color: '#b45309',
      text: 'Bè xương phản ứng. Tạo cốt bào.'
    }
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
          title: 'Hình 1 · Lâm sàng & X-quang bọc chân răng',
          time: '01:05',
          src: 'Hinh_anh_Giai_phau_benh/02_Anh_dau_hieu_lam_sang/Bai_30_Boc_chan_rang/Bai30_AnhDauHieu_01_XuongHam_BocChanRang.jpg',
          cropTop: 93,
          cropH: 196,
          imgY: 58,
          stageH: 328,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng & X-quang: bọc thường nhỏ (< 1 cm), lớn chậm, phá hủy từ từ xương ổ răng'
          },
          annotations: [
            {
              id: '1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 178, py: 192, rx: 28, ry: 24 }],
              note: {
                x: 8,
                y: 82,
                w: 150,
                html: '<strong>Khối sưng phồng dưới niêm mạc nướu</strong> — vùng răng chết tủy (có thể đau, sưng hoặc không triệu chứng)'
              },
              leaders: [{ fromX: 158, fromY: 138, toPx: 150, toPy: 192, curve: -16 }]
            },
            {
              id: '1b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 529, py: 239, rx: 34, ry: 24 }],
              note: {
                x: 822,
                y: 82,
                w: 150,
                html: '<strong>Hốc thấu quang giới hạn rõ</strong> — quanh chóp răng chết tủy (phía trên thấy các miếng trám răng)'
              },
              leaders: [{ fromX: 822, fromY: 138, toPx: 563, toPy: 239, curve: 18 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất (2 lát cắt mô)',
          time: '02:08 – 02:46',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quan sát ở độ phóng đại nhỏ nhất (2 lát cắt mô): tổn thương dạng bọc có lòng bọc ở giữa và vách bọc dày bao quanh'
          },
          annotations: [
            {
              id: '2a-left',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 156, py: 94, rx: 42, ry: 24 }],
              note: {
                x: 8,
                y: 84,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lòng bọc chứa dịch hồng</strong> &amp; vạch hình kim trắng (tinh thể cholesterol)'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 114, toPy: 94, curve: -18 }]
            },
            {
              id: '2a-right',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 459, py: 68, rx: 30, ry: 20 },
                { type: 'ellipse', px: 446, py: 278, rx: 24, ry: 20 }
              ],
              note: {
                x: 822,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lòng bọc</strong> (2 lát cắt): chất dịch màu hồng + dấu tích tinh thể cholesterol (dấu *)'
              },
              leaders: [
                { fromX: 822, fromY: 152, toPx: 489, toPy: 68, curve: -24 },
                { fromX: 822, fromY: 176, toPx: 470, toPy: 278, curve: 28 }
              ]
            },
            {
              id: '2b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 193, py: 60, rx: 28, ry: 13 },
                { type: 'ellipse', px: 301, py: 158, rx: 28, ry: 13 },
                { type: 'ellipse', px: 221, py: 275, rx: 28, ry: 13 }
              ],
              note: {
                x: 178,
                y: 452,
                w: 325,
                badge: 'MT1',
                html: '<strong>Vách bọc lót lớp biểu mô lát tầng</strong> — có chỗ dày, chỗ mỏng (các mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 305, fromY: 452, toPx: 221, toPy: 288, curve: -22 },
                { fromX: 380, fromY: 452, toPx: 301, toPy: 171, curve: 24 }
              ]
            },
            {
              id: '2c-left',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 144, py: 126, rx: 26, ry: 18 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng thấm nhập nhiều tế bào viêm</strong> màu tím trên nền mô sợi màu hồng'
              },
              leaders: [{ fromX: 158, fromY: 276, toPx: 120, toPy: 134, curve: -22 }]
            },
            {
              id: '2c-right',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 392, py: 248, rx: 25, ry: 24 }],
              note: {
                x: 540,
                y: 452,
                w: 290,
                badge: 'MT3',
                html: '<strong>Mô sợi vách bọc &amp; ổ viêm mạn tính</strong> (khối tế bào viêm tím đậm)'
              },
              leaders: [{ fromX: 650, fromY: 452, toPx: 392, toPy: 272, curve: 22 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Biểu mô lót vách bọc, Chuyển sản bề mặt & Tinh thể cholesterol',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:47 – 03:48)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Độ phóng đại vừa: Biểu mô lót vách bọc & Lòng bọc đầy tinh thể cholesterol',
          time: '02:47 – 03:07',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_02.jpg',
          imgY: 98,
          stageH: 556,
          headerNote: {
            x: 170,
            y: 6,
            w: 640,
            text: 'Phóng đại vừa: đối chiếu biểu mô lát tầng lót vách bọc (chỗ mỏng – chỗ tăng sản dày) và lòng bọc chứa tinh thể cholesterol'
          },
          annotations: [
            {
              id: '3a-thin',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 290, py: 94, rx: 26, ry: 16 },
                { type: 'ellipse', px: 98, py: 162, rx: 22, ry: 14 }
              ],
              note: {
                x: 325,
                y: 42,
                w: 320,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> — chỗ mỏng chỉ vài lớp tế bào'
              },
              leaders: [{ fromX: 460, fromY: 92, toPx: 290, toPy: 78, curve: -12 }]
            },
            {
              id: '3a-thick',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 606, py: 168, rx: 30, ry: 20 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đoạn biểu mô tăng sản dày</strong> — gồm nhiều lớp tế bào'
              },
              leaders: [{ fromX: 822, fromY: 235, toPx: 636, toPy: 168, curve: 18 }]
            },
            {
              id: '3b',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 118, py: 208, rx: 66, ry: 36 },
                { type: 'circle', px: 230, py: 131, r: 18 }
              ],
              note: {
                x: 8,
                y: 232,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lòng bọc chứa dịch hồng &amp; tinh thể cholesterol hình kim</strong> (các khe trắng nhọn 2 đầu)'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 52, toPy: 208, curve: -20 }]
            },
            {
              id: '3c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 190, py: 306, rx: 84, ry: 26 }],
              note: {
                x: 205,
                y: 472,
                w: 405,
                badge: 'MT3',
                html: '<strong>Vách bọc mô sợi thấm nhập nhiều tế bào viêm</strong> (vùng màu tím đậm bên dưới biểu mô)'
              },
              leaders: [{ fromX: 360, fromY: 472, toPx: 190, toPy: 332, curve: -18 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phóng đại lớn (kính lúp): Biểu mô lát tầng nhiều lớp & Tinh thể cholesterol',
          time: '03:08 – 03:20',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 532,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn: tế bào biểu mô thoái hóa để lại dịch hồng + tinh thể cholesterol; vách lót biểu mô lát tầng không sừng hóa nhiều lớp'
          },
          annotations: [
            {
              id: '4a',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 306, py: 161, rx: 40, ry: 10 },
                { type: 'ellipse', px: 362, py: 125, rx: 11, ry: 34, rot: 18 }
              ],
              note: {
                x: 8,
                y: 138,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tinh thể cholesterol hình kim</strong> — trên nền dịch hồng do tế bào biểu mô thoái hóa để lại'
              },
              leaders: [
                { fromX: 158, fromY: 188, toPx: 266, toPy: 161, curve: 18 },
                { fromX: 158, fromY: 168, toPx: 350, toPy: 120, curve: -36 }
              ]
            },
            {
              id: '4b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 370, py: 205, rx: 58, ry: 22, rot: -45 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> — gồm nhiều lớp tế bào xếp chồng rõ nét'
              },
              leaders: [{ fromX: 822, fromY: 240, toPx: 412, toPy: 200, curve: -20 }]
            },
            {
              id: '4c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 430, py: 255, rx: 30, ry: 22 }],
              note: {
                x: 525,
                y: 452,
                w: 285,
                badge: 'MT3',
                html: '<strong>Mô sợi vách bọc</strong> nằm sát bên dưới lớp biểu mô lót'
              },
              leaders: [{ fromX: 640, fromY: 452, toPx: 430, toPy: 277, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Phóng đại rất lớn biểu mô: Tế bào gai có cầu liên bào & Chuyển sản bề mặt',
          time: '03:21 – 03:48',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_04.jpg',
          imgY: 84,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đi dọc theo lớp biểu mô lót vách bọc (lưu ý: có những đoạn vách bọc có thể bị mất hết lớp biểu mô)'
          },
          annotations: [
            {
              id: '5a',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 238, py: 136, r: 17 },
                { type: 'circle', px: 362, py: 78, r: 17 }
              ],
              note: {
                x: 8,
                y: 122,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chuyển sản tế bào đài tiết nhầy</strong> — nằm trên bề mặt, bào tương sáng chứa nhầy'
              },
              leaders: [
                { fromX: 158, fromY: 168, toPx: 221, toPy: 136, curve: 18 },
                { fromX: 158, fromY: 146, toPx: 345, toPy: 78, curve: -36 }
              ]
            },
            {
              id: '5b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 467, py: 29, rx: 30, ry: 17 }],
              note: {
                x: 822,
                y: 86,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chuyển sản tế bào trụ có lông chuyển</strong> — bờ tự do có hàng lông chuyển mịn'
              },
              leaders: [{ fromX: 822, fromY: 120, toPx: 497, toPy: 29, curve: -22 }]
            },
            {
              id: '5c',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 370, py: 198, rx: 24, ry: 16 },
                { type: 'ellipse', px: 262, py: 282, rx: 24, ry: 16 }
              ],
              note: {
                x: 225,
                y: 458,
                w: 490,
                badge: 'MT1',
                html: '<strong>Các tế bào gai (lớp trung gian)</strong> — hình đa diện, bào tương ái toan, có <strong>cầu liên bào</strong> bắt ngang khe liên kết các tế bào'
              },
              leaders: [
                { fromX: 390, fromY: 458, toPx: 262, toPy: 298, curve: -22 },
                { fromX: 525, fromY: 458, toPx: 370, toPy: 214, curve: 26 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Mô sợi tăng sinh, Thấm nhập viêm mạn tính & Mạch máu tân sinh',
      subHeading: 'Mục tiêu 3 (và cholesterol trong mô đệm) · (03:49 – 04:29)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Mô đệm vách bọc: Mô sợi tăng sinh, Thấm nhập viêm & Cholesterol trong vách',
          time: '03:49 – 04:07',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quan sát mô đệm vách bọc: mô sợi tăng sinh giàu collagen, thấm nhập tế bào viêm và tinh thể cholesterol lắng đọng ngay trong vách'
          },
          annotations: [
            {
              id: '6a',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 485, py: 118, rx: 64, ry: 40 },
                { type: 'ellipse', px: 362, py: 178, rx: 26, ry: 18 }
              ],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi vách bọc tăng sinh</strong> — có nhiều sợi collagen màu hồng và các nguyên bào sợi'
              },
              leaders: [{ fromX: 822, fromY: 190, toPx: 549, toPy: 118, curve: -20 }]
            },
            {
              id: '6b',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 106, py: 302, rx: 74, ry: 42 }],
              note: {
                x: 8,
                y: 248,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thấm nhập nhiều tế bào viêm</strong> — tụ tập dày đặc màu tím trong mô đệm (dấu * xanh nhạt)'
              },
              leaders: [{ fromX: 158, fromY: 302, toPx: 32, toPy: 302, curve: -18 }]
            },
            {
              id: '6c',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 252, py: 272, rx: 36, ry: 11 }],
              note: {
                x: 255,
                y: 452,
                w: 435,
                badge: 'MT2',
                html: '<strong>Tinh thể cholesterol lắng đọng trong mô đệm vách bọc</strong> — có thể gặp ngay trong vách ngoài lòng bọc'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 252, toPy: 283, curve: -18 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Vùng viêm mạn tính & Mạch máu tân sinh trong vách bọc',
          time: '04:08 – 04:18',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_06.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Thành phần thấm nhập chủ yếu là limphô bào, tương bào, đại thực bào xen giữa các mạch máu tân sinh'
          },
          annotations: [
            {
              id: '7a-top',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 365, py: 176, rx: 48, ry: 18, rot: 32 }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mạch máu tân sinh</strong> — thành mỏng, lót tế bào nội mô sáng, xen giữa các tế bào viêm'
              },
              leaders: [{ fromX: 822, fromY: 186, toPx: 406, toPy: 188, curve: -20 }]
            },
            {
              id: '7a-bot',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 164, py: 322, rx: 46, ry: 17, rot: 35 }],
              note: {
                x: 178,
                y: 452,
                w: 290,
                badge: 'MT3',
                html: '<strong>Mạch máu tân sinh</strong> (lòng mạch hẹp chạy chéo trong mô viêm)'
              },
              leaders: [{ fromX: 315, fromY: 452, toPx: 164, toPy: 339, curve: -18 }]
            },
            {
              id: '7b',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 530, py: 260, rx: 66, ry: 46 }],
              note: {
                x: 515,
                y: 452,
                w: 325,
                badge: 'MT3',
                html: '<strong>Đám tế bào viêm mạn tính dày đặc</strong> (limphô bào, tương bào, đại thực bào)'
              },
              leaders: [{ fromX: 695, fromY: 452, toPx: 530, toPy: 306, curve: 18 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại rất lớn: Phân biệt Tương bào · Limphô bào · Đại thực bào',
          time: '04:19 – 04:29',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_07.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Ở độ phóng đại rất lớn — phân biệt dễ dàng 3 loại tế bào viêm mạn tính đặc trưng trên vách bọc:'
          },
          annotations: [
            {
              id: '8a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 410, py: 146, r: 19 },
                { type: 'circle', px: 342, py: 185, r: 17 }
              ],
              note: {
                x: 8,
                y: 138,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tương bào</strong> — nhân tròn lệch một bên, bào tương ái kiềm rộng (mũi tên xanh nhạt)'
              },
              leaders: [
                { fromX: 158, fromY: 196, toPx: 325, toPy: 185, curve: 20 },
                { fromX: 158, fromY: 174, toPx: 391, toPy: 146, curve: -34 }
              ]
            },
            {
              id: '8b',
              mt: 'mt3',
              color: '#c2410c',
              shapes: [{ type: 'ellipse', px: 550, py: 127, rx: 24, ry: 15 }],
              note: {
                x: 822,
                y: 112,
                w: 150,
                badge: 'MT3',
                html: '<strong>Limphô bào</strong> — nhỏ, nhân tròn bắt màu đậm gần kín tế bào (mũi tên trắng)'
              },
              leaders: [{ fromX: 822, fromY: 158, toPx: 574, toPy: 127, curve: -18 }]
            },
            {
              id: '8c',
              mt: 'mt3',
              color: '#4338ca',
              shapes: [
                { type: 'circle', px: 320, py: 260, r: 18 },
                { type: 'circle', px: 524, py: 226, r: 18 },
                { type: 'circle', px: 488, py: 276, r: 18 }
              ],
              note: {
                x: 225,
                y: 458,
                w: 500,
                badge: 'MT3',
                html: '<strong>Đại thực bào</strong> — kích thước lớn, nhân bầu dục sáng màu, bào tương rộng (3 mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 350, fromY: 458, toPx: 320, toPy: 278, curve: -20 },
                { fromX: 495, fromY: 458, toPx: 488, toPy: 294, curve: 14 },
                { fromX: 605, fromY: 458, toPx: 524, toPy: 244, curve: 32 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Bè xương phản ứng, Tạo cốt bào & Tóm tắt chẩn đoán',
      subHeading: 'Mục tiêu 4 · (04:30 – 05:15)',
      figures: [
        {
          id: 'fig-9',
          title: 'Hình 9 · Quang trường khác: Biểu mô mỏng, Mô sợi ít viêm & Mảnh xương phản ứng',
          time: '04:30 – 04:48',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_08.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường khác: biểu mô lót mỏng, mô sợi tăng sinh thấm nhập rải rác ít tế bào viêm và mảnh xương phản ứng'
          },
          annotations: [
            {
              id: '9a',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 114, py: 102, rx: 28, ry: 58, rot: 16 }],
              note: {
                x: 8,
                y: 116,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mảnh xương phản ứng</strong> — màu hồng đỏ đậm (bọc phá hủy xương ổ răng kích thích tạo xương mới)'
              },
              leaders: [{ fromX: 158, fromY: 166, toPx: 86, toPy: 102, curve: -18 }]
            },
            {
              id: '9b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 392, py: 175, rx: 14, ry: 65, rot: -3 }],
              note: {
                x: 822,
                y: 128,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lót vách bọc mỏng</strong> — tại đoạn này chỉ còn vài lớp tế bào'
              },
              leaders: [{ fromX: 822, fromY: 174, toPx: 406, toPy: 175, curve: -22 }]
            },
            {
              id: '9c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 268, py: 232, rx: 56, ry: 42, dashed: true }],
              note: {
                x: 215,
                y: 452,
                w: 420,
                badge: 'MT3',
                html: '<strong>Mô sợi vách bọc tăng sinh</strong> — nhiều sợi collagen, nguyên bào sợi; thấm nhập rải rác ít tế bào viêm'
              },
              leaders: [{ fromX: 425, fromY: 452, toPx: 268, toPy: 274, curve: -16 }]
            },
            {
              id: '9d',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [],
              note: {
                x: 822,
                y: 295,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lòng bọc</strong> (bên phải) — dịch hồng &amp; mảnh biểu mô bong tróc'
              },
              leaders: [{ fromX: 822, fromY: 332, toPx: 545, toPy: 225, curve: 18, dashed: true }]
            }
          ]
        },
        {
          id: 'fig-10',
          title: 'Hình 10 · Kính lúp: Bè xương phản ứng & Các tạo cốt bào viền xung quanh',
          time: '04:49 – 05:15',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_30_Boc_chan_rang/Bai30_AnhViThe_09.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn mảnh xương phản ứng: bè xương màu hồng đậm có hàng tạo cốt bào viền sát xung quanh'
          },
          annotations: [
            {
              id: '10a',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 153, py: 142, rx: 30, ry: 92, rot: 14 }],
              note: {
                x: 8,
                y: 84,
                w: 150,
                badge: 'MT4',
                html: '<strong>Bè xương phản ứng</strong> — khối chất nền xương màu hồng đậm nằm trong mô sợi'
              },
              leaders: [{ fromX: 158, fromY: 124, toPx: 125, toPy: 98, curve: -18 }]
            },
            {
              id: '10b',
              mt: 'mt4',
              color: '#15803d',
              shapes: [
                { type: 'ellipse', px: 147, py: 113, rx: 14, ry: 16 },
                { type: 'ellipse', px: 154, py: 212, rx: 14, ry: 14 }
              ],
              note: {
                x: 8,
                y: 238,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tạo cốt bào</strong> — các tế bào hình vuông/bầu dục xếp viền sát quanh bờ bè xương (mũi tên vàng)'
              },
              leaders: [
                { fromX: 158, fromY: 280, toPx: 140, toPy: 214, curve: -18 },
                { fromX: 158, fromY: 262, toPx: 133, toPy: 115, curve: -58 }
              ]
            },
            {
              id: '10c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [],
              note: {
                x: 822,
                y: 190,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đối chiếu toàn cảnh:</strong> biểu mô lót mỏng (giữa) &amp; lòng bọc chứa dịch hồng (bên phải)'
              },
              leaders: [{ fromX: 822, fromY: 234, toPx: 398, toPy: 195, curve: -16, dashed: true }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt đủ tiêu chuẩn chẩn đoán: Bọc chân răng (04:48)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Vách bọc lót biểu mô lát tầng:</strong> không sừng hóa, chỗ dày chỗ mỏng (có đoạn mất biểu mô). Có thể chuyển sản <strong>tế bào đài tiết nhầy</strong> hoặc <strong>tế bào trụ có lông chuyển</strong>; lớp giữa thấy <strong>tế bào gai có cầu liên bào</strong>.'
      },
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">2. Lòng bọc:</strong> chứa dịch ái toan màu hồng và các <strong>tinh thể cholesterol</strong> hình kim trắng (cũng có thể lắng đọng trong mô đệm vách bọc).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Mô đệm vách bọc:</strong> mô sợi tăng sinh (nhiều collagen + nguyên bào sợi), mạch máu tân sinh và thấm nhập tế bào viêm mạn tính: <strong>limphô bào, tương bào, đại thực bào</strong>.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Xương phản ứng:</strong> bọc lớn dần phá hủy xương ổ răng kích thích tạo xương → thấy <strong>bè xương phản ứng</strong> màu hồng có hàng <strong>tạo cốt bào</strong> viền xung quanh.'
      }
    ]
  }
};
