// Bài 05: Viêm ruột thừa cấp — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '05',
  title: 'Viêm ruột thừa cấp',
  subtitle: 'Phản ứng viêm cấp tính do tắc nghẽn lòng ruột thừa (Acute appendicitis)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế bệnh sinh:</strong> Viêm ruột thừa cấp là cấp cứu ngoại khoa thường gặp ở trẻ em và người trẻ (10–30 tuổi). Nguyên nhân là tắc nghẽn lòng ruột thừa (tăng sản mô lymphô do nhiễm virus ở nhóm 10–19 tuổi, sỏi phân, ký sinh trùng, dị vật hoặc khối u chèn ép) làm tăng áp suất trong lòng ruột, cản trở tưới máu gây <strong>hoại tử niêm mạc</strong>. Vi khuẩn đường ruột xâm nhập thành ruột khởi phát phản ứng viêm cấp tính; nếu không xử trí kịp thời có thể vỡ gây viêm mủ khoang phúc mạc đe dọa tính mạng.',

  objectives: [
    { key: 'mt1', label: 'MT1 Sung huyết', color: '#b91c1c', text: 'Hiện tượng sung huyết.' },
    { key: 'mt2', label: 'MT2 Phù viêm & Dịch xuất', color: '#0369a1', text: 'Hiện tượng phù viêm: dịch xuất thanh huyết, dịch xuất xuất huyết, dịch xuất tơ huyết, dịch xuất mủ.' },
    { key: 'mt3', label: 'MT3 Thấm nhập BCĐNTT', color: '#7e22ce', text: 'Hiện tượng thấm nhập bạch cầu đa nhân trung tính.' },
    { key: 'mt4', label: 'MT4 Hoại tử niêm mạc', color: '#b45309', text: 'Hiện tượng hoại tử niêm mạc.' }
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
          title: 'Hình 1 · Đại thể bệnh phẩm ruột thừa viêm cấp tính',
          time: '00:52 – 01:14',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_01.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đại thể: ruột thừa sưng to, phù nề, thanh mạc sung huyết và phủ giả mạc trắng; xẻ đôi có mủ chảy ra từ lòng ruột thừa'
          },
          annotations: [
            {
              id: '05-1a',
              mt: 'mt1',
              color: '#b91c1c',
              shapes: [{ type: 'ellipse', px: 98, py: 196, rx: 36, ry: 22, rot: -20 }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mạch máu sung huyết</strong> giãn to, nổi rõ bên dưới thanh mạc ruột thừa'
              },
              leaders: [{ fromX: 158, fromY: 195, toPx: 64, toPy: 204, curve: -12 }]
            },
            {
              id: '05-1b',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 458, py: 215, rx: 48, ry: 26, rot: -15 }],
              note: {
                x: 822,
                y: 175,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp giả mạc màu trắng</strong> bám trên bề mặt ruột thừa — bản chất là dịch xuất tơ huyết hình thành trong viêm cấp'
              },
              leaders: [{ fromX: 822, fromY: 218, toPx: 504, toPy: 210, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Ba vị trí lấy mẫu trên tiêu bản ruột thừa viêm cấp',
          time: '01:51 – 02:50',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Khảo sát 3 vị trí: gốc ruột thừa (cắt ngang nhỏ), đoạn giữa (cắt ngang lớn) và vùng đỉnh (cắt dọc hình chữ U)'
          },
          annotations: [
            {
              id: '05-2a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 198, py: 88, r: 39 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Gốc ruột thừa</strong> (lát cắt ngang nhỏ nơi gắn vào manh tràng): cho thấy rõ nhất cấu trúc mô học của ruột thừa'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 159, toPy: 88, curve: -12 }]
            },
            {
              id: '05-2b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 432, py: 164, rx: 88, ry: 82 }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                html: '<strong>Đoạn giữa ruột thừa</strong> (lát cắt ngang lớn): biểu hiện đầy đủ các đặc điểm vi thể của phản ứng viêm cấp tính'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 520, toPy: 164, curve: 12 }]
            },
            {
              id: '05-2c',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 226, py: 274, rx: 88, ry: 68 }],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đỉnh ruột thừa</strong> (lát cắt dọc hình chữ U): nơi tình trạng hoại tử do viêm xảy ra nặng nhất'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 138, toPy: 274, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Cấu trúc mô học gốc ruột thừa & Lớp thanh mạc phù viêm',
      subHeading: 'Nhận diện ruột thừa, lớp giả mạc, hiện tượng sung huyết & dịch xuất thanh huyết · (02:51 – 04:48)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Lát cắt ngang nhỏ qua gốc ruột thừa ở độ phóng đại nhỏ nhất',
          time: '02:51 – 03:37',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_03.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tạng hình ống gồm 4 lớp mô học cùng nhiều nang lymphô; bên ngoài thanh mạc có thêm lớp thứ 5 là giả mạc hồng đậm'
          },
          annotations: [
            {
              id: '05-3a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 196, py: 145, rx: 64, ry: 22, dashed: true }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                html: '<strong>Thành ruột thừa 4 lớp:</strong> niêm mạc (biểu mô phủ và ống tuyến Lieberkühn), dưới niêm mạc, cơ trơn và thanh mạc hơi dày'
              },
              leaders: [{ fromX: 158, fromY: 145, toPx: 132, toPy: 145, curve: -10 }]
            },
            {
              id: '05-3b',
              mt: 'clinical',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 424, py: 126, r: 22 },
                { type: 'circle', px: 438, py: 196, r: 22 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                html: '<strong>Nhiều nang lymphô</strong> nằm trong lớp niêm mạc và lan xuống lớp dưới niêm mạc — đặc điểm nhận diện ruột thừa'
              },
              leaders: [
                { fromX: 822, fromY: 158, toPx: 446, toPy: 126, curve: -14 },
                { fromX: 822, fromY: 185, toPx: 460, toPy: 196, curve: 14 }
              ]
            },
            {
              id: '05-3c',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 138, py: 236, rx: 14, ry: 32, rot: -14 },
                { type: 'ellipse', px: 174, py: 288, rx: 26, ry: 12, rot: 34 }
              ],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp giả mạc (dịch xuất tơ huyết)</strong> bắt màu hồng đậm phủ bên ngoài thanh mạc như một lớp thứ 5'
              },
              leaders: [
                { fromX: 158, fromY: 280, toPx: 124, toPy: 236, curve: -12 },
                { fromX: 158, fromY: 312, toPx: 152, toPy: 288, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4a · Lớp thanh mạc và cơ trơn: Sung huyết & Dịch xuất thanh huyết',
          time: '03:38 – 04:48',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_04.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lát cắt ngang lớn (từ ngoài vào trong): phân định thanh mạc, lớp cơ trơn, tiểu tĩnh mạch sung huyết và dịch xuất thanh huyết'
          },
          annotations: [
            {
              id: '05-4a1',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 387, py: 136, rx: 42, ry: 108, dashed: true }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                html: '<strong>Lớp thanh mạc phù nề:</strong> mô liên kết lỏng lẻo nên hiện tượng sung huyết và các loại dịch phù viêm biểu hiện rõ nhất'
              },
              leaders: [{ fromX: 158, fromY: 135, toPx: 345, toPy: 120, curve: -18 }]
            },
            {
              id: '05-4a2',
              mt: 'clinical',
              color: '#475569',
              shapes: [
                { type: 'ellipse', px: 63, py: 243, rx: 35, ry: 24 },
                { type: 'circle', px: 120, py: 326, r: 15 },
                { type: 'circle', px: 242, py: 336, r: 15 },
                { type: 'circle', px: 417, py: 344, r: 13 }
              ],
              note: {
                x: 8,
                y: 242,
                w: 150,
                html: '<strong>Lớp cơ trơn thành ruột:</strong> bó cơ dọc cắt ngang (phía trái) và lớp cơ vòng cắt dọc gồm tế bào cơ trơn bào tương hồng, nhân hình điếu xì gà'
              },
              leaders: [
                { fromX: 158, fromY: 280, toPx: 28, toPy: 243, curve: -12 },
                { fromX: 158, fromY: 320, toPx: 105, toPy: 326, curve: 10 }
              ]
            },
            {
              id: '05-4a3',
              mt: 'mt1',
              color: '#b91c1c',
              shapes: [
                { type: 'ellipse', px: 230, py: 210, rx: 18, ry: 13 },
                { type: 'ellipse', px: 332, py: 224, rx: 22, ry: 15 }
              ],
              note: {
                x: 240,
                y: 454,
                w: 300,
                badge: 'MT1',
                html: '<strong>Hiện tượng sung huyết:</strong> các tiểu tĩnh mạch giãn rộng và ứ đầy hồng cầu trong lòng mạch'
              },
              leaders: [
                { fromX: 350, fromY: 454, toPx: 230, toPy: 223, curve: -16 },
                { fromX: 430, fromY: 454, toPx: 332, toPy: 239, curve: 14 }
              ]
            },
            {
              id: '05-4a4',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 555, py: 136, rx: 46, ry: 48 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất thanh huyết:</strong> dịch phù viêm đầu tiên, màu hồng nhạt đồng nhất giống huyết tương, nằm trong mô đệm ngoài mạch'
              },
              leaders: [{ fromX: 822, fromY: 170, toPx: 601, toPy: 136, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Phân biệt các loại dịch phù viêm trong thanh mạc',
      subHeading: 'Dịch xuất xuất huyết, dịch xuất tơ huyết, dịch xuất thanh huyết & đối chiếu sung huyết · (04:49 – 06:14)',
      figures: [
        {
          id: 'fig-4b',
          title: 'Hình 4b · Dịch xuất xuất huyết, dịch xuất tơ huyết & đối chiếu sung huyết',
          time: '04:49 – 05:32',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_04.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phân biệt hồng cầu thoát mạch ngoài thành mạch (dịch xuất xuất huyết) với hồng cầu trong lòng mạch (sung huyết) & mạng sợi tơ huyết'
          },
          annotations: [
            {
              id: '05-4b1',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 204, py: 88, rx: 46, ry: 48 }],
              note: {
                x: 8,
                y: 88,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất xuất huyết:</strong> đám hồng cầu thoát mạch nằm tự do trong mô đệm ngoài thành mạch'
              },
              leaders: [{ fromX: 158, fromY: 130, toPx: 158, toPy: 88, curve: -12 }]
            },
            {
              id: '05-4b2',
              mt: 'mt1',
              color: '#b91c1c',
              shapes: [{ type: 'ellipse', px: 230, py: 210, rx: 18, ry: 13 }],
              note: {
                x: 8,
                y: 232,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đối chiếu sung huyết:</strong> rất nhiều hồng cầu nằm gọn bên trong lòng mạch có thành mạch giới hạn rõ xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 278, toPx: 212, toPy: 210, curve: 14 }]
            },
            {
              id: '05-4b3',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 392, py: 18, rx: 28, ry: 13 },
                { type: 'ellipse', px: 534, py: 42, rx: 28, ry: 16 }
              ],
              note: {
                x: 822,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất tơ huyết:</strong> mạng lưới sợi tơ huyết màu đỏ kẹp hồng cầu và bạch cầu — dày, đỏ đậm hơn ở vùng trái và mỏng, thưa hơn ở vùng phải'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 420, toPy: 18, curve: -26 },
                { fromX: 822, fromY: 168, toPx: 562, toPy: 42, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Phóng đại lớp thanh mạc: Đầy đủ 3 loại dịch xuất & mạch sung huyết',
          time: '05:33 – 06:14',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_05.jpg',
          imgY: 74,
          stageH: 545,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn hơn ở thanh mạc (từ trái sang phải): tơ huyết dày → xuất huyết tràn ngập → mạch máu sung huyết → thanh huyết'
          },
          annotations: [
            {
              id: '05-5a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 52, py: 185, rx: 38, ry: 120, dashed: true }],
              note: {
                x: 8,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất tơ huyết dày</strong> phủ ngoài thanh mạc: mạng lưới sợi tơ huyết chứa nhiều hồng cầu và bạch cầu trong các mắt lưới'
              },
              leaders: [{ fromX: 158, fromY: 168, toPx: 14, toPy: 185, curve: -12 }]
            },
            {
              id: '05-5b',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 291, py: 179, rx: 162, ry: 156, dashed: true }],
              note: {
                x: 170,
                y: 452,
                w: 315,
                badge: 'MT2',
                html: '<strong>Dịch xuất xuất huyết:</strong> thanh mạc tràn ngập hồng cầu nằm tự do ngoài mạch máu'
              },
              leaders: [{ fromX: 330, fromY: 452, toPx: 291, toPy: 335, curve: -12 }]
            },
            {
              id: '05-5c',
              mt: 'mt1',
              color: '#b91c1c',
              shapes: [{ type: 'ellipse', px: 474, py: 268, rx: 30, ry: 48, rot: -15 }],
              note: {
                x: 505,
                y: 452,
                w: 315,
                badge: 'MT1',
                html: '<strong>Hiện tượng sung huyết:</strong> đám lớn hồng cầu gói gọn bên trong lòng mạch giãn rộng có thành mạch bao quanh'
              },
              leaders: [{ fromX: 655, fromY: 452, toPx: 482, toPy: 314, curve: 12 }]
            },
            {
              id: '05-5d',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 589, py: 254, rx: 44, ry: 62 }],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất thanh huyết:</strong> dịch hồng nhạt đồng nhất len lỏi trong mô liên kết thanh mạc ngay cạnh mạch máu sung huyết'
              },
              leaders: [{ fromX: 822, fromY: 242, toPx: 633, toPy: 254, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Thấm nhập bạch cầu đa nhân trung tính ở lớp cơ trơn & dưới niêm mạc',
      subHeading: 'Di chuyển vào các lớp sâu của thành ruột thừa · (06:15 – 07:02)',
      figures: [
        {
          id: 'fig-6a',
          title: 'Hình 6a · Lớp cơ trơn thấm nhập bạch cầu & vị trí lớp dưới niêm mạc',
          time: '06:15 – 06:41 · 06:57 – 07:02',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_06.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Góc trên-trái là lớp cơ trơn lấm chấm nhiều nhân tím rất đậm của bạch cầu đa nhân trung tính; bên phải lớp cơ là lớp dưới niêm mạc'
          },
          annotations: [
            {
              id: '05-6a1',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 126, py: 28, r: 22 },
                { type: 'circle', px: 56, py: 136, r: 26 }
              ],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT3',
                html: '<strong>Lớp cơ trơn thành ruột:</strong> tế bào cơ trơn hình thoi bào tương hồng đậm, thấm nhập dày đặc các chấm nhân tím rất đậm là bạch cầu đa nhân trung tính'
              },
              leaders: [
                { fromX: 158, fromY: 128, toPx: 104, toPy: 28, curve: -14 },
                { fromX: 158, fromY: 170, toPx: 30, toPy: 136, curve: 12 }
              ]
            },
            {
              id: '05-6a2',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 195, py: 185, rx: 58, ry: 34, dashed: true }],
              note: {
                x: 220,
                y: 452,
                w: 320,
                html: '<strong>Lớp dưới niêm mạc</strong> nằm ngay bên phải lớp cơ trơn — mô liên kết lỏng lẻo giàu mạch máu, tiếp tục thấm nhập nhiều bạch cầu'
              },
              leaders: [{ fromX: 375, fromY: 452, toPx: 195, toPy: 219, curve: -12 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Phóng đại lớp cơ trơn: Nhận diện bạch cầu đa nhân trung tính',
          time: '06:42 – 06:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_07.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Ảnh phóng đại vùng cơ trơn: phân biệt rõ tế bào cơ trơn hình thoi và bạch cầu đa nhân trung tính nhân chia múi'
          },
          annotations: [
            {
              id: '05-7a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 126, py: 16, rx: 14, ry: 8, rot: -15 },
                { type: 'ellipse', px: 100, py: 71, rx: 16, ry: 8, rot: -20 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                html: '<strong>Tế bào cơ trơn:</strong> hình thoi, bào tương bắt màu hồng đậm, nhân thuôn dài hình điếu xì gà'
              },
              leaders: [
                { fromX: 158, fromY: 102, toPx: 112, toPy: 16, curve: -14 },
                { fromX: 158, fromY: 132, toPx: 84, toPy: 71, curve: 10 }
              ]
            },
            {
              id: '05-7b',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 142, py: 70, r: 10 },
                { type: 'circle', px: 101, py: 127, r: 10 }
              ],
              note: {
                x: 170,
                y: 452,
                w: 320,
                badge: 'MT3',
                html: '<strong>Bạch cầu đa nhân trung tính</strong> thấm nhập giữa các bó cơ: kích thước ~10–14 µm, nhân chia 2–3 múi bắt màu tím đậm'
              },
              leaders: [
                { fromX: 280, fromY: 452, toPx: 101, toPy: 137, curve: -14 },
                { fromX: 350, fromY: 452, toPx: 142, toPy: 80, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Lớp dưới niêm mạc, Hoại tử niêm mạc & Dịch xuất mủ',
      subHeading: 'Mục tiêu 2, Mục tiêu 3 & Mục tiêu 4 · (07:03 – 08:13)',
      figures: [
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại lớp dưới niêm mạc & lớp cơ niêm',
          time: '07:03 – 07:32',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_08.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lớp dưới niêm mạc nằm giữa lớp cơ trơn (góc trên-trái) và lớp niêm mạc (phía phải), ngăn cách với niêm mạc bởi lớp cơ niêm mỏng'
          },
          annotations: [
            {
              id: '05-8a',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 231, py: 179, rx: 110, ry: 62, dashed: true }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Lớp dưới niêm mạc:</strong> mô liên kết lỏng lẻo giàu mạch máu (và mạch bạch huyết), thấm nhập rất nhiều bạch cầu đa nhân trung tính'
              },
              leaders: [{ fromX: 158, fromY: 218, toPx: 121, toPy: 179, curve: -12 }]
            },
            {
              id: '05-8b',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 332, py: 312, rx: 28, ry: 10, rot: -45 }],
              note: {
                x: 360,
                y: 452,
                w: 330,
                html: '<strong>Lớp cơ niêm</strong> mỏng và không liên tục, ngăn cách lớp dưới niêm mạc với lớp niêm mạc'
              },
              leaders: [{ fromX: 525, fromY: 452, toPx: 340, toPy: 326, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-6b',
          title: 'Hình 6b · Hiện tượng hoại tử niêm mạc & Dịch xuất mủ trong lòng ruột',
          time: '07:33 – 08:13',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_06.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Biểu mô phủ biến mất, tuyến Lieberkühn chỉ còn vài ống, phần lớn niêm mạc bị thay bằng mô hoại tử và mủ tụ trong lòng ruột'
          },
          annotations: [
            {
              id: '05-6b1',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 382, py: 174, rx: 30, ry: 18, rot: -38 }],
              note: {
                x: 8,
                y: 100,
                w: 150,
                badge: 'MT4',
                html: '<strong>Lớp niêm mạc mất biểu mô phủ:</strong> lớp biểu mô bề mặt bình thường đã bong tróc, biến mất hoàn toàn'
              },
              leaders: [{ fromX: 158, fromY: 145, toPx: 356, toPy: 174, curve: -22 }]
            },
            {
              id: '05-6b2',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 284, py: 256, r: 16 },
                { type: 'circle', px: 254, py: 298, r: 16 }
              ],
              note: {
                x: 8,
                y: 255,
                w: 150,
                html: '<strong>Ống tuyến Lieberkühn còn sót lại:</strong> số lượng tuyến giảm hẳn, chỉ còn vài ống rải rác trong mô đệm viêm'
              },
              leaders: [
                { fromX: 158, fromY: 290, toPx: 268, toPy: 256, curve: -12 },
                { fromX: 158, fromY: 325, toPx: 238, toPy: 298, curve: 12 }
              ]
            },
            {
              id: '05-6b3',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 415, py: 48, rx: 38, ry: 30 },
                { type: 'ellipse', px: 372, py: 272, rx: 22, ry: 18 }
              ],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vùng niêm mạc bị hoại tử:</strong> bị thay thế bằng mô hoại tử không cấu trúc, chỉ còn nhiều mảnh tế bào vỡ vụn'
              },
              leaders: [
                { fromX: 822, fromY: 102, toPx: 453, toPy: 48, curve: -14 },
                { fromX: 822, fromY: 132, toPx: 394, toPy: 268, curve: 30 }
              ]
            },
            {
              id: '05-6b4',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 508, py: 285, rx: 72, ry: 66 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất mủ trong lòng ruột thừa:</strong> niêm mạc hoại tử và xác bạch cầu chết tạo thành mủ, có thể lẫn thêm hồng cầu'
              },
              leaders: [{ fromX: 822, fromY: 320, toPx: 580, toPy: 285, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 6,
      heading: '5. Hiện tượng bạch cầu dựa vách & xuyên mạch ở thanh mạc',
      subHeading: 'Cơ chế thấm nhập bạch cầu đa nhân trung tính trong viêm cấp · (08:14 – 08:45)',
      figures: [
        {
          id: 'fig-9',
          title: 'Hình 9 · Mạch máu sung huyết ở thanh mạc: Bạch cầu dựa vách & thoát mạch',
          time: '08:14 – 08:45',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_05/Bai05_Clean_09.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quan sát cận cảnh mạch máu sung huyết: bạch cầu kết dính lên thành mạch, xuyên mạch vào mô liên kết cùng dịch xuất xuất huyết'
          },
          annotations: [
            {
              id: '05-9a',
              mt: 'mt1',
              color: '#b91c1c',
              shapes: [{ type: 'ellipse', px: 335, py: 155, rx: 75, ry: 34, rot: 28, dashed: true }],
              note: {
                x: 230,
                y: 452,
                w: 310,
                badge: 'MT1',
                html: '<strong>Mạch máu thanh mạc sung huyết:</strong> lòng tiểu tĩnh mạch giãn rộng, ứ đầy hồng cầu'
              },
              leaders: [{ fromX: 385, fromY: 452, toPx: 320, toPy: 194, curve: -14 }]
            },
            {
              id: '05-9b',
              mt: 'mt3',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 386, py: 78, r: 12 },
                { type: 'circle', px: 547, py: 56, r: 12 }
              ],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Bạch cầu dựa vách &amp; kết dính thành mạch:</strong> các bạch cầu bám dọc nội mô chuẩn bị xuyên mạch thoát ra ngoài'
              },
              leaders: [
                { fromX: 822, fromY: 112, toPx: 559, toPy: 56, curve: -14 },
                { fromX: 822, fromY: 145, toPx: 398, toPy: 78, curve: 14 }
              ]
            },
            {
              id: '05-9c',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 65, py: 146, rx: 52, ry: 52 }],
              note: {
                x: 8,
                y: 150,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô liên kết ngoài mạch thấm nhập nhiều bạch cầu</strong> đã xuyên qua thành mạch vào mô đệm thanh mạc'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 13, toPy: 146, curve: -12 }]
            },
            {
              id: '05-9d',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 566, py: 295, rx: 52, ry: 52 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dịch xuất xuất huyết ngoài mạch</strong> đi kèm nhiều bạch cầu đa nhân trung tính trong mô liên kết lỏng lẻo'
              },
              leaders: [{ fromX: 822, fromY: 325, toPx: 618, toPy: 295, curve: 10 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Viêm ruột thừa cấp (08:14 – 08:51)',
    items: [
      {
        color: '#b91c1c',
        html: '<strong style="color:#b91c1c">1. Hiện tượng sung huyết:</strong> các tiểu tĩnh mạch (rõ nhất ở thanh mạc) giãn rộng và ứ đầy hồng cầu nằm gọn trong thành mạch.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">2. Hiện tượng phù viêm (4 loại dịch xuất):</strong> <em>thanh huyết</em> (hồng nhạt giống huyết tương ngoài mạch), <em>xuất huyết</em> (hồng cầu ngoài mạch), <em>tơ huyết</em> (mạng sợi đỏ tạo lớp giả mạc phủ ngoài thanh mạc), và <em>mủ</em> (niêm mạc hoại tử + xác bạch cầu tụ trong lòng ruột thừa).'
      },
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">3. Thấm nhập bạch cầu đa nhân trung tính:</strong> dựa vách, xuyên mạch và thấm nhập khắp các lớp thành ruột (thanh mạc, cơ trơn, dưới niêm mạc, niêm mạc).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Hoại tử niêm mạc:</strong> biểu mô phủ bong mất, tuyến Lieberkühn chỉ còn vài ống, thay bằng mô hoại tử không cấu trúc và mảnh vỡ tế bào (nặng nhất ở vùng đỉnh ruột thừa).'
      }
    ]
  }
};
