// Bài 03: Chuyển sản gai cổ tử cung — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '03',
  title: 'Chuyển sản gai cổ tử cung',
  subtitle: 'Đáp ứng thích nghi thay thế biểu mô trụ đơn vùng lộ tuyến bằng biểu mô lát tầng không sừng hóa',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế bệnh sinh:</strong> Chuyển sản là đáp ứng thích nghi khi môi trường sống thay đổi bất lợi, một mô trưởng thành được thay thế bởi mô trưởng thành khác. Sau dậy thì, dưới tác động nội tiết tố buồng trứng, cổ tử cung phát triển khiến <strong>biểu mô trụ đơn tiết nhầy cổ trong</strong> bị lộn ra ngoài (<strong>lộ tuyến</strong>). Trước môi trường acid của âm đạo, các <strong>tế bào dự trữ</strong> tăng sản và biệt hóa thành <strong>biểu mô lát tầng không sừng hóa (biểu mô gai)</strong>, tái tạo đường tiếp hợp gai-trụ tại lỗ ngoài. Vùng xảy ra chuyển sản gai gọi là <strong>vùng chuyển dạng</strong>.',

  objectives: [
    {
      key: 'mt1',
      label: 'MT1 Biểu mô trụ đơn vùng lộ tuyến',
      color: '#0284c7',
      text: 'Biểu mô trụ đơn của vùng lộ tuyến cổ trong cổ tử cung.'
    },
    {
      key: 'mt2',
      label: 'MT2 Chuyển sản gai (chưa & đã trưởng thành)',
      color: '#881337',
      text: 'Biểu mô chuyển sản gai chưa trưởng thành, biểu mô chuyển sản gai trưởng thành.'
    }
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
          title: 'Hình 1 · Giải phẫu cổ tử cung ở bé gái chưa dậy thì (Sơ đồ & Ảnh soi A)',
          time: '00:36 – 01:14',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_01.jpg',
          cropTop: 0,
          cropH: 116,
          imgY: 66,
          stageH: 290,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trước dậy thì: đường tiếp hợp gai-trụ nằm đúng vị trí lỗ ngoài cổ tử cung, ngăn cách cổ ngoài và kênh cổ trong'
          },
          annotations: [
            {
              id: '03-1a',
              mt: 'clinical',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 226, py: 32, rx: 14, ry: 18 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                html: '<strong>Kênh cổ trong:</strong> lót biểu mô tuyến trụ đơn tiết nhầy, nối giữa cổ ngoài và nội mạc lòng tử cung'
              },
              leaders: [{ fromX: 158, fromY: 100, toPx: 212, toPy: 32, curve: -12 }]
            },
            {
              id: '03-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 204, py: 62, rx: 18, ry: 9 }],
              note: {
                x: 210,
                y: 200,
                w: 360,
                html: '<strong>Cổ ngoài cổ tử cung:</strong> nhô vào âm đạo, phủ biểu mô lát tầng không sừng hóa (biểu mô gai có cầu liên bào)'
              },
              leaders: [{ fromX: 374, fromY: 200, toPx: 204, toPy: 71, curve: 0 }]
            },
            {
              id: '03-1c',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 412, py: 56, r: 22 }],
              note: {
                x: 822,
                y: 66,
                w: 150,
                html: '<strong>Đường tiếp hợp gai-trụ nguyên thủy:</strong> nằm ngay vị trí lỗ ngoài cổ tử cung ở bé gái chưa dậy thì (ảnh soi A)'
              },
              leaders: [{ fromX: 822, fromY: 104, toPx: 434, toPy: 56, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Hiện tượng lộ tuyến cổ tử cung sau dậy thì (Sơ đồ & Ảnh soi B)',
          time: '01:15 – 01:42',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_02.jpg',
          cropTop: 120,
          cropH: 118,
          imgY: 66,
          stageH: 236,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Sau dậy thì (nội tiết tố buồng trứng): biểu mô tuyến cổ trong lộn ra ngoài, đẩy đường tiếp hợp gai-trụ xa lỗ ngoài'
          },
          annotations: [
            {
              id: '03-2a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 208, py: 183, rx: 16, ry: 8 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô tuyến lộ ra ngoài:</strong> biểu mô trụ đơn tiết nhầy cùng khe tuyến và mô đệm cổ trong lộn ra cổ ngoài tạo vùng lộ tuyến'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 192, toPy: 183, curve: 10 }]
            },
            {
              id: '03-2b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 408, py: 176, rx: 38, ry: 34 }],
              note: {
                x: 822,
                y: 66,
                w: 150,
                html: '<strong>Vùng lộ tuyến màu đỏ (ảnh soi B):</strong> do biểu mô trụ đơn chỉ có 1 lớp rất mỏng, nhìn rõ mạch máu mô đệm bên dưới'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 446, toPy: 176, curve: -10 }]
            }
          ]
        },
        {
          id: 'fig-3',
          title: 'Hình 3 · Chuyển sản gai & hình thành vùng chuyển dạng (Sơ đồ & Ảnh soi C)',
          time: '01:43 – 02:04',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_03.jpg',
          cropTop: 244,
          cropH: 116,
          imgY: 66,
          stageH: 236,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Thích nghi môi trường acid âm đạo: biểu mô trụ đơn vùng lộ tuyến chuyển sản thành biểu mô gai, tái tạo đường tiếp hợp mới'
          },
          annotations: [
            {
              id: '03-3a',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 224, py: 294, rx: 14, ry: 12 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đường tiếp hợp gai-trụ mới:</strong> quá trình chuyển sản gai giúp tái tạo đường tiếp hợp về đúng vị trí lỗ ngoài ban đầu'
              },
              leaders: [{ fromX: 158, fromY: 116, toPx: 210, toPy: 294, curve: 10 }]
            },
            {
              id: '03-3b',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 416, py: 304, rx: 38, ry: 34 }],
              note: {
                x: 822,
                y: 66,
                w: 150,
                html: '<strong>Vùng chuyển dạng (ảnh soi C):</strong> nơi tồn tại song song biểu mô trụ đơn lộ tuyến, chuyển sản gai chưa trưởng thành và trưởng thành'
              },
              leaders: [{ fromX: 822, fromY: 116, toPx: 454, toPy: 304, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Ôn tập mô học bình thường & Toàn cảnh tiêu bản cổ tử cung',
      subHeading: 'Phân biệt cổ ngoài nguyên thủy với vùng chuyển dạng · (02:18 – 04:14)',
      figures: [
        {
          id: 'fig-4a',
          title: 'Hình 4A · Lát cắt dọc mô học bình thường cổ ngoài & cổ trong cổ tử cung',
          time: '02:18 – 02:55',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_04.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lát cắt dọc: nửa trên là cổ ngoài phẳng nhẵn, nửa dưới là kênh cổ trong với các khe tuyến đi sâu vào mô đệm sợi giàu mạch máu'
          },
          annotations: [
            {
              id: '03-4a1',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 244, py: 100, rx: 14, ry: 34, rot: -12 }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                html: '<strong>Cổ ngoài cổ tử cung:</strong> phủ biểu mô lát tầng không sừng hóa khá dày, bề mặt trơn láng, không có khe tuyến trong mô đệm'
              },
              leaders: [{ fromX: 158, fromY: 138, toPx: 230, toPy: 100, curve: -12 }]
            },
            {
              id: '03-4a2',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 222, py: 300, rx: 46, ry: 38 }],
              note: {
                x: 8,
                y: 280,
                w: 150,
                badge: 'MT1',
                html: '<strong>Kênh cổ trong cổ tử cung:</strong> biểu mô trụ đơn tiết nhầy tạo các khe tuyến thông bề mặt (cắt dọc) và ống tuyến trong mô đệm sợi (cắt ngang)'
              },
              leaders: [{ fromX: 158, fromY: 336, toPx: 176, toPy: 300, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4B · Chi tiết biểu mô gai, đường tiếp hợp gai-trụ & tuyến tiết nhầy cổ trong',
          time: '02:56 – 03:39',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_04.jpg',
          imgY: 68,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn: đối chiếu biểu mô lát tầng nhiều lớp (cổ ngoài) với biểu mô trụ đơn tiết nhầy 1 lớp (cổ trong)'
          },
          annotations: [
            {
              id: '03-4b1',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 468, py: 42, rx: 66, ry: 24 }],
              note: {
                x: 822,
                y: 66,
                w: 150,
                html: '<strong>Biểu mô lát tầng không sừng hóa:</strong> dày nhiều lớp — lớp đáy hình vuông, trung gian đa diện, càng lên trên càng dẹt dần, bề mặt dẹt hẳn'
              },
              leaders: [{ fromX: 822, fromY: 98, toPx: 534, toPy: 42, curve: -10 }]
            },
            {
              id: '03-4b2',
              mt: 'clinical',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 531, py: 113, r: 22 },
                { type: 'ellipse', px: 543, py: 154, rx: 10, ry: 18, rot: -12 }
              ],
              note: {
                x: 822,
                y: 204,
                w: 150,
                html: '<strong>Chỗ tiếp giáp gai-trụ:</strong> ranh giới chuyển tiếp đột ngột từ biểu mô gai dày sang biểu mô trụ đơn cổ trong mỏng hơn rất nhiều'
              },
              leaders: [
                { fromX: 822, fromY: 228, toPx: 553, toPy: 113, curve: -14 },
                { fromX: 822, fromY: 256, toPx: 553, toPy: 154, curve: 10 }
              ]
            },
            {
              id: '03-4b3',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 432, py: 264, rx: 16, ry: 24 },
                { type: 'ellipse', px: 562, py: 284, rx: 16, ry: 24 }
              ],
              note: {
                x: 360,
                y: 446,
                w: 450,
                badge: 'MT1',
                html: '<strong>Tuyến tiết nhầy cổ trong:</strong> lót 1 lớp tế bào trụ đơn, nhân nhỏ đậm màu lệch sát cực đáy, bào tương phía trên chứa đầy chất nhầy sáng'
              },
              leaders: [
                { fromX: 540, fromY: 446, toPx: 432, toPy: 288, curve: -10 },
                { fromX: 680, fromY: 446, toPx: 562, toPy: 308, curve: 10 }
              ]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Toàn cảnh tiêu bản: xác định cổ ngoài nguyên thủy & vùng chuyển dạng',
          time: '03:40 – 04:14',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_05.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quan sát toàn tiêu bản: khoảng 3/4 bề mặt phủ biểu mô; cần định vị đúng vùng chuyển dạng có các tuyến tiết nhầy trong mô đệm'
          },
          annotations: [
            {
              id: '03-5a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 256, py: 66, rx: 72, ry: 24, rot: -28 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                html: '<strong>Cổ ngoài nguyên thủy:</strong> phủ biểu mô dày hơn, bằng phẳng và trơn láng, không có các khe tuyến trong mô đệm'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 196, toPy: 86, curve: -10 }]
            },
            {
              id: '03-5b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 254, py: 190, rx: 46, ry: 34 }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                html: '<strong>Mô đệm sợi cổ tử cung:</strong> cấu trúc đặc bắt màu hồng đậm, gồm mô sợi cùng ít sợi cơ trơn, sợi chun và nhiều mạch máu'
              },
              leaders: [{ fromX: 158, fromY: 274, toPx: 208, toPy: 190, curve: 12 }]
            },
            {
              id: '03-5c',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 416, py: 189, rx: 196, ry: 84, rot: -35, dashed: true }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng chuyển dạng:</strong> biểu mô mỏng và gồ ghề hơn, có nhiều ống tuyến tiết nhầy trong mô đệm; chuyển sản gai diễn ra không đồng đều dọc bề mặt'
              },
              leaders: [{ fromX: 822, fromY: 186, toPx: 574, toPy: 124, curve: -12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Khởi đầu chuyển sản gai: Tăng sản tế bào dự trữ',
      subHeading: 'Biểu mô trụ đơn vùng lộ tuyến & tăng sản tế bào dự trữ · (04:15 – 06:27)',
      figures: [
        {
          id: 'fig-6a',
          title: 'Hình 6A · Biểu mô trụ đơn vùng lộ tuyến & khởi đầu tăng sản tế bào dự trữ (nửa trái)',
          time: '04:15 – 05:06',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_06.jpg',
          imgY: 68,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'So sánh trên cùng một khe tuyến: bên chưa chuyển sản chỉ có 1 lớp tế bào trụ đơn; bên kế cận tế bào dự trữ bắt đầu tăng sản thành hàng'
          },
          annotations: [
            {
              id: '03-6a3',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 204, py: 50, r: 11 },
                { type: 'circle', px: 211, py: 82, r: 11 }
              ],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tăng sản tế bào dự trữ:</strong> nhiều tế bào dự trữ xếp thành hàng dài ngay dưới lớp tế bào trụ tiết nhầy — dấu hiệu khởi đầu chuyển sản gai'
              },
              leaders: [
                { fromX: 158, fromY: 94, toPx: 193, toPy: 50, curve: -14 },
                { fromX: 158, fromY: 116, toPx: 200, toPy: 82, curve: 10 }
              ]
            },
            {
              id: '03-6a1',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 70, py: 142, rx: 36, ry: 18 }],
              note: {
                x: 8,
                y: 196,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô trụ đơn tiết nhầy:</strong> chưa chuyển sản, gồm một lớp tế bào hình trụ bào tương sáng chứa chất nhầy, nhân lệch cực đáy'
              },
              leaders: [{ fromX: 158, fromY: 228, toPx: 34, toPy: 142, curve: 12 }]
            },
            {
              id: '03-6a2',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 105, py: 168, r: 10 }],
              note: {
                x: 8,
                y: 326,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào dự trữ rải rác:</strong> bình thường biệt hóa thành tế bào trụ tiết nhầy, khi gặp môi trường acid sẽ đổi hướng biệt hóa sang tế bào gai'
              },
              leaders: [{ fromX: 158, fromY: 356, toPx: 95, toPy: 168, curve: 22 }]
            }
          ]
        },
        {
          id: 'fig-6b',
          title: 'Hình 6B · Lớp tế bào dự trữ liên tục dưới biểu mô trụ & tuyến tiết nhầy mô đệm (nửa phải)',
          time: '05:07 – 05:46',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_06.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào dự trữ tạo lớp liên tục bên dưới lớp tế bào trụ bề mặt; mô đệm bên dưới còn tuyến tiết nhầy bình thường'
          },
          annotations: [
            {
              id: '03-6b1',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 429, py: 105, r: 13 },
                { type: 'circle', px: 588, py: 79, r: 13 }
              ],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Lớp tế bào dự trữ liên tục:</strong> tăng sản đều đặn ngay dưới hàng tế bào trụ tiết nhầy, chuẩn bị biệt hóa nhiều lớp thành biểu mô gai'
              },
              leaders: [
                { fromX: 822, fromY: 106, toPx: 601, toPy: 79, curve: -12 },
                { fromX: 822, fromY: 132, toPx: 442, toPy: 105, curve: 18 }
              ]
            },
            {
              id: '03-6b2',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 482, py: 250, rx: 66, ry: 46 }],
              note: {
                x: 822,
                y: 244,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tuyến tiết nhầy bình thường trong mô đệm:</strong> các tuyến cổ trong này về sau cũng có thể trải qua quá trình chuyển sản gai tương tự bề mặt'
              },
              leaders: [{ fromX: 822, fromY: 292, toPx: 548, toPy: 250, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-7a',
          title: 'Hình 7A · Diễn tiến không đồng đều dọc biểu mô phủ: từ 1 lớp trụ đơn sang nhiều lớp tế bào',
          time: '05:47 – 06:09',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_07.jpg',
          imgY: 68,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trên cùng một đoạn khe tuyến thấy rõ chuỗi chuyển tiếp liên tục: trụ đơn → 1 lớp dự trữ → nhiều lớp → tế bào đa diện đẩy lớp trụ lên cao'
          },
          annotations: [
            {
              id: '03-7a1',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 422, py: 252, rx: 18, ry: 34, rot: -15 }],
              note: {
                x: 822,
                y: 240,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đoạn còn biểu mô trụ đơn tiết nhầy:</strong> một lớp tế bào trụ sáng chưa có tăng sản tế bào dự trữ'
              },
              leaders: [{ fromX: 822, fromY: 282, toPx: 441, toPy: 252, curve: -12 }]
            },
            {
              id: '03-7a2',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 358, py: 288, rx: 22, ry: 14, rot: 12 }],
              note: {
                x: 340,
                y: 446,
                w: 360,
                badge: 'MT2',
                html: '<strong>Tăng sản tế bào dự trữ thành lớp liên tục</strong> xuất hiện ngay liền kề đoạn biểu mô trụ đơn'
              },
              leaders: [{ fromX: 520, fromY: 446, toPx: 358, toPy: 302, curve: 0 }]
            },
            {
              id: '03-7a3',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 230, py: 188, rx: 26, ry: 22, rot: 15 }],
              note: {
                x: 8,
                y: 92,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tăng sản nhiều lớp tế bào:</strong> lớp tế bào dự trữ dày dần lên bên dưới biểu mô trụ'
              },
              leaders: [{ fromX: 158, fromY: 136, toPx: 205, toPy: 182, curve: -14 }]
            },
            {
              id: '03-7a4',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 82, py: 234, rx: 24, ry: 34, rot: -12 }],
              note: {
                x: 8,
                y: 246,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biệt hóa hướng gai:</strong> tế bào các lớp phía trên tăng bào tương, trở nên đa diện đồng thời đẩy lớp tế bào trụ lên cao dần'
              },
              leaders: [{ fromX: 158, fromY: 288, toPx: 58, toPy: 234, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-7b',
          title: 'Hình 7B · Biểu mô chuyển sản gai nhiều lớp có cầu liên bào & tế bào trụ còn sót bề mặt',
          time: '06:10 – 06:27',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_07.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Biểu mô đã dày nhiều lớp tế bào đa diện giàu bào tương hồng, thấy rõ cầu liên bào nhưng vẫn còn tế bào trụ tiết nhầy trên bề mặt'
          },
          annotations: [
            {
              id: '03-7b1',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 164, py: 56, rx: 56, ry: 24, rot: 22 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô chuyển sản gai:</strong> dày nhiều lớp, tế bào đa diện bào tương nhiều màu hồng, thấy rõ các cầu liên bào giữa các tế bào gai'
              },
              leaders: [{ fromX: 158, fromY: 96, toPx: 146, toPy: 32, curve: -18 }]
            },
            {
              id: '03-7b2',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'circle', px: 80, py: 48, r: 12 },
                { type: 'circle', px: 174, py: 90, r: 12 }
              ],
              note: {
                x: 8,
                y: 204,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào trụ tiết nhầy còn sót trên bề mặt:</strong> bị đẩy lên tầng ngoài cùng bởi đám tế bào chuyển sản gai bên dưới'
              },
              leaders: [
                { fromX: 158, fromY: 236, toPx: 74, toPy: 58, curve: -14 },
                { fromX: 158, fromY: 258, toPx: 168, toPy: 100, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Chuyển sản gai trong khe tuyến & Phân biệt chưa trưởng thành – trưởng thành',
      subHeading: 'Mục tiêu 2 · (06:28 – 08:21)',
      figures: [
        {
          id: 'fig-8',
          title: 'Hình 8 · Chuyển sản gai bề mặt & chuyển sản gai trong các khe tuyến mô đệm',
          time: '06:28 – 06:56',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_08.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chuyển sản gai không chỉ xảy ra ở biểu mô bề mặt mà còn diễn ra ngay trong lòng các khe tuyến tiết nhầy của mô đệm'
          },
          annotations: [
            {
              id: '03-8a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 194, py: 172, rx: 38, ry: 26, rot: -18 },
                { type: 'ellipse', px: 300, py: 122, rx: 46, ry: 30, rot: -20 }
              ],
              note: {
                x: 8,
                y: 130,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô chuyển sản gai bề mặt:</strong> dày lên nhiều lớp tế bào gai, đẩy lớp tế bào trụ tiết nhầy lên rất cao trên bề mặt'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 256, toPy: 122, curve: -18 },
                { fromX: 158, fromY: 188, toPx: 158, toPy: 172, curve: 10 }
              ]
            },
            {
              id: '03-8b',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 472, py: 108, rx: 72, ry: 48 },
                { type: 'ellipse', px: 454, py: 196, rx: 46, ry: 30 },
                { type: 'ellipse', px: 566, py: 54, rx: 34, ry: 34 }
              ],
              note: {
                x: 822,
                y: 76,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chuyển sản gai trong khe tuyến (3 ổ):</strong> các tế bào tuyến tiết nhầy còn sót lại tạo nên những hốc tròn nhỏ nằm giữa đám tế bào gai'
              },
              leaders: [
                { fromX: 822, fromY: 98, toPx: 600, toPy: 54, curve: -10 },
                { fromX: 822, fromY: 126, toPx: 544, toPy: 108, curve: 0 },
                { fromX: 822, fromY: 152, toPx: 500, toPy: 196, curve: 14 }
              ]
            },
            {
              id: '03-8c',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 544, py: 282, rx: 56, ry: 38, rot: -32 }],
              note: {
                x: 822,
                y: 256,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tuyến tiết nhầy cổ trong bình thường</strong> nằm trong mô đệm bên dưới, chưa chuyển sản gai'
              },
              leaders: [{ fromX: 822, fromY: 298, toPx: 590, toPy: 274, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Phân biệt biểu mô chuyển sản gai chưa trưởng thành & trưởng thành',
          time: '06:57 – 07:34',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_09.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chuyển sản gai chưa trưởng thành tiếp tục biệt hóa, tích tụ glycogen ở lớp trên và mất hẳn tế bào tiết nhầy để thành chuyển sản gai trưởng thành'
          },
          annotations: [
            {
              id: '03-9a',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 215, py: 130, rx: 84, ry: 50, rot: -28 }],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô chuyển sản gai chưa trưởng thành:</strong> còn một ít tế bào tiết nhầy trên bề mặt; tế bào lớp trung gian và bề mặt chưa giàu glycogen nên bào tương có màu hồng'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 148, toPy: 152, curve: -10 }]
            },
            {
              id: '03-9b',
              mt: 'mt2',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 76, py: 282, rx: 54, ry: 42, rot: -30 }],
              note: {
                x: 8,
                y: 256,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô chuyển sản gai trưởng thành:</strong> không còn tế bào tiết nhầy trên bề mặt; nhiều tế bào bào tương giàu glycogen nên trở nên sáng rõ, giống hệt biểu mô gai cổ ngoài'
              },
              leaders: [{ fromX: 158, fromY: 312, toPx: 30, toPy: 282, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-10',
          title: 'Hình 10 · Dấu hiệu nhận diện biểu mô chuyển sản gai trưởng thành tại vùng chuyển dạng',
          time: '07:35 – 08:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_03/Bai03_Clean_10.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chìa khóa chẩn đoán: cổ ngoài cổ tử cung KHÔNG có tuyến tiết nhầy — thấy tuyến tiết nhầy trong mô đệm chứng tỏ lớp biểu mô gai phía trên là chuyển sản gai trưởng thành'
          },
          annotations: [
            {
              id: '03-10a',
              mt: 'mt2',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 572, py: 86, rx: 16, ry: 40, rot: -36 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biểu mô chuyển sản gai trưởng thành:</strong> cấu trúc giống hệt biểu mô lát tầng không sừng hóa bình thường của cổ ngoài cổ tử cung'
              },
              leaders: [{ fromX: 822, fromY: 122, toPx: 594, toPy: 76, curve: -10 }]
            },
            {
              id: '03-10b',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 396, py: 192, rx: 168, ry: 122, rot: -8, dashed: true }],
              note: {
                x: 8,
                y: 196,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tuyến tiết nhầy lớn trong mô đệm:</strong> bằng chứng vị trí này trước đây là vùng lộ tuyến cổ trong, đã chuyển đổi thành vùng chuyển dạng'
              },
              leaders: [{ fromX: 158, fromY: 244, toPx: 230, toPy: 204, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Chuyển sản gai cổ tử cung (04:15 – 08:21)',
    items: [
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">1. Biểu mô trụ đơn vùng lộ tuyến (MT1):</strong> 1 lớp tế bào trụ tiết nhầy nhân nhỏ lệch cực đáy, bào tương sáng chứa nhầy; kèm các tuyến tiết nhầy cổ trong nằm trong mô đệm vùng chuyển dạng.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Biểu mô chuyển sản gai chưa trưởng thành (MT2):</strong> bắt đầu từ tăng sản tế bào dự trữ thành 1 lớp rồi nhiều lớp tế bào đa diện bào tương hồng có cầu liên bào, chưa giàu glycogen, còn sót tế bào trụ tiết nhầy trên bề mặt; có thể xảy ra ngay trong các khe tuyến mô đệm.'
      },
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">3. Biểu mô chuyển sản gai trưởng thành (MT2):</strong> không còn tế bào tiết nhầy trên bề mặt, bào tương giàu glycogen sáng rõ giống hệt biểu mô gai cổ ngoài — nhận biết nhờ sự hiện diện của tuyến tiết nhầy trong mô đệm bên dưới.'
      }
    ]
  }
};
