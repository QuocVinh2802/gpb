// Bài 18: U tuyến đa dạng tuyến nước bọt — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ 14 pha từ video
window.LESSON_DATA = {
  id: '18',
  title: 'U tuyến đa dạng tuyến nước bọt',
  subtitle: 'U hỗn hợp tuyến nước bọt — u lành tính thường gặp nhất của tuyến nước bọt (Pleomorphic adenoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Đa số u tuyến nước bọt là lành tính (54–79%), trong đó <strong>u tuyến đa dạng</strong> thường gặp nhất: chiếm <strong>2/3</strong> u tuyến nước bọt chính (hay gặp nhất ở <strong>tuyến mang tai</strong>) và <strong>1/2</strong> u tuyến nước bọt phụ (hay gặp nhất ở <strong>vòm khẩu cái</strong>). Thường gặp ở tuổi 30–60 (nữ &gt; nam), cũng có thể gặp &lt; 20 tuổi (nam &gt; nữ) và là u lành tuyến nước bọt thường gặp nhất ở trẻ em. U xuất phát từ <strong>tế bào cơ biểu mô</strong>, biệt hóa đa hướng tạo biểu mô, cơ biểu mô và nhiều loại mô đệm (sợi, hyalin, dạng nhầy, dạng sụn, dạng xương) nên còn gọi là <strong>u hỗn hợp tuyến nước bọt</strong>. U lớn chậm, không đau (&le; 6 cm); điều trị phẫu thuật (chỉ bóc u tái phát ~25%, cắt thùy tuyến mang tai còn ~4%); tỉ lệ hóa ác ~2%.',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám đặc & Ống', color: '#1d4ed8', text: 'Tế bào u tạo thành đám đặc, ống.' },
    { key: 'mt2', label: 'MT2 Thoái hóa bọc & Chuyển sản gai', color: '#881337', text: 'Hiện tượng thoái hóa bọc, chuyển sản gai của các đám tế bào u.' },
    { key: 'mt3', label: 'MT3 Mô đệm đa dạng', color: '#0f766e', text: 'Mô đệm sợi, hyalin, dạng nhầy (niêm), dạng sụn, dạng xương.' },
    { key: 'mt4', label: 'MT4 Vỏ bao sợi', color: '#b45309', text: 'Vỏ bao sợi.' }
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
          title: 'Hình 1 · Lâm sàng & Đại thể u tuyến đa dạng tuyến nước bọt',
          time: '01:19 – 01:56',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_01.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng & đại thể: u lớn chậm (&le; 6 cm), giới hạn rõ; tuyến nước bọt chính có vỏ bao rõ, tuyến phụ có thể không có hoặc vỏ bao không hoàn toàn'
          },
          annotations: [
            {
              id: '18-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 256, py: 112, rx: 28, ry: 36 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                html: '<strong>U ở tuyến mang tai:</strong> khối hình bầu dục, giới hạn rõ, mật độ chắc, phát triển chậm và không đau'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 228, toPy: 112, curve: -12 }]
            },
            {
              id: '18-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 198, py: 243, rx: 22, ry: 20 }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                html: '<strong>U ở vòm khẩu cái</strong> (vị trí thường gặp nhất ở tuyến nước bọt phụ): khối tròn, chắc, giới hạn rõ, niêm mạc phủ trơn láng'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 176, toPy: 243, curve: 12 }]
            },
            {
              id: '18-1c',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 462, py: 185, rx: 54, ry: 62 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Mặt cắt đại thể:</strong> có vỏ bao rõ, màu vàng xám với những vùng <strong>trong suốt</strong> tương ứng với mô đệm dạng sụn'
              },
              leaders: [{ fromX: 822, fromY: 165, toPx: 516, toPy: 185, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2A · Toàn cảnh lát cắt ngang khối u: Vỏ bao sợi & Mô đệm dạng sụn / nhầy',
          time: '02:26 – 02:43',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại rất nhỏ: lát cắt ngang toàn bộ khối u lành tính, giới hạn rõ, cấu tạo đa dạng gồm nhiều vùng bắt màu khác nhau'
          },
          annotations: [
            {
              id: '18-2a1',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 235, py: 38, rx: 34, ry: 11, rot: -26 },
                { type: 'ellipse', px: 94, py: 270, rx: 24, ry: 11, rot: 62 }
              ],
              note: {
                x: 8,
                y: 86,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vỏ bao sợi rõ</strong> màu hồng bao bọc liên tục xung quanh toàn bộ khối u lành tính'
              },
              leaders: [
                { fromX: 158, fromY: 112, toPx: 205, toPy: 48, curve: -18 },
                { fromX: 158, fromY: 155, toPx: 82, toPy: 268, curve: 16 }
              ]
            },
            {
              id: '18-2a2',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 362, py: 98, r: 20 },
                { type: 'ellipse', px: 232, py: 168, rx: 22, ry: 32 },
                { type: 'ellipse', px: 300, py: 266, rx: 24, ry: 20 },
                { type: 'ellipse', px: 152, py: 314, rx: 30, ry: 22 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng sụn hoặc dạng nhầy:</strong> những vùng lớn bắt màu hồng nhạt đến xanh tím nhạt phân bố rải rác trong khối u'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 382, toPy: 98, curve: -14 },
                { fromX: 822, fromY: 195, toPx: 324, toPy: 266, curve: 16 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Toàn cảnh & Phân bố thành phần biểu mô – mô đệm ở độ phóng đại nhỏ',
      subHeading: 'Mục tiêu 1, 2 & 3 · (02:44 – 03:38)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2B · Toàn cảnh khối u: Mô đệm sợi / dạng xương & Vùng tế bào u',
          time: '02:44 – 02:54',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nhận diện nhanh ở vật kính nhỏ theo màu nhuộm H&E: hồng đậm/đỏ là mô đệm sợi–xương, tím đậm là vùng giàu tế bào u'
          },
          annotations: [
            {
              id: '18-2b1',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 174, py: 93, rx: 24, ry: 12, rot: -20 },
                { type: 'ellipse', px: 118, py: 194, rx: 22, ry: 16 },
                { type: 'ellipse', px: 418, py: 128, rx: 20, ry: 18 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi hoặc mô đệm dạng xương:</strong> các dải màu hồng đậm/đỏ và những nốt bắt màu đỏ nổi bật trong mô u'
              },
              leaders: [
                { fromX: 158, fromY: 140, toPx: 152, toPy: 96, curve: -14 },
                { fromX: 158, fromY: 175, toPx: 96, toPy: 194, curve: 12 }
              ]
            },
            {
              id: '18-2b2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 470, py: 188, rx: 20, ry: 26 },
                { type: 'circle', px: 208, py: 205, r: 18 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng tế bào u:</strong> các mảng bắt màu tím đậm do tập trung mật độ cao tế bào biểu mô và cơ biểu mô'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 490, toPy: 188, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-3a',
          title: 'Hình 3A · Thành phần tế bào u ở độ phóng đại nhỏ: Đám đặc, tuyến & chuyển sản gai',
          time: '02:55 – 03:38',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ hơn một chút: quan sát các đám đặc lớn màu tím đậm và vùng biệt hóa tuyến lòng rộng, cầu sừng'
          },
          annotations: [
            {
              id: '18-3a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 318, py: 40, rx: 38, ry: 22 },
                { type: 'ellipse', px: 122, py: 152, rx: 38, ry: 26 },
                { type: 'ellipse', px: 372, py: 284, rx: 22, ry: 26 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám đặc lớn tế bào u</strong> bắt màu tím đậm; bên trong có các cấu trúc tuyến lòng nhỏ sẽ thấy rõ hơn ở độ phóng đại lớn'
              },
              leaders: [
                { fromX: 158, fromY: 148, toPx: 280, toPy: 42, curve: -20 },
                { fromX: 158, fromY: 178, toPx: 84, toPy: 152, curve: 10 }
              ]
            },
            {
              id: '18-3a2',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 595, py: 205, rx: 41, ry: 45 }],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT1 · MT2',
                html: '<strong>Vùng tạo tuyến lòng rộng &amp; chuyển sản gai:</strong> có các ống tuyến lót biểu mô vuông và các đám chuyển sản gai tạo cầu sừng sát vùng vỏ bao'
              },
              leaders: [{ fromX: 822, fromY: 200, toPx: 636, toPy: 205, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Các loại mô đệm ở độ phóng đại nhỏ & Đa dạng hình thái tế bào u',
      subHeading: 'Mục tiêu 1 & Mục tiêu 3 · (03:39 – 04:54)',
      figures: [
        {
          id: 'fig-3b',
          title: 'Hình 3B · Phân biệt các loại mô đệm ở độ phóng đại nhỏ',
          time: '03:39 – 03:55',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u sản xuất nhiều loại chất nền khác nhau: mô đệm dạng sụn/nhầy màu hồng–tím nhạt và mô đệm sợi/xương màu hồng đỏ đậm'
          },
          annotations: [
            {
              id: '18-3b1',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 254, py: 22, rx: 18, ry: 13 },
                { type: 'ellipse', px: 332, py: 98, rx: 20, ry: 14 },
                { type: 'ellipse', px: 262, py: 246, rx: 26, ry: 10, rot: -14 }
              ],
              note: {
                x: 8,
                y: 100,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi &amp; mô đệm dạng xương:</strong> mô đệm sợi dạng dải màu đỏ hồng, còn mô đệm dạng xương tạo các nốt hồng đỏ đậm'
              },
              leaders: [
                { fromX: 158, fromY: 120, toPx: 236, toPy: 24, curve: -18 },
                { fromX: 158, fromY: 162, toPx: 238, toPy: 248, curve: 16 }
              ]
            },
            {
              id: '18-3b2',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 472, py: 158, rx: 22, ry: 18 },
                { type: 'ellipse', px: 516, py: 225, rx: 34, ry: 28 },
                { type: 'ellipse', px: 420, py: 264, rx: 22, ry: 18 },
                { type: 'ellipse', px: 158, py: 294, rx: 56, ry: 34 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng sụn &amp; mô đệm dạng nhầy:</strong> những vùng rộng bắt màu hồng nhạt đến xanh tím nhạt, nền sáng hơn hẳn đám tế bào u'
              },
              leaders: [
                { fromX: 822, fromY: 175, toPx: 494, toPy: 158, curve: -12 },
                { fromX: 822, fromY: 210, toPx: 550, toPy: 225, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4A · Đa dạng hình thái tế bào u & Cấu trúc ống tuyến (độ phóng đại lớn)',
          time: '03:56 – 04:54',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_04.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tổng hợp 5 quang trường độ phóng đại lớn: tế bào u đa diện, tế bào dạng tương bào và cấu trúc tạo ống có 2 loại tế bào'
          },
          annotations: [
            {
              id: '18-4a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 118, py: 88, rx: 68, ry: 50, dashed: true }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình đa diện</strong> (đa số): nhân tròn đồng đều, bào tương màu hồng, màng tế bào rõ, xếp thành đám đặc'
              },
              leaders: [{ fromX: 158, fromY: 138, toPx: 50, toPy: 88, curve: -12 }]
            },
            {
              id: '18-4a2',
              mt: 'mt1',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 525, py: 88, rx: 66, ry: 50, dashed: true }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u dạng tương bào:</strong> bào tương ái toan nhiều, nhân tròn nằm lệch về một bên'
              },
              leaders: [{ fromX: 822, fromY: 120, toPx: 591, toPy: 88, curve: -12 }]
            },
            {
              id: '18-4a3',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 454, py: 247, rx: 22, ry: 30, rot: -16 },
                { type: 'circle', px: 544, py: 238, r: 16 }
              ],
              note: {
                x: 822,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc ống:</strong> lót tế bào biểu mô hình vuông bào tương hồng (giống ống dẫn), bao quanh là <strong>tế bào cơ biểu mô bào tương sáng</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 278, toPx: 560, toPy: 238, curve: -12 },
                { fromX: 822, fromY: 305, toPx: 474, toPy: 252, curve: 16 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Thoái hóa bọc, Chuyển sản gai & Mô đệm dạng nhầy',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (04:08 – 05:24)',
      figures: [
        {
          id: 'fig-4b',
          title: 'Hình 4B · Thoái hóa bọc, Tế bào bào tương sáng & Chuyển sản gai tạo cầu sừng',
          time: '04:08 – 04:40',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_04.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hai biến đổi đặc trưng trong đám tế bào u: thoái hóa bọc chứa dịch không tế bào và chuyển sản gai tạo cầu sừng'
          },
          annotations: [
            {
              id: '18-4b1',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 70, py: 306, rx: 38, ry: 34 },
                { type: 'ellipse', px: 168, py: 288, rx: 30, ry: 52 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chuyển sản gai tạo cầu sừng:</strong> đám tế bào đa diện bào tương nhiều màu hồng, biệt hóa trưởng thành tạo <strong>cầu sừng</strong> đỏ đồng tâm ở giữa'
              },
              leaders: [{ fromX: 158, fromY: 290, toPx: 32, toPy: 306, curve: 12 }]
            },
            {
              id: '18-4b2',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 271, py: 184, rx: 28, ry: 72 },
                { type: 'ellipse', px: 298, py: 288, rx: 16, ry: 22 }
              ],
              note: {
                x: 270,
                y: 448,
                w: 380,
                badge: 'MT2',
                html: '<strong>Hiện tượng thoái hóa bọc:</strong> đám tế bào u bị thoái hóa tạo thành hốc bọc chứa dịch nhạt màu, không có tế bào nằm bên trong'
              },
              leaders: [
                { fromX: 441, fromY: 448, toPx: 271, toPy: 256, curve: -12 },
                { fromX: 468, fromY: 448, toPx: 298, toPy: 310, curve: 10 }
              ]
            },
            {
              id: '18-4b3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 348, py: 86, rx: 36, ry: 50, dashed: true }],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u có bào tương sáng</strong> (hướng cơ biểu mô) bao quanh các ổ thoái hóa bọc'
              },
              leaders: [{ fromX: 822, fromY: 136, toPx: 384, toPy: 86, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-5a',
          title: 'Hình 5A · Mô đệm dạng nhầy & Tế bào u hình sao / hình tam giác',
          time: '04:55 – 05:24',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô đệm đan xen, tiếp xúc trực tiếp và liên tục với tế bào u: nhận diện mô đệm dạng nhầy để phân biệt với thoái hóa bọc'
          },
          annotations: [
            {
              id: '18-5a1',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 526, py: 158, r: 22 },
                { type: 'ellipse', px: 422, py: 280, rx: 22, ry: 20 },
                { type: 'ellipse', px: 162, py: 202, rx: 28, ry: 38 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng nhầy (niêm):</strong> đám chất nền màu xanh tím nhạt, chứa các sợi mảnh nằm xen giữa các dây tế bào u'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 548, toPy: 158, curve: -12 },
                { fromX: 822, fromY: 195, toPx: 444, toPy: 280, curve: 14 }
              ]
            },
            {
              id: '18-5a2',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 174, py: 274, r: 16 },
                { type: 'circle', px: 426, py: 322, r: 16 }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tế bào u hình sao hoặc hình tam giác</strong> rải rác bên trong mô đệm dạng nhầy — điểm cốt lõi để phân biệt với <em>thoái hóa bọc</em> (hình tròn, chứa dịch, không có tế bào)'
              },
              leaders: [
                { fromX: 158, fromY: 225, toPx: 158, toPy: 274, curve: 12 },
                { fromX: 158, fromY: 255, toPx: 410, toPy: 322, curve: 20 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Mô đệm sợi, Cấu trúc ống & Mô đệm dạng sụn',
      subHeading: 'Mục tiêu 1 & Mục tiêu 3 · (05:25 – 05:59)',
      figures: [
        {
          id: 'fig-5b',
          title: 'Hình 5B · Đám tế bào u tạo ống & Dải mô đệm sợi giàu collagen',
          time: '05:25 – 05:39',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cùng quang trường: các cấu trúc ống lót biểu mô vuông bào tương hồng xen kẽ những dải sợi collagen hồng đậm'
          },
          annotations: [
            {
              id: '18-5b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 106, py: 52, rx: 18, ry: 12, rot: 14 },
                { type: 'ellipse', px: 364, py: 150, rx: 30, ry: 20, rot: 12 },
                { type: 'ellipse', px: 316, py: 250, rx: 18, ry: 20 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u tạo ống có lòng ống:</strong> lót tế bào biểu mô hình vuông, bào tương hồng, trong lòng có thể chứa chất tiết ái toan'
              },
              leaders: [
                { fromX: 158, fromY: 140, toPx: 88, toPy: 54, curve: -16 },
                { fromX: 158, fromY: 180, toPx: 298, toPy: 250, curve: 14 }
              ]
            },
            {
              id: '18-5b2',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 222, py: 76, rx: 28, ry: 12, rot: 26 },
                { type: 'ellipse', px: 452, py: 184, rx: 24, ry: 10, rot: 48 },
                { type: 'ellipse', px: 558, py: 100, rx: 22, ry: 12, rot: 28 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi:</strong> các dải mô liên kết bắt màu hồng đậm, gồm nhiều sợi collagen và các nguyên bào sợi thuôn dài'
              },
              leaders: [
                { fromX: 822, fromY: 145, toPx: 578, toPy: 102, curve: -12 },
                { fromX: 822, fromY: 185, toPx: 468, toPy: 184, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-6a',
          title: 'Hình 6A · Vùng lớn mô đệm dạng sụn chuyển tiếp liên tục sang mô đệm dạng nhầy',
          time: '05:40 – 05:59',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_06.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô đệm dạng sụn đặc trưng với chất nền đồng nhất từ hồng đến xanh tím, có các hốc tròn nhỏ chứa tế bào u giống ổ sụn'
          },
          annotations: [
            {
              id: '18-6a1',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 146, py: 108, rx: 122, ry: 88, dashed: true }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng sụn:</strong> vùng lớn ở góc trên trái, chất nền căn bản đồng nhất màu từ hồng đến xanh tím'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 24, toPy: 108, curve: -12 }]
            },
            {
              id: '18-6a2',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 118, py: 98, rx: 18, ry: 14 },
                { type: 'circle', px: 274, py: 72, r: 12 }
              ],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các hốc tròn nhỏ chứa tế bào u</strong> nằm rải rác trong chất nền căn bản dạng sụn, gợi hình ảnh tế bào sụn trong ổ sụn'
              },
              leaders: [{ fromX: 822, fromY: 130, toPx: 286, toPy: 72, curve: -16 }]
            },
            {
              id: '18-6a3',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 214, py: 312, rx: 46, ry: 34 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng nhầy</strong> màu tím nhạt thưa sợi, nằm chuyển tiếp liên tục ngay phía dưới vùng mô đệm dạng sụn'
              },
              leaders: [{ fromX: 158, fromY: 295, toPx: 168, toPy: 312, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 6,
      heading: '5. Cầu sừng chuyển sản gai, Mô đệm sợi & Mô đệm dạng xương',
      subHeading: 'Mục tiêu 1, 2 & 3 · (06:00 – 06:39)',
      figures: [
        {
          id: 'fig-6b',
          title: 'Hình 6B · Cầu sừng chuyển sản gai, Mô đệm sợi & Cấu trúc có lòng ống rõ',
          time: '06:00 – 06:14',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_06.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cùng quang trường: hội tụ đầy đủ mô đệm sợi giàu collagen, các cấu trúc có lòng ống rõ và ổ chuyển sản gai tạo cầu sừng'
          },
          annotations: [
            {
              id: '18-6b1',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 108, py: 254, rx: 38, ry: 34 }],
              note: {
                x: 8,
                y: 210,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đám tế bào u chuyển sản gai:</strong> tạo khối cầu sừng tròn bắt màu đỏ hồng đồng tâm nổi bật sát rìa vùng sụn–nhầy'
              },
              leaders: [{ fromX: 158, fromY: 260, toPx: 70, toPy: 254, curve: 12 }]
            },
            {
              id: '18-6b2',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 452, py: 152, rx: 30, ry: 14, rot: -48 },
                { type: 'ellipse', px: 368, py: 288, rx: 28, ry: 14, rot: -52 }
              ],
              note: {
                x: 290,
                y: 448,
                w: 340,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi:</strong> chứa nhiều bó sợi collagen bắt màu hồng đậm chạy song song xen giữa các dây tế bào u'
              },
              leaders: [
                { fromX: 538, fromY: 448, toPx: 368, toPy: 310, curve: -10 },
                { fromX: 580, fromY: 448, toPx: 452, toPy: 174, curve: 14 }
              ]
            },
            {
              id: '18-6b3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 568, py: 114, r: 16 },
                { type: 'ellipse', px: 540, py: 224, rx: 22, ry: 32, rot: 25 }
              ],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc ống có lòng rõ:</strong> các đám tế bào u xếp vòng tạo lòng ống sáng rộng chứa chất tiết nhạt màu'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 584, toPy: 114, curve: -12 },
                { fromX: 822, fromY: 195, toPx: 562, toPy: 224, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7A · Mô đệm dạng xương liên tục với mô đệm dạng nhầy & mô đệm sợi',
          time: '06:15 – 06:39',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_07.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô đệm dạng xương có chất nền đỏ hơn, sắc nét và đồng nhất hơn mô đệm sụn, nằm liên tục với mô đệm dạng nhầy và sợi'
          },
          annotations: [
            {
              id: '18-7a1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 64, py: 86, rx: 28, ry: 22 },
                { type: 'ellipse', px: 148, py: 96, rx: 26, ry: 22 },
                { type: 'ellipse', px: 204, py: 326, rx: 38, ry: 24 },
                { type: 'ellipse', px: 476, py: 342, rx: 24, ry: 14 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng xương:</strong> chất nền cơ bản bắt màu đỏ hơn, bờ sắc nét, đồng nhất và có các hốc tròn nhỏ chứa tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 36, toPy: 86, curve: -12 }]
            },
            {
              id: '18-7a2',
              mt: 'mt3',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 132, py: 168, rx: 26, ry: 24 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng nhầy</strong> màu xanh tím nằm tiếp giáp liên tục ngay bên trong đám mô đệm dạng xương'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 106, toPy: 168, curve: 14 }]
            },
            {
              id: '18-7a3',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 386, py: 244, rx: 14, ry: 48, rot: 12 }],
              note: {
                x: 330,
                y: 448,
                w: 320,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi</strong> tạo dải collagen đỏ hồng ngăn cách giữa các đám đặc tế bào u và vùng xuất huyết'
              },
              leaders: [{ fromX: 556, fromY: 448, toPx: 382, toPy: 292, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 7,
      heading: '6. Thoái hóa bọc, Xuất huyết cũ sau FNA & Mô đệm hyalin',
      subHeading: 'Mục tiêu 1, 2 & 3 · (06:40 – 07:56)',
      figures: [
        {
          id: 'fig-7b',
          title: 'Hình 7B · Đám đặc tế bào u, Thoái hóa bọc & Vùng xuất huyết cũ có tinh thể cholesterol',
          time: '06:40 – 07:18',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_07.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phân biệt thoái hóa bọc (không tế bào) với mô đệm nhầy; vùng xuất huyết cũ có tinh thể cholesterol gợi ý vết tích chọc hút kim nhỏ (FNA)'
          },
          annotations: [
            {
              id: '18-7b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 298, py: 90, rx: 46, ry: 38, dashed: true },
                { type: 'circle', px: 364, py: 274, r: 22, dashed: true }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám đặc tế bào u</strong> bắt màu tím đậm nằm chen giữa các vùng mô đệm đa dạng'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 252, toPy: 90, curve: -12 }]
            },
            {
              id: '18-7b2',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 68, py: 244, rx: 16, ry: 18 },
                { type: 'ellipse', px: 326, py: 300, rx: 28, ry: 22, rot: 22 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT2',
                html: '<strong>Hiện tượng thoái hóa bọc:</strong> các hốc tròn chứa dịch hồng nhạt nằm giữa đám tế bào u và <strong>không có tế bào</strong> (khác mô đệm nhầy có tế bào hình sao/tam giác)'
              },
              leaders: [
                { fromX: 158, fromY: 270, toPx: 52, toPy: 244, curve: 10 },
                { fromX: 158, fromY: 298, toPx: 300, toPy: 304, curve: 16 }
              ]
            },
            {
              id: '18-7b3',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 520, py: 196, rx: 86, ry: 108, dashed: true }],
              note: {
                x: 822,
                y: 125,
                w: 150,
                html: '<strong>Vùng xuất huyết cũ &amp; tinh thể cholesterol hình kim:</strong> hồng cầu vỡ, lắng đọng tinh thể cholesterol (có đại thực bào &amp; đại bào ăn dị vật bao quanh) — thường là <strong>vết tích FNA</strong> trước phẫu thuật'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 606, toPy: 196, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Mô đệm hyalin đồng nhất không tế bào & Mô đệm dạng xương',
          time: '07:19 – 07:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_18/Bai18_Clean_08.jpg',
          imgY: 72,
          stageH: 534,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phân biệt mô đệm hyalin (dải sợi dày, ái toan đồng nhất, không còn tế bào) với mô đệm dạng xương (bờ sắc nét, có hốc nhỏ chứa tế bào u)'
          },
          annotations: [
            {
              id: '18-8a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 158, py: 108, rx: 56, ry: 16, rot: -28 }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm hyalin:</strong> dải sợi trở nên dày hơn, ái toan đậm, đồng nhất và <strong>không còn thấy tế bào</strong> nằm trên dải sợi'
              },
              leaders: [{ fromX: 158, fromY: 145, toPx: 110, toPy: 128, curve: -12 }]
            },
            {
              id: '18-8b',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 310, py: 310, rx: 56, ry: 34 }],
              note: {
                x: 280,
                y: 448,
                w: 380,
                badge: 'MT3',
                html: '<strong>Mô đệm dạng xương:</strong> đám chất nền màu hồng đỏ đồng nhất, giới hạn rõ và sắc nét, bên trong có các <strong>hốc nhỏ chứa tế bào u</strong>'
              },
              leaders: [{ fromX: 480, fromY: 448, toPx: 310, toPy: 344, curve: -8 }]
            },
            {
              id: '18-8c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 486, py: 185, rx: 64, ry: 48, dashed: true }],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám đặc tế bào u</strong> bao quanh các dải hyalin và các đảo mô đệm dạng xương'
              },
              leaders: [{ fromX: 822, fromY: 168, toPx: 550, toPy: 185, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: U tuyến đa dạng tuyến nước bọt (07:24 – 07:56)',
    items: [
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">1. Vỏ bao sợi rõ:</strong> u lành tính có giới hạn rõ với mô tuyến nước bọt xung quanh (rõ ở tuyến nước bọt chính).'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Đa dạng tế bào &amp; cấu trúc biểu mô:</strong> tế bào u đa diện, bào tương sáng hoặc dạng tương bào sắp xếp thành đám đặc và ống lót 2 lớp (biểu mô vuông + cơ biểu mô sáng).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Thoái hóa bọc &amp; Chuyển sản gai:</strong> tạo hốc tròn chứa dịch không tế bào (cần phân biệt với mô đệm nhầy) và đám chuyển sản gai có cầu sừng.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Mô đệm cực kỳ đa dạng:</strong> sợi giàu collagen, hyalin (ái toan đồng nhất không tế bào), dạng nhầy (tím nhạt có tế bào hình sao/tam giác), dạng sụn và dạng xương (hồng đỏ sắc nét có hốc chứa tế bào u).'
      }
    ]
  }
};
