// Bài 01: Nốt tophi bệnh gút — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '01',
  title: 'Nốt tophi bệnh gút',
  subtitle: 'Lắng đọng tinh thể muối monosodium urát kèm phản ứng viêm mạn tính và hóa sợi (Gouty tophus)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế bệnh sinh:</strong> Gút liên quan tình trạng tăng acid uric huyết thanh (&gt; 7 mg/dL) do tăng tổng hợp purine hoặc giảm thải trừ qua thận (90% <strong>gút nguyên phát</strong>; 10% <strong>gút thứ phát</strong> như bệnh bạch cầu hóa trị gây vỡ tế bào hoặc suy thận). Khi tăng acid uric máu kéo dài (thường 20–30 năm) kèm yếu tố thuận lợi (lớn tuổi, uống nhiều rượu, béo phì, thuốc giảm thải acid uric), muối <strong>monosodium urát</strong> lắng đọng ở các khớp nhỏ (bàn ngón, cổ chân, cổ tay) và mô mềm quanh khớp, gây các đợt viêm cấp tái diễn rồi hình thành <strong>nốt tophi</strong> gồm đám tinh thể urát bao quanh bởi phản ứng viêm mạn tính và hóa sợi.',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám tinh thể urát', color: '#1d4ed8', text: 'Các đám tinh thể urát lắng đọng ngoại bào.' },
    { key: 'mt2', label: 'MT2 Phản ứng viêm mạn', color: '#881337', text: 'Các tế bào của phản ứng viêm mạn tính xung quanh đám urát: đại thực bào, limphô bào, đại bào ăn dị vật.' },
    { key: 'mt3', label: 'MT3 Phản ứng hóa sợi', color: '#0f766e', text: 'Phản ứng hóa sợi: nguyên bào sợi, sợi collagen.' }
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
          title: 'Hình 1 · Lâm sàng các nốt tophi ở bàn tay bệnh nhân gút',
          time: '01:24 – 02:06',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_01.jpg',
          imgY: 68,
          stageH: 454,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: lắng đọng urát lâu ngày tạo các nốt tophi sưng biến dạng khớp bàn ngón, lan mô dưới da làm da căng bóng'
          },
          annotations: [
            {
              id: '01-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 158, py: 106, rx: 26, ry: 32 },
                { type: 'ellipse', px: 222, py: 124, rx: 26, ry: 26 }
              ],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Nốt tophi ở các khớp ngón tay:</strong> lắng đọng urát trên màng khớp và mô mềm quanh khớp gây sưng biến dạng nhiều khớp nhỏ'
              },
              leaders: [
                { fromX: 158, fromY: 108, toPx: 136, toPy: 90, curve: -18 },
                { fromX: 158, fromY: 98, toPx: 204, toPy: 102, curve: -28 }
              ]
            },
            {
              id: '01-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 56, py: 162, rx: 28, ry: 38 }],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Nốt tophi lớn lan mô dưới da:</strong> làm da phía trên căng bóng, bên trong chứa chất trắng đục như phấn, sền sệt hoặc loãng như nước vo gạo'
              },
              leaders: [{ fromX: 158, fromY: 250, toPx: 28, toPy: 168, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh mảnh sinh thiết nốt tophi ở độ phóng đại nhỏ nhất',
          time: '02:49 – 03:24',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bệnh phẩm sinh thiết từ mô mềm cạnh khớp: không còn cấu trúc mô bình thường, chủ yếu là các đám urát và dải mô sợi xơ'
          },
          annotations: [
            {
              id: '01-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 184, py: 176, rx: 28, ry: 24 },
                { type: 'ellipse', px: 208, py: 270, rx: 24, ry: 26 },
                { type: 'ellipse', px: 410, py: 152, rx: 42, ry: 32 }
              ],
              note: {
                x: 8,
                y: 150,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám tinh thể muối urát</strong> màu hồng tím nhạt, hình thù và kích thước to nhỏ không đều rải khắp mảnh mô'
              },
              leaders: [
                { fromX: 158, fromY: 196, toPx: 156, toPy: 176, curve: -12 },
                { fromX: 158, fromY: 232, toPx: 184, toPy: 270, curve: 14 },
                { fromX: 158, fromY: 168, toPx: 374, toPy: 136, curve: -34 }
              ]
            },
            {
              id: '01-2b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 322, py: 40, rx: 42, ry: 13, rot: 8 },
                { type: 'ellipse', px: 488, py: 182, rx: 15, ry: 42, rot: 6 },
                { type: 'ellipse', px: 276, py: 244, rx: 14, ry: 44, rot: 14 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các dải mô sợi xơ màu hồng</strong> dày mỏng khác nhau tạo vách bao bọc quanh từng đám tinh thể urát'
              },
              leaders: [
                { fromX: 822, fromY: 168, toPx: 364, toPy: 42, curve: -22 },
                { fromX: 822, fromY: 205, toPx: 503, toPy: 182, curve: 10 },
                { fromX: 822, fromY: 236, toPx: 290, toPy: 268, curve: 32 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Lắng đọng tinh thể urát & Phản ứng viêm mạn tính',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · Vật kính 4 & Độ phóng đại trung bình (03:25 – 04:56)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Đám tinh thể urát dạng kẹo bông gòn, viền tế bào viêm & mô sợi (vật kính 4)',
          time: '03:25 – 04:01',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_03.jpg',
          imgY: 74,
          stageH: 476,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vật kính 4: nhận diện rõ các đám tinh thể urát lắng đọng ngoại bào như kẹo bông gòn kèm viền viêm mạn và dải sợi bao quanh'
          },
          annotations: [
            {
              id: '01-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 218, py: 42, rx: 66, ry: 30 },
                { type: 'ellipse', px: 192, py: 134, rx: 44, ry: 38 },
                { type: 'ellipse', px: 556, py: 242, rx: 52, ry: 44 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tinh thể muối urát ngoại bào:</strong> bắt màu hồng tím nhạt, cấu trúc dạng búi sợi mảnh giống <strong>kẹo bông gòn</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 112, toPx: 152, toPy: 42, curve: -16 },
                { fromX: 158, fromY: 148, toPx: 148, toPy: 134, curve: 10 }
              ]
            },
            {
              id: '01-3b',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 306, py: 126, rx: 62, ry: 54, dashed: true },
                { type: 'circle', px: 250, py: 126, r: 14 },
                { type: 'circle', px: 338, py: 92, r: 14 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Phản ứng viêm mạn tính:</strong> nhiều tế bào viêm nhỏ có nhân tím đậm viền sát xung quanh từng đám tinh thể urát'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 368, toPy: 112, curve: -14 }]
            },
            {
              id: '01-3c',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 384, py: 176, rx: 26, ry: 13, rot: -24 },
                { type: 'ellipse', px: 468, py: 266, rx: 16, ry: 42, rot: -14 },
                { type: 'ellipse', px: 72, py: 284, rx: 24, ry: 13, rot: -12 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi tăng sinh phản ứng:</strong> các dải sợi hồng dày mỏng khác nhau ngăn cách và bao quanh các đám urát'
              },
              leaders: [
                { fromX: 822, fromY: 265, toPx: 408, toPy: 180, curve: -16 },
                { fromX: 822, fromY: 294, toPx: 484, toPy: 266, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Tế bào thực bào quanh đám urát, mạch máu & mô sợi ở độ phóng đại trung bình',
          time: '04:02 – 04:56',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_04.jpg',
          imgY: 74,
          stageH: 480,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: thấy rõ đại bào ăn dị vật kích thước lớn cùng đại thực bào bám sát đám urát; limphô bào nhỏ cần phóng đại 40×'
          },
          annotations: [
            {
              id: '01-4a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 163, py: 181, r: 14 },
                { type: 'circle', px: 262, py: 159, r: 14 },
                { type: 'ellipse', px: 268, py: 244, rx: 18, ry: 11, rot: -18 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại bào ăn dị vật:</strong> hình thành do nhiều đại thực bào hòa nhập, kích thước lớn, nhiều nhân, dễ thấy ở độ phóng đại trung bình'
              },
              leaders: [
                { fromX: 158, fromY: 130, toPx: 150, toPy: 176, curve: -10 },
                { fromX: 158, fromY: 114, toPx: 248, toPy: 156, curve: -22 }
              ]
            },
            {
              id: '01-4b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 222, py: 247, rx: 22, ry: 12, rot: 8 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào (1 nhân):</strong> nằm sát đám tinh thể urát xen kẽ đại bào ăn dị vật để thực bào tinh thể'
              },
              leaders: [{ fromX: 158, fromY: 280, toPx: 200, toPy: 247, curve: 12 }]
            },
            {
              id: '01-4c',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 350, py: 146, r: 12 },
                { type: 'ellipse', px: 375, py: 182, rx: 28, ry: 14, rot: -38 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mạch máu trong vùng viêm:</strong> vị trí tìm <strong>limphô bào</strong> (kích thước 6–12 µm, cần phóng đại lớn hơn để phân biệt rõ)'
              },
              leaders: [
                { fromX: 822, fromY: 122, toPx: 362, toPy: 146, curve: -18 },
                { fromX: 822, fromY: 146, toPx: 400, toPy: 172, curve: 10 }
              ]
            },
            {
              id: '01-4d',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 424, py: 198, rx: 28, ry: 16, rot: -28 },
                { type: 'ellipse', px: 330, py: 252, rx: 28, ry: 15, rot: -28 }
              ],
              note: {
                x: 822,
                y: 238,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi tăng sinh:</strong> dải mô liên kết sợi màu hồng nằm quanh các mạch máu và giữa các đám urát'
              },
              leaders: [
                { fromX: 822, fromY: 276, toPx: 448, toPy: 206, curve: -12 },
                { fromX: 822, fromY: 298, toPx: 356, toPy: 258, curve: 16 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chi tiết hình thái tế bào viêm & Mô sợi tăng sinh phản ứng',
      subHeading: 'Mục tiêu 1, 2 & 3 · Vật kính 40 (04:57 – 07:14)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Đại thực bào & Đại bào ăn dị vật quanh đám tinh thể urát (vật kính 40)',
          time: '04:57 – 05:39',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_05.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vật kính 40 (pha 1): phân biệt rõ hình thái đại thực bào 1 nhân và đại bào ăn dị vật nhiều nhân viền quanh đám urát'
          },
          annotations: [
            {
              id: '01-5a1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 342, py: 78, r: 13 },
                { type: 'circle', px: 271, py: 213, r: 13 },
                { type: 'circle', px: 311, py: 196, r: 13 }
              ],
              note: {
                x: 8,
                y: 140,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào (1 nhân):</strong> kích thước lớn (25–30 µm), nhân bầu dục hoặc có khía lõm, hạch nhân nhỏ, nhân lệch một bên; bào tương nhiều, bờ sờn xơ hướng về đám urát'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 329, toPy: 78, curve: -24 },
                { fromX: 158, fromY: 204, toPx: 258, toPy: 213, curve: 12 }
              ]
            },
            {
              id: '01-5a2',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 201, py: 111, r: 16 },
                { type: 'ellipse', px: 391, py: 75, rx: 16, ry: 18 },
                { type: 'ellipse', px: 407, py: 172, rx: 15, ry: 19 }
              ],
              note: {
                x: 822,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại bào ăn dị vật:</strong> nằm xen lẫn với đại thực bào quanh đám urát, kích thước lớn gấp nhiều lần, gồm <strong>nhiều nhân trên một nền bào tương chung</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 145, toPx: 407, toPy: 75, curve: -18 },
                { fromX: 822, fromY: 185, toPx: 422, toPy: 172, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Phản ứng hóa sợi: Nguyên bào sợi, Sợi collagen & Tế bào sợi (vật kính 40)',
          time: '05:40 – 06:26',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_05.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vật kính 40 (pha 2): phân tích thành phần mô sợi tăng sinh phản ứng gồm bó sợi collagen dày đặc, nguyên bào sợi và tế bào sợi'
          },
          annotations: [
            {
              id: '01-5b1',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 168, py: 177, rx: 15, ry: 10, rot: -42 },
                { type: 'ellipse', px: 76, py: 255, rx: 16, ry: 10, rot: -44 },
                { type: 'ellipse', px: 325, py: 222, rx: 15, ry: 10, rot: -38 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nguyên bào sợi:</strong> tế bào hình thoi (20–30 µm) nằm chen giữa sợi collagen; nhân bầu dục thuôn dài, có 1 hạch nhân nhỏ, chế tiết collagen'
              },
              leaders: [
                { fromX: 158, fromY: 132, toPx: 155, toPy: 174, curve: -12 },
                { fromX: 158, fromY: 166, toPx: 64, toPy: 248, curve: 14 }
              ]
            },
            {
              id: '01-5b2',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 144, py: 326, rx: 16, ry: 9, rot: -50 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tế bào sợi:</strong> hình thoi, nhỏ hơn nguyên bào sợi (15–20 µm); nhân thuôn dài, nhỏ, dẹt và bắt màu tím đậm hơn'
              },
              leaders: [{ fromX: 158, fromY: 298, toPx: 130, toPy: 326, curve: 14 }]
            },
            {
              id: '01-5b3',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 242, py: 278, rx: 34, ry: 16, rot: -48 },
                { type: 'ellipse', px: 112, py: 280, rx: 24, ry: 13, rot: -48 }
              ],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các bó sợi collagen:</strong> sợi màu hồng đậm do nguyên bào sợi sản xuất, sắp xếp thành bó với mật độ dày đặc'
              },
              leaders: [{ fromX: 822, fromY: 232, toPx: 268, toPy: 268, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Quang trường tổng hợp: Tinh thể urát, đại thực bào, đại bào ăn dị vật & limphô bào (vật kính 40)',
          time: '06:27 – 07:14',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_01/Bai01_Clean_06.jpg',
          imgY: 74,
          stageH: 484,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vật kính 40 (quang trường thứ 2): nhận diện đầy đủ đám tinh thể urát dạng kẹo bông gòn, đại thực bào, đại bào ăn dị vật và limphô bào cạnh mạch máu'
          },
          annotations: [
            {
              id: '01-6a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 274, py: 149, r: 13 },
                { type: 'circle', px: 403, py: 248, r: 13 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào (1 nhân):</strong> vây sát rìa đám tinh thể urát, bào tương rộng hướng về phía tinh thể'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 261, toPy: 149, curve: -14 }]
            },
            {
              id: '01-6b',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 133, py: 277, r: 10 },
                { type: 'circle', px: 200, py: 216, r: 10 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Limphô bào cạnh mạch máu:</strong> nhân tròn nhỏ (~6 µm, xấp xỉ hồng cầu trong lòng mạch bên cạnh), bắt màu tím đậm, nằm trong mô sợi tăng sinh'
              },
              leaders: [
                { fromX: 158, fromY: 280, toPx: 190, toPy: 218, curve: -14 },
                { fromX: 158, fromY: 306, toPx: 123, toPy: 277, curve: 14 }
              ]
            },
            {
              id: '01-6c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 445, py: 105, rx: 116, ry: 72, dashed: true }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tinh thể muối urát ngoại bào:</strong> chiếm phần tư trên phải, cấu trúc sợi mảnh hồng tím nhạt như <strong>kẹo bông gòn</strong>'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 561, toPy: 105, curve: -12 }]
            },
            {
              id: '01-6d',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 289, py: 231, r: 18 },
                { type: 'ellipse', px: 595, py: 247, rx: 22, ry: 16 }
              ],
              note: {
                x: 822,
                y: 238,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại bào ăn dị vật:</strong> kích thước lớn, nhiều nhân tập trung trên cùng nền bào tương hồng tím, bám sát bờ đám tinh thể'
              },
              leaders: [
                { fromX: 822, fromY: 282, toPx: 617, toPy: 247, curve: -10 },
                { fromX: 822, fromY: 310, toPx: 304, toPy: 242, curve: 36 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Nốt tophi bệnh gút (06:27 – 07:14)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Đám tinh thể muối urát ngoại bào:</strong> khối màu hồng tím nhạt, cấu trúc búi sợi mảnh như kẹo bông gòn, kích thước to nhỏ không đều.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Phản ứng viêm mạn tính:</strong> đại thực bào 1 nhân (25–30 µm, nhân lệch bên, bờ bào tương sờn xơ) và đại bào ăn dị vật nhiều nhân vây quanh đám urát; limphô bào nhân tròn nhỏ (~6 µm, đậm màu) tập trung cạnh mạch máu.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Phản ứng hóa sợi:</strong> các bó sợi collagen hồng đậm dày đặc bao quanh đám urát, xen kẽ nguyên bào sợi (20–30 µm, nhân bầu dục thuôn dài có hạch nhân nhỏ) và tế bào sợi (15–20 µm, nhân nhỏ dẹt, đậm màu hơn).'
      }
    ]
  }
};
