// Bài 21: Carcinôm bọc dạng tuyến tuyến nước bọt — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '21',
  title: 'Carcinôm bọc dạng tuyến tuyến nước bọt',
  subtitle: 'U ác tính biệt hóa cơ biểu mô & biểu mô, cấu trúc dạng sàng và xâm nhập thần kinh (Adenoid cystic carcinoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Carcinôm bọc dạng tuyến</strong> là u ác tính gặp ở tuyến nước bọt phụ nhiều hơn tuyến chính (75% tuyến nước bọt phụ — thường gặp nhất ở vòm khẩu cái, 25% tuyến mang tai). Bệnh thường gặp ở người lớn (40–60 tuổi), nữ nhiều hơn nam. Dù mang tên "bọc dạng tuyến", u không tạo bọc thực sự mà do tế bào cơ biểu mô và biểu mô ác tính tăng sinh tạo cấu trúc dạng sàng đặc trưng (phô mai Thụy Sĩ). U lớn chậm nhưng thường gây đau và liệt thần kinh mặt do hay xâm nhập thần kinh, tiên lượng xấu, tái phát sớm và cho di căn xa.',

  objectives: [
    { key: 'mt1', label: 'MT1 Cấu trúc sàng, ống, đặc, bè', color: '#1d4ed8', text: 'Tế bào u sắp xếp thành cấu trúc dạng sàng (đặc trưng nhất), dạng ống, dạng đặc và dạng bè.' },
    { key: 'mt2', label: 'MT2 Xâm nhập quanh thần kinh', color: '#881337', text: 'Hiện tượng các đám tế bào u bao chung quanh và xâm nhập vào dây thần kinh.' },
    { key: 'mt3', label: 'MT3 Xâm nhập mô tuyến lành', color: '#15803d', text: 'Hiện tượng u không vỏ bao, xâm nhập phá hủy mô tuyến nước bọt bình thường xung quanh.' }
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
          title: 'Hình 1 · Lâm sàng & đại thể carcinôm bọc dạng tuyến vòm khẩu cái',
          time: '00:40 – 00:55',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_01.jpg',
          cropTop: 43,
          cropH: 289,
          imgY: 66,
          stageH: 430,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Vị trí thường gặp nhất ở tuyến nước bọt phụ là vòm khẩu cái: niêm mạc phủ thường loét, mặt cắt u đặc màu trắng xám'
          },
          annotations: [
            {
              id: '21-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 172, py: 240, rx: 32, ry: 30 }],
              note: {
                x: 8,
                y: 175,
                w: 150,
                html: '<strong>U vòm khẩu cái bị loét:</strong> khối u đẩy lồi vòm khẩu cái, niêm mạc phủ bên trên bị loét rõ'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 140, toPy: 240, curve: -10 }]
            },
            {
              id: '21-1b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 508, py: 100, rx: 38, ry: 30, dashed: true }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                html: '<strong>Bệnh phẩm phẫu thuật:</strong> khối u vòm khẩu cái xâm lấn tại chỗ cần cắt rộng kèm phần xương hàm trên'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 546, toPy: 100, curve: -10 }]
            },
            {
              id: '21-1c',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 516, py: 256, rx: 42, ry: 44 }],
              note: {
                x: 822,
                y: 225,
                w: 150,
                html: '<strong>Mặt cắt đại thể:</strong> u không có vỏ bao, giới hạn không rõ, mặt cắt đặc màu trắng xám (không tạo bọc)'
              },
              leaders: [{ fromX: 822, fromY: 268, toPx: 558, toPy: 256, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '01:22 – 01:48',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_02.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tiêu bản gồm nhiều mảnh mô u màu tím nhạt bao quanh vùng tuyến nước bọt bình thường bị xâm lấn; mô đệm sợi không tạo vỏ bao'
          },
          annotations: [
            {
              id: '21-2a',
              mt: 'mt3',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 350, py: 146, rx: 52, ry: 34, rot: -10 }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô tuyến nước bọt bình thường:</strong> bị u xâm lấn, nằm lọt thỏm giữa các mảnh mô u xung quanh'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 402, toPy: 146, curve: 12 }]
            },
            {
              id: '21-2b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 312, py: 74, rx: 46, ry: 24, rot: -10 },
                { type: 'ellipse', px: 272, py: 240, rx: 44, ry: 46 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các mảnh mô u màu tím nhạt:</strong> phân bố thành nhiều khối quanh mô tuyến bình thường'
              },
              leaders: [
                { fromX: 158, fromY: 108, toPx: 266, toPy: 74, curve: -12 },
                { fromX: 158, fromY: 145, toPx: 230, toPy: 224, curve: -14 }
              ]
            },
            {
              id: '21-2c',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 136, py: 208, rx: 18, ry: 26, rot: -15, dashed: true },
                { type: 'ellipse', px: 426, py: 102, rx: 28, ry: 14, rot: 24, dashed: true }
              ],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi tăng sinh mạnh:</strong> bao quanh các đám tế bào u nhưng không hình thành vỏ bao thật quanh u'
              },
              leaders: [{ fromX: 158, fromY: 282, toPx: 118, toPy: 208, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xâm nhập mô tuyến nước bọt lành & Cấu trúc dạng sàng đặc trưng',
      subHeading: 'Mục tiêu 1 & 3 · (01:49 – 02:37)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng mô u xâm nhập phá hủy tiểu thùy tuyến nước bọt bình thường',
          time: '01:49 – 02:05',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_03.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tiểu thùy tuyến nước bọt bình thường bị phá hủy một phần bởi các đám tế bào u màu tím kèm mô đệm sợi phản ứng màu hồng'
          },
          annotations: [
            {
              id: '21-3a',
              mt: 'mt3',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 192, py: 215, rx: 114, ry: 94, rot: -20, dashed: true }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tiểu thùy tuyến nước bọt bình thường:</strong> nhu mô tuyến lành bị phá hủy một phần tại vùng tiếp giáp mô u xâm nhập'
              },
              leaders: [{ fromX: 158, fromY: 210, toPx: 82, toPy: 215, curve: -10 }]
            },
            {
              id: '21-3b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 574, py: 62, rx: 46, ry: 22, rot: 26, dashed: true }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô đệm sợi phản ứng màu hồng:</strong> dải mô sợi tăng sinh dày bao quanh các đám tế bào u xâm nhập'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 618, toPy: 72, curve: -10 }]
            },
            {
              id: '21-3c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 500, py: 224, rx: 32, ry: 54, rot: 4 },
                { type: 'ellipse', px: 434, py: 288, rx: 28, ry: 44, rot: 6 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám tế bào u màu tím:</strong> xâm nhập trực tiếp vào rìa tiểu thùy tuyến nước bọt bình thường'
              },
              leaders: [
                { fromX: 822, fromY: 268, toPx: 532, toPy: 224, curve: -10 },
                { fromX: 822, fromY: 310, toPx: 462, toPy: 294, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Cấu trúc dạng sàng kiểu phô mai Thụy Sĩ đặc trưng',
          time: '02:06 – 02:37',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_04.jpg',
          imgY: 76,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hình ảnh đặc trưng nhất: các đám tế bào u dạng sàng giống miếng phô mai Thụy Sĩ chứa chất vô định hình giống chất màng đáy'
          },
          annotations: [
            {
              id: '21-4a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 108, py: 126, rx: 84, ry: 44, rot: -10 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc dạng sàng:</strong> đám tế bào u đục nhiều lỗ tròn trông như miếng phô mai Thụy Sĩ — hình ảnh điển hình nhất của u'
              },
              leaders: [{ fromX: 158, fromY: 125, toPx: 24, toPy: 126, curve: -10 }]
            },
            {
              id: '21-4d',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 145, py: 190, rx: 42, ry: 10, rot: -28, dashed: true }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                html: '<strong>Vách mô sợi đặc:</strong> dải mô sợi màu hồng ngăn cách các khối tế bào u dạng sàng với nhau'
              },
              leaders: [{ fromX: 158, fromY: 275, toPx: 108, toPy: 208, curve: 12 }]
            },
            {
              id: '21-4c',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 462, py: 176, rx: 24, ry: 18, rot: -18 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u biệt hóa cơ biểu mô:</strong> nhân nhỏ, góc cạnh, tăng sắc đậm màu xếp thành dải giữa các lỗ giả tuyến'
              },
              leaders: [{ fromX: 822, fromY: 130, toPx: 484, toPy: 170, curve: -14 }]
            },
            {
              id: '21-4b',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 358, py: 168, rx: 30, ry: 21 },
                { type: 'circle', px: 550, py: 206, r: 22 }
              ],
              note: {
                x: 822,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lỗ giả tuyến (không phải lòng ống thật):</strong> chứa chất vô định hình giống chất màng đáy do tế bào u sản xuất'
              },
              leaders: [{ fromX: 822, fromY: 278, toPx: 572, toPy: 206, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Xâm nhập quanh dây thần kinh & Cấu trúc dạng ống',
      subHeading: 'Mục tiêu 1 & 2 · (02:38 – 03:11)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Hiện tượng tế bào u bao quanh và xâm nhập dây thần kinh',
          time: '02:38 – 02:49',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_05.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đặc tính ái thần kinh kinh điển của carcinôm bọc dạng tuyến: các đám tế bào u bao quanh và xâm nhập sâu vào bó sợi thần kinh'
          },
          annotations: [
            {
              id: '21-5a1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 344, py: 66, rx: 88, ry: 52, rot: -12, dashed: true }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Sợi dây thần kinh:</strong> bó sợi thần kinh hồng gợn sóng bị bao vây sát xung quanh bởi các đám tế bào u'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 432, toPy: 66, curve: -12 }]
            },
            {
              id: '21-5a2',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 222, py: 18, rx: 28, ry: 16 },
                { type: 'ellipse', px: 238, py: 152, rx: 60, ry: 46, rot: 14 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các đám tế bào u bao quanh thần kinh:</strong> áp sát bao dây thần kinh — nguyên nhân gây đau và liệt thần kinh mặt trên lâm sàng'
              },
              leaders: [
                { fromX: 158, fromY: 155, toPx: 194, toPy: 18, curve: -16 },
                { fromX: 158, fromY: 198, toPx: 178, toPy: 152, curve: 10 }
              ]
            },
            {
              id: '21-5a3',
              mt: 'mt2',
              color: '#be123c',
              shapes: [{ type: 'circle', px: 369, py: 146, r: 15 }],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT2',
                html: '<strong>Xâm nhập trong dây thần kinh:</strong> đám tế bào u nhỏ xâm lấn xuyên vào bên trong bó sợi thần kinh'
              },
              leaders: [{ fromX: 822, fromY: 262, toPx: 384, toPy: 146, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Cấu trúc dạng sàng, cấu trúc dạng ống & mô đệm sợi đặc',
          time: '02:50 – 03:11',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_05.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Song song cấu trúc dạng sàng là cấu trúc dạng ống (ít gặp hơn, có lòng ống thật) nằm trên nền mô đệm sợi đặc tăng sản'
          },
          annotations: [
            {
              id: '21-5b1',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 238, py: 152, rx: 60, ry: 46, rot: 14 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u dạng sàng:</strong> chứa các khoang giả tuyến chất vô định hình nằm sát vùng mô thần kinh'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 180, toPy: 146, curve: -10 }]
            },
            {
              id: '21-5b2',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 62, py: 222, rx: 32, ry: 28, dashed: true }],
              note: {
                x: 8,
                y: 240,
                w: 150,
                html: '<strong>Mô đệm sợi đặc tăng sản:</strong> mô liên kết sợi dày màu hồng tăng sinh bao quanh các đám tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 286, toPx: 30, toPy: 222, curve: -10 }]
            },
            {
              id: '21-5b3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 604, py: 80, r: 20 },
                { type: 'circle', px: 458, py: 114, r: 15 },
                { type: 'circle', px: 225, py: 312, r: 18 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc dạng ống (có lòng ống thật):</strong> lót bởi tế bào biệt hóa ống dẫn hình vuông, nhân tròn, bào tương ít màu hồng'
              },
              leaders: [
                { fromX: 822, fromY: 145, toPx: 624, toPy: 80, curve: -12 },
                { fromX: 822, fromY: 185, toPx: 473, toPy: 114, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Cấu trúc dạng đặc, dạng bè & Hai dòng tế bào ở vật kính lớn',
      subHeading: 'Mục tiêu 1 · (03:12 – 04:00)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Cấu trúc dạng đặc (trái) & cấu trúc dạng bè (phải)',
          time: '03:12 – 03:33',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_06.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hai kiểu sắp xếp ít gặp hơn trên tiêu bản: đám tế bào u dạng đặc (nửa trái) & các bè nối nhau do mô đệm hyalin hóa (nửa phải)'
          },
          annotations: [
            {
              id: '21-6a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 106, py: 298, rx: 34, ry: 40, rot: -15 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc dạng đặc:</strong> các tế bào u tăng sắc xếp thành đám đặc kín không tạo lỗ sàng, chỉ gặp ở một vùng nhỏ'
              },
              leaders: [{ fromX: 158, fromY: 315, toPx: 72, toPy: 298, curve: -10 }]
            },
            {
              id: '21-6b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 474, py: 102, rx: 38, ry: 26 },
                { type: 'ellipse', px: 452, py: 248, rx: 42, ry: 28 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc dạng bè:</strong> mô đệm bị hyalin hóa làm tế bào u không tạo lỗ tròn phô mai Thụy Sĩ mà xếp thành các bè nối nhau'
              },
              leaders: [
                { fromX: 822, fromY: 175, toPx: 512, toPy: 102, curve: -14 },
                { fromX: 822, fromY: 225, toPx: 494, toPy: 248, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7a · Tế bào cơ biểu mô & ống biểu mô nhỏ trong khối sàng (vật kính lớn nhất)',
          time: '03:34 – 04:00',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_07.jpg',
          imgY: 76,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất trong cấu trúc dạng sàng: chủ yếu là tế bào cơ biểu mô nhân góc cạnh xen kẽ các ống nhỏ lót tế bào biểu mô vuông'
          },
          annotations: [
            {
              id: '21-7a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 180, py: 118, r: 14 },
                { type: 'circle', px: 254, py: 85, r: 14 },
                { type: 'circle', px: 338, py: 225, r: 14 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào biệt hóa cơ biểu mô:</strong> chiếm ưu thế trong khối sàng, nhân nhỏ, đậm màu và có góc cạnh'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 166, toPy: 118, curve: -10 },
                { fromX: 158, fromY: 145, toPx: 240, toPy: 85, curve: -18 },
                { fromX: 158, fromY: 202, toPx: 324, toPy: 225, curve: 16 }
              ]
            },
            {
              id: '21-7a2',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 258, py: 39, r: 12 },
                { type: 'circle', px: 446, py: 24, r: 13 },
                { type: 'circle', px: 436, py: 85, r: 14 },
                { type: 'circle', px: 358, py: 138, r: 13 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào biệt hóa biểu mô tạo ống nhỏ:</strong> hình vuông, nhân tròn xếp quanh các lòng ống thật nhỏ xen giữa đám cơ biểu mô'
              },
              leaders: [
                { fromX: 822, fromY: 135, toPx: 459, toPy: 24, curve: -14 },
                { fromX: 822, fromY: 165, toPx: 450, toPy: 85, curve: -6 },
                { fromX: 822, fromY: 198, toPx: 371, toPy: 138, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Cấu trúc kiểu ống ngoài khối sàng & Mô đệm sợi phản ứng',
      subHeading: 'Mục tiêu 1 · (04:01 – 04:33)',
      figures: [
        {
          id: 'fig-7b',
          title: 'Hình 7b · Các đám tế bào u kiểu ống bên ngoài cấu trúc sàng & mô đệm sợi',
          time: '04:01 – 04:33',
          src: 'Hinh_anh_Web/Bai_21/Bai21_Clean_07.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Bên ngoài khối sàng là các đám tế bào u xếp kiểu ống với tế bào hình vuông, nhân tròn, bào tương hồng trên nền mô đệm sợi phản ứng'
          },
          annotations: [
            {
              id: '21-7b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 84, py: 244, rx: 18, ry: 12, rot: 20 },
                { type: 'ellipse', px: 138, py: 284, rx: 18, ry: 14, rot: 45 },
                { type: 'circle', px: 52, py: 344, r: 13 },
                { type: 'ellipse', px: 286, py: 342, rx: 18, ry: 13 }
              ],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào u xếp kiểu ống:</strong> nằm ngoài khối sàng, tế bào hình vuông, nhân tròn, bào tương hồng tạo lòng ống nhỏ'
              },
              leaders: [
                { fromX: 158, fromY: 278, toPx: 66, toPy: 244, curve: -10 },
                { fromX: 158, fromY: 312, toPx: 120, toPy: 284, curve: 8 },
                { fromX: 158, fromY: 346, toPx: 39, toPy: 344, curve: 12 }
              ]
            },
            {
              id: '21-7b2',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 232, py: 234, rx: 46, ry: 14, rot: 44, dashed: true },
                { type: 'ellipse', px: 518, py: 312, rx: 44, ry: 14, rot: -12, dashed: true }
              ],
              note: {
                x: 822,
                y: 255,
                w: 150,
                html: '<strong>Nền mô đệm sợi phản ứng:</strong> mô liên kết sợi hồng dày ngăn cách và bao quanh các đám tế bào u dạng sàng và dạng ống'
              },
              leaders: [{ fromX: 822, fromY: 305, toPx: 562, toPy: 312, curve: 10 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm bọc dạng tuyến tuyến nước bọt (04:15 – 04:33)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Cấu trúc dạng sàng đặc trưng &amp; các dạng khác:</strong> cấu trúc dạng sàng giống phô mai Thụy Sĩ (lỗ giả tuyến chứa chất vô định hình giống màng đáy), phối hợp dạng ống (có lòng ống thật), dạng đặc và dạng bè.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">2. Biệt hóa hai dòng tế bào:</strong> tế bào cơ biểu mô (nhân nhỏ, đậm màu, góc cạnh) chiếm ưu thế và tế bào biểu mô ống dẫn (hình vuông, nhân tròn, bào tương hồng).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Xâm nhập dây thần kinh:</strong> các đám tế bào u bao quanh và xâm nhập trực tiếp vào bó sợi thần kinh — dấu hiệu chẩn đoán và tiên lượng quan trọng.'
      },
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">4. Xâm nhập mô tuyến lành:</strong> u không có vỏ bao, xâm lấn phá hủy tiểu thùy tuyến nước bọt bình thường xung quanh kèm tăng sinh mô đệm sợi phản ứng.'
      }
    ]
  }
};
