// Bài 28: Sarcôm xương — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ 11 pha từ video
window.LESSON_DATA = {
  id: '28',
  title: 'Sarcôm xương',
  subtitle: 'U xương ác tính nguyên phát tạo chất dạng xương (Osteosarcoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> U ác tính nguyên phát thường gặp nhất ở xương (<strong>35%</strong> tổng số u ác tính của xương), đặc trưng bởi <strong>tế bào u ác tính tạo chất dạng xương hoặc xương khoáng hóa</strong>. Thường gặp tuổi trẻ <strong>10–25 tuổi</strong> (nam &gt; nữ), vùng hành xương dài (50% gần khớp gối). X-quang gợi ý: vừa hủy xương vừa tạo xương, <strong>tam giác Codman</strong>, <strong>tia lóe mặt trời</strong>. Hóa trị phối hợp giúp &ge; 2/3 bệnh nhân chưa di căn sống thêm trên 5 năm (nhưng nếu đã di căn xa chỉ còn ~20%).',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào u dị dạng', color: '#1d4ed8', text: 'Tế bào ung thư đa dạng, dị dạng.' },
    { key: 'mt2', label: 'MT2 Chất dạng xương', color: '#db2777', text: 'Chất dạng xương.' },
    { key: 'mt3', label: 'MT3 Mảnh xương chết', color: '#6d28d9', text: 'Mảnh xương chết.' },
    { key: 'mt4', label: 'MT4 Đại bào hủy cốt bào', color: '#b45309', text: 'Đại bào nhiều nhân (giống hủy cốt bào).' },
    { key: 'mt5', label: 'MT5 Phân bào', color: '#881337', text: 'Tỉ lệ phân bào cao, phân bào bất thường.' }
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
          title: 'Hình 1 · Đại thể sarcôm xương đầu trên xương chày',
          time: '01:11 – 01:40',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: khối u 5–10 cm ở hành xương dài, màu xám nâu, mặt cắt đa dạng chỗ bở/mềm/cứng chắc kèm xuất huyết'
          },
          annotations: [
            {
              id: '28-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 235, py: 102, rx: 46, ry: 26 }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                html: '<strong>Phá vỡ vỏ xương đặc</strong> và xâm nhập trực tiếp ra mô mềm xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 128, toPx: 189, toPy: 102, curve: -14 }]
            },
            {
              id: '28-1b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 384, py: 185, rx: 76, ry: 62 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                html: '<strong>U lan rộng vào tủy xương</strong> đầu trên xương chày, mật độ không đều kèm vùng xuất huyết'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 460, toPy: 185, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản bằng mắt thường (3 mảnh mô)',
          time: '02:20 – 02:33',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_02.jpg',
          imgY: 68,
          stageH: 458,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Trên lam kính có 3 mảnh mô (cả 3 đều là mô u): chọn một trong hai mảnh lớn để quan sát vi thể'
          },
          annotations: [
            {
              id: '28-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 200, py: 102, rx: 82, ry: 80, dashed: true },
                { type: 'ellipse', px: 424, py: 152, rx: 106, ry: 120, dashed: true }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Hai mảnh mô u lớn</strong> có đặc điểm mô học tương tự nhau'
              },
              leaders: [{ fromX: 822, fromY: 155, toPx: 530, toPy: 152, curve: -12 }]
            },
            {
              id: '28-2b',
              mt: 'mt1',
              color: '#6d28d9',
              shapes: [{ type: 'ellipse', px: 224, py: 272, rx: 76, ry: 66, dashed: true }],
              note: {
                x: 8,
                y: 245,
                w: 150,
                html: 'Mảnh mô thứ ba cũng hoàn toàn là <strong>mô u ác tính</strong> bắt màu tím đậm giàu tế bào'
              },
              leaders: [{ fromX: 158, fromY: 278, toPx: 148, toPy: 272, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Độ phóng đại nhỏ: Mật độ tế bào, Chất dạng xương & Mảnh xương chết',
      subHeading: 'Mục tiêu 1, 2 & 3 · (02:34 – 03:02)',
      figures: [
        {
          id: 'fig-3a',
          title: 'Hình 3a · Pha 1: Mô u giàu tế bào & Nhiều khoang mạch máu',
          time: '02:34 – 02:48',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_03.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1 trên nền độ phóng đại nhỏ: mật độ tế bào u màu tím dày đặc chen chúc nhau xen nhiều khoang mạch máu'
          },
          annotations: [
            {
              id: '28-3a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 508, py: 80, r: 46 },
                { type: 'circle', px: 366, py: 209, r: 46 },
                { type: 'circle', px: 235, py: 303, r: 46 }
              ],
              note: {
                x: 822,
                y: 100,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô u rất giàu tế bào:</strong> mật độ tế bào u màu tím dày đặc chen chúc nhau'
              },
              leaders: [
                { fromX: 822, fromY: 135, toPx: 554, toPy: 80, curve: -14 },
                { fromX: 822, fromY: 162, toPx: 412, toPy: 209, curve: 14 }
              ]
            },
            {
              id: '28-3a2',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 152, py: 151, rx: 14, ry: 32, rot: -10 },
                { type: 'ellipse', px: 485, py: 208, rx: 22, ry: 18 },
                { type: 'circle', px: 74, py: 316, r: 14 }
              ],
              note: {
                x: 8,
                y: 155,
                w: 150,
                html: '<strong>Nhiều khoang mạch máu</strong> kích thước đa dạng phân bố trong mô u'
              },
              leaders: [
                { fromX: 158, fromY: 185, toPx: 138, toPy: 151, curve: -12 },
                { fromX: 158, fromY: 215, toPx: 60, toPy: 316, curve: 22 }
              ]
            }
          ]
        },
        {
          id: 'fig-3b',
          title: 'Hình 3b · Pha 2: Chất dạng xương màu hồng & Mảnh xương chết ái kiềm đậm',
          time: '02:49 – 03:02',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_03.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 cùng quang trường: len lỏi giữa tế bào u là các đám chất dạng xương hồng & các đốm mảnh xương chết tím đậm'
          },
          annotations: [
            {
              id: '28-3b1',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 92, py: 83, rx: 26, ry: 16 },
                { type: 'ellipse', px: 368, py: 109, rx: 24, ry: 16 },
                { type: 'ellipse', px: 254, py: 208, rx: 24, ry: 20 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chất dạng xương màu hồng</strong> len lỏi giữa các tế bào u do chính tế bào u sản xuất ra'
              },
              leaders: [
                { fromX: 822, fromY: 150, toPx: 392, toPy: 109, curve: -14 },
                { fromX: 822, fromY: 178, toPx: 278, toPy: 208, curve: 14 }
              ]
            },
            {
              id: '28-3b2',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [
                { type: 'circle', px: 28, py: 225, r: 14 },
                { type: 'circle', px: 122, py: 331, r: 15 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các mảnh xương chết</strong> bắt màu ái kiềm tím đậm nằm giữa mô u'
              },
              leaders: [
                { fromX: 158, fromY: 265, toPx: 42, toPy: 225, curve: -14 },
                { fromX: 158, fromY: 292, toPx: 107, toPy: 331, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Phân biệt chất dạng xương với huyết tương, Phân bào & Đại bào hủy cốt bào',
      subHeading: 'Mục tiêu 1, 2, 4 & 5 · (03:03 – 04:20)',
      figures: [
        {
          id: 'fig-4a',
          title: 'Hình 4a · Pha 1: Tế bào u một nhân dị dạng & Chất dạng xương',
          time: '03:03 – 03:23',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_04.jpg',
          imgY: 76,
          stageH: 492,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u đứng cạnh hoặc tự vùi vào chính các đám chất dạng xương màu hồng khá đồng nhất do nó tiết ra'
          },
          annotations: [
            {
              id: '28-4a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 424, py: 50, r: 14 },
                { type: 'circle', px: 384, py: 153, r: 14 },
                { type: 'circle', px: 204, py: 219, r: 14 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u một nhân dị dạng:</strong> nhân lớn, tăng sắc, méo mó, hạch nhân rõ; nằm bên cạnh hoặc vùi vào chất dạng xương'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 438, toPy: 50, curve: -18 },
                { fromX: 822, fromY: 180, toPx: 398, toPy: 153, curve: 10 }
              ]
            },
            {
              id: '28-4a2',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 386, py: 51, rx: 22, ry: 16 },
                { type: 'ellipse', px: 114, py: 193, rx: 26, ry: 16 },
                { type: 'ellipse', px: 326, py: 219, rx: 20, ry: 24 }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chất dạng xương:</strong> những đám chất màu hồng khá đồng nhất len lỏi giữa các tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 210, toPx: 88, toPy: 193, curve: -10 },
                { fromX: 158, fromY: 235, toPx: 306, toPy: 219, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4b · Pha 2 & 3: Phân biệt huyết tương trong mạch, Phân bào & Đại bào',
          time: '03:24 – 04:20',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_04.jpg',
          imgY: 78,
          stageH: 525,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chẩn đoán phân biệt quan trọng: chất dạng xương vs huyết tương trong lòng mạch tân sinh + tìm phân bào & đại bào'
          },
          annotations: [
            {
              id: '28-4b1',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 72, py: 54, rx: 22, ry: 34, rot: -15 },
                { type: 'ellipse', px: 84, py: 272, rx: 24, ry: 18, rot: -20 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                html: '<strong>Huyết tương trong lòng mạch (phân biệt chất dạng xương):</strong> hồng đậm hơn, giới hạn trong khoang mạch có tế bào nội mô lớn không điển hình'
              },
              leaders: [
                { fromX: 158, fromY: 112, toPx: 50, toPy: 54, curve: -16 },
                { fromX: 158, fromY: 155, toPx: 60, toPy: 272, curve: 22 }
              ]
            },
            {
              id: '28-4b2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 542, py: 49, rx: 18, ry: 16 },
                { type: 'ellipse', px: 62, py: 168, rx: 18, ry: 16 },
                { type: 'ellipse', px: 132, py: 286, rx: 24, ry: 18 }
              ],
              note: {
                x: 8,
                y: 245,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đại bào nhiều nhân giống hủy cốt bào:</strong> kích thước lớn, bào tương hồng đậm, nhiều nhân (tế bào phản ứng được thu hút đến mô u)'
              },
              leaders: [
                { fromX: 158, fromY: 278, toPx: 44, toPy: 168, curve: -18 },
                { fromX: 158, fromY: 308, toPx: 108, toPy: 286, curve: 10 }
              ]
            },
            {
              id: '28-4b3',
              mt: 'mt5',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 172, py: 207, r: 14 },
                { type: 'circle', px: 510, py: 155, r: 14 },
                { type: 'circle', px: 543, py: 156, r: 14 }
              ],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT5',
                html: '<strong>Phân bào của tế bào u</strong> (u ác tính cao nên dễ tìm thấy nhiều phân bào và phân bào bất thường)'
              },
              leaders: [
                { fromX: 822, fromY: 185, toPx: 557, toPy: 156, curve: -10 },
                { fromX: 822, fromY: 210, toPx: 524, toPy: 155, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Quang trường đối chiếu chi tiết & Độ phóng đại lớn nhất',
      subHeading: 'Đầy đủ 5 mục tiêu · (04:21 – 05:35)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5a · Pha 1 & 2: Tế bào u, Đại bào & Phân biệt chất dạng xương với huyết tương',
          time: '04:21 – 04:43',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_05.jpg',
          imgY: 78,
          stageH: 530,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Quang trường tổng hợp nhiều cấu trúc kế nhau để đối chiếu trực tiếp trên cùng một vi trường'
          },
          annotations: [
            {
              id: '28-5a1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 274, py: 36, r: 14 },
                { type: 'circle', px: 432, py: 209, r: 14 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u nằm rời rạc</strong> có một nhân dị dạng và hạch nhân to rõ'
              },
              leaders: [
                { fromX: 822, fromY: 112, toPx: 288, toPy: 36, curve: -22 },
                { fromX: 822, fromY: 138, toPx: 446, toPy: 209, curve: 14 }
              ]
            },
            {
              id: '28-5a2',
              mt: 'mt4',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 66, py: 164, rx: 22, ry: 18 },
                { type: 'ellipse', px: 484, py: 100, rx: 20, ry: 16 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đại bào nhiều nhân giống hủy cốt bào</strong> nằm xen lẫn giữa các tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 155, toPx: 44, toPy: 164, curve: -12 },
                { fromX: 158, fromY: 140, toPx: 464, toPy: 100, curve: -28 }
              ]
            },
            {
              id: '28-5a3',
              mt: 'mt2',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 262, py: 118, rx: 26, ry: 20 },
                { type: 'ellipse', px: 342, py: 227, rx: 22, ry: 20 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chất dạng xương</strong> màu hồng nhạt nằm len lỏi giữa tế bào u'
              },
              leaders: [
                { fromX: 822, fromY: 258, toPx: 364, toPy: 227, curve: -12 },
                { fromX: 822, fromY: 242, toPx: 288, toPy: 118, curve: -20 }
              ]
            },
            {
              id: '28-5a4',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 258, py: 240, rx: 32, ry: 22 },
                { type: 'ellipse', px: 226, py: 334, rx: 22, ry: 14 }
              ],
              note: {
                x: 8,
                y: 265,
                w: 150,
                html: '<strong>Huyết tương hồng đậm hơn</strong> nằm giới hạn bên trong lòng mạch máu (phân biệt chất dạng xương)'
              },
              leaders: [
                { fromX: 158, fromY: 298, toPx: 226, toPy: 240, curve: -14 },
                { fromX: 158, fromY: 326, toPx: 204, toPy: 334, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5b · Pha 3 & 4: Mạch máu tân sinh & Các mảnh xương chết bờ nham nhở',
          time: '04:44 – 05:02',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_05.jpg',
          imgY: 76,
          stageH: 492,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cùng quang trường trên: đối chiếu các khoang mạch máu rộng và các mảnh xương chết do u xâm lấn phá hủy xương'
          },
          annotations: [
            {
              id: '28-5b1',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 232, py: 157, r: 14 },
                { type: 'ellipse', px: 180, py: 249, rx: 28, ry: 28 },
                { type: 'ellipse', px: 612, py: 271, rx: 18, ry: 22 }
              ],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Nhiều mạch máu tân sinh</strong> trong mô u với tế bào nội mô lót quanh lòng mạch'
              },
              leaders: [
                { fromX: 158, fromY: 248, toPx: 218, toPy: 157, curve: -18 },
                { fromX: 158, fromY: 268, toPx: 152, toPy: 249, curve: 10 }
              ]
            },
            {
              id: '28-5b2',
              mt: 'mt3',
              color: '#6d28d9',
              shapes: [
                { type: 'ellipse', px: 44, py: 223, rx: 20, ry: 14 },
                { type: 'ellipse', px: 516, py: 93, rx: 20, ry: 18 },
                { type: 'ellipse', px: 536, py: 194, rx: 22, ry: 16 },
                { type: 'ellipse', px: 560, py: 224, rx: 22, ry: 18 },
                { type: 'ellipse', px: 516, py: 295, rx: 20, ry: 14 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mảnh xương chết:</strong> bắt màu tím đậm, bờ nham nhở do tế bào u hủy xương; đôi khi thấy hốc trống mất tế bào xương'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 536, toPy: 93, curve: -16 },
                { fromX: 822, fromY: 215, toPx: 558, toPy: 194, curve: 8 },
                { fromX: 822, fromY: 235, toPx: 536, toPy: 295, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Độ phóng đại lớn nhất: Tổng hợp các thành phần chẩn đoán',
          time: '05:03 – 05:35',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_28/Bai28_Clean_06.jpg',
          imgY: 78,
          stageH: 525,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: hội tụ đủ tế bào u dị dạng, phân bào, chất dạng xương hồng và đại bào hủy cốt bào'
          },
          annotations: [
            {
              id: '28-6a',
              mt: 'mt5',
              color: '#881337',
              shapes: [{ type: 'circle', px: 132, py: 65, r: 14 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT5',
                html: '<strong>Phân bào</strong> của tế bào ung thư xương'
              },
              leaders: [{ fromX: 158, fromY: 105, toPx: 118, toPy: 65, curve: -14 }]
            },
            {
              id: '28-6b',
              mt: 'mt4',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 194, py: 186, rx: 38, ry: 22 }],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT4',
                html: '<strong>Đại bào nhiều nhân giống hủy cốt bào</strong> với bào tương hồng đậm nổi bật'
              },
              leaders: [{ fromX: 822, fromY: 155, toPx: 232, toPy: 186, curve: -18 }]
            },
            {
              id: '28-6c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 68, py: 213, r: 14 },
                { type: 'circle', px: 122, py: 280, r: 14 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u dị dạng</strong> nhân lớn tăng sắc nằm ngay sát chất dạng xương'
              },
              leaders: [
                { fromX: 158, fromY: 268, toPx: 54, toPy: 213, curve: -12 },
                { fromX: 158, fromY: 292, toPx: 108, toPy: 280, curve: 12 }
              ]
            },
            {
              id: '28-6d',
              mt: 'mt2',
              color: '#db2777',
              shapes: [{ type: 'ellipse', px: 368, py: 274, rx: 32, ry: 24 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                badge: 'MT2',
                html: '<strong>Chất dạng xương màu hồng</strong> do chính tế bào u tiết ra — tiêu chuẩn vàng chẩn đoán sarcôm xương'
              },
              leaders: [{ fromX: 822, fromY: 305, toPx: 400, toPy: 274, curve: 14 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Sarcôm xương (05:03 – 05:35)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Tế bào ung thư đa dạng, dị dạng:</strong> một nhân lớn, tăng sắc, méo mó, hạch nhân rõ, mật độ dày đặc.'
      },
      {
        color: '#db2777',
        html: '<strong style="color:#db2777">2. Chất dạng xương:</strong> các đám chất màu hồng đồng nhất len lỏi giữa và bao lấy tế bào u (cần phân biệt với <strong>huyết tương hồng đậm</strong> nằm giới hạn trong lòng mạch).'
      },
      {
        color: '#6d28d9',
        html: '<strong style="color:#6d28d9">3. Mảnh xương chết:</strong> mảnh xương bắt màu tím đậm, bờ nham nhở, đôi khi thấy hốc trống mất tế bào xương do u phá hủy.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Đại bào nhiều nhân (giống hủy cốt bào):</strong> tế bào phản ứng kích thước lớn, bào tương hồng đậm, nhiều nhân xen giữa mô u.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">5. Tỉ lệ phân bào cao, phân bào bất thường</strong> phản ánh độ ác tính cao của khối u.'
      }
    ]
  }
};
