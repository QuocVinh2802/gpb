// Bài 10: U nhú ở lưỡi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '10',
  title: 'U nhú ở lưỡi',
  subtitle: 'U biểu mô lát tầng lành tính tạo cấu trúc nhú ở niêm mạc lưỡi (Squamous papilloma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>U nhú ở lưỡi</strong> là u thật, lành tính xuất phát từ biểu mô lát tầng niêm mạc lưỡi, tăng sinh tạo các nhú hình ngón tay nhô lên bề mặt (~3% tổn thương sinh thiết hốc miệng; hay gặp tuổi 20–50, tỷ lệ nam:nữ bằng nhau; vị trí thường gặp là môi, lưỡi và vòm khẩu cái). Khoảng 50% trường hợp có DNA <strong>HPV type 6 và 11</strong> (nhóm không sinh ung); khác với conđilôm sùi, u nhú hốc miệng có <strong>khả năng lây nhiễm rất thấp</strong>. Điều trị cắt bỏ hoàn toàn, hiếm khi tái phát (trừ suy giảm miễn dịch do HIV hoặc thuốc ức chế miễn dịch sau ghép tạng) và không chuyển dạng ác tính.',

  objectives: [
    { key: 'mt1', label: 'MT1 Cấu trúc nhú & Tăng gai', color: '#1d4ed8', text: 'Cấu trúc nhú: biểu mô lát tầng tăng sinh với hiện tượng tăng gai; trục liên kết mạch máu.' },
    { key: 'mt2', label: 'MT2 Bó cơ vân trong mô đệm', color: '#881337', text: 'Các bó cơ vân trong mô đệm.' }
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
          title: 'Hình 1 · Lâm sàng u nhú đơn độc ở niêm mạc lưỡi',
          time: '01:09 – 01:32',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_01.jpg',
          imgY: 72,
          stageH: 462,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng: u đơn độc, không đau, có cuống hoặc không cuống, kích thước khoảng 0,5–1 cm, nhiều nhú hình ngón tay màu hồng hoặc trắng'
          },
          annotations: [
            {
              id: '10-1a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 230, py: 205, rx: 58, ry: 28, rot: -18, dashed: true }],
              note: {
                x: 8,
                y: 175,
                w: 150,
                html: '<strong>Niêm mạc lưỡi xung quanh</strong> bình thường; u nhú xuất phát từ biểu mô lát tầng, nổi gồ rõ lên bề mặt lưỡi'
              },
              leaders: [{ fromX: 158, fromY: 215, toPx: 174, toPy: 212, curve: -10 }]
            },
            {
              id: '10-1b',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 340, py: 124, rx: 56, ry: 44, rot: -15 }],
              note: {
                x: 822,
                y: 115,
                w: 150,
                html: '<strong>Khối u nhú ở lưỡi</strong> gồm nhiều nhú nhỏ nhô lên như các ngón tay, có màu trắng do hiện tượng sừng hóa / cận sừng hóa nhiều'
              },
              leaders: [{ fromX: 822, fromY: 155, toPx: 394, toPy: 124, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh hai mảnh mô ở độ phóng đại nhỏ nhất',
          time: '01:57 – 02:28',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: hai mảnh mô u cho thấy hình ảnh cắt dọc (nhú hình ngón tay) và cắt ngang (hình ảnh giống cái sàng)'
          },
          annotations: [
            {
              id: '10-2a',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 224, py: 256, rx: 56, ry: 64, rot: 22 }],
              note: {
                x: 8,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mảnh mô 2 (nhú cắt ngang):</strong> các trục liên kết mạch máu bị cắt ngang giữa nền biểu mô tăng sinh tạo <strong>hình ảnh giống cái sàng</strong>'
              },
              leaders: [{ fromX: 158, fromY: 242, toPx: 170, toPy: 256, curve: -12 }]
            },
            {
              id: '10-2b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 384, py: 74, rx: 76, ry: 62 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mảnh mô 1 (mô u cắt dọc):</strong> biểu mô lát tầng tăng sinh tạo các <strong>cấu trúc nhú nhô lên như hình các ngón tay</strong>'
              },
              leaders: [{ fromX: 822, fromY: 112, toPx: 460, toPy: 74, curve: -12 }]
            },
            {
              id: '10-2c',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 508, py: 298, rx: 22, ry: 16, rot: -25 }],
              note: {
                x: 822,
                y: 245,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng bình thường</strong> của niêm mạc lưỡi nằm liền kề vùng mô u để đối chiếu'
              },
              leaders: [{ fromX: 822, fromY: 285, toPx: 528, toPy: 298, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Cấu trúc nhú hình ngón tay & Trục liên kết mạch máu',
      subHeading: 'Mục tiêu 1 · (02:29 – 03:06)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Cấu trúc nhú nhô lên, trục liên kết mạch máu chạy dọc & vùng cắt ngang',
          time: '02:29 – 02:47',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_03.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: các nhú hình ngón tay có trục liên kết mạch máu chạy dọc ở giữa và biểu mô lát tầng tăng sản phủ xung quanh'
          },
          annotations: [
            {
              id: '10-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 104, py: 148, rx: 30, ry: 18 },
                { type: 'ellipse', px: 248, py: 28, rx: 30, ry: 16 },
                { type: 'ellipse', px: 388, py: 104, rx: 26, ry: 16, rot: -22 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc nhú hình ngón tay</strong> phủ bởi lớp <strong>biểu mô lát tầng tăng sản</strong> dày lên nhiều lớp tế bào'
              },
              leaders: [
                { fromX: 158, fromY: 118, toPx: 74, toPy: 148, curve: -10 },
                { fromX: 158, fromY: 96, toPx: 218, toPy: 30, curve: -18 }
              ]
            },
            {
              id: '10-3b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 234, py: 48, rx: 12, ry: 24, rot: -14 },
                { type: 'ellipse', px: 136, py: 194, rx: 28, ry: 12, rot: -6 },
                { type: 'ellipse', px: 362, py: 126, rx: 28, ry: 12, rot: -48 },
                { type: 'ellipse', px: 388, py: 196, rx: 28, ry: 12, rot: -26 }
              ],
              note: {
                x: 8,
                y: 238,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu</strong> chạy dọc ở trung tâm nâng đỡ cho các nhú biểu mô tăng sinh'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 110, toPy: 198, curve: -12 }]
            },
            {
              id: '10-3c',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 472, py: 278, rx: 64, ry: 72, dashed: true }],
              note: {
                x: 822,
                y: 215,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nhú bị cắt ngang</strong> ở góc dưới phải quang trường tạo hình ảnh đục lỗ <strong>giống cái sàng</strong>'
              },
              leaders: [{ fromX: 822, fromY: 265, toPx: 536, toPy: 278, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4a · Trục liên kết mạch máu giàu mạch & biểu mô lát tầng tăng sinh phủ quanh',
          time: '02:48 – 03:06',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_04.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (pha 1): trục mô liên kết thưa rất giàu mạch máu bị cắt vát, được bao bọc bởi biểu mô lát tầng tăng sinh dày'
          },
          annotations: [
            {
              id: '10-4a1',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 280, py: 184, rx: 28, ry: 48, rot: 18 },
                { type: 'ellipse', px: 326, py: 214, rx: 24, ry: 68, rot: 30 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu ở giữa</strong>: mô liên kết thưa rất giàu mao mạch nhỏ (mặt cắt không đi hết chiều dọc trục)'
              },
              leaders: [{ fromX: 158, fromY: 202, toPx: 252, toPy: 184, curve: -12 }]
            },
            {
              id: '10-4a2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 342, py: 86, rx: 88, ry: 34, dashed: true }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng tăng sinh</strong> dày lên rõ rệt, phủ bên trên và bao quanh các trục liên kết mạch máu'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 430, toPy: 88, curve: -14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Phân tầng biểu mô tăng gai & Biến đổi tế bào rỗng do HPV',
      subHeading: 'Mục tiêu 1 · (03:07 – 03:48)',
      figures: [
        {
          id: 'fig-4b',
          title: 'Hình 4b · Các lớp biểu mô từ đáy đến bề mặt & tế bào rỗng ở lớp nông',
          time: '03:07 – 03:45',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_04.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (pha 2): phân biệt lần lượt lớp đáy, lớp gai tăng sản dày, lớp cận sừng tăng sản và nhóm tế bào rỗng trên bề mặt'
          },
          annotations: [
            {
              id: '10-4b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 256, py: 88, rx: 30, ry: 22 },
                { type: 'ellipse', px: 422, py: 98, rx: 32, ry: 22 }
              ],
              note: {
                x: 8,
                y: 60,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp gai tăng sản (tăng gai):</strong> nhiều lớp tế bào đa diện, bào tương nhiều màu hồng, nhân tròn nhạt màu nằm chính giữa'
              },
              leaders: [{ fromX: 158, fromY: 96, toPx: 226, toPy: 88, curve: -10 }]
            },
            {
              id: '10-4b2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 252, py: 196, rx: 14, ry: 28, rot: -18 },
                { type: 'ellipse', px: 368, py: 154, rx: 14, ry: 28, rot: 26 }
              ],
              note: {
                x: 8,
                y: 220,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào đáy</strong> sát trục liên kết mạch máu: tế bào hình vuông, nhân hơi đậm màu'
              },
              leaders: [{ fromX: 158, fromY: 255, toPx: 238, toPy: 198, curve: -12 }]
            },
            {
              id: '10-4b3',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 508, py: 52, rx: 30, ry: 12, rot: -10 }],
              note: {
                x: 822,
                y: 58,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào cận sừng tăng sản</strong> trên cùng: tế bào dẹt, bào tương đỏ chứa sừng nhưng vẫn còn nhân'
              },
              leaders: [{ fromX: 822, fromY: 90, toPx: 538, toPy: 52, curve: -12 }]
            },
            {
              id: '10-4b4',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 516, py: 306, rx: 22, ry: 26, rot: 22 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các tế bào rỗng (koilocytes)</strong> nằm nông trên bề mặt biểu mô: nhân tăng sắc méo mó kèm vòng sáng quanh nhân do nhiễm HPV'
              },
              leaders: [{ fromX: 822, fromY: 280, toPx: 538, toPy: 306, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Ảnh phóng đại lớn vùng tế bào rỗng biến đổi do nhiễm HPV',
          time: '03:46 – 03:48',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_05.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Khung phóng đại lớn ở bên phải làm rõ hình thái các tế bào rỗng trong lớp biểu mô nông do tác động của virus HPV'
          },
          annotations: [
            {
              id: '10-5a',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 588, py: 162, r: 16 },
                { type: 'circle', px: 534, py: 150, r: 16 }
              ],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào rỗng điển hình:</strong> khoảng sáng (vòng sáng) rộng, sắc nét bao quanh nhân trong lớp biểu mô nông'
              },
              leaders: [{ fromX: 822, fromY: 120, toPx: 604, toPy: 162, curve: -12 }]
            },
            {
              id: '10-5b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 538, py: 250, r: 16 },
                { type: 'circle', px: 508, py: 294, r: 16 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biến đổi nhân do HPV:</strong> nhân tăng sắc, méo mó, co rút lệch tâm nằm giữa khoang bào tương sáng rỗng'
              },
              leaders: [{ fromX: 822, fromY: 270, toPx: 554, toPy: 250, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Biệt hóa trưởng thành biểu mô & Mô đệm niêm mạc bên dưới',
      subHeading: 'Mục tiêu 1 · (03:49 – 04:48)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Độ phóng đại lớn nhất: cầu liên bào & sự trưởng thành hoàn toàn của biểu mô',
          time: '03:49 – 04:29',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_06.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất (ảnh ghép hai tầng): biểu mô trưởng thành hoàn toàn từ lớp đáy lên lớp cận sừng bề mặt, chứng tỏ u lành tính'
          },
          annotations: [
            {
              id: '10-6a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 204, py: 22, rx: 34, ry: 12 },
                { type: 'ellipse', px: 404, py: 88, rx: 32, ry: 12, rot: 26 }
              ],
              note: {
                x: 8,
                y: 65,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào cận sừng tăng sản</strong> trên cùng: tế bào chứa sừng bắt màu đỏ nhưng vẫn còn nhân; trưởng thành hoàn toàn xác nhận <strong>u lành tính</strong>'
              },
              leaders: [{ fromX: 158, fromY: 94, toPx: 172, toPy: 24, curve: -14 }]
            },
            {
              id: '10-6b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 192, py: 304, rx: 34, ry: 44, rot: 14 },
                { type: 'ellipse', px: 318, py: 324, rx: 28, ry: 28 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Trục liên kết mạch máu</strong> ở đáy nhú, chứa các mao mạch nhỏ sung huyết hồng cầu'
              },
              leaders: [{ fromX: 158, fromY: 282, toPx: 160, toPy: 304, curve: -10 }]
            },
            {
              id: '10-6c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 164, py: 122, rx: 32, ry: 22 },
                { type: 'ellipse', px: 326, py: 126, rx: 36, ry: 24 },
                { type: 'ellipse', px: 454, py: 246, rx: 32, ry: 24 }
              ],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào gai tăng sản:</strong> tế bào đa diện, bào tương hồng, nhân tròn nằm giữa có một hạch nhân nhỏ, thấy rõ <strong>các cầu liên bào</strong>'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 362, toPy: 126, curve: -12 }]
            },
            {
              id: '10-6d',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 156, py: 274, rx: 14, ry: 26, rot: -16 },
                { type: 'ellipse', px: 374, py: 284, rx: 14, ry: 28, rot: 16 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào đáy</strong> xếp đều đặn phủ sát quanh trục liên kết mạch máu, ranh giới màng đáy rõ'
              },
              leaders: [{ fromX: 822, fromY: 280, toPx: 388, toPy: 284, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7a · Mào biểu mô đáy nhú & mô đệm niêm mạc thấm nhập tế bào viêm',
          time: '04:30 – 04:48',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_07.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường đáy tổn thương (pha 1): biểu mô có các mào biểu mô tù gọn, không xâm nhập; mô đệm niêm mạc thấm nhập tế bào viêm mạn'
          },
          annotations: [
            {
              id: '10-7a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 132, py: 170, rx: 22, ry: 22 },
                { type: 'ellipse', px: 204, py: 218, rx: 26, ry: 22 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các mào biểu mô</strong> thuôn gọn ở đáy nhú (đặc điểm thường gặp của biểu mô phủ niêm mạc hốc miệng), giới hạn rõ và <strong>không xâm nhập mô đệm</strong>'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 110, toPy: 170, curve: -12 }]
            },
            {
              id: '10-7a2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 186, py: 196, rx: 22, ry: 24, dashed: true },
                { type: 'ellipse', px: 394, py: 326, rx: 56, ry: 26, dashed: true }
              ],
              note: {
                x: 822,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô đệm niêm mạc</strong> ngay bên dưới biểu mô thấm nhập nhiều tế bào viêm mạn tính như <strong>lymphô bào và tương bào</strong>'
              },
              leaders: [{ fromX: 822, fromY: 285, toPx: 450, toPy: 326, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Lớp dưới niêm mạc sợi đặc & Các bó cơ vân của lưỡi',
      subHeading: 'Mục tiêu 2 · (04:49 – 05:12)',
      figures: [
        {
          id: 'fig-7b',
          title: 'Hình 7b · Lớp dưới niêm mạc & các bó cơ vân trong mô đệm lưỡi',
          time: '04:49 – 05:12',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_10/Bai10_Clean_07.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường đáy tổn thương (pha 2): bên dưới mô đệm niêm mạc là lớp dưới niêm mạc sợi đặc chuyển tiếp liên tục xuống các bó cơ vân của lưỡi'
          },
          annotations: [
            {
              id: '10-7b1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 146, py: 244, rx: 40, ry: 18, rot: 42 }],
              note: {
                x: 8,
                y: 100,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp dưới niêm mạc</strong> cấu tạo từ mô liên kết sợi đặc, ranh giới giữa lớp dưới niêm mạc và lớp cơ bên dưới không rõ ràng'
              },
              leaders: [{ fromX: 158, fromY: 148, toPx: 118, toPy: 228, curve: -12 }]
            },
            {
              id: '10-7b2',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 88, py: 308, rx: 52, ry: 44, rot: 18 }],
              note: {
                x: 8,
                y: 265,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các bó cơ vân của lưỡi</strong> nằm sâu trong mô đệm bên dưới (xác định vị trí giải phẫu lưỡi); mô đệm sạch, chỉ có ít tế bào viêm, không có xâm nhập ác tính'
              },
              leaders: [{ fromX: 158, fromY: 312, toPx: 36, toPy: 308, curve: -8 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U nhú ở lưỡi (04:49 – 05:12)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Cấu trúc nhú &amp; Tăng gai:</strong> biểu mô lát tầng niêm mạc lưỡi tăng sinh tạo các nhú hình ngón tay (cắt ngang tạo hình cái sàng), có hiện tượng tăng gai rõ, thấy cầu liên bào, lớp cận sừng bề mặt và đôi khi có tế bào rỗng do HPV.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">2. Trục liên kết mạch máu &amp; Tính chất lành tính:</strong> mỗi nhú được nâng đỡ bởi trục mô liên kết thưa giàu mạch máu; tế bào u biệt hóa và trưởng thành hoàn toàn từ đáy lên bề mặt, không xâm nhập mô đệm.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Các bó cơ vân trong mô đệm lưỡi:</strong> nằm sâu bên dưới mô đệm niêm mạc (thấm nhập lymphô bào, tương bào) và lớp dưới niêm mạc sợi đặc, giúp nhận diện chính xác mô sinh thiết từ lưỡi.'
      }
    ]
  }
};
