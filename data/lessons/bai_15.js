// Bài 15: Nêvi nội bì — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '15',
  title: 'Nêvi nội bì',
  subtitle: 'U sắc tố lành tính xuất phát từ hắc tố bào nằm hoàn toàn trong lớp bì (Intradermal Nevus)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Nêvi (nốt ruồi) là u lành tính của da xuất phát từ các hắc tố bào (có nguồn gốc mào thần kinh); tế bào u gọi là <strong>nêvi bào</strong>. Nêvi mắc phải diễn tiến qua 3 giai đoạn: <em>nêvi tiếp hợp</em> (dát phẳng trong lớp đáy biểu bì) → <em>nêvi kết hợp</em> (di chuyển dần xuống bì, gồ nhẹ) → <strong>nêvi nội bì</strong> (toàn bộ đám nêvi bào đã di chuyển hết vào trong lớp bì, tạo khối hình vòm gồ cao), rồi thoái triển dần ở tuổi trung niên. Khi đi từ bì nông xuống bì sâu, nêvi bào <strong>trưởng thành dần</strong>: nhỏ lại, mất sắc tố melanin và có thể biệt hóa hướng thần kinh thành <strong>cấu trúc giống thể Meissner</strong>.',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám nêvi bào trong lớp bì', color: '#1d4ed8', text: 'Các nêvi bào xếp thành đám nằm trong lớp bì.' },
    { key: 'mt2', label: 'MT2 Nêvi bào ứ đọng mêlanin (bì nông)', color: '#b45309', text: 'Các đám nêvi bào ứ đọng sắc tố mêlanin ở lớp bì nông.' },
    { key: 'mt3', label: 'MT3 Cấu trúc giống thể Meissner', color: '#881337', text: 'Các đám nêvi bào biệt hóa thành cấu trúc giống thể Meissner.' },
    { key: 'mt4', label: 'MT4 Phần phụ da bình thường', color: '#15803d', text: 'Phần phụ da bình thường: nang lông, tuyến bã, tuyến mồ hôi.' }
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
          title: 'Hình 1 · Hình ảnh lâm sàng đại thể nêvi nội bì',
          time: '01:09 – 01:28',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_01.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đại thể vùng đầu cổ và thân mình: dạng sẩn hoặc khối hình vòm gồ cao, màu nâu, giới hạn rõ, đối xứng; có thể mọc lông ở giữa'
          },
          annotations: [
            {
              id: '15-1a',
              mt: 'clinical',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 164, py: 112, r: 18 },
                { type: 'circle', px: 84, py: 222, r: 22 }
              ],
              note: {
                x: 8,
                y: 126,
                w: 150,
                html: '<strong>Nêvi nội bì điển hình:</strong> dạng sẩn hay khối hình vòm gồ lên bề mặt da, màu nâu, giới hạn rõ, đối xứng, kích thước thường 2–7 mm'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 146, toPy: 114, curve: -12 },
                { fromX: 158, fromY: 204, toPx: 64, toPy: 214, curve: 10 }
              ]
            },
            {
              id: '15-1b',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 556, py: 205, rx: 58, ry: 108, rot: -6 }],
              note: {
                x: 822,
                y: 154,
                w: 150,
                html: '<strong>Nêvi kích thước lớn có lông mọc:</strong> đôi khi nốt ruồi có kích thước lớn, giữa khối nêvi có nhiều sợi lông mọc lên'
              },
              leaders: [{ fromX: 822, fromY: 206, toPx: 614, toPy: 200, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2A · Toàn cảnh khối hình vòm đối xứng & Phần phụ da ở lớp bì sâu',
          time: '02:13 – 02:42',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_02.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: nốt ruồi dạng khối hình vòm đối xứng giới hạn rõ; lớp bì sâu bình thường bên dưới không chứa nêvi bào'
          },
          annotations: [
            {
              id: '15-2a-1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 324, py: 132, rx: 264, ry: 118, dashed: true }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                badge: 'MT1',
                html: '<strong>Khối hình vòm đối xứng nhô cao</strong> hơn bề mặt da bình thường xung quanh, giới hạn rõ với lớp bì sâu bên dưới'
              },
              leaders: [{ fromX: 158, fromY: 148, toPx: 60, toPy: 132, curve: -10 }]
            },
            {
              id: '15-2a-2',
              mt: 'mt4',
              color: '#15803d',
              shapes: [
                { type: 'circle', px: 136, py: 274, r: 14 },
                { type: 'circle', px: 378, py: 274, r: 14 }
              ],
              note: {
                x: 8,
                y: 266,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nang lông bình thường</strong> nằm trong lớp bì sâu bình thường bên dưới khối nêvi (hoàn toàn không có nêvi bào)'
              },
              leaders: [{ fromX: 158, fromY: 324, toPx: 122, toPy: 274, curve: 10 }]
            },
            {
              id: '15-2a-3',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 390, py: 328, r: 14 },
                { type: 'circle', px: 196, py: 298, r: 14 }
              ],
              note: {
                x: 822,
                y: 288,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tuyến mồ hôi bình thường</strong> ở lớp bì sâu bên dưới vùng ranh giới của nốt ruồi'
              },
              leaders: [{ fromX: 822, fromY: 346, toPx: 404, toPy: 328, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Kiến trúc tổng thể & Phân bố các đám nêvi bào trong lớp bì',
      subHeading: 'Mục tiêu 1 & Mục tiêu 4 · (02:43 – 03:31)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2B · Biểu bì phủ mỏng, các đám nêvi bào màu tím & nang lông trong khối u',
          time: '02:43 – 03:02',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_02.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bên trong khối hình vòm: lớp biểu bì mỏng phủ bề mặt, các đám nêvi bào tím nằm trên nền collagen hồng đậm và vây quanh nang lông'
          },
          annotations: [
            {
              id: '15-2b-1',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 88, py: 88, rx: 24, ry: 12, rot: -42 },
                { type: 'ellipse', px: 496, py: 88, rx: 24, ry: 12, rot: 36 }
              ],
              note: {
                x: 8,
                y: 86,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp biểu bì mỏng phủ bề mặt:</strong> bao bọc bên ngoài khối nêvi nội bì hình vòm'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 68, toPy: 88, curve: -12 }]
            },
            {
              id: '15-2b-2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 486, py: 112, rx: 40, ry: 30 },
                { type: 'ellipse', px: 253, py: 52, rx: 38, ry: 30 },
                { type: 'ellipse', px: 322, py: 162, rx: 46, ry: 30 }
              ],
              note: {
                x: 822,
                y: 92,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám nêvi bào màu tím:</strong> tập trung thành nhiều đám phân bố khắp lớp bì, nằm trên nền sợi collagen màu hồng đậm'
              },
              leaders: [
                { fromX: 822, fromY: 144, toPx: 526, toPy: 112, curve: 10 },
                { fromX: 822, fromY: 122, toPx: 291, toPy: 52, curve: -24 }
              ]
            },
            {
              id: '15-2b-3',
              mt: 'mt4',
              color: '#15803d',
              shapes: [
                { type: 'ellipse', px: 222, py: 158, rx: 16, ry: 32, rot: -32 },
                { type: 'ellipse', px: 382, py: 162, rx: 20, ry: 28, rot: 26 }
              ],
              note: {
                x: 8,
                y: 236,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nang lông nằm trong nốt ruồi:</strong> các nang lông bình thường bị vây quanh bởi đám nêvi bào trong lớp bì'
              },
              leaders: [{ fromX: 158, fromY: 282, toPx: 202, toPy: 174, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-3',
          title: 'Hình 3 · Cấu trúc nêvi nội bì ở độ phóng đại trung bình',
          time: '03:03 – 03:31',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_03.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: biểu bì bề mặt mỏng mất nhú bì, các đám nêvi bào lấm tấm bao quanh nang lông & ranh giới dưới rõ nét'
          },
          annotations: [
            {
              id: '15-3a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 516, py: 112, rx: 14, ry: 38, rot: -26 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu bì mỏng mất các nhú bì:</strong> lớp biểu bì phủ phía trên bị đẩy phẳng ra do khối nêvi tăng sinh bên dưới'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 532, toPy: 108, curve: -12 }]
            },
            {
              id: '15-3b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 472, py: 112, rx: 34, ry: 26 },
                { type: 'ellipse', px: 356, py: 152, rx: 52, ry: 32, rot: -20 }
              ],
              note: {
                x: 822,
                y: 226,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám nêvi bào lấm tấm:</strong> nhiều ổ tế bào nhỏ bắt màu tím trải dài từ lớp bì nông xuống sâu trong lớp bì'
              },
              leaders: [{ fromX: 822, fromY: 264, toPx: 406, toPy: 164, curve: 14 }]
            },
            {
              id: '15-3c',
              mt: 'mt4',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 244, py: 186, rx: 18, ry: 32, rot: 26 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nang lông bị bao quanh:</strong> các đám nêvi bào lấm tấm vây quanh nang lông bình thường bên trong nốt ruồi'
              },
              leaders: [{ fromX: 158, fromY: 126, toPx: 226, toPy: 178, curve: -10 }]
            },
            {
              id: '15-3d',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 100, py: 176, rx: 28, ry: 12, rot: 14 },
                { type: 'ellipse', px: 256, py: 276, rx: 32, ry: 14, rot: 36 }
              ],
              note: {
                x: 8,
                y: 228,
                w: 150,
                badge: 'MT1',
                html: '<strong>Ranh giới bên dưới rõ ràng:</strong> phân cách sắc nét phần mô nốt ruồi với lớp bì bình thường của da bên dưới'
              },
              leaders: [
                { fromX: 158, fromY: 260, toPx: 82, toPy: 182, curve: -14 },
                { fromX: 158, fromY: 286, toPx: 226, toPy: 274, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Phân tầng trưởng thành & Nêvi bào ứ đọng mêlanin ở lớp bì nông',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:32 – 05:09)',
      figures: [
        {
          id: 'fig-4',
          title: 'Hình 4 · Bản đồ 3 tầng trưởng thành của nêvi bào từ bì nông xuống bì sâu',
          time: '03:32 – 04:17',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_04.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Từ ngay dưới biểu bì (bên phải) đi sâu dần sang trái: nêvi bào trưởng thành dần, nhỏ lại, mất sắc tố rồi biệt hóa giống thể Meissner'
          },
          annotations: [
            {
              id: '15-4a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 550, py: 115, r: 35 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tầng bì nông (ngay dưới biểu bì):</strong> các nêvi bào kích thước lớn, ứ đọng nhiều sắc tố melanin màu nâu trong bào tương'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 585, toPy: 115, curve: -10 }]
            },
            {
              id: '15-4b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 486, py: 220, r: 49 }],
              note: {
                x: 822,
                y: 234,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tầng bì sâu hơn một chút:</strong> các đám nêvi bào kích thước nhỏ hơn, bào tương màu hồng, không còn sắc tố; ngăn cách bởi dải sợi collagen'
              },
              leaders: [{ fromX: 822, fromY: 286, toPx: 535, toPy: 224, curve: 12 }]
            },
            {
              id: '15-4c',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'circle', px: 222, py: 249, r: 50 }],
              note: {
                x: 8,
                y: 215,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tầng bì sâu (hướng thần kinh):</strong> các đám nêvi bào biệt hóa theo hướng thần kinh tạo <strong>cấu trúc giống thể Meissner</strong>'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 172, toPy: 249, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Độ phóng đại lớn lớp bì nông: Nêvi bào ứ đọng mêlanin & thể vùi trong nhân',
          time: '04:18 – 05:09',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_05.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lớp bì nông: nêvi bào đa diện kích thước lớn chứa hạt melanin nâu (có thể có thể vùi trong nhân), sâu hơn tế bào nhỏ lại và mất sắc tố'
          },
          annotations: [
            {
              id: '15-5a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 454, py: 48, rx: 44, ry: 18, rot: 26 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu bì bên trên phẳng ra:</strong> mất các nhú bì do các đám nêvi bào tăng sinh mạnh ở lớp bì ngay bên dưới'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 496, toPy: 56, curve: -12 }]
            },
            {
              id: '15-5b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 276, py: 114, r: 16 },
                { type: 'circle', px: 439, py: 234, r: 16 },
                { type: 'ellipse', px: 176, py: 116, rx: 44, ry: 34, dashed: true }
              ],
              note: {
                x: 822,
                y: 224,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nêvi bào lớp bì nông ứ đọng mêlanin:</strong> kích thước lớn, hình đa diện, nhân tròn ở giữa (có thể có <strong>thể vùi trong nhân</strong> do bào tương ấn lõm vào), bào tương chứa nhiều hạt sắc tố màu nâu'
              },
              leaders: [
                { fromX: 822, fromY: 286, toPx: 455, toPy: 234, curve: 10 },
                { fromX: 822, fromY: 256, toPx: 292, toPy: 118, curve: -22 }
              ]
            },
            {
              id: '15-5c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 99, py: 298, r: 22 },
                { type: 'circle', px: 248, py: 262, r: 18 }
              ],
              note: {
                x: 8,
                y: 262,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nêvi bào tầng sâu hơn một chút:</strong> kích thước nhỏ hơn, bào tương màu hồng và không còn sắc tố melanin'
              },
              leaders: [
                { fromX: 158, fromY: 328, toPx: 77, toPy: 298, curve: 10 },
                { fromX: 158, fromY: 306, toPx: 230, toPy: 262, curve: -12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Cấu trúc giống thể Meissner & Phần phụ da bình thường',
      subHeading: 'Mục tiêu 1, 3 & 4 · (05:10 – 07:13)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Độ phóng đại lớn lớp bì sâu: Nêvi bào nhỏ, cấu trúc giống thể Meissner & sợi collagen',
          time: '05:10 – 05:47',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_06.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lớp bì sâu: phân biệt nêvi bào nhỏ mất sắc tố, khối bầu dục giống thể Meissner (sợi bào tương mảnh chạy ngang) và bó collagen hồng đậm'
          },
          annotations: [
            {
              id: '15-6a',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 72, py: 72, rx: 52, ry: 38, rot: -35, dashed: true }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô đệm lớp bì (sợi collagen):</strong> các dải sợi collagen xếp thành bó dài bắt màu hồng đậm hơn, phân biệt với cấu trúc giống thể Meissner'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 28, toPy: 78, curve: -10 }]
            },
            {
              id: '15-6b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 158, py: 300, r: 22 },
                { type: 'circle', px: 264, py: 192, r: 22 },
                { type: 'circle', px: 374, py: 52, r: 20 }
              ],
              note: {
                x: 8,
                y: 248,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nêvi bào lớp bì sâu:</strong> kích thước nhỏ lại, ít bào tương hơn, nhân đậm màu và hoàn toàn không còn sắc tố melanin'
              },
              leaders: [
                { fromX: 158, fromY: 312, toPx: 136, toPy: 300, curve: 10 },
                { fromX: 158, fromY: 282, toPx: 242, toPy: 196, curve: -14 }
              ]
            },
            {
              id: '15-6c',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 494, py: 102, rx: 28, ry: 22, rot: -20 },
                { type: 'ellipse', px: 472, py: 264, rx: 28, ry: 20, rot: -30 },
                { type: 'ellipse', px: 360, py: 294, rx: 24, ry: 22, rot: -15 }
              ],
              note: {
                x: 822,
                y: 166,
                w: 150,
                badge: 'MT3',
                html: '<strong>Cấu trúc giống thể Meissner:</strong> khối hình bầu dục, nhân hơi dẹt với nhiều sợi mảnh chạy ngang qua lại (bào tương nêvi bào kéo dài và dẹt)'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 520, toPy: 102, curve: -18 },
                { fromX: 822, fromY: 242, toPx: 498, toPy: 264, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Các phần phụ bình thường của da: Nang lông, Tuyến bã & Tuyến mồ hôi',
          time: '05:48 – 07:13',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_15/Bai15_Clean_07.jpg',
          imgY: 72,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bên trái: nang lông và tuyến bã đi kèm · Bên phải: tuyến mồ hôi dạng ống xoắn phân biệt rõ phần chế tiết và phần bài xuất'
          },
          annotations: [
            {
              id: '15-7a',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 152, py: 162, rx: 56, ry: 96, rot: -8, dashed: true }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nang lông bình thường:</strong> đoạn có tuyến bã đổ vào, bao rễ ngoài cấu trúc giống biểu bì da (sợi lông trong lòng đã rơi mất)'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 96, toPy: 152, curve: -10 }]
            },
            {
              id: '15-7b',
              mt: 'mt4',
              color: '#15803d',
              shapes: [
                { type: 'ellipse', px: 70, py: 192, rx: 18, ry: 42, rot: -10 },
                { type: 'ellipse', px: 132, py: 278, rx: 32, ry: 30, rot: -15 }
              ],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tuyến bã đi kèm nang lông:</strong> nhiều lớp tế bào có bào tương sáng chứa nhiều không bào chế tiết nhỏ, nhân tròn nhỏ đậm màu nằm giữa tế bào'
              },
              leaders: [
                { fromX: 158, fromY: 274, toPx: 52, toPy: 206, curve: -12 },
                { fromX: 158, fromY: 310, toPx: 100, toPy: 282, curve: 10 }
              ]
            },
            {
              id: '15-7c',
              mt: 'mt4',
              color: '#0284c7',
              shapes: [{ type: 'circle', px: 518, py: 204, r: 19 }],
              note: {
                x: 822,
                y: 84,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tuyến mồ hôi — Phần chế tiết:</strong> các ống lòng hẹp, lót biểu mô trụ sáng màu, nhân đậm màu nằm lệch về phía cực đáy'
              },
              leaders: [{ fromX: 822, fromY: 142, toPx: 537, toPy: 200, curve: -14 }]
            },
            {
              id: '15-7d',
              mt: 'mt4',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 410, py: 224, rx: 24, ry: 18, rot: 20 }],
              note: {
                x: 822,
                y: 238,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tuyến mồ hôi — Phần bài xuất:</strong> lòng ống rộng hơn, lót biểu mô vuông, bào tương hồng đậm hơn, nhân đậm màu nằm giữa tế bào'
              },
              leaders: [{ fromX: 822, fromY: 292, toPx: 434, toPy: 228, curve: 18 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Nêvi nội bì (06:45 – 07:13)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Đám nêvi bào trong lớp bì &amp; giới hạn rõ:</strong> khối hình vòm đối xứng phủ bởi biểu bì mỏng mất nhú bì; toàn bộ đám nêvi bào nằm hoàn toàn trong lớp bì, giới hạn dưới rõ nét với lớp bì sâu bình thường.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Trưởng thành từ trên xuống dưới &amp; mêlanin bì nông:</strong> tầng bì nông gồm nêvi bào đa diện lớn chứa hạt sắc tố melanin nâu (có thể có thể vùi trong nhân); xuống sâu tế bào nhỏ dần, ít bào tương và mất sắc tố.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Cấu trúc giống thể Meissner:</strong> ở lớp bì sâu, một số đám nêvi bào biệt hóa theo hướng thần kinh tạo khối bầu dục có nhân hơi dẹt và nhiều sợi bào tương mảnh chạy ngang.'
      },
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">4. Phần phụ da bình thường:</strong> nang lông, tuyến bã (bào tương nhiều không bào sáng) nằm cả trong và ngoài nốt ruồi; tuyến mồ hôi gồm phần chế tiết (lòng hẹp, trụ sáng, nhân đáy) và phần bài xuất (lòng rộng, vuông hồng đậm, nhân giữa).'
      }
    ]
  }
};
