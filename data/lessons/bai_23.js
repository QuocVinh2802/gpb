// Bài 23: U sợi tạo xương ngoại vi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '23',
  title: 'U sợi tạo xương ngoại vi',
  subtitle: 'Tổn thương tăng sinh mô sợi phản ứng kèm tạo xương ở nướu răng (Peripheral Ossifying Fibroma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Là <strong>tổn thương dạng u do phản ứng</strong> (không phải u thật), <strong>chỉ xảy ra ở nướu răng</strong> (chủ yếu vùng từ răng cửa đến răng nanh, hàm trên hơi nhiều hơn hàm dưới). Thường gặp ở trẻ em và người trẻ, nữ gấp đôi nam giới; giả thuyết do nguyên bào sợi của dây chằng quanh răng tăng sinh phản ứng với kích thích kéo dài, kèm hiện tượng chuyển sản xương và lắng đọng canxi nghịch dưỡng trong mô sợi.',

  objectives: [
    { key: 'mt1', label: 'MT1 Bè xương non', color: '#881337', text: 'Bè xương non hình dạng ngoằn ngoèo nằm giữa mô sợi tăng sinh, có tế bào xương trong ổ xương, bao quanh bởi nguyên bào sợi / tế bào dạng tạo cốt bào.' },
    { key: 'mt2', label: 'MT2 Canxi hóa nghịch dưỡng', color: '#7c3aed', text: 'Đám canxi hóa nghịch dưỡng dạng hạt bắt màu tím đậm lắng đọng ngoại bào trong mô đệm, không tạo cấu trúc bè rõ và không có tế bào xương.' },
    { key: 'mt3', label: 'MT3 Mô sợi tăng sinh', color: '#1d4ed8', text: 'Mô sợi tăng sinh gồm nhiều nguyên bào sợi và các bó sợi collagen màu hồng phân bố theo nhiều hướng.' }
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
          title: 'Hình 1 · Lâm sàng u sợi tạo xương ngoại vi ở nhú nướu hàm trên & hàm dưới',
          time: '00:55 – 01:41',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_01.jpg',
          cropTop: 26,
          cropH: 308,
          imgY: 72,
          stageH: 416,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đại thể: khối giới hạn rõ ở phần nhú nướu, chân rộng hoặc có cuống, kích thước thường < 2 cm, trơn láng hồng như nướu hoặc loét bề mặt'
          },
          annotations: [
            {
              id: '23-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 114, py: 178, rx: 64, ry: 74 }],
              note: {
                x: 8,
                y: 152,
                w: 150,
                html: '<strong>Nhú nướu răng cửa hàm trên:</strong> khối tròn giới hạn rõ, bề mặt trơn láng, màu hồng giống nướu răng bình thường'
              },
              leaders: [{ fromX: 158, fromY: 196, toPx: 50, toPy: 178, curve: -10 }]
            },
            {
              id: '23-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 388, py: 242, rx: 48, ry: 50 }],
              note: {
                x: 822,
                y: 188,
                w: 150,
                html: '<strong>Nhú nướu hàm dưới:</strong> khối xuất phát từ phần nhú nướu, niêm mạc bề mặt bị <strong>loét đỏ</strong>'
              },
              leaders: [{ fromX: 822, fromY: 232, toPx: 436, toPy: 242, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:18 – 03:24',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_02.jpg',
          imgY: 72,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ: khối chồi niêm mạc nướu phủ biểu mô lát tầng cận sừng hóa, có ổ loét lộ mô đệm gồm mô sợi tăng sinh hồng và các đám tạo xương tím'
          },
          annotations: [
            {
              id: '23-2a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 308, py: 176, rx: 54, ry: 44, rot: -18, dashed: true }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Ổ loét niêm mạc:</strong> mất lớp biểu mô phủ bề mặt, để lộ trực tiếp lớp mô đệm tổn thương phía bên dưới'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 256, toPy: 162, curve: -14 }]
            },
            {
              id: '23-2b',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 522, py: 74, rx: 54, ry: 18, rot: 8 },
                { type: 'ellipse', px: 214, py: 222, rx: 26, ry: 38, rot: 14 }
              ],
              note: {
                x: 822,
                y: 74,
                w: 150,
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa</strong> phủ niêm mạc nướu, bị kích thích nên tăng sản dày nhiều lớp tế bào'
              },
              leaders: [{ fromX: 822, fromY: 106, toPx: 576, toPy: 74, curve: -10 }]
            },
            {
              id: '23-2c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 534, py: 158, rx: 52, ry: 36 }],
              note: {
                x: 822,
                y: 222,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi tăng sinh màu hồng</strong> chiếm ưu thế tạo nên khối chồi từ niêm mạc nướu như thấy trên đại thể'
              },
              leaders: [{ fromX: 822, fromY: 256, toPx: 584, toPy: 168, curve: 12 }]
            },
            {
              id: '23-2d',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 326, py: 288, rx: 74, ry: 38, rot: 16 }],
              note: {
                x: 240,
                y: 446,
                w: 380,
                badge: 'MT1',
                html: '<strong>Vùng tổn thương chính:</strong> các dải mô sợi tăng sinh màu hồng xen kẽ <strong>các đám màu tím là hiện tượng tạo xương trong mô sợi</strong>'
              },
              leaders: [{ fromX: 430, fromY: 446, toPx: 336, toPy: 326, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Niêm mạc nướu, ổ loét bề mặt & Cấu trúc tầng sâu',
      subHeading: 'Độ phóng đại trung bình · (03:25 – 04:37)',
      figures: [
        {
          id: 'fig-3a',
          title: 'Hình 3a · Ổ loét bề mặt, biểu mô lát tầng cận sừng hóa & mô đệm viêm dưới biểu mô',
          time: '03:25 – 04:05',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_03.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bề mặt ổ loét mất biểu mô phủ; bờ ổ loét phủ biểu mô lát tầng kiểu cận sừng hóa tăng sản dày, mô đệm sát biểu mô thấm nhập nhiều tế bào viêm'
          },
          annotations: [
            {
              id: '23-3a1',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 112, py: 98, rx: 40, ry: 54, rot: 22 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa:</strong> tăng sản dày chủ yếu lớp gai; lớp bề mặt dày chất sừng nhưng <strong>vẫn còn nhân tế bào</strong>'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 74, toPy: 96, curve: -10 }]
            },
            {
              id: '23-3a2',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [
                { type: 'ellipse', px: 196, py: 148, rx: 28, ry: 24 },
                { type: 'ellipse', px: 136, py: 234, rx: 32, ry: 26 }
              ],
              note: {
                x: 8,
                y: 226,
                w: 150,
                html: '<strong>Mô đệm sát biểu mô</strong> có hiện tượng thấm nhập nhiều tế bào viêm phản ứng'
              },
              leaders: [
                { fromX: 158, fromY: 238, toPx: 170, toPy: 156, curve: -12 },
                { fromX: 158, fromY: 258, toPx: 104, toPy: 234, curve: 10 }
              ]
            },
            {
              id: '23-3a3',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 386, py: 54, rx: 148, ry: 26, dashed: true }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                html: '<strong>Ổ loét rộng mất biểu mô phủ:</strong> mô đệm tại vùng đáy loét thấm nhập dày đặc tế bào viêm'
              },
              leaders: [{ fromX: 822, fromY: 110, toPx: 534, toPy: 54, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-3b',
          title: 'Hình 3b · Tầng sâu bên dưới ổ loét: Mô sợi tăng sinh & Hiện tượng tạo xương',
          time: '04:05 – 04:37',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_03.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Xuống sâu hơn bên dưới ổ loét là vùng mô sợi tăng sinh màu hồng giàu tế bào, xen kẽ các đám tạo xương và canxi hóa bắt màu tím đậm'
          },
          annotations: [
            {
              id: '23-3b1',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 332, py: 186, rx: 52, ry: 30 }],
              note: {
                x: 8,
                y: 162,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng mô sợi tăng sinh màu hồng</strong> nằm ngay bên dưới tầng mô đệm viêm, chiếm phần lớn thể tích khối u'
              },
              leaders: [{ fromX: 158, fromY: 196, toPx: 280, toPy: 186, curve: -10 }]
            },
            {
              id: '23-3b2',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 234, py: 304, r: 22 },
                { type: 'ellipse', px: 594, py: 238, rx: 34, ry: 44, rot: -28 }
              ],
              note: {
                x: 822,
                y: 205,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám tạo xương trong mô sợi:</strong> bắt màu tím/hồng đậm rải rác giữa các bó sợi tăng sinh ở tầng sâu'
              },
              leaders: [
                { fromX: 822, fromY: 236, toPx: 622, toPy: 236, curve: -8 },
                { fromX: 822, fromY: 266, toPx: 256, toPy: 304, curve: 26 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chi tiết vùng ổ loét & Bờ niêm mạc ở độ phóng đại lớn',
      subHeading: 'Phản ứng viêm bề mặt · (04:38 – 05:41)',
      figures: [
        {
          id: 'fig-4',
          title: 'Hình 4 · Bờ biểu mô cận sừng hóa tăng sản & Vùng mô đệm ổ loét giàu mạch máu',
          time: '04:38 – 05:01 & 05:26 – 05:41',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_04.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng ổ loét tăng sinh mô liên kết mạch máu (khiến ổ loét đỏ hơn niêm mạc xung quanh); bờ ổ loét là biểu mô lát tầng cận sừng hóa dày'
          },
          annotations: [
            {
              id: '23-4a',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 112, py: 108, rx: 56, ry: 48, rot: -10 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                html: '<strong>Biểu mô lát tầng kiểu cận sừng hóa tăng sản mạnh</strong> ở bờ ổ loét, dày lên gồm rất nhiều lớp tế bào'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 56, toPy: 108, curve: -10 }]
            },
            {
              id: '23-4b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 324, py: 196, rx: 84, ry: 66 }],
              note: {
                x: 822,
                y: 156,
                w: 150,
                html: '<strong>Mô đệm bị lộ ra tại ổ loét:</strong> có phản ứng viêm, tăng sinh mô liên kết mạch máu (nhiều mạch máu tân sinh, limphô bào và bạch cầu đa nhân trung tính)'
              },
              leaders: [{ fromX: 822, fromY: 204, toPx: 408, toPy: 196, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Phóng đại đáy ổ loét: Mạch máu tân sinh & Thấm nhập bạch cầu đa nhân trung tính',
          time: '05:02 – 05:25',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_05.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn vùng đáy ổ loét: nhiều mạch máu tân sinh thành mỏng tế bào nội mô rõ, xen kẽ thấm nhập dày đặc bạch cầu đa nhân trung tính'
          },
          annotations: [
            {
              id: '23-5a',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [
                { type: 'circle', px: 368, py: 128, r: 20 },
                { type: 'circle', px: 322, py: 158, r: 20 }
              ],
              note: {
                x: 8,
                y: 138,
                w: 150,
                html: '<strong>Thấm nhập bạch cầu đa nhân trung tính</strong> dày đặc trong mô đệm viêm cấp tại đáy ổ loét'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 348, toPy: 128, curve: -16 },
                { fromX: 158, fromY: 186, toPx: 302, toPy: 158, curve: 10 }
              ]
            },
            {
              id: '23-5b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 494, py: 116, r: 24 },
                { type: 'ellipse', px: 454, py: 248, rx: 24, ry: 16 }
              ],
              note: {
                x: 822,
                y: 96,
                w: 150,
                html: '<strong>Các mạch máu tân sinh</strong> phong phú tại ổ loét (nguyên nhân làm bề mặt ổ loét có màu đỏ hơn niêm mạc xung quanh)'
              },
              leaders: [
                { fromX: 822, fromY: 124, toPx: 518, toPy: 116, curve: -10 },
                { fromX: 822, fromY: 160, toPx: 478, toPy: 248, curve: 18 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Mô đệm dưới biểu mô & Vùng mô sợi tăng sinh của u',
      subHeading: 'Mục tiêu 3 · (05:42 – 06:24)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Phóng đại mô đệm niêm mạc bên dưới biểu mô ở bờ ổ loét',
          time: '05:42 – 05:50',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_06.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô đệm niêm mạc ngay dưới lớp biểu mô cận sừng hóa: có nhiều mạch máu tân sinh và thấm nhập tế bào viêm chủ yếu là limphô bào'
          },
          annotations: [
            {
              id: '23-6a',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 118, py: 170, rx: 32, ry: 58, rot: -20 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                html: '<strong>Biểu mô lát tầng cận sừng hóa</strong> tăng sản dày phủ trên mô đệm niêm mạc nướu'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 90, toPy: 162, curve: -10 }]
            },
            {
              id: '23-6b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 250, py: 112, r: 20 },
                { type: 'circle', px: 178, py: 180, r: 18 }
              ],
              note: {
                x: 822,
                y: 86,
                w: 150,
                html: '<strong>Mạch máu tân sinh</strong> trong mô đệm nhú ngay dưới lớp biểu mô phủ'
              },
              leaders: [{ fromX: 822, fromY: 116, toPx: 270, toPy: 112, curve: -14 }]
            },
            {
              id: '23-6c',
              mt: 'mt3',
              color: '#7c3aed',
              shapes: [{ type: 'ellipse', px: 226, py: 196, rx: 38, ry: 34 }],
              note: {
                x: 822,
                y: 224,
                w: 150,
                html: '<strong>Thấm nhập tế bào viêm mạn tính</strong> (chủ yếu là các <strong>limphô bào</strong> nhân tròn nhỏ đậm màu)'
              },
              leaders: [{ fromX: 822, fromY: 256, toPx: 264, toPy: 200, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7a · Mô sợi tăng sinh (nguyên bào sợi & sợi collagen) và mạch máu trong mô u',
          time: '05:54 – 06:24',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_07.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng mô u bên dưới ở độ phóng đại trung bình: toàn bộ quang trường tăng sinh nhiều nguyên bào sợi trên nền bó sợi collagen hồng đa hướng, kèm nhiều mạch máu'
          },
          annotations: [
            {
              id: '23-7a1',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 108, py: 54, rx: 32, ry: 20 },
                { type: 'ellipse', px: 386, py: 58, rx: 34, ry: 20 },
                { type: 'ellipse', px: 328, py: 210, rx: 32, ry: 20 },
                { type: 'ellipse', px: 506, py: 294, rx: 36, ry: 20 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi tăng sinh:</strong> nhiều <strong>nguyên bào sợi</strong> tăng sản nằm trên nền các <strong>bó sợi collagen màu hồng</strong> do chúng sản xuất, phân bố theo nhiều hướng khác nhau'
              },
              leaders: [
                { fromX: 158, fromY: 96, toPx: 78, toPy: 54, curve: -10 },
                { fromX: 158, fromY: 86, toPx: 352, toPy: 58, curve: -22 },
                { fromX: 158, fromY: 136, toPx: 296, toPy: 206, curve: 14 }
              ]
            },
            {
              id: '23-7a2',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 440, py: 118, r: 18 },
                { type: 'circle', px: 76, py: 154, r: 18 }
              ],
              note: {
                x: 822,
                y: 96,
                w: 150,
                html: '<strong>Các mạch máu</strong> nằm xen kẽ rải rác giữa các bó mô sợi tăng sinh'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 458, toPy: 118, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Tạo xương trong mô sợi: Bè xương non & Canxi hóa nghịch dưỡng',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (06:25 – 07:46)',
      figures: [
        {
          id: 'fig-7b',
          title: 'Hình 7b · Bè xương non & Các đám canxi hóa nghịch dưỡng trên nền mô sợi tăng sinh',
          time: '06:25 – 07:12',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_07.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phân biệt rõ hai kiểu khoáng hóa: bè xương non có tế bào xương trong ổ xương vs. đám canxi hóa nghịch dưỡng dạng hạt tím đậm không có tế bào xương'
          },
          annotations: [
            {
              id: '23-7b1',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 186, py: 244, rx: 106, ry: 38, rot: -52 }],
              note: {
                x: 8,
                y: 218,
                w: 150,
                badge: 'MT1',
                html: '<strong>Bè xương non:</strong> hình dạng ngoằn ngoèo màu hồng đồng nhất, có các <strong>tế bào xương nằm trong ổ xương</strong>; mô sợi và nguyên bào sợi trực tiếp bao quanh'
              },
              leaders: [{ fromX: 158, fromY: 256, toPx: 124, toPy: 252, curve: 8 }]
            },
            {
              id: '23-7b2',
              mt: 'mt2',
              color: '#7c3aed',
              shapes: [
                { type: 'circle', px: 448, py: 26, r: 20 },
                { type: 'circle', px: 516, py: 82, r: 14 },
                { type: 'circle', px: 606, py: 94, r: 22 },
                { type: 'circle', px: 516, py: 224, r: 16 }
              ],
              note: {
                x: 822,
                y: 84,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đám canxi hóa nghịch dưỡng:</strong> lắng đọng ngoại bào dạng hạt bắt màu <strong>tím đậm</strong>; không tạo cấu trúc rõ rệt và <strong>không có tế bào xương trong hốc</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 102, toPx: 468, toPy: 26, curve: -16 },
                { fromX: 822, fromY: 122, toPx: 628, toPy: 94, curve: -8 },
                { fromX: 822, fromY: 162, toPx: 532, toPy: 224, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại bè xương non: Nguyên bào sợi bao quanh & Tế bào dạng tạo cốt bào',
          time: '07:13 – 07:46',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_08.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chuyển sản xương của mô sợi do kích thích kéo dài: nguyên bào sợi xếp sát mép bè xương non, một số tế bào biệt hóa giống tạo cốt bào'
          },
          annotations: [
            {
              id: '23-8a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 238, py: 151, r: 16 },
                { type: 'circle', px: 206, py: 224, r: 16 },
                { type: 'circle', px: 216, py: 279, r: 16 }
              ],
              note: {
                x: 8,
                y: 170,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các nguyên bào sợi nằm sát bên bè xương non</strong> (hiện tượng <strong>chuyển sản xương</strong> của mô sợi tăng sinh do kích thích kéo dài)'
              },
              leaders: [
                { fromX: 158, fromY: 192, toPx: 222, toPy: 151, curve: -12 },
                { fromX: 158, fromY: 214, toPx: 190, toPy: 224, curve: 0 },
                { fromX: 158, fromY: 236, toPx: 200, toPy: 279, curve: 12 }
              ]
            },
            {
              id: '23-8b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 332, py: 92, r: 16 },
                { type: 'circle', px: 294, py: 122, r: 16 }
              ],
              note: {
                x: 822,
                y: 76,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào giống tạo cốt bào:</strong> một vài nguyên bào sợi viền sát bờ bè xương non phồng lên mang hình ảnh giống tạo cốt bào'
              },
              leaders: [
                { fromX: 822, fromY: 102, toPx: 348, toPy: 92, curve: -14 },
                { fromX: 822, fromY: 124, toPx: 310, toPy: 122, curve: 8 }
              ]
            },
            {
              id: '23-8c',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 344, py: 192, rx: 58, ry: 44, rot: -38 }],
              note: {
                x: 822,
                y: 222,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chất nền bè xương non</strong> bắt màu hồng đồng nhất, thấy rõ các <strong>tế bào xương nằm trong ổ xương</strong>'
              },
              leaders: [{ fromX: 822, fromY: 256, toPx: 394, toPy: 200, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 6,
      heading: '5. Quang trường tổng hợp đủ ba mục tiêu chẩn đoán',
      subHeading: 'Mục tiêu 1, 2 & 3 · (07:47 – 08:31)',
      figures: [
        {
          id: 'fig-9',
          title: 'Hình 9 · Quang trường khác hội tụ mô sợi tăng sinh, bè xương non & canxi hóa nghịch dưỡng',
          time: '07:47 – 08:31',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_23/Bai23_Clean_09.jpg',
          imgY: 74,
          stageH: 460,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường chẩn đoán kinh điển: mô sợi tăng sinh giàu nguyên bào sợi – sợi collagen, bè xương non ở góc dưới phải và nhiều đám canxi hóa nghịch dưỡng tím đậm rải rác'
          },
          annotations: [
            {
              id: '23-9a',
              mt: 'mt2',
              color: '#7c3aed',
              shapes: [
                { type: 'ellipse', px: 274, py: 28, rx: 18, ry: 24, rot: -15 },
                { type: 'ellipse', px: 186, py: 172, rx: 38, ry: 22, rot: 12 },
                { type: 'circle', px: 438, py: 108, r: 20 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nhiều đám canxi hóa nghịch dưỡng</strong> dạng cục/hạt bắt màu tím đậm nằm rải rác trên nền mô sợi, không có tế bào xương'
              },
              leaders: [
                { fromX: 158, fromY: 94, toPx: 256, toPy: 28, curve: -14 },
                { fromX: 158, fromY: 132, toPx: 148, toPy: 172, curve: 8 }
              ]
            },
            {
              id: '23-9b',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 74, py: 276, rx: 32, ry: 20, rot: 22 },
                { type: 'ellipse', px: 282, py: 232, rx: 34, ry: 20, rot: 24 },
                { type: 'ellipse', px: 171, py: 84, rx: 30, ry: 18, rot: 24 },
                { type: 'ellipse', px: 536, py: 124, rx: 30, ry: 20 }
              ],
              note: {
                x: 8,
                y: 232,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô sợi tăng sinh:</strong> nhiều nguyên bào sợi nhân bầu dục thuôn dài nằm trên nền các bó sợi collagen hồng chạy đan xen'
              },
              leaders: [
                { fromX: 158, fromY: 272, toPx: 106, toPy: 276, curve: 8 },
                { fromX: 158, fromY: 250, toPx: 248, toPy: 232, curve: -10 }
              ]
            },
            {
              id: '23-9c',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 520, py: 294, rx: 104, ry: 48, rot: 24 }],
              note: {
                x: 822,
                y: 222,
                w: 150,
                badge: 'MT1',
                html: '<strong>Bè xương non ở góc dưới phải:</strong> khối xương non màu hồng đồng nhất có nhiều tế bào xương nằm trong ổ xương'
              },
              leaders: [{ fromX: 822, fromY: 266, toPx: 616, toPy: 294, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U sợi tạo xương ngoại vi (07:47 – 08:31)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Mô sợi tăng sinh:</strong> nhiều nguyên bào sợi tăng sản nằm trên nền các bó sợi collagen màu hồng phân bố theo nhiều hướng, xen kẽ nhiều mạch máu.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Bè xương non:</strong> các bè xương hình dạng ngoằn ngoèo nằm giữa mô sợi tăng sinh, có tế bào xương nằm trong ổ xương, bao quanh trực tiếp bởi nguyên bào sợi và vài tế bào giống tạo cốt bào.'
      },
      {
        color: '#7c3aed',
        html: '<strong style="color:#7c3aed">3. Đám canxi hóa nghịch dưỡng:</strong> lắng đọng ngoại bào dạng hạt bắt màu tím đậm rải rác trong mô đệm, không tạo cấu trúc bè rõ rệt và không có tế bào xương trong hốc.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">4. Biểu mô phủ &amp; ổ loét bề mặt:</strong> niêm mạc nướu phủ biểu mô lát tầng kiểu cận sừng hóa tăng sản dày; thường kèm ổ loét bề mặt có mô liên kết mạch máu thấm nhập bạch cầu đa nhân trung tính và limphô bào.'
      }
    ]
  }
};
