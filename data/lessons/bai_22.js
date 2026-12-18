// Bài 22: U hạt sinh mủ — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '22',
  title: 'U hạt sinh mủ',
  subtitle: 'Tổn thương giả u dạng tăng sản mạch máu phản ứng ở hốc miệng (Pyogenic Granuloma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Là <strong>tổn thương giả u</strong> thường gặp trong hốc miệng (không phải u thật), hình thành do đáp ứng phản ứng với kích thích hoặc chấn thương kéo dài tại chỗ; <strong>không liên quan nhiễm vi khuẩn sinh mủ</strong> và vi thể không có hình ảnh u hạt. Thường gặp ở người trẻ, nữ hơi nhiều hơn nam, hay gặp trong thai kỳ do nội tiết tố nữ tăng cao. Đa số ở <strong>nướu răng (75–85%)</strong>, mềm, hồng đỏ như thịt, rất dễ chảy máu và hay loét bề mặt. Điều trị: cắt bỏ đủ rộng sát màng xương để giảm tái phát (3–15%).',

  objectives: [
    { key: 'mt1', label: 'MT1 Biểu mô tăng sản', color: '#1d4ed8', text: 'Bề mặt tổn thương: Hiện tượng tăng sản lớp biểu mô lát tầng không sừng hóa.' },
    { key: 'mt2', label: 'MT2 Loét & Dịch xuất mủ–tơ huyết', color: '#881337', text: 'Bề mặt bị loét: Mất biểu mô phủ, phủ lớp dịch xuất mủ – tơ huyết – xuất huyết.' },
    { key: 'mt3', label: 'MT3 Thấm nhập tế bào viêm', color: '#7c3aed', text: 'Mô liên kết thưa bên dưới biểu mô: Thấm nhập limphô bào, tương bào, đại thực bào và một số bạch cầu đa nhân.' },
    { key: 'mt4', label: 'MT4 Mạch máu tân sinh & Mô đệm', color: '#0f766e', text: 'Mô liên kết thưa bên dưới biểu mô: Tăng sinh nhiều mạch máu tân sinh với tế bào nội mô phồng to.' }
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
          title: 'Hình 1 · Lâm sàng u hạt sinh mủ vùng hốc miệng (4 vị trí điển hình)',
          time: '00:51 – 01:40',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_01.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng: khối mềm màu hồng đỏ như thịt, rất dễ chảy máu; 75–85% ở nướu răng, bề mặt loét có thể phủ lớp mủ tơ huyết trắng'
          },
          annotations: [
            {
              id: '22-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 162, py: 88, rx: 64, ry: 38 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                html: '<strong>Nhú nướu mặt má:</strong> khối mềm, màu hồng đỏ như thịt xuất phát từ niêm mạc nhú nướu giữa hai răng'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 98, toPy: 88, curve: -10 }]
            },
            {
              id: '22-1b',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 472, py: 86, rx: 28, ry: 22 },
                { type: 'ellipse', px: 438, py: 130, rx: 42, ry: 32, rot: 20 }
              ],
              note: {
                x: 822,
                y: 76,
                w: 150,
                html: '<strong>Xuyên giữa hai răng:</strong> tổn thương len qua kẽ răng tạo thành khối ở cả mặt má và mặt lưỡi của nướu'
              },
              leaders: [
                { fromX: 822, fromY: 102, toPx: 500, toPy: 86, curve: -12 },
                { fromX: 822, fromY: 132, toPx: 480, toPy: 134, curve: 10 }
              ]
            },
            {
              id: '22-1c',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 212, py: 244, rx: 52, ry: 40 }],
              note: {
                x: 8,
                y: 232,
                w: 150,
                html: '<strong>Lưng lưỡi:</strong> khối nhiều thùy dễ chảy máu, bề mặt loét phủ <strong>lớp mủ tơ huyết màu trắng</strong>'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 160, toPy: 244, curve: 10 }]
            },
            {
              id: '22-1d',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 458, py: 266, rx: 62, ry: 52, rot: -15 }],
              note: {
                x: 822,
                y: 232,
                w: 150,
                html: '<strong>Nướu khẩu cái:</strong> khối đỏ sậm bề mặt loét rộng, phủ mảng <strong>dịch xuất mủ tơ huyết trắng</strong> dày'
              },
              leaders: [{ fromX: 822, fromY: 274, toPx: 518, toPy: 266, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản gồm 2 mẫu mô ở độ phóng đại nhỏ nhất',
          time: '02:37 – 03:23',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_02.jpg',
          imgY: 72,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ: tổn thương dạng khối phân vùng rõ giữa bề mặt còn biểu mô phủ, vùng loét phủ dịch xuất, tầng mạch máu – viêm và mô xơ sâu'
          },
          annotations: [
            {
              id: '22-2a',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 422, py: 62, rx: 78, ry: 18, rot: 26 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bề mặt bị loét:</strong> mất lớp biểu mô phủ, thay thế bởi dải dịch xuất dày bắt màu <strong>hồng đậm hơn</strong>'
              },
              leaders: [{ fromX: 158, fromY: 98, toPx: 354, toPy: 44, curve: -22 }]
            },
            {
              id: '22-2b',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'ellipse', px: 392, py: 80, rx: 52, ry: 20, rot: 24 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng tăng sinh mạch máu &amp; thấm nhập viêm:</strong> mô liên kết bên dưới bề mặt loét giàu mạch máu và tế bào viêm màu tím'
              },
              leaders: [{ fromX: 822, fromY: 108, toPx: 440, toPy: 92, curve: -10 }]
            },
            {
              id: '22-2c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 508, py: 222, rx: 58, ry: 72, rot: 14 }],
              note: {
                x: 822,
                y: 234,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa:</strong> dày, màu hồng lợt, có các <strong>mào biểu mô chui xuống như răng cưa</strong>'
              },
              leaders: [{ fromX: 822, fromY: 268, toPx: 564, toPy: 232, curve: 10 }]
            },
            {
              id: '22-2d',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 352, py: 122, rx: 40, ry: 20, rot: 28 }],
              note: {
                x: 270,
                y: 446,
                w: 330,
                html: '<strong>Vùng xơ hóa sâu hơn bên trong tổn thương:</strong> mô liên kết sợi đặc hơn, ít tế bào viêm hơn tầng nông'
              },
              leaders: [{ fromX: 435, fromY: 446, toPx: 354, toPy: 142, curve: 18 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Cấu trúc phân tầng của mẫu mô số 1 ở độ phóng đại trung bình',
      subHeading: 'Mục tiêu 1, 2, 3 & 4 · (03:24 – 04:28)',
      figures: [
        {
          id: 'fig-3a',
          title: 'Hình 3a · Bề mặt mẫu mô số 1: Biểu mô còn lại, lớp dịch xuất & tầng mạch máu dưới loét',
          time: '03:24 – 03:55',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_03.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Khoảng 3/4 bề mặt bị loét phủ lớp dịch xuất mủ – tơ huyết; chỉ còn một đoạn biểu mô lát tầng không sừng hóa dày ở rìa phải'
          },
          annotations: [
            {
              id: '22-3a1',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 244, py: 42, rx: 82, ry: 22, rot: 4 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp dịch xuất mủ – tơ huyết màu hồng</strong> phủ rộng ~3/4 bề mặt mẫu mô bị loét mất biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 102, toPx: 162, toPy: 42, curve: -12 }]
            },
            {
              id: '22-3a2',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 200, py: 102, rx: 74, ry: 30, rot: 5 }],
              note: {
                x: 8,
                y: 222,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vùng tăng sinh mô liên kết mạch máu</strong> ngay dưới lớp dịch xuất: rất nhiều mạch máu tân sinh và rải rác tế bào viêm'
              },
              leaders: [{ fromX: 158, fromY: 252, toPx: 140, toPy: 122, curve: -14 }]
            },
            {
              id: '22-3a3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 598, py: 218, rx: 32, ry: 56, rot: -16 }],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> còn sót lại ở rìa phải, tăng sản dày gồm nhiều lớp tế bào'
              },
              leaders: [{ fromX: 822, fromY: 196, toPx: 628, toPy: 218, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-3b',
          title: 'Hình 3b · Tầng giữa & tầng sâu: Đám tế bào viêm lớn và vùng xơ hóa',
          time: '03:55 – 04:28',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_03.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đi sâu hơn vào tổn thương: các tế bào viêm tụ thành đám tím lớn, dưới cùng là vùng mô liên kết xơ hóa nhiều hơn'
          },
          annotations: [
            {
              id: '22-3b1',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [
                { type: 'ellipse', px: 82, py: 292, rx: 52, ry: 36 },
                { type: 'ellipse', px: 304, py: 202, rx: 46, ry: 34 }
              ],
              note: {
                x: 8,
                y: 205,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đám thấm nhập tế bào viêm màu tím đậm</strong> tập trung dày đặc thành từng vùng lớn bên dưới lớp mạch máu nông'
              },
              leaders: [
                { fromX: 158, fromY: 256, toPx: 30, toPy: 292, curve: 12 },
                { fromX: 158, fromY: 228, toPx: 258, toPy: 202, curve: -12 }
              ]
            },
            {
              id: '22-3b2',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 308, py: 296, rx: 74, ry: 38 }],
              note: {
                x: 822,
                y: 210,
                w: 150,
                html: '<strong>Vùng xơ hóa sâu hơn:</strong> mô sợi collagen màu hồng nhạt chiếm ưu thế cùng các mạch máu kích thước lớn hơn'
              },
              leaders: [{ fromX: 822, fromY: 258, toPx: 382, toPy: 296, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Hiện tượng tăng sản biểu mô lát tầng không sừng hóa',
      subHeading: 'Mục tiêu 1 · (04:29 – 04:55)',
      figures: [
        {
          id: 'fig-4',
          title: 'Hình 4 · Bề mặt còn biểu mô phủ tăng sản dày gấp nhiều lần bình thường',
          time: '04:29 – 04:46',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_04.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Do bị kích thích kéo dài, lớp biểu mô lát tầng không sừng hóa tăng sản rất mạnh (chủ yếu lớp tế bào gai) với các mào biểu mô ăn sâu'
          },
          annotations: [
            {
              id: '22-4a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 210, py: 122, rx: 74, ry: 44, rot: -16 }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa tăng sản mạnh:</strong> dày gấp nhiều lần bình thường, chủ yếu tăng sản <strong>lớp tế bào gai</strong>'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 140, toPy: 132, curve: -8 }]
            },
            {
              id: '22-4b',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'ellipse', px: 365, py: 215, rx: 76, ry: 46, rot: 12 }],
              note: {
                x: 822,
                y: 205,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô liên kết nhú bên dưới:</strong> thấm nhập nhiều tế bào viêm xen kẽ các mào biểu mô kéo dài xuống dưới'
              },
              leaders: [{ fromX: 822, fromY: 238, toPx: 440, toPy: 220, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Phóng đại lớp tế bào gai phồng to chứa nhiều glycogen',
          time: '04:47 – 04:55',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_05.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn lớp biểu mô tăng sản: tế bào gai phồng to, bào tương sáng nhạt màu do tích tụ nhiều glycogen'
          },
          annotations: [
            {
              id: '22-5a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 196, py: 120, rx: 64, ry: 38, rot: -18 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp biểu mô tăng sản dày</strong> ở bề mặt không bị loét, không có lớp sừng hóa trên bề mặt'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 134, toPy: 128, curve: -8 }]
            },
            {
              id: '22-5b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 446, py: 158, r: 24 },
                { type: 'circle', px: 524, py: 204, r: 24 }
              ],
              note: {
                x: 822,
                y: 152,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào gai phồng to, bào tương sáng:</strong> nhân tròn nhỏ đều nằm giữa, bào tương rộng sáng màu do chứa nhiều <strong>glycogen</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 182, toPx: 470, toPy: 158, curve: -18 },
                { fromX: 822, fromY: 212, toPx: 548, toPy: 204, curve: 10 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Bề mặt bị loét & Lớp dịch xuất mủ – tơ huyết',
      subHeading: 'Mục tiêu 2 · (04:56 – 05:23)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Bề mặt bị loét mất biểu mô phủ, thay thế bằng lớp dịch xuất dày',
          time: '04:56 – 05:09',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_06.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng bề mặt loét hoàn toàn mất biểu mô lát tầng: phủ trực tiếp bên trên là lớp dịch xuất mủ – tơ huyết dày màu hồng'
          },
          annotations: [
            {
              id: '22-6a',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 160, py: 94, rx: 86, ry: 44, rot: -6 }],
              note: {
                x: 8,
                y: 86,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp dịch xuất mủ – tơ huyết</strong> dày màu hồng phủ trực tiếp lên bề mặt loét đã mất hoàn toàn biểu mô phủ'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 74, toPy: 98, curve: -10 }]
            },
            {
              id: '22-6b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 468, py: 226, rx: 82, ry: 46 }],
              note: {
                x: 822,
                y: 210,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô liên kết mạch máu ngay dưới loét:</strong> tăng sinh dày đặc mạch máu tân sinh và thấm nhập tế bào viêm'
              },
              leaders: [{ fromX: 822, fromY: 246, toPx: 550, toPy: 226, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Phóng đại lớp dịch xuất mủ – tơ huyết trên bề mặt ổ loét',
          time: '05:10 – 05:23',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_07.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn lớp dịch xuất: mạng lưới sợi tơ huyết màu hồng giữ lại nhiều hồng cầu, bạch cầu đa nhân trung tính và đại thực bào'
          },
          annotations: [
            {
              id: '22-7a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 102, py: 96, rx: 54, ry: 44 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bề dày lớp dịch xuất</strong> phủ liên tục trên vùng bề mặt niêm mạc bị loét mất biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 48, toPy: 96, curve: -10 }]
            },
            {
              id: '22-7b',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 336, py: 184, r: 20 },
                { type: 'circle', px: 294, py: 126, r: 22 }
              ],
              note: {
                x: 822,
                y: 146,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mạng lưới sợi tơ huyết màu hồng</strong> đan xen như mắt lưới, chứa nhiều <strong>hồng cầu, bạch cầu đa nhân trung tính và đại thực bào</strong> mắc lại bên trong'
              },
              leaders: [
                { fromX: 822, fromY: 176, toPx: 316, toPy: 126, curve: -22 },
                { fromX: 822, fromY: 206, toPx: 356, toPy: 184, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Mạch máu tân sinh & Mô liên kết thưa thấm nhập tế bào viêm',
      subHeading: 'Mục tiêu 3 & Mục tiêu 4 · (05:24 – 05:59)',
      figures: [
        {
          id: 'fig-8',
          title: 'Hình 8 · Vùng tiếp giáp dịch xuất – mô liên kết thưa: Bạch cầu đa nhân & Mạch máu tân sinh',
          time: '05:24 – 05:44',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_08.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Sát bề mặt bị loét: nhiều mạch máu tân sinh lòng chứa đầy bạch cầu đa nhân trung tính và thấm nhập dày đặc bạch cầu đa nhân trong mô đệm'
          },
          annotations: [
            {
              id: '22-8a',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 238, py: 204, rx: 22, ry: 34, rot: -20 }],
              note: {
                x: 8,
                y: 168,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mạch máu tân sinh chứa đầy bạch cầu đa nhân trung tính</strong> trong lòng mạch, thành lót tế bào nội mô phồng to'
              },
              leaders: [{ fromX: 158, fromY: 212, toPx: 216, toPy: 204, curve: 8 }]
            },
            {
              id: '22-8b',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'circle', px: 302, py: 168, r: 22 }],
              note: {
                x: 822,
                y: 112,
                w: 150,
                badge: 'MT3',
                html: '<strong>Bạch cầu đa nhân trung tính</strong> (nhân chia nhiều thùy) thấm nhập rải rác dày đặc trong mô liên kết thưa sát ổ loét'
              },
              leaders: [{ fromX: 822, fromY: 146, toPx: 324, toPy: 168, curve: -18 }]
            },
            {
              id: '22-8c',
              mt: 'mt4',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 444, py: 234, rx: 28, ry: 36, rot: -15 }],
              note: {
                x: 822,
                y: 252,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mạch máu tân sinh sung huyết</strong> chứa nhiều hồng cầu và bạch cầu đa nhân trong lòng mạch'
              },
              leaders: [{ fromX: 822, fromY: 282, toPx: 472, toPy: 238, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Mô liên kết thưa: Mạch máu tân sinh nội mô phồng to & Sợi collagen',
          time: '05:45 – 05:59',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_09.jpg',
          imgY: 72,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô liên kết thưa bên dưới: tăng sinh rất nhiều mạch máu tân sinh tế bào nội mô phồng to, dải sợi collagen hồng và dày đặc tế bào viêm'
          },
          annotations: [
            {
              id: '22-9a',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 134, py: 88, r: 18 },
                { type: 'circle', px: 374, py: 68, r: 18 },
                { type: 'circle', px: 336, py: 194, r: 18 },
                { type: 'circle', px: 174, py: 226, r: 18 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mạch máu tân sinh có tế bào nội mô phồng to</strong> nhô vào lòng mạch, thành mỏng, phân bố rất phong phú trong mô liên kết thưa'
              },
              leaders: [
                { fromX: 158, fromY: 104, toPx: 116, toPy: 88, curve: -8 },
                { fromX: 158, fromY: 90, toPx: 356, toPy: 68, curve: -22 },
                { fromX: 158, fromY: 138, toPx: 162, toPy: 210, curve: -12 }
              ]
            },
            {
              id: '22-9b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 206, py: 192, rx: 14, ry: 28 },
                { type: 'ellipse', px: 352, py: 306, rx: 14, ry: 28 }
              ],
              note: {
                x: 245,
                y: 446,
                w: 350,
                html: '<strong>Các dải mô sợi với sợi collagen màu hồng</strong> chạy uốn lượn mảnh xen kẽ giữa các mạch máu tân sinh và tế bào viêm'
              },
              leaders: [
                { fromX: 355, fromY: 446, toPx: 206, toPy: 220, curve: -14 },
                { fromX: 430, fromY: 446, toPx: 352, toPy: 334, curve: 10 }
              ]
            },
            {
              id: '22-9c',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'ellipse', px: 562, py: 218, rx: 56, ry: 68 }],
              note: {
                x: 822,
                y: 156,
                w: 150,
                badge: 'MT3',
                html: '<strong>Thấm nhập rất nhiều tế bào viêm</strong> tập trung dày đặc trong mô liên kết thưa (chủ yếu tương bào và limphô bào)'
              },
              leaders: [{ fromX: 822, fromY: 204, toPx: 618, toPy: 218, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 6,
      heading: '5. Định danh tế bào viêm ở độ phóng đại lớn nhất',
      subHeading: 'Mục tiêu 3 & Mục tiêu 4 · (06:00 – 06:31)',
      figures: [
        {
          id: 'fig-10',
          title: 'Hình 10 · Phóng đại tế bào viêm trong mô liên kết thưa: Tương bào & Limphô bào',
          time: '06:00 – 06:31',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_22/Bai22_Clean_10.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: tế bào viêm thấm nhập chủ yếu là tương bào (nhân lệch tâm) và limphô bào (nhân tròn nhỏ đậm), cạnh mạch máu tân sinh nội mô phồng to'
          },
          annotations: [
            {
              id: '22-10a',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'circle', px: 342, py: 164, r: 22 }],
              note: {
                x: 8,
                y: 86,
                w: 150,
                badge: 'MT3',
                html: '<strong>Limphô bào:</strong> tế bào nhỏ, nhân tròn bắt màu tím đậm, rất ít bào tương, phân bố xen kẽ cùng tương bào'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 320, toPy: 160, curve: -12 }]
            },
            {
              id: '22-10b',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'circle', px: 284, py: 256, r: 28 }],
              note: {
                x: 8,
                y: 232,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tương bào (chiếm ưu thế):</strong> tế bào hình bầu dục, <strong>nhân tròn lệch một bên</strong>, bào tương rộng có khoảng sáng cạnh nhân'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 256, toPy: 256, curve: 8 }]
            },
            {
              id: '22-10c',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 416, py: 162, rx: 28, ry: 46, rot: 22 }],
              note: {
                x: 822,
                y: 146,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mạch máu tân sinh:</strong> thành mạch lót bởi các <strong>tế bào nội mô phồng to</strong> nhân bầu dục sáng nhô vào lòng mạch'
              },
              leaders: [{ fromX: 822, fromY: 184, toPx: 444, toPy: 162, curve: -10 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U hạt sinh mủ (06:00 – 06:31)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Bề mặt còn biểu mô phủ:</strong> biểu mô lát tầng không sừng hóa tăng sản phản ứng dày gấp nhiều lần bình thường (chủ yếu lớp tế bào gai phồng to, bào tương sáng chứa nhiều glycogen), mào biểu mô ăn sâu dạng răng cưa.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Bề mặt bị loét:</strong> mất lớp biểu mô phủ, thay thế bằng lớp dịch xuất mủ – tơ huyết – xuất huyết gồm mạng lưới sợi tơ huyết giữ hồng cầu, bạch cầu đa nhân trung tính và đại thực bào.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Mô liên kết mạch máu bên dưới:</strong> tăng sinh rất nhiều mạch máu tân sinh với tế bào nội mô phồng to (vùng sát loét chứa đầy bạch cầu đa nhân trong lòng mạch), xen kẽ các dải sợi collagen hồng và vùng xơ hóa sâu hơn.'
      },
      {
        color: '#7c3aed',
        html: '<strong style="color:#7c3aed">4. Thấm nhập tế bào viêm:</strong> rất phong phú, vùng sát loét giàu bạch cầu đa nhân trung tính; sâu hơn chủ yếu là tương bào, limphô bào và đại thực bào.'
      }
    ]
  }
};
