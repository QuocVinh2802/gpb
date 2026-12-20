// Bài 13: Carcinôm tế bào gai dạng mụn cóc ở lưỡi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '13',
  title: 'Carcinôm tế bào gai dạng mụn cóc ở lưỡi',
  subtitle: 'Biến thể biệt hóa rất tốt của carcinôm tế bào gai (Verrucous carcinoma), tạo nhú và xâm nhập kiểu ấn đẩy',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Carcinôm tế bào gai dạng mụn cóc là biến thể hiếm gặp (~5% ung thư hốc miệng), thường xảy ra ở nam lớn tuổi nghiện hút thuốc lá, vị trí hay gặp nhất là niêm mạc má và nướu răng hàm dưới (trường hợp này ở lưỡi). U <strong>biệt hóa rất tốt</strong> (tế bào u có hình thái giống u nhú lành tính, không dị dạng nhân), phát triển chậm tại chỗ nhưng xâm lấn mạnh theo kiểu <strong>ấn và đẩy</strong>, hiếm khi di căn xa (hạch vùng to đau chủ yếu do viêm). Cần cắt rộng tránh tái phát (tỉ lệ tái phát đến ~28%), phối hợp xạ trị khi tiến xa; tiên lượng tốt (sống còn &gt; 80%).',

  objectives: [
    { key: 'mt1', label: 'MT1 Cấu trúc nhú', color: '#1d4ed8', text: 'Cấu trúc nhú.' },
    { key: 'mt2', label: 'MT2 Tăng gai & Cận sừng hóa', color: '#b45309', text: 'Biểu mô lát tầng tăng sản: hiện tượng tăng gai; hiện tượng tăng sừng kiểu cận sừng hóa.' },
    { key: 'mt3', label: 'MT3 Mào biểu mô phình to', color: '#881337', text: 'Mào biểu mô phình to.' },
    { key: 'mt4', label: 'MT4 Trục liên kết mạch máu', color: '#0284c7', text: 'Trục liên kết mạch máu.' }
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
          title: 'Hình 1 · Lâm sàng carcinôm tế bào gai dạng mụn cóc ở lưỡi',
          time: '01:10 – 01:41',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_01.jpg',
          cropTop: 12,
          cropH: 338,
          imgY: 66,
          stageH: 438,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: khối u chồi sùi tạo nhiều nhú dày giống u nhú lành tính, bề mặt phủ nhiều vảy sừng trắng trên nền bạch sản ở lưỡi'
          },
          annotations: [
            {
              id: '13-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 286, py: 202, rx: 110, ry: 98 }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                html: '<strong>Khối u dạng mụn cóc chồi sùi:</strong> tạo nhiều nhú dạng sùi rõ, bề mặt đóng dày các vảy sừng màu trắng (màu đỏ hoặc trắng tùy mức độ sừng hóa)'
              },
              leaders: [{ fromX: 158, fromY: 216, toPx: 176, toPy: 202, curve: -10 }]
            },
            {
              id: '13-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 448, py: 76, rx: 52, ry: 38, dashed: true }],
              note: {
                x: 822,
                y: 86,
                w: 150,
                html: '<strong>Nền tổn thương bạch sản:</strong> mảng trắng lan rộng trên niêm mạc lưỡi nơi khối u sùi phát triển nhô lên'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 500, toPy: 76, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2A · Toàn cảnh mảnh mô u: biểu mô lát tầng tăng sản & cấu trúc nhú',
          time: '02:25 – 02:50',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất (pha 1): toàn bộ mảnh mô là mô u ở lưỡi, phủ biểu mô lát tầng tăng sản dày kiểu cận sừng hóa tạo cấu trúc nhú'
          },
          annotations: [
            {
              id: '13-2a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 198, py: 120, rx: 44, ry: 48 }],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc nhú có trục liên kết mạch máu:</strong> biểu mô tăng sinh gồ lên bề mặt giống kiến trúc của u nhú lành tính'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 154, toPy: 120, curve: -14 }]
            },
            {
              id: '13-2a2',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 100, py: 152, rx: 38, ry: 22, rot: -10 },
                { type: 'ellipse', px: 496, py: 102, rx: 46, ry: 20, rot: 8 }
              ],
              note: {
                x: 822,
                y: 105,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô lát tầng tăng sản kiểu cận sừng hóa:</strong> lớp biểu mô phủ dày hơn bình thường rõ rệt dọc bề mặt bệnh phẩm lưỡi'
              },
              leaders: [{ fromX: 822, fromY: 152, toPx: 542, toPy: 104, curve: -12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Cấu trúc mô học lưỡi & kiến trúc nhú ở độ phóng đại trung bình',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:50 – 03:49)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2B · Phân tầng mô học của lưỡi bên dưới biểu mô u (độ phóng đại nhỏ)',
          time: '02:50 – 03:10',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất (pha 2): nhận diện từ nông xuống sâu lần lượt là mô đệm niêm mạc, mô dưới niêm mạc và các bó cơ vân lưỡi'
          },
          annotations: [
            {
              id: '13-2b1',
              mt: 'mt4',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 442, py: 122, rx: 38, ry: 16 }],
              note: {
                x: 822,
                y: 76,
                w: 150,
                html: '<strong>Mô đệm niêm mạc</strong> nằm ngay bên dưới lớp biểu mô tăng sản, thấm nhập nhiều tế bào viêm'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 480, toPy: 122, curve: -10 }]
            },
            {
              id: '13-2b2',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 358, py: 168, rx: 56, ry: 22 }],
              note: {
                x: 8,
                y: 145,
                w: 150,
                html: '<strong>Mô dưới niêm mạc:</strong> lớp mô liên kết sợi đặc nằm bên dưới mô đệm niêm mạc'
              },
              leaders: [{ fromX: 158, fromY: 192, toPx: 302, toPy: 168, curve: -14 }]
            },
            {
              id: '13-2b3',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 316, py: 244, rx: 66, ry: 34 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                html: '<strong>Các bó cơ vân của lưỡi</strong> nằm ở lớp sâu dưới lớp dưới niêm mạc, xác nhận nguồn gốc bệnh phẩm từ lưỡi'
              },
              leaders: [{ fromX: 822, fromY: 288, toPx: 382, toPy: 244, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-3a',
          title: 'Hình 3A · Ba lớp cấu trúc lưỡi & cấu trúc nhú ở độ phóng đại trung bình',
          time: '03:11 – 03:49',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_03.jpg',
          imgY: 72,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình (pha 1): từ trái sang phải gồm lớp niêm mạc (tạo nhú dày), lớp dưới niêm mạc sợi đặc và lớp cơ vân'
          },
          annotations: [
            {
              id: '13-3a1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 194, py: 72, rx: 130, ry: 52, dashed: true }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp niêm mạc lưỡi:</strong> gồm biểu mô lát tầng phủ tăng sản dày và mô đệm niêm mạc thấm nhập tế bào viêm'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 64, toPy: 72, curve: -12 }]
            },
            {
              id: '13-3a2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 162, py: 236, rx: 130, ry: 78 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc nhú có trục liên kết mạch máu:</strong> biểu mô tăng sinh dày tạo nhú, thấy rõ hiện tượng <strong>tăng gai</strong> và <strong>tăng sừng kiểu cận sừng hóa</strong>'
              },
              leaders: [{ fromX: 158, fromY: 286, toPx: 32, toPy: 236, curve: 10 }]
            },
            {
              id: '13-3a3',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 448, py: 215, rx: 82, ry: 105, dashed: true }],
              note: {
                x: 430,
                y: 448,
                w: 360,
                html: '<strong>Lớp dưới niêm mạc:</strong> mô liên kết sợi đặc màu hồng nhạt, không có giới hạn rõ ràng với lớp cơ lưỡi'
              },
              leaders: [{ fromX: 610, fromY: 448, toPx: 448, toPy: 320, curve: -8 }]
            },
            {
              id: '13-3a4',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 594, py: 195, rx: 38, ry: 110 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                html: '<strong>Lớp cơ lưỡi:</strong> gồm các bó cơ vân nằm ở vùng sâu nhất phía bên phải quang trường'
              },
              leaders: [{ fromX: 822, fromY: 215, toPx: 632, toPy: 195, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Mào biểu mô phình to xâm nhập kiểu ấn đẩy & chi tiết nhú',
      subHeading: 'Mục tiêu 1, Mục tiêu 2, Mục tiêu 3 & Mục tiêu 4 · (03:49 – 04:43)',
      figures: [
        {
          id: 'fig-3b',
          title: 'Hình 3B · Mào biểu mô phình to xâm nhập kiểu ấn và đẩy vào mô đệm',
          time: '03:49 – 04:14',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình (pha 2): dấu hiệu ác tính đặc trưng — mào biểu mô phình to, bờ tròn tù đẩy sâu xuống mô đệm chứ không tách ổ rời'
          },
          annotations: [
            {
              id: '13-3b1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 222, py: 128, rx: 64, ry: 36 },
                { type: 'ellipse', px: 226, py: 304, rx: 54, ry: 30 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mào biểu mô phình to:</strong> không vuốt nhọn như bình thường mà có <strong>bờ tròn, tù</strong>, thò sâu vào mô đệm — kiểu xâm nhập <strong>ấn và đẩy</strong> đặc trưng'
              },
              leaders: [
                { fromX: 158, fromY: 184, toPx: 158, toPy: 128, curve: -14 },
                { fromX: 158, fromY: 230, toPx: 172, toPy: 304, curve: 14 }
              ]
            },
            {
              id: '13-3b2',
              mt: 'mt3',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 304, py: 214, rx: 28, ry: 50, dashed: true }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                html: '<strong>Mô đệm thấm nhập tế bào viêm:</strong> chỉ thấy tế bào viêm phản ứng quanh bờ đẩy của mào biểu mô, không có đám tế bào u rớt rời như carcinôm xâm nhập thường'
              },
              leaders: [{ fromX: 822, fromY: 226, toPx: 332, toPy: 214, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Cấu trúc nhú: cận sừng hóa, tăng gai, trục liên kết mạch máu & mào phình to',
          time: '04:15 – 04:43',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_04.jpg',
          imgY: 72,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn: hội tụ đầy đủ 4 mục tiêu — cận sừng hóa bề mặt, tăng gai, trục liên kết mạch máu trong nhú và mào biểu mô phình to'
          },
          annotations: [
            {
              id: '13-4a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 30, py: 170, rx: 22, ry: 64 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tăng sừng kiểu cận sừng hóa:</strong> lớp sừng bề mặt dày màu hồng đậm, các tế bào sừng hóa vẫn còn giữ nhân dẹt sẫm màu'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 8, toPy: 164, curve: -10 }]
            },
            {
              id: '13-4b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 142, py: 254, rx: 78, ry: 38, dashed: true }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT2',
                html: '<strong>Hiện tượng tăng gai:</strong> lớp tế bào gai tăng sản rất dày, phủ lên trên các trục liên kết mạch máu tạo nhú'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 64, toPy: 258, curve: 10 }]
            },
            {
              id: '13-4c',
              mt: 'mt4',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 310, py: 200, rx: 94, ry: 16 },
                { type: 'ellipse', px: 330, py: 264, rx: 56, ry: 12 }
              ],
              note: {
                x: 270,
                y: 448,
                w: 400,
                badge: 'MT4',
                html: '<strong>Trục liên kết mạch máu:</strong> lõi mô liên kết thưa giàu mao mạch nâng đỡ bên trong mỗi nhú biểu mô tăng sinh'
              },
              leaders: [
                { fromX: 416, fromY: 448, toPx: 248, toPy: 216, curve: -10 },
                { fromX: 500, fromY: 448, toPx: 330, toPy: 276, curve: 8 }
              ]
            },
            {
              id: '13-4d',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 506, py: 268, rx: 90, ry: 64 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mào biểu mô phình to:</strong> đầu mào phình rộng, bờ tròn tù xâm nhập kiểu ấn đẩy vào mô đệm có mạch máu, mạch bạch huyết và tế bào viêm rải rác'
              },
              leaders: [{ fromX: 822, fromY: 274, toPx: 596, toPy: 268, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Độ phóng đại lớn nhất: biệt hóa tế bào theo 3 lớp biểu mô',
      subHeading: 'Mục tiêu 2 · (04:44 – 05:43)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Biệt hóa rất tốt qua 3 lớp biểu mô (lớp đáy — lớp gai — lớp cận sừng)',
          time: '04:44 – 05:43',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_13/Bai13_Clean_05.jpg',
          imgY: 72,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất (từ trái sang phải): tế bào u trưởng thành hoàn toàn về cấu trúc và chức năng, không dị dạng nhân như u nhú lành tính'
          },
          annotations: [
            {
              id: '13-5a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 84, py: 234, r: 12 },
                { type: 'circle', px: 105, py: 273, r: 12 }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp đáy tăng phân bào</strong> (khung trái): tế bào đáy xếp đều đặn, chỉ tăng số lượng phân bào hơn bình thường, không dị dạng nhân'
              },
              leaders: [
                { fromX: 158, fromY: 225, toPx: 72, toPy: 234, curve: -10 },
                { fromX: 158, fromY: 265, toPx: 93, toPy: 273, curve: 10 }
              ]
            },
            {
              id: '13-5b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 318, py: 180, rx: 76, ry: 95, dashed: true }],
              note: {
                x: 270,
                y: 448,
                w: 440,
                badge: 'MT2',
                html: '<strong>Lớp tế bào gai trung gian biệt hóa rất tốt</strong> (khung giữa): tế bào đa diện đều nhau, không có dị dạng nhân, hình thái giống hệt u nhú lành tính'
              },
              leaders: [{ fromX: 488, fromY: 448, toPx: 318, toPy: 275, curve: 0 }]
            },
            {
              id: '13-5c',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 534, py: 180, rx: 76, ry: 95, dashed: true }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp tế bào cận sừng bề mặt</strong> (khung phải): tế bào trưởng thành hoàn toàn thành tế bào cận sừng dẹt ái toan, còn nhân nhỏ sẫm màu như biểu mô lành'
              },
              leaders: [{ fromX: 822, fromY: 225, toPx: 610, toPy: 180, curve: -10 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tế bào gai dạng mụn cóc ở lưỡi (04:44 – 05:43)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Cấu trúc nhú &amp; Trục liên kết mạch máu:</strong> biểu mô tăng sinh tạo nhiều nhú dày giống u nhú lành tính, được nâng đỡ bởi các <strong>trục liên kết mạch máu</strong>.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Biểu mô lát tầng tăng sản biệt hóa rất tốt:</strong> thấy rõ hiện tượng <strong>tăng gai</strong> và <strong>tăng sừng kiểu cận sừng hóa</strong>; tế bào trưởng thành đều qua 3 lớp, không dị dạng nhân (lớp đáy chỉ tăng phân bào).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Mào biểu mô phình to (tiêu chuẩn ác tính quyết định):</strong> mào biểu mô phình rộng, bờ tròn tù, xâm nhập sâu vào mô đệm theo kiểu <strong>ấn và đẩy</strong> (không tách thành đám rời).'
      }
    ]
  }
};
