// Bài 02: Phình giáp — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '02',
  title: 'Phình giáp',
  subtitle: 'Phình giáp đa hạt: tăng sản xen kẽ thoái hóa bọc, xuất huyết, lắng đọng cholesterol và viêm hóa sợi (Multinodular goiter)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế bệnh sinh:</strong> Phình giáp là tình trạng tuyến giáp to ra, thường do thiếu hụt iod trong chế độ ăn làm giảm tổng hợp hormon tuyến giáp. Tuyến yên tăng tiết <strong>TSH</strong> (thyroid-stimulating hormone) kích thích tế bào nang giáp tăng sản và phì đại giúp bệnh nhân duy trì tình trạng <strong>bình giáp</strong> (T3, T4 huyết thanh bình thường). Diễn tiến lâu ngày qua các chu kỳ tăng sản và thoái triển tích lũy chất keo không đồng đều làm phình giáp lan tỏa chuyển thành <strong>phình giáp đa hạt</strong>: tuyến to không đối xứng, nhiều cục tăng sản, kèm xuất huyết, vỡ nang giáp dẫn tới viêm, hóa sợi, canxi hóa hoặc hóa bọc chứa dịch keo.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tăng sản nang giáp', color: '#1d4ed8', text: 'Hiện tượng tăng sản tế bào nang giáp: nang giáp nhỏ, tế bào nang giáp hình trụ thấp.' },
    { key: 'mt2', label: 'MT2 Thoái hóa bọc', color: '#0369a1', text: 'Hiện tượng thoái hóa bọc: nang giáp giãn rộng, chứa đầy chất keo, tế bào nang giáp dẹt.' },
    { key: 'mt3', label: 'MT3 Xuất huyết & Cholesterol', color: '#881337', text: 'Hiện tượng xuất huyết, lắng đọng tinh thể cholesterol, đại thực bào ứ đọng hemosiderin.' },
    { key: 'mt4', label: 'MT4 Viêm mạn & Hóa sợi', color: '#0f766e', text: 'Mô đệm thấm nhập limphô bào, tăng sinh mô sợi.' }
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
          title: 'Hình 1 · Đại thể bệnh phẩm phình giáp đa hạt',
          time: '00:47 – 01:07',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_01.jpg',
          imgY: 68,
          stageH: 454,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: tuyến giáp tăng kích thước và trọng lượng, phì đại không đồng đều, không đối xứng với nhiều cục tăng sản'
          },
          annotations: [
            {
              id: '02-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 172, py: 216, rx: 42, ry: 52, rot: 8 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Phì đại không đối xứng:</strong> thùy bên nhỏ hơn hẳn thùy đối diện nhưng bề mặt vẫn nổi cục không đều'
              },
              leaders: [{ fromX: 158, fromY: 178, toPx: 130, toPy: 212, curve: -10 }]
            },
            {
              id: '02-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 490, py: 118, rx: 38, ry: 44, rot: -12 },
                { type: 'ellipse', px: 384, py: 276, rx: 40, ry: 30, rot: -24 },
                { type: 'ellipse', px: 316, py: 312, rx: 48, ry: 34, rot: -10 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                html: '<strong>Nhiều cục tăng sản ở thùy phì đại lớn:</strong> khi xẻ mặt cắt có màu nâu, xen kẽ các vùng xuất huyết, hóa bọc chứa keo, hóa sợi hoặc canxi hóa'
              },
              leaders: [
                { fromX: 822, fromY: 152, toPx: 528, toPy: 118, curve: -12 },
                { fromX: 822, fromY: 224, toPx: 422, toPy: 282, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất (pha 1): Tăng sản & Thoái hóa bọc',
          time: '01:52 – 02:18',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: nhận diện mô tuyến giáp có nhiều nang giáp lớn nhỏ không đều xếp sát nhau — xác định vùng tăng sản và thoái hóa bọc'
          },
          annotations: [
            {
              id: '02-2a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 258, py: 52, rx: 46, ry: 26, rot: -18 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng tăng sản tế bào nang giáp:</strong> tập trung nhiều nang giáp kích thước nhỏ xếp chen chúc sát nhau'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 212, toPy: 54, curve: -16 }]
            },
            {
              id: '02-2a2',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 206, py: 184, rx: 22, ry: 34, rot: 14 },
                { type: 'ellipse', px: 332, py: 168, rx: 28, ry: 30, rot: -12 }
              ],
              note: {
                x: 8,
                y: 225,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng thoái hóa bọc:</strong> các nang giáp tích lũy nhiều chất keo giáp màu hồng nhạt và giãn rộng thành bọc lớn'
              },
              leaders: [
                { fromX: 158, fromY: 258, toPx: 184, toPy: 188, curve: -10 },
                { fromX: 158, fromY: 282, toPx: 308, toPy: 188, curve: 22 }
              ]
            }
          ]
        },
        {
          id: 'fig-2b',
          title: 'Hình 2b · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất (pha 2): Xuất huyết, Cholesterol & Viêm hóa sợi',
          time: '02:19 – 02:45',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Định vị trên toàn cảnh các biến đổi thứ phát: nang giáp xuất huyết, vùng lắng đọng tinh thể cholesterol và phản ứng viêm mạn hóa sợi'
          },
          annotations: [
            {
              id: '02-2b1',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 425, py: 145, rx: 20, ry: 15, rot: 24 },
                { type: 'ellipse', px: 448, py: 172, rx: 19, ry: 12, rot: 10 }
              ],
              note: {
                x: 8,
                y: 150,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nang giáp xuất huyết:</strong> lòng nang chứa đầy hồng cầu bắt màu đỏ tươi đậm'
              },
              leaders: [
                { fromX: 158, fromY: 198, toPx: 405, toPy: 145, curve: -18 },
                { fromX: 158, fromY: 224, toPx: 429, toPy: 172, curve: 14 }
              ]
            },
            {
              id: '02-2b2',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 458, py: 98, rx: 28, ry: 34, rot: -28 }],
              note: {
                x: 822,
                y: 76,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng lắng đọng tinh thể cholesterol:</strong> xuất hiện kế cận vùng xuất huyết cũ do hồng cầu vỡ giải phóng cholesterol màng'
              },
              leaders: [{ fromX: 822, fromY: 120, toPx: 486, toPy: 98, curve: -12 }]
            },
            {
              id: '02-2b3',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 492, py: 188, rx: 20, ry: 22 }],
              note: {
                x: 822,
                y: 230,
                w: 150,
                badge: 'MT4',
                html: '<strong>Viêm mạn tính &amp; tăng sinh mô sợi:</strong> vùng mô đệm phản ứng ở rìa phải tổn thương xuất huyết'
              },
              leaders: [{ fromX: 822, fromY: 266, toPx: 512, toPy: 192, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Hiện tượng tăng sản & Thoái hóa bọc nang giáp',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:46 – 03:26)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng tăng sản tế bào nang giáp',
          time: '02:46 – 02:53',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hiện tượng tăng sản: nhiều nang giáp kích thước nhỏ, chứa ít keo hồng, tập trung chen chúc xếp san sát nhau'
          },
          annotations: [
            {
              id: '02-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 175, py: 211, rx: 16, ry: 13, rot: -28 },
                { type: 'ellipse', px: 248, py: 231, rx: 17, ry: 12, rot: -24 },
                { type: 'ellipse', px: 218, py: 311, rx: 15, ry: 13, rot: -18 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nang giáp nhỏ tăng sản:</strong> lòng hẹp chứa chất keo màu hồng, viền đều đặn bởi lớp tế bào nang giáp tăng hoạt động'
              },
              leaders: [
                { fromX: 158, fromY: 198, toPx: 159, toPy: 211, curve: -10 },
                { fromX: 158, fromY: 222, toPx: 231, toPy: 231, curve: 10 },
                { fromX: 158, fromY: 248, toPx: 203, toPy: 311, curve: 16 }
              ]
            },
            {
              id: '02-3b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 384, py: 190, rx: 98, ry: 88, dashed: true }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám nang giáp nhỏ xếp san sát:</strong> tập trung thành vùng giàu tế bào nổi bật giữa các nang giáp giãn lớn xung quanh'
              },
              leaders: [{ fromX: 822, fromY: 196, toPx: 482, toPy: 190, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phóng đại lớn tế bào nang giáp hình vuông/trụ thấp & chất keo',
          time: '02:54 – 03:05',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_04.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chi tiết độ phóng đại lớn: quan sát rõ hình thái tế bào biểu mô lót nang giáp tăng sản và chất keo giáp trong lòng nang'
          },
          annotations: [
            {
              id: '02-4a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 436, py: 132, rx: 14, ry: 24, rot: 14 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào nang giáp hình vuông hoặc trụ thấp:</strong> lót đều vách nang, nhân tròn nhỏ bắt màu tím đậm, bào tương màu hồng nhạt'
              },
              leaders: [{ fromX: 822, fromY: 110, toPx: 450, toPy: 128, curve: -28 }]
            },
            {
              id: '02-4b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 542, py: 168, rx: 38, ry: 32 }],
              note: {
                x: 822,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chất keo giáp trong lòng nang:</strong> bắt màu hồng đồng nhất, có các không bào hấp thu sáng màu dọc bờ tế bào nang'
              },
              leaders: [{ fromX: 822, fromY: 268, toPx: 580, toPy: 174, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Hiện tượng thoái hóa bọc nang giáp',
          time: '03:06 – 03:13',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Giai đoạn thoái triển: các nang giáp tích lũy quá mức chất keo giáp, giãn rất rộng tạo thành những bọc lớn'
          },
          annotations: [
            {
              id: '02-5a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 202, py: 134, rx: 82, ry: 72, rot: -30 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nang giáp giãn rộng hóa bọc:</strong> chứa đầy chất keo giáp hồng nhạt làm lòng nang phình lớn gấp nhiều lần nang bình thường'
              },
              leaders: [{ fromX: 158, fromY: 174, toPx: 124, toPy: 150, curve: -12 }]
            },
            {
              id: '02-5b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 398, py: 226, rx: 126, ry: 84, rot: -8 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bọc keo kích thước rất lớn:</strong> vách nang bị căng mỏng; trong lòng bọc có chất keo hồng kèm nhiều tế bào bong tróc và đại thực bào'
              },
              leaders: [{ fromX: 822, fromY: 224, toPx: 524, toPy: 226, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Phóng đại lớn vách bọc lót tế bào dẹt & đại thực bào ăn chất keo',
          time: '03:14 – 03:26',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_06.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chi tiết độ phóng đại lớn vách bọc: áp lực chất keo căng đầy ép dẹt biểu mô lót nang; nhiều đại thực bào ăn keo nằm trong lòng bọc'
          },
          annotations: [
            {
              id: '02-6a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 340, py: 209, r: 14 },
                { type: 'circle', px: 468, py: 184, r: 15 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào ăn chất keo:</strong> tế bào tròn, bào tương rộng chứa bọt/hạt sắc tố nằm tự do giữa nền chất keo hồng trong lòng bọc'
              },
              leaders: [
                { fromX: 158, fromY: 198, toPx: 326, toPy: 209, curve: 12 },
                { fromX: 158, fromY: 172, toPx: 453, toPy: 184, curve: -24 }
              ]
            },
            {
              id: '02-6b',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 526, py: 244, rx: 34, ry: 14, rot: -26 }],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào nang giáp lót vách bọc bị ép dẹt:</strong> không còn hình vuông mà mỏng dẹt, nhân dẹt nằm sát nhau dọc thành bọc'
              },
              leaders: [{ fromX: 822, fromY: 238, toPx: 558, toPy: 238, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Xuất huyết, Tinh thể cholesterol, Viêm mạn & Hóa sợi',
      subHeading: 'Mục tiêu 3 & Mục tiêu 4 · (03:27 – 04:39)',
      figures: [
        {
          id: 'fig-7',
          title: 'Hình 7 · Xuất huyết trong nang giáp & Vùng xuất huyết cũ lắng đọng tinh thể cholesterol',
          time: '03:27 – 03:49',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_07.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Biến đổi xuất huyết: hồng cầu thoát mạch lấp đầy các nang giáp; vùng xuất huyết cũ để lại nhiều vết tích tinh thể cholesterol hình kim'
          },
          annotations: [
            {
              id: '02-7a',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 184, py: 252, rx: 16, ry: 24, rot: -14 },
                { type: 'ellipse', px: 286, py: 274, rx: 64, ry: 44, rot: 24 }
              ],
              note: {
                x: 8,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Xuất huyết trong nang giáp:</strong> rất nhiều hồng cầu thoát mạch tập trung thành đám đỏ đậm bên trong lòng các nang giáp'
              },
              leaders: [
                { fromX: 158, fromY: 244, toPx: 168, toPy: 252, curve: -10 },
                { fromX: 158, fromY: 278, toPx: 224, toPy: 286, curve: 16 }
              ]
            },
            {
              id: '02-7b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 446, py: 166, rx: 84, ry: 116, rot: -28, dashed: true }],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng xuất huyết cũ &amp; tinh thể cholesterol hình kim:</strong> cholesterol từ màng hồng cầu vỡ hòa tan trong dung dịch xử lý mô để lại các khe trống hình kim màu trắng'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 536, toPy: 166, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại lớn tinh thể cholesterol hình kim & đại thực bào ứ đọng hemosiderin',
          time: '03:50 – 04:03',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_08.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chi tiết độ phóng đại lớn vùng xuất huyết cũ: vết tích tinh thể cholesterol hình kim nằm trên nền hồng cầu vỡ vụn kèm đại thực bào hemosiderin'
          },
          annotations: [
            {
              id: '02-8a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 508, py: 118, rx: 22, ry: 58, rot: -12 }],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vết tích tinh thể cholesterol hình kim:</strong> các khe sáng dài, nhọn hai đầu nằm giữa nền mảnh vụn hồng cầu bị vỡ'
              },
              leaders: [{ fromX: 822, fromY: 102, toPx: 524, toPy: 72, curve: -18 }]
            },
            {
              id: '02-8b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 613, py: 139, r: 12 },
                { type: 'circle', px: 556, py: 213, r: 14 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đại thực bào ứ đọng hemosiderin:</strong> thực bào sắc tố từ hồng cầu thoái hóa, chứa các hạt sắc tố màu nâu đậm trong vùng xuất huyết cũ'
              },
              leaders: [
                { fromX: 822, fromY: 252, toPx: 625, toPy: 144, curve: -12 },
                { fromX: 822, fromY: 282, toPx: 570, toPy: 213, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Vùng tăng sinh mô sợi & Thấm nhập tế bào viêm mạn tính',
          time: '04:04 – 04:17',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_09.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Xuất huyết và vỡ nang giáp kích thích phản ứng viêm mạn tính: tăng sinh mô sợi kèm thấm nhập dày đặc limphô bào và đại thực bào'
          },
          annotations: [
            {
              id: '02-9a',
              mt: 'mt4',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 328, py: 88, rx: 42, ry: 46 },
                { type: 'ellipse', px: 438, py: 296, rx: 54, ry: 42 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT4',
                html: '<strong>Thấm nhập tế bào viêm mạn tính:</strong> dày đặc chủ yếu là <strong>limphô bào</strong> nhân tròn tím đậm và <strong>đại thực bào</strong> trong mô đệm'
              },
              leaders: [
                { fromX: 158, fromY: 152, toPx: 286, toPy: 88, curve: -16 },
                { fromX: 158, fromY: 200, toPx: 386, toPy: 296, curve: 16 }
              ]
            },
            {
              id: '02-9b',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 468, py: 156, rx: 26, ry: 62, rot: -38 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tăng sinh mô sợi:</strong> dải mô liên kết sợi màu hồng với các tế bào hình thoi chạy bao quanh vùng viêm và nang giáp vỡ'
              },
              leaders: [{ fromX: 822, fromY: 198, toPx: 506, toPy: 156, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-10a',
          title: 'Hình 10a · Chi tiết vùng viêm & hóa sợi (pha 1): Nguyên bào sợi, Limphô bào & Tương bào',
          time: '04:18 – 04:27',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_10.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (pha 1): phân biệt nguyên bào sợi trong mô sợi tăng sinh cùng các tế bào viêm mạn tính gồm limphô bào và tương bào'
          },
          annotations: [
            {
              id: '02-10a1',
              mt: 'mt4',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 261, py: 263, r: 10 }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT4',
                html: '<strong>Limphô bào:</strong> nhân tròn nhỏ, bắt màu tím đậm, ít bào tương, thấm nhập nhiều trong mô đệm viêm'
              },
              leaders: [{ fromX: 158, fromY: 145, toPx: 251, toPy: 258, curve: -14 }]
            },
            {
              id: '02-10a2',
              mt: 'mt4',
              color: '#881337',
              shapes: [{ type: 'circle', px: 262, py: 312, r: 13 }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT4',
                html: '<strong>Tương bào:</strong> tế bào viêm mạn tính hình bầu dục, nhân nằm lệch một bên, bào tương hồng tím rõ'
              },
              leaders: [{ fromX: 158, fromY: 298, toPx: 249, toPy: 312, curve: 14 }]
            },
            {
              id: '02-10a3',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 358, py: 182, rx: 18, ry: 10, rot: 44 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT4',
                html: '<strong>Nguyên bào sợi trong mô sợi tăng sinh:</strong> tế bào hình thoi, nhân bầu dục thuôn dài nằm dọc theo các bó sợi collagen hồng'
              },
              leaders: [{ fromX: 822, fromY: 165, toPx: 374, toPy: 182, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-10b',
          title: 'Hình 10b · Chi tiết vùng viêm & hóa sợi (pha 2): Đại thực bào hemosiderin & Canxi hóa nghịch dưỡng',
          time: '04:28 – 04:39',
          src: 'Hinh_anh_Web/Bai_02/Bai02_Clean_10.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn (pha 2): đại thực bào chứa hạt sắc tố hemosiderin nâu thô và các đám canxi hóa nghịch dưỡng màu tím đậm trong mô đệm'
          },
          annotations: [
            {
              id: '02-10b1',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 131, py: 132, r: 15 },
                { type: 'ellipse', px: 80, py: 241, rx: 12, ry: 16, rot: 10 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đại thực bào ứ đọng hemosiderin:</strong> bào tương chứa đầy các hạt sắc tố thô, màu nâu vàng đậm — dấu ấn của xuất huyết cũ'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 116, toPy: 132, curve: -12 },
                { fromX: 158, fromY: 212, toPx: 68, toPy: 241, curve: 14 }
              ]
            },
            {
              id: '02-10b2',
              mt: 'mt4',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 432, py: 170, rx: 36, ry: 44, rot: -24 },
                { type: 'ellipse', px: 542, py: 284, rx: 58, ry: 44, rot: 20 }
              ],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT4',
                html: '<strong>Canxi hóa nghịch dưỡng trong mô đệm:</strong> tình trạng viêm và xuất huyết kéo dài dẫn đến lắng đọng các đám canxi bắt màu tím xanh đậm không đều'
              },
              leaders: [
                { fromX: 822, fromY: 195, toPx: 468, toPy: 166, curve: -14 },
                { fromX: 822, fromY: 234, toPx: 596, toPy: 276, curve: 14 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Phình giáp đa hạt (01:52 – 04:39)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Hiện tượng tăng sản tế bào nang giáp:</strong> nhiều nang giáp kích thước nhỏ xếp chen chúc sát nhau, lót bởi tế bào nang giáp hình vuông hoặc trụ thấp, nhân nhỏ đậm màu, bào tương hồng nhạt.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">2. Hiện tượng thoái hóa bọc:</strong> nang giáp tích lũy quá mức chất keo giáp, giãn rộng thành bọc lớn; tế bào nang giáp lót vách bọc bị ép dẹt; lòng bọc có đại thực bào ăn chất keo.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Xuất huyết, cholesterol &amp; hemosiderin:</strong> hồng cầu thoát mạch trong nang giáp; vùng xuất huyết cũ có nhiều khe trống hình kim là vết tích tinh thể cholesterol trên nền hồng cầu vỡ vụn và đại thực bào ứ đọng hạt sắc tố hemosiderin nâu thô.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Viêm mạn tính, hóa sợi &amp; canxi hóa:</strong> mô đệm tăng sinh mô sợi có nguyên bào sợi, thấm nhập nhiều limphô bào, tương bào, đại thực bào và có thể lắng đọng canxi hóa nghịch dưỡng.'
      }
    ]
  }
};
