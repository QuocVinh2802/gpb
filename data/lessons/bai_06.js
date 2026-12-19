// Bài 06: Viêm loét da mạn tính — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '06',
  title: 'Viêm loét da mạn tính',
  subtitle: 'Viêm mạn tính kèm thấm nhập tế bào đơn nhân & tăng sinh mô liên kết mạch máu (Chronic skin ulcer)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Viêm mạn tính kéo dài nhiều tuần, nhiều tháng hoặc nhiều năm (diễn tiến sau viêm cấp chưa loại trừ được tác nhân hoặc khởi phát âm ỉ ngay từ đầu), kết hợp song song giữa <strong>tổn thương mô</strong> và <strong>cố gắng sửa chữa, tái tạo mô</strong>. <strong>Viêm loét da mạn tính</strong> thường gặp trên cơ địa đái tháo đường, suy dinh dưỡng, thiếu vitamin — dễ nhiễm trùng kéo dài và rối loạn liền thương; đặc trưng vi thể bởi thấm nhập tế bào viêm đơn nhân và tăng sinh mô liên kết mạch máu (mô hạt viêm).',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào viêm đơn nhân', color: '#1d4ed8', text: 'Hiện tượng thấm nhập tế bào đơn nhân: lymphô bào, tương bào, đại thực bào.' },
    { key: 'mt2', label: 'MT2 Tăng sinh mô liên kết mạch máu', color: '#be123c', text: 'Hiện tượng tăng sinh mô liên kết mạch máu: nguyên bào sợi, mạch máu tân sinh.' }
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
          title: 'Hình 1 · Lâm sàng ổ viêm loét da mạn tính vùng mắt cá trong cẳng chân phải',
          time: '00:57 – 01:22',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_01.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng ổ loét mạn tính ở mắt cá trong cẳng chân phải: bờ gồ cao, đáy dạng hạt đỏ dễ chảy máu, có thể phủ dịch xuất khi bội nhiễm'
          },
          annotations: [
            {
              id: '06-1a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 329, py: 196, rx: 32, ry: 14 }],
              note: {
                x: 822,
                y: 88,
                w: 150,
                html: '<strong>Bờ ổ loét gồ cao</strong> do phản ứng tăng sinh tái tạo của lớp biểu bì xung quanh'
              },
              leaders: [{ fromX: 822, fromY: 128, toPx: 361, toPy: 196, curve: -18 }]
            },
            {
              id: '06-1b',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 382, py: 226, rx: 38, ry: 22 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bề mặt ổ loét lổm nhổm, dạng hạt màu đỏ, dễ chảy máu</strong> khi chạm vào (tương ứng mô hạt giàu mạch máu tân sinh)'
              },
              leaders: [{ fromX: 822, fromY: 280, toPx: 420, toPy: 226, curve: 12 }]
            },
            {
              id: '06-1c',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 278, py: 244, rx: 34, ry: 18 }],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Lớp dịch xuất mủ hoặc tơ huyết</strong> bám trên bề mặt khi ổ loét bị bội nhiễm thêm tác nhân gây viêm cấp tính'
              },
              leaders: [{ fromX: 158, fromY: 262, toPx: 244, toPy: 244, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Sơ đồ đối chiếu hình thái & kích thước 5 loại tế bào trọng tâm',
          time: '01:50 – 03:22',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_02.jpg',
          cropTop: 62,
          cropH: 224,
          imgY: 66,
          stageH: 430,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Nhận diện đặc điểm nhân, bào tương và kích thước tương đối của các tế bào viêm đơn nhân cùng nhóm nguyên bào sợi – tế bào sợi'
          },
          annotations: [
            {
              id: '06-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 32, py: 154, rx: 30, ry: 21 }],
              note: {
                x: 8,
                y: 110,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lymphô bào (6–10 µm):</strong> nhỏ, nhân tròn đậm màu, bào tương rất ít nên trên lát cắt hầu như chỉ thấy nhân'
              },
              leaders: [{ fromX: 158, fromY: 154, toPx: 2, toPy: 154, curve: -8 }]
            },
            {
              id: '06-2b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 129, py: 157, rx: 47, ry: 24 }],
              note: {
                x: 110,
                y: 310,
                w: 280,
                badge: 'MT1',
                html: '<strong>Tương bào (12–15 µm):</strong> bầu dục, màng rõ, nhân lệch một bên hình bánh xe, bào tương tím hồng có khoảng sáng cạnh nhân'
              },
              leaders: [{ fromX: 250, fromY: 310, toPx: 129, toPy: 181, curve: -12 }]
            },
            {
              id: '06-2c',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 269, py: 146, rx: 69, ry: 74, rot: 24 }],
              note: {
                x: 410,
                y: 310,
                w: 320,
                badge: 'MT1',
                html: '<strong>Đại thực bào (25–30 µm):</strong> lớn, màng sờn xơ, nhân sáng hình bầu dục/hạt đậu lệch một bên có hạch nhân nhỏ, bào tương nhiều lợt màu chứa không bào thực bào'
              },
              leaders: [{ fromX: 540, fromY: 310, toPx: 303, toPy: 208, curve: 14 }]
            },
            {
              id: '06-2d',
              mt: 'mt2',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 436, py: 133, rx: 86, ry: 22, rot: 14 },
                { type: 'ellipse', px: 586, py: 153, rx: 50, ry: 17, rot: 6 }
              ],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nguyên bào sợi (20–30 µm)</strong> nhân bầu dục thuôn dài sáng màu, bào tương hình thoi; sau tiết collagen già đi thành <strong>tế bào sợi (15–20 µm)</strong> nhân thoi mảnh đậm màu'
              },
              leaders: [
                { fromX: 822, fromY: 128, toPx: 494, toPy: 130, curve: -16 },
                { fromX: 822, fromY: 162, toPx: 636, toPy: 158, curve: 8 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Tổng quan mẫu sinh thiết da & Cấu trúc ổ loét',
      subHeading: 'Biểu mô lát tầng sừng hóa, đoạn biểu bì bị mất tạo ổ loét & mô đệm viêm bên dưới · (03:23 – 04:15)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '03:23 – 03:43',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_03.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nhận diện tổng quát 3 vùng: lớp biểu mô phủ bề mặt, ổ loét mất biểu mô phủ và mô đệm liên kết thấm nhập tế bào viêm mạn tính bên dưới'
          },
          annotations: [
            {
              id: '06-3a',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 201, py: 126, rx: 56, ry: 36 }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                html: '<strong>Ổ loét bề mặt:</strong> vùng bị mất hoàn toàn lớp biểu mô phủ bên trên'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 145, toPy: 126, curve: -10 }]
            },
            {
              id: '06-3b',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 281, py: 152, rx: 20, ry: 12 },
                { type: 'ellipse', px: 406, py: 70, rx: 24, ry: 12, rot: -45 },
                { type: 'ellipse', px: 504, py: 66, rx: 14, ry: 24, rot: 20 }
              ],
              note: {
                x: 822,
                y: 74,
                w: 150,
                html: '<strong>Lớp biểu mô phủ bên trên</strong> của bề mặt da còn nguyên vẹn ở hai phía bờ ổ loét'
              },
              leaders: [
                { fromX: 822, fromY: 105, toPx: 518, toPy: 66, curve: -12 },
                { fromX: 822, fromY: 125, toPx: 422, toPy: 78, curve: -10 },
                { fromX: 822, fromY: 148, toPx: 301, toPy: 152, curve: 14 }
              ]
            },
            {
              id: '06-3c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 198, py: 219, rx: 46, ry: 28, dashed: true },
                { type: 'ellipse', px: 409, py: 184, rx: 56, ry: 38, dashed: true }
              ],
              note: {
                x: 230,
                y: 452,
                w: 360,
                badge: 'MT1',
                html: '<strong>Mô đệm bên dưới ổ loét:</strong> mô liên kết thấm nhập lan tỏa các tế bào viêm mạn tính'
              },
              leaders: [
                { fromX: 350, fromY: 452, toPx: 198, toPy: 247, curve: -14 },
                { fromX: 470, fromY: 452, toPx: 409, toPy: 222, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4a · Biểu bì lát tầng sừng hóa, ổ loét & mảnh dịch xuất tơ huyết',
          time: '03:44 – 04:15',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_04.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: xác định mô sinh thiết da nhờ biểu mô lát tầng sừng hóa, đoạn biểu bì đứt gãy tạo ổ loét & mảnh tơ huyết tróc lên'
          },
          annotations: [
            {
              id: '06-4a1',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 231, py: 82, rx: 38, ry: 26 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Mảnh dịch xuất tơ huyết</strong> bị tróc lên khỏi bề mặt ổ loét (dấu hiệu vùng bề mặt có bội nhiễm viêm cấp tính)'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 193, toPy: 82, curve: -14 }]
            },
            {
              id: '06-4a2',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 134, py: 152, rx: 112, ry: 22, rot: 8, dashed: true }],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Ổ loét:</strong> đoạn lớp biểu bì phủ bên trên bị đứt mất hoàn toàn, lộ lớp mô đệm viêm bên dưới'
              },
              leaders: [{ fromX: 158, fromY: 258, toPx: 80, toPy: 168, curve: 12 }]
            },
            {
              id: '06-4a3',
              mt: 'clinical',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 442, py: 92, rx: 16, ry: 9, rot: -48 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                html: '<strong>Lớp tế bào sừng hóa</strong> trên cùng tạo thành các lá mỏng bắt màu đỏ đậm'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 454, toPy: 92, curve: -14 }]
            },
            {
              id: '06-4a4',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 353, py: 192, rx: 32, ry: 16 },
                { type: 'ellipse', px: 468, py: 126, rx: 22, ry: 14, rot: -45 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                html: '<strong>Biểu mô lát tầng sừng hóa của biểu bì da:</strong> dày, gồm nhiều lớp tế bào còn nguyên vẹn kế cận ổ loét'
              },
              leaders: [
                { fromX: 822, fromY: 252, toPx: 484, toPy: 136, curve: -12 },
                { fromX: 822, fromY: 282, toPx: 385, toPy: 192, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Bờ ổ loét tăng sản & Tăng sinh nguyên bào sợi – sợi collagen',
      subHeading: 'Vùng sâu bên dưới ổ loét & Thành phần sợi của Mục tiêu 2 · (04:16 – 05:01)',
      figures: [
        {
          id: 'fig-4b',
          title: 'Hình 4b · Tăng sản phản ứng ở bờ ổ loét & vùng sâu thấm nhập viêm mạn',
          time: '04:16 – 04:33',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_04.jpg',
          imgY: 74,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Biểu mô bờ ổ loét dày lên do tăng sản phản ứng; vùng sâu hơn bên dưới là nơi khảo sát tế bào viêm mạn & mô hạt mạch máu'
          },
          annotations: [
            {
              id: '06-4b1',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 299, py: 197, rx: 52, ry: 26 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Biểu mô lát tầng sừng hóa tăng sản phản ứng</strong> tại bờ ổ loét: dày rõ rệt hơn so với biểu bì bình thường'
              },
              leaders: [{ fromX: 822, fromY: 168, toPx: 351, toPy: 197, curve: -16 }]
            },
            {
              id: '06-4b2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 160, py: 285, rx: 118, ry: 48, dashed: true },
                { type: 'ellipse', px: 480, py: 268, rx: 112, ry: 60, dashed: true }
              ],
              note: {
                x: 240,
                y: 452,
                w: 380,
                badge: 'MT1',
                html: '<strong>Vùng sâu bên dưới bề mặt ổ loét:</strong> khu vực tập trung hiện tượng thấm nhập tế bào viêm mạn tính và tăng sinh mô liên kết mạch máu'
              },
              leaders: [
                { fromX: 355, fromY: 452, toPx: 170, toPy: 333, curve: -14 },
                { fromX: 505, fromY: 452, toPx: 480, toPy: 328, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-5a',
          title: 'Hình 5a · Nguyên bào sợi, tế bào sợi & nền sợi collagen lỏng lẻo',
          time: '04:34 – 05:01',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_05.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn ở vùng sâu dưới ổ loét: phân biệt nguyên bào sợi (đang tổng hợp collagen) và tế bào sợi (khi ngừng tổng hợp)'
          },
          annotations: [
            {
              id: '06-5a1',
              mt: 'mt2',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 462, py: 136, rx: 13, ry: 8, rot: -50 },
                { type: 'ellipse', px: 558, py: 185, rx: 13, ry: 8, rot: -45 }
              ],
              note: {
                x: 822,
                y: 100,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nguyên bào sợi:</strong> tế bào hình thoi, nhân bầu dục thuôn dài sáng màu, tổng hợp sợi collagen cho mô liên kết'
              },
              leaders: [
                { fromX: 822, fromY: 130, toPx: 474, toPy: 136, curve: -14 },
                { fromX: 822, fromY: 162, toPx: 570, toPy: 185, curve: 10 }
              ]
            },
            {
              id: '06-5a2',
              mt: 'mt2',
              color: '#9f1239',
              shapes: [{ type: 'ellipse', px: 422, py: 249, rx: 15, ry: 6, rot: -60 }],
              note: {
                x: 822,
                y: 255,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào sợi:</strong> nguyên bào sợi sau khi ngừng tổng hợp collagen trở nên già đi, có nhân hình thoi mảnh và đậm màu'
              },
              leaders: [{ fromX: 822, fromY: 300, toPx: 432, toPy: 249, curve: 14 }]
            },
            {
              id: '06-5a3',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 165, py: 255, rx: 54, ry: 34, dashed: true }],
              note: {
                x: 8,
                y: 190,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nền sợi collagen lỏng lẻo:</strong> các bó sợi collagen còn thưa nên hiện rõ dạng những sợi mảnh bắt màu hồng'
              },
              leaders: [{ fromX: 158, fromY: 255, toPx: 111, toPy: 255, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Mạch máu tân sinh & Thấm nhập tế bào viêm đơn nhân',
      subHeading: 'Mục tiêu 2 (mạch máu tân sinh) & Mục tiêu 1 (lymphô bào, đại thực bào) · (05:02 – 05:56)',
      figures: [
        {
          id: 'fig-5b',
          title: 'Hình 5b · Các mạch máu tân sinh cắt ngang lòng tròn & cắt dọc lòng hẹp',
          time: '05:02 – 05:32',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_05.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mạch máu tân sinh trong mô đệm sợi có tế bào nội mô nhân phồng tròn, lớn và sáng thò vào trong lòng mạch'
          },
          annotations: [
            {
              id: '06-5b1',
              mt: 'mt2',
              color: '#be123c',
              shapes: [
                { type: 'circle', px: 562, py: 56, r: 26 },
                { type: 'circle', px: 522, py: 234, r: 30 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mạch máu tân sinh cắt ngang:</strong> cấu trúc có lòng tròn rõ, tế bào nội mô nhân phồng lớn sáng thò vào lòng mạch; dễ nhận diện khi có chứa hồng cầu bên trong'
              },
              leaders: [
                { fromX: 822, fromY: 162, toPx: 588, toPy: 56, curve: -14 },
                { fromX: 822, fromY: 215, toPx: 552, toPy: 234, curve: 12 }
              ]
            },
            {
              id: '06-5b2',
              mt: 'mt2',
              color: '#9f1239',
              shapes: [
                { type: 'ellipse', px: 136, py: 96, rx: 52, ry: 22, rot: -35 },
                { type: 'ellipse', px: 392, py: 294, rx: 32, ry: 20, rot: -20 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mạch máu tân sinh cắt dọc/chéo, lòng hẹp:</strong> dạng ống dài và không thấy hồng cầu bên trong nên khó nhận ra hơn'
              },
              leaders: [
                { fromX: 158, fromY: 160, toPx: 94, toPy: 112, curve: -12 },
                { fromX: 158, fromY: 205, toPx: 360, toPy: 294, curve: 26 }
              ]
            }
          ]
        },
        {
          id: 'fig-5c',
          title: 'Hình 5c · Thấm nhập lymphô bào & đại thực bào (phân biệt với nguyên bào sợi)',
          time: '05:33 – 05:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_05.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trên cùng quang trường mô hạt: nhận diện các lymphô bào nhân tròn tím đậm và đại thực bào có nhân bầu dục sáng kèm không bào'
          },
          annotations: [
            {
              id: '06-5c1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 280, py: 70, r: 10 },
                { type: 'circle', px: 227, py: 108, r: 10 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lymphô bào:</strong> tế bào viêm đơn nhân nhỏ, nhân tròn bắt màu tím đậm, hầu như không thấy bào tương'
              },
              leaders: [
                { fromX: 158, fromY: 110, toPx: 270, toPy: 70, curve: -16 },
                { fromX: 158, fromY: 138, toPx: 217, toPy: 108, curve: 10 }
              ]
            },
            {
              id: '06-5c2',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 109, py: 238, rx: 18, ry: 12, rot: 25 },
                { type: 'ellipse', px: 217, py: 178, rx: 14, ry: 12 },
                { type: 'circle', px: 354, py: 236, r: 13 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đại thực bào:</strong> nhân hình bầu dục sáng màu có hạch nhân nhỏ, trong bào tương rộng có các không bào thực bào'
              },
              leaders: [
                { fromX: 158, fromY: 262, toPx: 203, toPy: 178, curve: -14 },
                { fromX: 158, fromY: 286, toPx: 92, toPy: 238, curve: -8 },
                { fromX: 158, fromY: 312, toPx: 341, toPy: 236, curve: 22 }
              ]
            },
            {
              id: '06-5c3',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'circle', px: 607, py: 182, r: 13 }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chẩn đoán phân biệt đại thực bào – nguyên bào sợi:</strong> cả hai đều có nhân bầu dục thuôn dài sáng màu nhưng bào tương hoàn toàn khác nhau (đại thực bào rộng, có không bào)'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 620, toPy: 182, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Độ phóng đại rất lớn: Đầy đủ 3 loại tế bào viêm đơn nhân',
      subHeading: 'Lymphô bào, tương bào, đại thực bào & một phần mạch máu tân sinh · (05:57 – 06:48)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Quan sát chi tiết lymphô bào, tương bào, đại thực bào & mạch máu tân sinh',
          time: '05:57 – 06:48',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_06/Bai06_Clean_06.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại rất lớn: đối chiếu kích thước lymphô bào với hồng cầu (~6–10 µm), nhận diện tương bào có khoảng sáng cạnh nhân & đại thực bào có không bào'
          },
          annotations: [
            {
              id: '06-6a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 103, py: 116, rx: 24, ry: 18 },
                { type: 'ellipse', px: 318, py: 85, rx: 22, ry: 18, rot: 35 }
              ],
              note: {
                x: 8,
                y: 88,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đại thực bào:</strong> tế bào lớn, xác định nhờ bào tương rộng lợt màu chứa các không bào thực bào lợn cợn vật thể đã thực bào'
              },
              leaders: [
                { fromX: 158, fromY: 122, toPx: 298, toPy: 85, curve: -18 },
                { fromX: 158, fromY: 152, toPx: 79, toPy: 116, curve: 10 }
              ]
            },
            {
              id: '06-6b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 285, py: 275, rx: 18, ry: 16 }],
              note: {
                x: 8,
                y: 248,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tương bào:</strong> hình bầu dục, nhân tròn lệch về một bên, bào tương bắt màu tím hồng đặc trưng và chừa lại khoảng sáng cạnh nhân'
              },
              leaders: [{ fromX: 158, fromY: 312, toPx: 267, toPy: 275, curve: 14 }]
            },
            {
              id: '06-6c',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 478, py: 24, rx: 32, ry: 20 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Một phần mạch máu tân sinh</strong> ở góc trên bên phải: lòng mạch sáng viền bởi các tế bào nội mô nhân phồng lớn sáng màu'
              },
              leaders: [{ fromX: 822, fromY: 105, toPx: 510, toPy: 24, curve: -16 }]
            },
            {
              id: '06-6d',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 484, py: 242, r: 12 },
                { type: 'circle', px: 541, py: 311, r: 12 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lymphô bào:</strong> nhân tím đậm hình tròn, hầu như không có bào tương; so với hồng cầu trên cùng quang trường có kích thước tương đương hoặc chênh nhẹ (~6–10 µm)'
              },
              leaders: [
                { fromX: 822, fromY: 272, toPx: 496, toPy: 242, curve: -12 },
                { fromX: 822, fromY: 322, toPx: 553, toPy: 311, curve: 12 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Viêm loét da mạn tính (05:57 – 06:55)',
    items: [
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">1. Bối cảnh mô da &amp; Ổ loét:</strong> biểu mô lát tầng sừng hóa bị đứt mất một đoạn tạo ổ loét, bờ ổ loét tăng sản phản ứng dày lên; bề mặt có thể tróc mảnh dịch xuất tơ huyết khi bội nhiễm.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Thấm nhập tế bào viêm đơn nhân (MT1):</strong> <em>lymphô bào</em> (nhỏ 6–10 µm, nhân tròn tím đậm), <em>tương bào</em> (12–15 µm, nhân lệch kiểu bánh xe, bào tương tím hồng có khoảng sáng cạnh nhân) và <em>đại thực bào</em> (25–30 µm, nhân bầu dục sáng có hạch nhân nhỏ, bào tương rộng chứa không bào thực bào).'
      },
      {
        color: '#be123c',
        html: '<strong style="color:#be123c">3. Tăng sinh mô liên kết mạch máu (MT2):</strong> <em>nguyên bào sợi</em> hình thoi nhân bầu dục sáng trên nền sợi collagen hồng lỏng lẻo (già thành <em>tế bào sợi</em> nhân thoi mảnh đậm màu) và nhiều <em>mạch máu tân sinh</em> có tế bào nội mô nhân phồng tròn sáng thò vào lòng mạch.'
      }
    ]
  }
};
