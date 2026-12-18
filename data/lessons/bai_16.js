// Bài 16: Mêlanôm ác của nướu răng — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '16',
  title: 'Mêlanôm ác của nướu răng',
  subtitle: 'U ác tính biệt hóa theo hướng hắc tố bào ở niêm mạc hốc miệng (Mucosal Melanoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Mêlanôm</strong> là u ác tính biệt hóa theo hướng hắc tố bào; thường gặp ở da nhưng cũng có thể xảy ra ở niêm mạc, trong đó hốc miệng hay gặp nhất tại <strong>khẩu cái cứng</strong> và <strong>nướu răng</strong>. U hiếm gặp nhưng <strong>rất ác tính</strong> (diễn tiến ác tính hơn mêlanôm da), hay xâm lấn tại chỗ và di căn xa (~<strong>30%</strong> đã có di căn hạch lúc chẩn đoán). Thường gặp ở người <strong>&gt; 50 tuổi</strong>, nam &gt; nữ; khởi đầu dạng mảng đen rồi phát triển thành khối cục, bề mặt dễ hoại tử, lở loét.',

  objectives: [
    { key: 'mt1', label: 'MT1 Hắc tố bào xâm nhập mô đệm', color: '#1d4ed8', text: 'Hắc tố bào ác tính xâm nhập mô đệm niêm mạc.' },
    { key: 'mt2', label: 'MT2 Nhân dị dạng & Sắc tố mêlanin', color: '#b45309', text: 'Hắc tố bào ác tính có nhân dị dạng, nhân quái, nhiều nhân, hạch nhân lớn, bào tương ứ đọng sắc tố mêlanin.' },
    { key: 'mt3', label: 'MT3 Phân bào tăng & bất thường', color: '#881337', text: 'Tỉ lệ phân bào tăng, phân bào bất thường.' },
    { key: 'mt4', label: 'MT4 Hoại tử u', color: '#6d28d9', text: 'Hoại tử u.' }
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
          title: 'Hình 1 · Lâm sàng mêlanôm ác niêm mạc nướu răng & khẩu cái cứng',
          time: '00:43 – 01:06',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_01.jpg',
          cropTop: 67,
          cropH: 226,
          imgY: 68,
          stageH: 372,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: khởi đầu dạng mảng màu đen ở nướu răng/khẩu cái cứng, tiến triển thành khối cục lớn dễ hoại tử, lở loét'
          },
          annotations: [
            {
              id: '16-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 175, py: 118, rx: 72, ry: 34 },
                { type: 'ellipse', px: 96, py: 186, rx: 46, ry: 34 }
              ],
              note: {
                x: 8,
                y: 96,
                w: 150,
                html: '<strong>Nướu hàm trên &amp; khẩu cái cứng (A):</strong> u lan từ nướu răng đến vòm khẩu cái, có dạng mảng sắc tố và khối cục màu đen'
              },
              leaders: [
                { fromX: 158, fromY: 126, toPx: 103, toPy: 118, curve: -12 },
                { fromX: 158, fromY: 162, toPx: 50, toPy: 186, curve: 12 }
              ]
            },
            {
              id: '16-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 540, py: 196, rx: 86, ry: 66 }],
              note: {
                x: 822,
                y: 108,
                w: 150,
                html: '<strong>Mêlanôm nướu răng tiến triển (B):</strong> u xâm nhập, phá hủy xương hàm tạo khối đen rất lớn, bề mặt hoại tử, lở loét'
              },
              leaders: [{ fromX: 822, fromY: 162, toPx: 626, toPy: 196, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '01:36 – 01:54',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_02.jpg',
          imgY: 72,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mẫu mô lớn: một phần còn biểu mô lát tầng phủ, phần còn lại loét mất biểu mô hoặc phủ lớp hoại tử — toàn bộ mô đệm bị u xâm nhập'
          },
          annotations: [
            {
              id: '16-2a',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 485, py: 42, rx: 120, ry: 18 }],
              note: {
                x: 822,
                y: 78,
                w: 150,
                html: '<strong>Biểu mô lát tầng phủ bề mặt</strong> còn nguyên vẹn ở một phần mẫu mô niêm mạc'
              },
              leaders: [{ fromX: 822, fromY: 108, toPx: 605, toPy: 42, curve: -12 }]
            },
            {
              id: '16-2b',
              mt: 'mt4',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 64, py: 72, rx: 22, ry: 34, rot: 12 },
                { type: 'ellipse', px: 64, py: 268, rx: 18, ry: 44 }
              ],
              note: {
                x: 8,
                y: 88,
                w: 150,
                badge: 'MT4',
                html: '<strong>Bề mặt loét &amp; hoại tử:</strong> vùng mất biểu mô phủ (trên) và vùng phủ lớp mô hoại tử kèm dịch xuất mủ tơ huyết (dưới)'
              },
              leaders: [
                { fromX: 158, fromY: 122, toPx: 46, toPy: 72, curve: -12 },
                { fromX: 158, fromY: 176, toPx: 48, toPy: 268, curve: 18 }
              ]
            },
            {
              id: '16-2c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 190, py: 105, rx: 64, ry: 46, dashed: true },
                { type: 'ellipse', px: 345, py: 150, rx: 72, ry: 54, dashed: true },
                { type: 'ellipse', px: 515, py: 112, rx: 64, ry: 44, dashed: true },
                { type: 'ellipse', px: 200, py: 266, rx: 62, ry: 44, dashed: true },
                { type: 'ellipse', px: 337, py: 312, rx: 52, ry: 34, dashed: true }
              ],
              note: {
                x: 822,
                y: 220,
                w: 150,
                badge: 'MT1',
                html: '<strong>Toàn bộ mô đệm niêm mạc</strong> trong quang trường đều bị xâm nhập lan tỏa bởi các tế bào u ác tính'
              },
              leaders: [
                { fromX: 822, fromY: 248, toPx: 417, toPy: 150, curve: -14 },
                { fromX: 822, fromY: 290, toPx: 389, toPy: 312, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xâm nhập mô đệm niêm mạc, Vệt sắc tố mêlanin & Hình ảnh giả tuyến',
      subHeading: 'Mục tiêu 1, 2 & 4 · (01:55 – 02:57)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng mất biểu mô phủ: Dịch xuất hoại tử, Giả tuyến & Đám tế bào u',
          time: '01:55 – 02:27',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_03.jpg',
          imgY: 72,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng loét bề mặt ở độ phóng đại nhỏ: lớp hoại tử — dịch xuất mủ tơ huyết, khoảng trống giả tuyến & các đám tế bào u trong mô đệm'
          },
          annotations: [
            {
              id: '16-3a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 64, py: 52, rx: 24, ry: 20 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Mất biểu mô phủ:</strong> góc trên trái không còn biểu mô, tế bào u trong mô đệm lộ trực tiếp ra bề mặt'
              },
              leaders: [{ fromX: 158, fromY: 100, toPx: 40, toPy: 52, curve: -12 }]
            },
            {
              id: '16-3b',
              mt: 'mt4',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 108, py: 90, rx: 22, ry: 18 }],
              note: {
                x: 8,
                y: 204,
                w: 150,
                badge: 'MT4',
                html: '<strong>Hình ảnh giả tuyến:</strong> tế bào u tại đây bị hoại tử, thoái hóa để lại khoảng trống giống cấu trúc tuyến'
              },
              leaders: [{ fromX: 158, fromY: 226, toPx: 88, toPy: 100, curve: -14 }]
            },
            {
              id: '16-3c',
              mt: 'mt4',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 136, py: 246, rx: 78, ry: 80, dashed: true }],
              note: {
                x: 170,
                y: 446,
                w: 310,
                badge: 'MT4',
                html: '<strong>Chất hoại tử &amp; dịch xuất mủ tơ huyết</strong> tạo lớp dày màu hồng phủ lên bề mặt u bị loét'
              },
              leaders: [{ fromX: 306, fromY: 446, toPx: 136, toPy: 326, curve: -10 }]
            },
            {
              id: '16-3d',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 515, py: 76, rx: 92, ry: 50, dashed: true },
                { type: 'ellipse', px: 472, py: 266, rx: 112, ry: 72, dashed: true }
              ],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám tế bào u ác tính</strong> xâm nhập dày đặc trong mô đệm ở phần bên phải quang trường'
              },
              leaders: [
                { fromX: 822, fromY: 184, toPx: 607, toPy: 76, curve: -14 },
                { fromX: 822, fromY: 226, toPx: 584, toPy: 266, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4a · Pha 1: Vùng còn biểu mô phủ, Đám tế bào u & Vệt sắc tố mêlanin',
          time: '02:28 – 02:49',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_04.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1 vùng còn biểu mô lát tầng phủ: bên dưới có nhiều đám tế bào u màu tím xen các vệt sắc tố mêlanin nâu đen'
          },
          annotations: [
            {
              id: '16-4a1',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 162, py: 66, rx: 94, ry: 22, rot: -14 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                html: '<strong>Lớp biểu mô lát tầng phủ</strong> bên trên niêm mạc vẫn còn nguyên vẹn'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 74, toPy: 84, curve: -12 }]
            },
            {
              id: '16-4a2',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 400, py: 84, rx: 32, ry: 16 },
                { type: 'ellipse', px: 568, py: 80, rx: 32, ry: 16 },
                { type: 'ellipse', px: 100, py: 242, rx: 28, ry: 20 },
                { type: 'circle', px: 402, py: 316, r: 18 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vệt sắc tố mêlanin nâu đen</strong> nằm chen giữa hoặc ngoài các đám u (tế bào u hoặc đại thực bào ăn sắc tố — phân biệt ở vật kính lớn)'
              },
              leaders: [
                { fromX: 822, fromY: 114, toPx: 600, toPy: 80, curve: -12 },
                { fromX: 822, fromY: 100, toPx: 432, toPy: 84, curve: -18 }
              ]
            },
            {
              id: '16-4a3',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 120, py: 160, rx: 32, ry: 20 },
                { type: 'ellipse', px: 295, py: 166, rx: 34, ry: 22 },
                { type: 'ellipse', px: 582, py: 236, rx: 32, ry: 28 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các đám tế bào u màu tím</strong> xâm nhập lan tỏa trong mô đệm bên dưới biểu mô phủ'
              },
              leaders: [
                { fromX: 822, fromY: 262, toPx: 614, toPy: 236, curve: 12 },
                { fromX: 822, fromY: 246, toPx: 329, toPy: 166, curve: -16 }
              ]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4b · Pha 2: Các khoảng trống giả tuyến do hoại tử, thoái hóa tế bào u',
          time: '02:50 – 02:57',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_04.jpg',
          imgY: 74,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 cùng quang trường: tế bào u bị hoại tử, thoái hóa tách rời để lại nhiều khoảng trống sáng giống cấu trúc tuyến'
          },
          annotations: [
            {
              id: '16-4b1',
              mt: 'mt4',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 564, py: 150, rx: 22, ry: 26 },
                { type: 'ellipse', px: 374, py: 262, rx: 22, ry: 18 },
                { type: 'ellipse', px: 492, py: 278, rx: 24, ry: 20 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT4',
                html: '<strong>Những khoảng trống giả tuyến</strong> hình thành do tế bào u hoại tử, thoái hóa bong rời tạo khe sáng giữa các dải u'
              },
              leaders: [
                { fromX: 822, fromY: 178, toPx: 586, toPy: 150, curve: -12 },
                { fromX: 822, fromY: 215, toPx: 516, toPy: 278, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Hoại tử u & Hình ảnh giả tuyến tạo nhú ở độ phóng đại trung bình',
      subHeading: 'Mục tiêu 2 & 4 · (02:58 – 03:45)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Pha 1: Tế bào u ác tính bào tương hồng hoặc chứa sắc tố nâu',
          time: '02:58 – 03:18',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_05.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1 độ phóng đại trung bình: toàn bộ quang trường là tế bào u kích thước không đều, xếp đám đặc nhưng không có cầu liên bào'
          },
          annotations: [
            {
              id: '16-5a1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 210, py: 192, r: 15 },
                { type: 'circle', px: 114, py: 294, r: 15 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u ứ đọng sắc tố mêlanin màu nâu</strong> trong bào tương, kích thước to nhỏ không đều nhau'
              },
              leaders: [
                { fromX: 158, fromY: 198, toPx: 195, toPy: 192, curve: -10 },
                { fromX: 158, fromY: 238, toPx: 99, toPy: 294, curve: 16 }
              ]
            },
            {
              id: '16-5a2',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 315, py: 196, r: 15 },
                { type: 'ellipse', px: 464, py: 318, rx: 18, ry: 20 }
              ],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u bào tương hồng, nhân dị dạng:</strong> bào tương nhiều màu hồng, nhân to nhỏ không đều, hạch nhân to rõ, không liên kết chặt bằng cầu liên bào'
              },
              leaders: [
                { fromX: 822, fromY: 218, toPx: 330, toPy: 196, curve: -14 },
                { fromX: 822, fromY: 262, toPx: 482, toPy: 318, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Pha 2: Vùng hoại tử u & Hình ảnh giả tuyến tạo nhú',
          time: '03:19 – 03:45',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_05.jpg',
          imgY: 74,
          stageH: 482,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 cùng quang trường: đối chiếu vùng hoại tử tế bào u (trái) với cấu trúc giả tuyến tạo nhú do hoại tử thoái hóa (góc trên phải)'
          },
          annotations: [
            {
              id: '16-5b1',
              mt: 'mt4',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 122, py: 92, rx: 32, ry: 28 },
                { type: 'ellipse', px: 96, py: 168, rx: 32, ry: 30 }
              ],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT4',
                html: '<strong>Vùng hoại tử u:</strong> tế bào u vỡ thành nhiều mảnh vụn bào tương ái toan đậm và các mảnh nhân bắt màu tím đậm'
              },
              leaders: [
                { fromX: 158, fromY: 132, toPx: 90, toPy: 92, curve: -12 },
                { fromX: 158, fromY: 168, toPx: 64, toPy: 168, curve: 12 }
              ]
            },
            {
              id: '16-5b2',
              mt: 'mt4',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 572, py: 78, rx: 62, ry: 50 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT4',
                html: '<strong>Hình ảnh giả tuyến tạo nhú:</strong> tế bào u xếp vài hàng viền quanh trục mô đệm giống trục liên kết — mạch máu trong khoảng trống (hình ảnh giả do hoại tử, thoái hóa)'
              },
              leaders: [{ fromX: 822, fromY: 124, toPx: 634, toPy: 78, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Hình thái hắc tố bào ác tính, Nhân quái, Nhiều nhân & Phân bào',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:46 – 04:37)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · So sánh vùng không sắc tố (trên) & vùng giàu sắc tố — tế bào nhiều nhân (dưới)',
          time: '03:46 – 04:22',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_06.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: tế bào u rời rạc không liên kết chặt như biểu mô; đối chiếu vùng hầu như không sắc tố (trên) với vùng giàu mêlanin & tế bào nhiều nhân (dưới)'
          },
          annotations: [
            {
              id: '16-6a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 196, py: 92, rx: 108, ry: 62, dashed: true }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng u không sắc tố (trên):</strong> hắc tố bào ác tính xếp rời rạc xa nhau, bào tương hồng nhiều, nhân dị dạng, hầu như không thấy mêlanin'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 88, toPy: 92, curve: -10 }]
            },
            {
              id: '16-6b',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 474, py: 68, rx: 52, ry: 44 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào nhân quái &amp; hạch nhân khổng lồ:</strong> kích thước rất lớn, bào tương hồng rộng, nhân lớn dị dạng kèm hạch nhân to rõ'
              },
              leaders: [{ fromX: 822, fromY: 116, toPx: 526, toPy: 68, curve: -12 }]
            },
            {
              id: '16-6c',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 212, py: 266, rx: 98, ry: 62, dashed: true }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng u giàu sắc tố mêlanin (dưới):</strong> nhiều tế bào u ứ đọng sắc tố mêlanin màu nâu trong bào tương'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 114, toPy: 266, curve: 10 }]
            },
            {
              id: '16-6d',
              mt: 'mt2',
              color: '#6d28d9',
              shapes: [
                { type: 'circle', px: 388, py: 304, r: 24 },
                { type: 'circle', px: 498, py: 310, r: 20 }
              ],
              note: {
                x: 822,
                y: 255,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u nhiều nhân:</strong> tế bào ác tính lớn có nhiều nhân dị dạng xếp quanh bào tương hồng'
              },
              leaders: [
                { fromX: 822, fromY: 295, toPx: 518, toPy: 310, curve: 10 },
                { fromX: 822, fromY: 320, toPx: 412, toPy: 304, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Tế bào u hình góc cạnh / hình thoi, Sắc tố mêlanin & Hoạt động phân bào',
          time: '04:23 – 04:37',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_07.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: tế bào u rất đa dạng (hình góc cạnh, hình thoi, giống sarcôm), rải rác có sắc tố mêlanin & nhiều hình ảnh phân bào'
          },
          annotations: [
            {
              id: '16-7a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 130, py: 125, rx: 22, ry: 18 },
                { type: 'ellipse', px: 492, py: 164, rx: 16, ry: 18 }
              ],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u đa dạng ứ đọng mêlanin:</strong> hình góc cạnh hoặc hình thoi, nhân lớn dị dạng, bào tương chứa sắc tố nâu rải rác'
              },
              leaders: [{ fromX: 158, fromY: 146, toPx: 108, toPy: 125, curve: -12 }]
            },
            {
              id: '16-7b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 218, py: 60, r: 15 },
                { type: 'circle', px: 578, py: 198, r: 15 },
                { type: 'circle', px: 315, py: 240, r: 15 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các hình ảnh phân bào</strong> xuất hiện dày đặc trên quang trường (tỉ lệ phân bào tăng cao, có phân bào bất thường)'
              },
              leaders: [
                { fromX: 822, fromY: 180, toPx: 233, toPy: 60, curve: -22 },
                { fromX: 822, fromY: 204, toPx: 593, toPy: 198, curve: 8 },
                { fromX: 822, fromY: 228, toPx: 330, toPy: 240, curve: 18 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Phân biệt hắc tố bào ác tính với đại thực bào ăn sắc tố',
      subHeading: 'Mục tiêu 2 · (04:38 – 05:24)',
      figures: [
        {
          id: 'fig-8',
          title: 'Hình 8 · Phân biệt hắc tố bào ác tính (hạt mịn) và đại thực bào ăn sắc tố (hạt thô)',
          time: '04:38 – 05:24',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_16/Bai16_Clean_08.jpg',
          imgY: 76,
          stageH: 488,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chẩn đoán phân biệt quan trọng ở vật kính lớn nhất: hình thái nhân, hạch nhân & độ mịn của hạt sắc tố mêlanin'
          },
          annotations: [
            {
              id: '16-8a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 205, py: 120, r: 14 },
                { type: 'circle', px: 156, py: 240, r: 15 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào ăn sắc tố:</strong> kích thước nhỏ hơn, nhân nhỏ hình bầu dục, hạch nhân rất nhỏ, ứ đọng sắc tố mêlanin <strong>dạng hạt thô</strong> nâu đậm'
              },
              leaders: [
                { fromX: 158, fromY: 172, toPx: 191, toPy: 120, curve: -12 },
                { fromX: 158, fromY: 230, toPx: 141, toPy: 240, curve: 12 }
              ]
            },
            {
              id: '16-8b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 208, py: 86, rx: 20, ry: 18 },
                { type: 'ellipse', px: 502, py: 100, rx: 18, ry: 18 },
                { type: 'ellipse', px: 496, py: 192, rx: 38, ry: 24, rot: -20 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT2',
                html: '<strong>Hắc tố bào ác tính:</strong> kích thước lớn, nhân to dị dạng, hạch nhân to rõ, bào tương chứa sắc tố mêlanin màu nâu <strong>đa số dạng hạt mịn</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 156, toPx: 520, toPy: 100, curve: -12 },
                { fromX: 822, fromY: 200, toPx: 532, toPy: 192, curve: 12 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Mêlanôm ác của nướu răng (04:52 – 05:24)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Xâm nhập mô đệm niêm mạc:</strong> hắc tố bào ác tính xâm nhập lan tỏa trong mô đệm, vừa xếp đám bào tương rộng (giống carcinôm) vừa nằm rời rạc đa dạng không có cầu liên bào (giống sarcôm).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Tế bào dị dạng &amp; Sắc tố mêlanin:</strong> nhân lớn dị dạng, nhân quái, nhiều nhân, hạch nhân to rõ; bào tương chứa mêlanin nâu <strong>dạng hạt mịn</strong> (khác đại thực bào kích thước nhỏ, nhân nhỏ, sắc tố <strong>hạt thô</strong>).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Phân bào &amp; Hoại tử u:</strong> tỉ lệ phân bào tăng cao kèm phân bào bất thường; nhiều ổ hoại tử u tạo mảnh vụn ái toan, nhân vỡ và hình ảnh giả tuyến — giả nhú.'
      }
    ]
  }
};
