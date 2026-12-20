// Bài 12: Carcinôm tế bào gai xâm nhập ở lưỡi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '12',
  title: 'Carcinôm tế bào gai xâm nhập ở lưỡi',
  subtitle: 'U ác tính xuất phát từ biểu mô lát tầng niêm mạc lưỡi, biệt hóa tốt tạo cầu sừng và cầu liên bào',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Carcinôm tế bào gai là loại ung thư thường gặp nhất ở hốc miệng (chiếm ~95%), hay gặp ở người lớn tuổi, nam nhiều hơn nữ, liên quan các yếu tố nguy cơ như hút thuốc lá, ăn trầu, uống rượu và nhiễm <strong>HPV (đặc biệt HPV type 16)</strong>. Đa số xuất hiện trên nền tổn thương có tiềm năng ác tính (bạch sản, hồng sản, liken phẳng), thường gặp ở môi, lưỡi, sàn miệng, nướu răng. Điều trị bằng phẫu thuật cắt trọn tổn thương (có thể phối hợp xạ trị nếu u lớn hoặc xâm lấn thần kinh, mạch máu); nhóm liên quan HPV có tiên lượng tốt hơn (sống còn 3 năm ~82% so với ~57%).',

  objectives: [
    { key: 'mt1', label: 'MT1 Biệt hóa gai (Cầu sừng & Cầu liên bào)', color: '#1d4ed8', text: 'Carcinôm tế bào gai biệt hóa tốt: tạo cầu sừng, cầu liên bào.' },
    { key: 'mt2', label: 'MT2 Phân bào bất thường', color: '#881337', text: 'Tỉ lệ phân bào tăng, phân bào bất thường.' },
    { key: 'mt3', label: 'MT3 Xâm nhập bó cơ vân', color: '#b45309', text: 'Đám tế bào gai ung thư xâm nhập các bó cơ vân.' },
    { key: 'mt4', label: 'MT4 Phản ứng mô đệm & Viêm', color: '#15803d', text: 'Phản ứng mô đệm; thấm nhập limphô bào, tương bào.' },
    { key: 'mt5', label: 'MT5 Tuyến nước bọt phụ', color: '#0284c7', text: 'Tuyến nước bọt phụ: túi tuyến tiết dịch nhầy, ống bài xuất.' }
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
          title: 'Hình 1 · Lâm sàng carcinôm tế bào gai xâm nhập ở lưỡi (2 dạng đại thể)',
          time: '01:26 – 01:56',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_01.jpg',
          cropTop: 80,
          cropH: 212,
          imgY: 66,
          stageH: 330,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể ở lưỡi: dạng trồi sùi bề mặt đóng nhiều vảy sừng trắng trên nền bạch sản (trái) hoặc dạng loét thâm nhiễm (phải)'
          },
          annotations: [
            {
              id: '12-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 138, py: 155, rx: 44, ry: 28 }],
              note: {
                x: 8,
                y: 84,
                w: 150,
                html: '<strong>Dạng trồi sùi ở bụng lưỡi:</strong> khối u kích thước ~2 cm nổi trên nền <strong>bạch sản</strong>, bề mặt đóng nhiều vảy sừng màu trắng'
              },
              leaders: [{ fromX: 158, fromY: 134, toPx: 94, toPy: 155, curve: -12 }]
            },
            {
              id: '12-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 474, py: 204, rx: 66, ry: 32 }],
              note: {
                x: 822,
                y: 112,
                w: 150,
                html: '<strong>Dạng loét thâm nhiễm:</strong> ổ loét đỏ gồ bờ ở bờ phải lưỡi lan rộng đến vùng bụng lưỡi'
              },
              leaders: [{ fromX: 822, fromY: 172, toPx: 540, toPy: 204, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh mảnh mô lưỡi ở độ phóng đại nhỏ',
          time: '03:05 – 04:00',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_02.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ: phân biệt vùng mô u ăn sâu từ bề mặt với biểu mô lát tầng bình thường còn lại và các bó cơ vân lưỡi'
          },
          annotations: [
            {
              id: '12-2a',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 348, py: 152, rx: 28, ry: 18 },
                { type: 'ellipse', px: 288, py: 268, rx: 32, ry: 22 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các bó cơ vân lưỡi &amp; mô liên kết</strong> chiếm phần lớn vùng sâu phía dưới tổn thương'
              },
              leaders: [
                { fromX: 158, fromY: 196, toPx: 320, toPy: 152, curve: -14 },
                { fromX: 158, fromY: 230, toPx: 256, toPy: 268, curve: 14 }
              ]
            },
            {
              id: '12-2b',
              mt: 'mt3',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 452, py: 88, rx: 98, ry: 78, dashed: true }],
              note: {
                x: 822,
                y: 76,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng mô u xâm nhập:</strong> mất lớp biểu mô phủ bình thường, thay bằng nhiều đám tế bào tím đi từ bề mặt sâu vào mô đệm'
              },
              leaders: [{ fromX: 822, fromY: 126, toPx: 550, toPy: 88, curve: -10 }]
            },
            {
              id: '12-2c',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'circle', px: 492, py: 216, r: 16 },
                { type: 'circle', px: 476, py: 291, r: 16 }
              ],
              note: {
                x: 822,
                y: 245,
                w: 150,
                html: '<strong>Biểu mô lát tầng lành tính</strong> dày gồm nhiều lớp tế bào còn phủ phía ngoài vùng niêm mạc chưa bị u thay thế'
              },
              leaders: [
                { fromX: 822, fromY: 282, toPx: 508, toPy: 216, curve: -10 },
                { fromX: 822, fromY: 312, toPx: 492, toPy: 291, curve: 10 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xâm nhập mô đệm, cầu sừng & phá hủy bó cơ vân',
      subHeading: 'Mục tiêu 1, Mục tiêu 3 & Mục tiêu 4 · (04:01 – 05:59)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng chuyển tiếp niêm mạc lành — loét bề mặt & u xâm nhập sâu',
          time: '04:01 – 04:48',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_03.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ–trung bình: biểu mô phủ bị loét trên bề mặt, nhiều đám tế bào u tràn xuống mô đệm thấm nhập viêm dày đặc'
          },
          annotations: [
            {
              id: '12-3a',
              mt: 'mt4',
              color: '#15803d',
              shapes: [{ type: 'circle', px: 413, py: 86, r: 42 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT4',
                html: '<strong>Mô đệm thấm nhập dày đặc tế bào viêm</strong> tạo thành những đám lấm tấm màu tím đậm quanh vùng u xâm nhập'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 371, toPy: 86, curve: -16 }]
            },
            {
              id: '12-3b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 76, py: 170, rx: 32, ry: 34 },
                { type: 'ellipse', px: 290, py: 172, rx: 144, ry: 26, dashed: true }
              ],
              note: {
                x: 8,
                y: 225,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các đám tế bào ung thư xâm nhập sâu</strong> từ bề mặt tràn qua mô đệm vào sâu các bó cơ vân bên dưới (tạo cầu sừng trong ổ xâm nhập)'
              },
              leaders: [
                { fromX: 158, fromY: 256, toPx: 44, toPy: 182, curve: -10 },
                { fromX: 158, fromY: 280, toPx: 158, toPy: 186, curve: 14 }
              ]
            },
            {
              id: '12-3c',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 534, py: 44, r: 16 },
                { type: 'circle', px: 556, py: 134, r: 16 }
              ],
              note: {
                x: 822,
                y: 76,
                w: 150,
                html: '<strong>Vùng bề mặt mô u bị loét:</strong> mất lớp biểu mô phủ, để lộ trực tiếp mô đệm và mô u ra ngoài bề mặt'
              },
              leaders: [
                { fromX: 822, fromY: 112, toPx: 550, toPy: 44, curve: -10 },
                { fromX: 822, fromY: 142, toPx: 572, toPy: 134, curve: 10 }
              ]
            },
            {
              id: '12-3d',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 525, py: 296, rx: 42, ry: 28, rot: 22 }],
              note: {
                x: 822,
                y: 250,
                w: 150,
                html: '<strong>Biểu mô lát tầng lành tính &amp; mào biểu mô bình thường</strong> gồm đủ lớp đáy, lớp gai trung gian và lớp cận sừng bề mặt'
              },
              leaders: [{ fromX: 822, fromY: 312, toPx: 564, toPy: 304, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Đám tế bào gai ác tính tạo cầu sừng & phá hủy bó cơ vân',
          time: '04:49 – 05:59',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_04.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình–lớn: trên nền mô đệm sợi thấm nhập rải rác tế bào viêm, đám tế bào gai ác tính tạo cầu sừng rõ và vây phá bó cơ vân'
          },
          annotations: [
            {
              id: '12-4a',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 300, py: 82, rx: 78, ry: 22, rot: -10 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT3',
                html: '<strong>Bó tế bào cơ vân lưỡi:</strong> bào tương màu hồng đậm, nhân tròn nằm ở ngoại vi, bị vây quanh và phá hủy bởi các đám tế bào u'
              },
              leaders: [{ fromX: 158, fromY: 118, toPx: 224, toPy: 86, curve: -14 }]
            },
            {
              id: '12-4b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 90, py: 134, rx: 28, ry: 24 },
                { type: 'ellipse', px: 152, py: 258, rx: 28, ry: 24 },
                { type: 'ellipse', px: 526, py: 264, rx: 28, ry: 28 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các đám tế bào gai ác tính</strong> bào tương nhiều màu hồng, liên kết chặt chẽ thành đám đặc xâm nhập mô đệm và phá hủy bó cơ vân'
              },
              leaders: [
                { fromX: 158, fromY: 258, toPx: 62, toPy: 134, curve: -14 },
                { fromX: 158, fromY: 286, toPx: 124, toPy: 258, curve: 12 }
              ]
            },
            {
              id: '12-4c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 546, py: 56, r: 18 },
                { type: 'circle', px: 274, py: 172, r: 22 },
                { type: 'circle', px: 316, py: 296, r: 24 }
              ],
              note: {
                x: 822,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cầu sừng (keratin pearl):</strong> các phiến sừng hồng đậm đến đỏ cuộn tròn đồng tâm giữa đám u — bằng chứng biệt hóa tốt theo hướng tế bào gai'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 564, toPy: 56, curve: -12 },
                { fromX: 822, fromY: 162, toPx: 296, toPy: 172, curve: -14 },
                { fromX: 822, fromY: 194, toPx: 340, toPy: 296, curve: 18 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Hình thái tế bào gai, cầu liên bào & phân bào bất thường',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (06:00 – 06:28)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5A · Nhân tế bào u dị dạng & cầu liên bào ở độ phóng đại lớn nhất',
          time: '06:00 – 06:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất (pha 1): phân tích đặc điểm nhân ác tính và cầu liên bào chứng minh biệt hóa tế bào gai'
          },
          annotations: [
            {
              id: '12-5a1',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 194, py: 112, r: 13 },
                { type: 'circle', px: 186, py: 237, r: 13 },
                { type: 'circle', px: 468, py: 265, r: 13 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nhân tế bào u ác tính:</strong> kích thước to nhỏ không đều, tăng sắc, dị dạng méo mó, có hạch nhân lớn nổi rõ'
              },
              leaders: [
                { fromX: 158, fromY: 170, toPx: 181, toPy: 112, curve: -12 },
                { fromX: 158, fromY: 208, toPx: 173, toPy: 237, curve: 12 }
              ]
            },
            {
              id: '12-5a2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 66, py: 171, r: 13 },
                { type: 'circle', px: 448, py: 175, r: 13 },
                { type: 'circle', px: 460, py: 294, r: 13 }
              ],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cầu liên bào:</strong> tế bào u hình đa diện, bào tương hồng nhiều, liên kết chặt với nhau qua các gai/cầu liên bào mảnh'
              },
              leaders: [
                { fromX: 822, fromY: 184, toPx: 461, toPy: 175, curve: -10 },
                { fromX: 822, fromY: 222, toPx: 473, toPy: 294, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5B · Tỉ lệ phân bào tăng & các phân bào bất thường trong mô u',
          time: '06:21 – 06:28',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất (pha 2): nhiều hình ảnh phân bào và phân bào bất thường xuất hiện trong cùng một quang trường'
          },
          annotations: [
            {
              id: '12-5b1',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 181, py: 102, r: 12 },
                { type: 'circle', px: 288, py: 176, r: 12 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tỉ lệ phân bào tăng:</strong> các tế bào u đang phân chia rõ với chất nhiễm sắc bắt màu tím sẫm nằm rải rác trong đám u'
              },
              leaders: [
                { fromX: 158, fromY: 118, toPx: 169, toPy: 102, curve: -12 },
                { fromX: 158, fromY: 146, toPx: 276, toPy: 176, curve: 14 }
              ]
            },
            {
              id: '12-5b2',
              mt: 'mt2',
              color: '#be123c',
              shapes: [
                { type: 'circle', px: 148, py: 210, r: 11 },
                { type: 'circle', px: 107, py: 234, r: 11 },
                { type: 'circle', px: 84, py: 250, r: 11 }
              ],
              note: {
                x: 8,
                y: 225,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các phân bào bất thường</strong> tập trung nhiều gần nhau với hình thái nhiễm sắc thể vón cục, dị dạng — tiêu chuẩn quan trọng của u ác tính'
              },
              leaders: [
                { fromX: 158, fromY: 256, toPx: 137, toPy: 214, curve: -10 },
                { fromX: 158, fromY: 280, toPx: 96, toPy: 236, curve: 6 },
                { fromX: 158, fromY: 304, toPx: 73, toPy: 254, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Phản ứng mô đệm, phá hủy cơ vân & tuyến nước bọt phụ',
      subHeading: 'Mục tiêu 3, Mục tiêu 4 & Mục tiêu 5 · (06:28 – 07:14)',
      figures: [
        {
          id: 'fig-5c',
          title: 'Hình 5C · Phản ứng hóa sợi mô đệm, thấm nhập viêm & phá hủy sợi cơ vân',
          time: '06:28 – 06:46',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_05.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất (pha 3): mô đệm phản ứng hóa sợi kèm thấm nhập limphô bào và các sợi cơ vân lưỡi bị tế bào u phá hủy'
          },
          annotations: [
            {
              id: '12-5c1',
              mt: 'mt4',
              color: '#15803d',
              shapes: [{ type: 'ellipse', px: 32, py: 92, rx: 28, ry: 40 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT4',
                html: '<strong>Phản ứng hóa sợi mô đệm:</strong> mô đệm quanh đám u tăng sinh nguyên bào sợi và các sợi collagen mảnh'
              },
              leaders: [{ fromX: 158, fromY: 126, toPx: 4, toPy: 92, curve: -10 }]
            },
            {
              id: '12-5c2',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 386, py: 134, rx: 14, ry: 28 },
                { type: 'ellipse', px: 260, py: 278, rx: 14, ry: 24 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Các sợi cơ vân lưỡi bị phá hủy:</strong> mảnh tế bào cơ vân bào tương hồng đậm còn sót lại bị vây ép giữa các đám tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 266, toPx: 372, toPy: 138, curve: -16 },
                { fromX: 158, fromY: 296, toPx: 246, toPy: 278, curve: 12 }
              ]
            },
            {
              id: '12-5c3',
              mt: 'mt4',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 557, py: 318, rx: 72, ry: 38 }],
              note: {
                x: 822,
                y: 250,
                w: 150,
                badge: 'MT4',
                html: '<strong>Thấm nhập limphô bào, tương bào</strong> dày đặc trong mô đệm hóa sợi bao quanh vùng u xâm nhập'
              },
              leaders: [{ fromX: 822, fromY: 318, toPx: 629, toPy: 318, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Tiểu thùy tuyến nước bọt phụ tiết nhầy & ống bài xuất',
          time: '06:47 – 07:14',
          src: 'Hinh_anh_Web/Bai_12/Bai12_Clean_06.jpg',
          imgY: 72,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô lưỡi lành trên mảnh mô còn lại: các tiểu thùy tuyến nước bọt phụ tiết nhầy không có vỏ bao sợi nằm chen giữa các bó cơ vân'
          },
          annotations: [
            {
              id: '12-6a',
              mt: 'mt5',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 258, py: 98, r: 24 },
                { type: 'circle', px: 584, py: 22, r: 20 }
              ],
              note: {
                x: 8,
                y: 76,
                w: 150,
                badge: 'MT5',
                html: '<strong>Ống bài xuất</strong> của tuyến nước bọt phụ: lòng ống tròn rộng, lót bởi biểu mô vuông đơn/trụ đơn nhân đậm'
              },
              leaders: [{ fromX: 158, fromY: 124, toPx: 234, toPy: 98, curve: -12 }]
            },
            {
              id: '12-6b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 112, py: 215, rx: 56, ry: 72, rot: -10 },
                { type: 'ellipse', px: 545, py: 270, rx: 54, ry: 42 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                html: '<strong>Các bó cơ vân lưỡi bình thường</strong> cắt ngang, nằm chen kẽ bao quanh tiểu thùy tuyến nước bọt phụ'
              },
              leaders: [{ fromX: 158, fromY: 272, toPx: 56, toPy: 222, curve: 10 }]
            },
            {
              id: '12-6c',
              mt: 'mt5',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 378, py: 210, rx: 98, ry: 80, dashed: true },
                { type: 'circle', px: 360, py: 148, r: 20 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT5',
                html: '<strong>Tiểu thùy tuyến nước bọt phụ tiết nhầy</strong> không có vỏ bao sợi: gồm nhiều <strong>túi tuyến tiết dịch nhầy</strong> bào tương sáng màu, nhân dẹt đẩy sát đáy'
              },
              leaders: [
                { fromX: 822, fromY: 162, toPx: 476, toPy: 196, curve: -10 },
                { fromX: 822, fromY: 142, toPx: 380, toPy: 148, curve: -18 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tế bào gai biệt hóa tốt xâm nhập ở lưỡi (06:47 – 07:14)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Biệt hóa tốt theo hướng tế bào gai:</strong> tế bào u đa diện bào tương hồng nhiều, có <strong>cầu liên bào</strong> và tạo <strong>cầu sừng</strong> (phiến sừng hồng đỏ cuộn tròn đồng tâm).'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Tiêu chuẩn ác tính:</strong> nhân to nhỏ không đều, tăng sắc, dị dạng, hạch nhân lớn; tỉ lệ <strong>phân bào tăng</strong> và nhiều <strong>phân bào bất thường</strong>.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">3. Xâm nhập &amp; Phá hủy mô lưỡi:</strong> các đám tế bào gai ung thư tràn qua mô đệm, xâm nhập và phá hủy các <strong>bó cơ vân</strong> lưỡi.'
      },
      {
        color: '#15803d',
        html: '<strong style="color:#15803d">4. Phản ứng mô đệm:</strong> mô đệm quanh đám u có phản ứng hóa sợi (nguyên bào sợi, sợi collagen) kèm thấm nhập nhiều <strong>limphô bào, tương bào</strong>.'
      },
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">5. Định vị cơ quan (lưỡi):</strong> thấy bó cơ vân lưỡi và tiểu thùy <strong>tuyến nước bọt phụ tiết nhầy</strong> (túi tuyến tiết nhầy không vỏ bao, ống bài xuất).'
      }
    ]
  }
};
