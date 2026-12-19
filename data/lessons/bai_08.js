// Bài 08: Sẹo lồi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '08',
  title: 'Sẹo lồi',
  subtitle: 'Tăng sinh quá mức mô sợi collagen & hyalin hóa trong quá trình lành vết thương ở da (Keloid)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Ở da, tổn thương chỉ giới hạn trong lớp biểu bì sẽ lành bằng tái tạo lớp biểu mô lát tầng sừng hóa; khi tổn thương đi sâu qua biểu bì xuống lớp bì, quá trình sửa chữa gồm cả <strong>tái tạo</strong> và <strong>hóa sẹo</strong>. Nếu sự lành vết thương diễn ra bất thường có thể gây không lành vết thương (bục vết thương, loét), sẹo co kéo hoặc <strong>sẹo lồi</strong>. <strong>Sẹo lồi</strong> xảy ra do <strong>hoạt động quá mức của các nguyên bào sợi</strong>, sản xuất quá nhiều sợi collagen làm mô sẹo gồ cao khỏi mặt da và lan rộng vượt ranh giới tổn thương cũ; về sau nhiều bó sợi collagen tăng sinh bị lắng đọng hyalin trở thành <strong>các bó sợi hyalin hóa</strong> đặc trưng.',

  objectives: [
    { key: 'mt1', label: 'MT1 Nguyên bào sợi', color: '#1d4ed8', text: 'Nguyên bào sợi tăng sinh trong mô sẹo.' },
    { key: 'mt2', label: 'MT2 Bó sợi collagen tăng sinh', color: '#b45309', text: 'Các bó sợi collagen tăng sinh dày đặc.' },
    { key: 'mt3', label: 'MT3 Bó sợi hyalin hóa', color: '#be123c', text: 'Các bó sợi hyalin hóa đồng nhất, đậm màu.' }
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
          title: 'Hình 1 · Hình ảnh lâm sàng sẹo lồi ở da',
          time: '00:55 – 01:15',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_01.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: mảng da sậm màu, mật độ chắc, gồ cao hơn bề mặt da xung quanh và lan rộng vượt ra ngoài vùng tổn thương ban đầu'
          },
          annotations: [
            {
              id: '08-1a',
              mt: 'clinical',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 245, py: 185, rx: 145, ry: 48, rot: -38 }],
              note: {
                x: 8,
                y: 125,
                w: 150,
                html: '<strong>Khối sẹo lồi gồ cao:</strong> vùng da sậm màu, bề mặt căng bóng, mật độ chắc, nổi rõ lên khỏi mặt da lành xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 168, toPx: 138, toPy: 222, curve: -12 }]
            },
            {
              id: '08-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 392, py: 98, rx: 64, ry: 52, rot: -25, dashed: true }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                html: '<strong>Bờ sẹo lan rộng:</strong> mô sẹo tăng sinh vượt quá kích thước vết thương ban đầu, tạo các thùy lan ra vùng da kế cận'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 452, toPy: 98, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Toàn cảnh mẫu sinh thiết da sẹo lồi ở độ phóng đại nhỏ',
          time: '01:58 – 02:29',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_02.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Mẫu sinh thiết lấy từ da gồm lớp biểu bì lát tầng sừng hóa phủ bên ngoài và lớp bì dày lên rất nhiều do tăng sinh mô sợi'
          },
          annotations: [
            {
              id: '08-2a-1',
              mt: 'clinical',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 58, py: 182, rx: 14, ry: 78 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Lớp biểu bì (phía trái):</strong> biểu mô lát tầng sừng hóa phủ bên ngoài vùng mô sẹo tăng sinh'
              },
              leaders: [{ fromX: 158, fromY: 165, toPx: 44, toPy: 182, curve: -10 }]
            },
            {
              id: '08-2a-2',
              mt: 'clinical',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 562, py: 182, rx: 16, ry: 78 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Lớp biểu bì (phía phải):</strong> biểu mô lát tầng sừng hóa phủ phía đối diện của mảnh sinh thiết da'
              },
              leaders: [{ fromX: 822, fromY: 165, toPx: 578, toPy: 182, curve: 10 }]
            },
            {
              id: '08-2a-3',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 190, py: 138, rx: 72, ry: 54, dashed: true },
                { type: 'ellipse', px: 406, py: 206, rx: 86, ry: 60, dashed: true }
              ],
              note: {
                x: 240,
                y: 446,
                w: 500,
                badge: 'MT2',
                html: '<strong>Lớp bì tăng kích thước, dày lên rất nhiều</strong> do tình trạng tăng sinh mạnh mô sợi collagen chiếm toàn bộ bề dày lớp bì'
              },
              leaders: [
                { fromX: 420, fromY: 446, toPx: 190, toPy: 192, curve: -14 },
                { fromX: 560, fromY: 446, toPx: 406, toPy: 266, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. So sánh vùng da bình thường với vùng sẹo lồi & đặc điểm ở độ phóng đại trung bình',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (02:30 – 04:02)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2b · So sánh biểu bì & lớp bì vùng sẹo lồi (trái) với vùng gần như bình thường (phải)',
          time: '02:30 – 03:16',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_02.jpg',
          imgY: 70,
          stageH: 532,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Vùng sẹo lồi bên trái làm biểu bì phẳng hơn do giảm mào biểu bì trên nền bì tăng sinh sợi đặc; bên phải còn giữ nhiều mào biểu bì bình thường'
          },
          annotations: [
            {
              id: '08-2b-1',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 54, py: 128, rx: 14, ry: 34 },
                { type: 'ellipse', px: 64, py: 264, rx: 16, ry: 36, rot: -15 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Biểu bì vùng sẹo lồi (trái):</strong> biểu mô lát tầng không bị mỏng đi nhưng trở nên <strong>phẳng hơn</strong> do giảm số lượng các mào biểu bì'
              },
              leaders: [
                { fromX: 158, fromY: 148, toPx: 40, toPy: 128, curve: -12 },
                { fromX: 158, fromY: 185, toPx: 48, toPy: 264, curve: 12 }
              ]
            },
            {
              id: '08-2b-2',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 116, py: 184, rx: 38, ry: 46, dashed: true }],
              note: {
                x: 90,
                y: 446,
                w: 360,
                badge: 'MT2',
                html: '<strong>Lớp bì ngay dưới biểu bì bên trái:</strong> tăng sinh mô sợi rất mạnh, mật độ mô sợi dày đặc đẩy phẳng lớp biểu bì bên trên'
              },
              leaders: [{ fromX: 286, fromY: 446, toPx: 116, toPy: 230, curve: -8 }]
            },
            {
              id: '08-2b-3',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 568, py: 146, rx: 14, ry: 34 },
                { type: 'ellipse', px: 571, py: 276, rx: 15, ry: 34, rot: 12 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Biểu bì vùng bình thường (phải):</strong> biểu mô lát tầng có độ dày bình thường và vẫn còn nhiều <strong>mào biểu bì</strong> lượn sóng'
              },
              leaders: [
                { fromX: 822, fromY: 148, toPx: 582, toPy: 146, curve: -10 },
                { fromX: 822, fromY: 185, toPx: 586, toPy: 276, curve: 12 }
              ]
            },
            {
              id: '08-2b-4',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 526, py: 192, rx: 24, ry: 42, dashed: true }],
              note: {
                x: 530,
                y: 446,
                w: 360,
                html: '<strong>Lớp bì ngay dưới biểu bì bên phải:</strong> gần như bình thường, mô liên kết thưa hơn và mật độ mô sợi không dày đặc'
              },
              leaders: [{ fromX: 696, fromY: 446, toPx: 526, toPy: 234, curve: 8 }]
            }
          ]
        },
        {
          id: 'fig-3a',
          title: 'Hình 3a · Lớp bì dày do tăng sinh mô sợi giàu tế bào nhân hình thoi (vật kính trung bình)',
          time: '03:16 – 03:38',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_03.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Phóng đại trung bình: biểu bì ở góc trên phải; bên dưới là lớp bì dày với rất nhiều tế bào nhân hình thoi trên nền sợi collagen hồng nhạt'
          },
          annotations: [
            {
              id: '08-3a-1',
              mt: 'clinical',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 576, py: 54, rx: 56, ry: 18, rot: 46 }],
              note: {
                x: 822,
                y: 72,
                w: 150,
                html: '<strong>Biểu bì phủ ở góc trên phải:</strong> lớp biểu mô lát tầng sừng hóa làm mốc định hướng bề mặt da'
              },
              leaders: [{ fromX: 822, fromY: 105, toPx: 614, toPy: 58, curve: -10 }]
            },
            {
              id: '08-3a-2',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 146, py: 232, rx: 64, ry: 34, rot: 22, dashed: true },
                { type: 'ellipse', px: 426, py: 244, rx: 56, ry: 32, rot: -18, dashed: true }
              ],
              note: {
                x: 220,
                y: 446,
                w: 500,
                badge: 'MT2',
                html: '<strong>Vùng mô sợi tăng sinh trong lớp bì dày:</strong> tập trung rất nhiều tế bào nhân hình thoi nằm trên nền các bó sợi collagen màu hồng nhạt'
              },
              leaders: [
                { fromX: 360, fromY: 446, toPx: 146, toPy: 268, curve: -14 },
                { fromX: 570, fromY: 446, toPx: 426, toPy: 278, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Bệt hyalin hóa, mạch máu & vùng bó sợi collagen tăng sinh',
      subHeading: 'Mục tiêu 1, Mục tiêu 2 & Mục tiêu 3 · (03:39 – 04:20)',
      figures: [
        {
          id: 'fig-3b',
          title: 'Hình 3b · Các bệt collagen hyalin hóa màu hồng đậm & mạch máu trong vùng sợi tăng sinh',
          time: '03:39 – 04:02',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_03.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Xen giữa mô sợi tăng sinh bắt đầu thấy rõ những bệt collagen hyalin hóa màu hồng đậm và nhiều cấu trúc mạch máu nhỏ'
          },
          annotations: [
            {
              id: '08-3b-1',
              mt: 'mt3',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 148, py: 88, rx: 32, ry: 20, rot: -35 },
                { type: 'ellipse', px: 254, py: 76, rx: 28, ry: 22, rot: 25 }
              ],
              note: {
                x: 8,
                y: 65,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các bệt collagen hyalin hóa:</strong> những dải màu hồng đậm, dày đặc nằm rải rác trong lớp bì tăng sinh sợi'
              },
              leaders: [
                { fromX: 158, fromY: 82, toPx: 228, toPy: 72, curve: -18 },
                { fromX: 158, fromY: 98, toPx: 120, toPy: 88, curve: 8 }
              ]
            },
            {
              id: '08-3b-2',
              mt: 'mt3',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 386, py: 214, rx: 38, ry: 24, rot: -32 }],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng mô sợi collagen bị hyalin hóa:</strong> bắt màu hồng đậm nổi bật hơn hẳn nền sợi collagen hồng nhạt xung quanh'
              },
              leaders: [{ fromX: 822, fromY: 222, toPx: 422, toPy: 206, curve: 12 }]
            },
            {
              id: '08-3b-3',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 187, py: 182, r: 12 },
                { type: 'circle', px: 209, py: 212, r: 12 }
              ],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Các cấu trúc mạch máu:</strong> lòng mạch nhỏ sáng tròn hay bầu dục, có tế bào nội mô lót, phân bố rải rác trong vùng sợi tăng sinh'
              },
              leaders: [
                { fromX: 158, fromY: 240, toPx: 175, toPy: 184, curve: -10 },
                { fromX: 158, fromY: 265, toPx: 197, toPy: 214, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Vùng các bó sợi collagen tăng sinh ở độ phóng đại lớn',
          time: '04:03 – 04:20',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_04.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Độ phóng đại lớn tại vùng tăng sinh collagen: các nguyên bào sợi nằm xếp dọc trên nền bó sợi collagen hồng uốn lượn'
          },
          annotations: [
            {
              id: '08-4a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 389, py: 80, rx: 112, ry: 56 }],
              note: {
                x: 822,
                y: 75,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bó sợi collagen tăng sinh:</strong> tập hợp các nguyên bào sợi nằm trên nền những bó sợi collagen mảnh bắt màu hồng lợt, uốn lượn gợn sóng'
              },
              leaders: [{ fromX: 822, fromY: 115, toPx: 501, toPy: 80, curve: -10 }]
            },
            {
              id: '08-4b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 280, py: 215, rx: 68, ry: 46, rot: 40, dashed: true }],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mật độ nguyên bào sợi cao:</strong> nhiều tế bào hình thoi tăng sinh mạnh chạy theo hướng các bó sợi collagen kế cận'
              },
              leaders: [{ fromX: 158, fromY: 208, toPx: 222, toPy: 215, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Hình thái chi tiết nguyên bào sợi, bó sợi collagen, tế bào sợi & mạch máu',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (04:21 – 05:18)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Phóng đại chi tiết nguyên bào sợi & bó sợi collagen mảnh gợn sóng',
          time: '04:21 – 04:53',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_05.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Vùng phóng đại chi tiết trung tâm quang trường giúp quan sát rõ hình thái nhân nguyên bào sợi và cấu trúc sợi mảnh của bó collagen'
          },
          annotations: [
            {
              id: '08-5a-1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 329, py: 113, rx: 20, ry: 9, rot: -28 },
                { type: 'ellipse', px: 345, py: 132, rx: 18, ry: 8, rot: -20 }
              ],
              note: {
                x: 8,
                y: 110,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nguyên bào sợi:</strong> kích thước lớn (<strong>20–30 µm</strong>), hình thoi, nhân bầu dục thuôn dài, sáng màu và <strong>nhọn về hai đầu</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 138, toPx: 311, toPy: 118, curve: -14 },
                { fromX: 158, fromY: 168, toPx: 328, toPy: 134, curve: 12 }
              ]
            },
            {
              id: '08-5a-2',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 392, py: 88, rx: 28, ry: 13, rot: -45 }],
              note: {
                x: 822,
                y: 90,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bó sợi collagen tăng sinh:</strong> gồm các sợi mảnh bắt màu hồng lợt xếp thành bó mật độ dày đặc, uốn lượn gợn sóng do nguyên bào sợi chế tiết'
              },
              leaders: [{ fromX: 822, fromY: 128, toPx: 412, toPy: 74, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Phân biệt tế bào sợi (fibrocyte) & các mạch máu rải rác giữa mô sợi',
          time: '04:54 – 05:18',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_04.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Nguyên bào sợi sau khi hoàn tất chế tiết sẽ trở thành tế bào sợi có nhân dẹt đậm màu; giữa các bó sợi có rải rác nhiều mạch máu nhỏ'
          },
          annotations: [
            {
              id: '08-5b-1',
              mt: 'mt1',
              color: '#4338ca',
              shapes: [{ type: 'ellipse', px: 156, py: 124, rx: 16, ry: 9, rot: -48 }],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào sợi</strong> (fibrocyte): nguyên bào sợi đã hoàn tất chế tiết, vẫn có dạng hình thoi nhưng <strong>nhân dẹt, mỏng và đậm màu</strong> hơn'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 144, toPy: 128, curve: -10 }]
            },
            {
              id: '08-5b-2',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 452, py: 170, r: 12 },
                { type: 'circle', px: 472, py: 204, r: 13 },
                { type: 'circle', px: 618, py: 289, r: 13 }
              ],
              note: {
                x: 822,
                y: 175,
                w: 150,
                html: '<strong>Các mạch máu nhỏ rải rác:</strong> mao mạch và tiểu mạch có lòng sáng, thành lót tế bào nội mô phân bố giữa nền mô sợi tăng sinh'
              },
              leaders: [
                { fromX: 822, fromY: 192, toPx: 464, toPy: 170, curve: -14 },
                { fromX: 822, fromY: 215, toPx: 485, toPy: 204, curve: 6 },
                { fromX: 822, fromY: 245, toPx: 618, toPy: 276, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Các bó sợi hyalin hóa & so sánh trực tiếp với bó sợi collagen tăng sinh',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (05:19 – 06:08)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Vùng chuyển tiếp giữa bó sợi collagen tăng sinh & các bó sợi hyalin hóa',
          time: '05:19 – 05:27',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_06.jpg',
          cropTop: 0,
          cropH: 290,
          imgY: 70,
          stageH: 400,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Chuyển sang vùng hyalin hóa ở độ phóng đại lớn: đối lập rõ rệt giữa vùng mô sợi giàu tế bào bên trái và các dải hyalin hồng đậm bên phải'
          },
          annotations: [
            {
              id: '08-6a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 122, py: 158, rx: 86, ry: 74, dashed: true }],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng bó sợi collagen tăng sinh:</strong> giàu nguyên bào sợi hình thoi xếp thành luồng trên nền các sợi mảnh hồng nhạt lượn sóng'
              },
              leaders: [{ fromX: 158, fromY: 158, toPx: 36, toPy: 158, curve: 0 }]
            },
            {
              id: '08-6b',
              mt: 'mt3',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 425, py: 215, rx: 148, ry: 28, rot: -10, dashed: true }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Dải collagen hyalin hóa dày:</strong> các bó sợi phồng to, bắt màu hồng đậm đồng nhất và hầu như không có nhân tế bào bên trong'
              },
              leaders: [{ fromX: 822, fromY: 195, toPx: 570, toPy: 200, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7a · Đặc điểm vi thể các bó sợi hyalin hóa ở độ phóng đại lớn',
          time: '05:28 – 05:48',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_07.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Bó sợi collagen bị lắng đọng hyalin trở nên dày, đồng nhất, hồng đậm hơn, mất dạng sợi mảnh và không còn nguyên bào sợi trên nền bó sợi'
          },
          annotations: [
            {
              id: '08-7a-1',
              mt: 'mt3',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 284, py: 124, rx: 46, ry: 17, rot: -14 },
                { type: 'ellipse', px: 344, py: 218, rx: 54, ry: 22, rot: -10 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các bó sợi hyalin hóa đồng nhất, đậm màu:</strong> dải dày màu hồng đậm, mượt đồng nhất và <strong>không còn thấy rõ các sợi mảnh</strong> bên trong'
              },
              leaders: [
                { fromX: 158, fromY: 150, toPx: 240, toPy: 128, curve: -12 },
                { fromX: 158, fromY: 185, toPx: 292, toPy: 222, curve: 12 }
              ]
            },
            {
              id: '08-7a-2',
              mt: 'mt3',
              color: '#9f1239',
              shapes: [
                { type: 'ellipse', px: 526, py: 120, rx: 52, ry: 18, rot: -12 },
                { type: 'ellipse', px: 576, py: 190, rx: 48, ry: 22, rot: -12 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT3',
                html: '<strong>Không thấy nguyên bào sợi trên nền hyalin:</strong> đặc trưng tiêu chuẩn giúp nhận diện sẹo lồi so với sẹo phì đại thông thường'
              },
              leaders: [
                { fromX: 822, fromY: 145, toPx: 576, toPy: 114, curve: -10 },
                { fromX: 822, fromY: 185, toPx: 622, toPy: 184, curve: 10 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 6,
      heading: '5. Đối chiếu trực tiếp bó sợi collagen tăng sinh đan xen bó sợi hyalin hóa',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (05:49 – 06:08)',
      figures: [
        {
          id: 'fig-7b',
          title: 'Hình 7b · So sánh bó sợi collagen tăng sinh nằm kế bên & đan xen các bó sợi hyalin hóa',
          time: '05:49 – 06:08',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_08/Bai08_Clean_07.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đặt cạnh nhau trên cùng quang trường: bó sợi collagen tăng sinh (sợi mảnh hồng nhạt, nhiều nguyên bào sợi) nằm kế bên và đan xen bó hyalin hóa'
          },
          annotations: [
            {
              id: '08-7b-1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 180, py: 50, rx: 38, ry: 18, rot: -12 },
                { type: 'ellipse', px: 96, py: 174, rx: 42, ry: 22, rot: -8 },
                { type: 'ellipse', px: 196, py: 304, rx: 44, ry: 20, rot: -8 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các bó sợi collagen tăng sinh kế bên:</strong> còn rõ từng sợi mảnh hồng lợt lượn sóng và có nhiều nguyên bào sợi hình thoi nằm dọc bó sợi'
              },
              leaders: [
                { fromX: 158, fromY: 142, toPx: 144, toPy: 54, curve: -14 },
                { fromX: 158, fromY: 172, toPx: 54, toPy: 174, curve: 0 },
                { fromX: 158, fromY: 205, toPx: 154, toPy: 304, curve: 14 }
              ]
            },
            {
              id: '08-7b-2',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 416, py: 166, rx: 48, ry: 12, rot: -10 }],
              note: {
                x: 360,
                y: 446,
                w: 340,
                badge: 'MT2',
                html: '<strong>Bó sợi collagen tăng sinh đan xen:</strong> len lỏi trực tiếp vào giữa các bó sợi hyalin hóa, tạo hình ảnh tương phản màu sắc và mật độ tế bào rõ rệt'
              },
              leaders: [{ fromX: 586, fromY: 446, toPx: 416, toPy: 178, curve: 0 }]
            },
            {
              id: '08-7b-3',
              mt: 'mt3',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 526, py: 120, rx: 52, ry: 17, rot: -12, dashed: true },
                { type: 'ellipse', px: 576, py: 190, rx: 48, ry: 20, rot: -12, dashed: true }
              ],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT3',
                html: '<strong>Bó sợi hyalin hóa đối chiếu:</strong> dày, hồng đậm đồng nhất, mất cấu trúc sợi mảnh và vắng nhân tế bào ngay cạnh dải collagen tăng sinh'
              },
              leaders: [
                { fromX: 822, fromY: 165, toPx: 576, toPy: 114, curve: -10 },
                { fromX: 822, fromY: 200, toPx: 622, toPy: 184, curve: 10 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Sẹo lồi (05:49 – 06:13)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Nguyên bào sợi tăng sinh:</strong> tế bào hình thoi kích thước lớn (20–30 µm), nhân bầu dục thuôn dài sáng màu, nhọn hai đầu (phân biệt với tế bào sợi nhân dẹt, mỏng, đậm màu).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Các bó sợi collagen tăng sinh:</strong> các sợi mảnh bắt màu hồng lợt xếp thành bó dày đặc, uốn lượn gợn sóng, giàu nguyên bào sợi, làm lớp bì dày lên và làm phẳng biểu bì bên trên.'
      },
      {
        color: '#be123c',
        html: '<strong style="color:#be123c">3. Các bó sợi hyalin hóa:</strong> bó sợi collagen bị lắng đọng hyalin trở nên dày, đồng nhất, bắt màu hồng đậm hơn, không còn thấy sợi mảnh và không có nguyên bào sợi, nằm đan xen với các bó sợi collagen tăng sinh.'
      }
    ]
  }
};
