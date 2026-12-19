// Bài 09: Tuyến giáp lưỡi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '09',
  title: 'Tuyến giáp lưỡi',
  subtitle: 'Dị tật bẩm sinh mô tuyến giáp lạc chỗ ở đáy lưỡi (Lingual thyroid)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Tuyến giáp lưỡi</strong> là dị tật bẩm sinh do tồn dư mầm tuyến giáp không di chuyển hết xuống cổ trong thời kỳ phôi thai (~10% tử thiết có tồn dư mô giáp ở lưỡi không triệu chứng). Trên lâm sàng gặp ở <strong>nữ nhiều hơn nam 4–7 lần</strong> do chịu ảnh hưởng nội tiết (to ra lúc dậy thì, có thai, mãn kinh). Khối lớn gây khó thở, khó nói, khó nuốt; khoảng <strong>1/3 bệnh nhân có nhược giáp</strong> (mô giáp lưỡi to ra để bù trừ). Thường <strong>không sinh thiết</strong> vì dễ chảy máu và có thể là mô giáp hoạt động chức năng duy nhất (chỉ sinh thiết khi cần phân biệt u ác tính); ưu tiên điều trị bằng <strong>thyroxin</strong>, chỉ phẫu thuật khi không giảm triệu chứng.',

  objectives: [
    { key: 'mt1', label: 'MT1 Biểu mô lát tầng không sừng hóa', color: '#1d4ed8', text: 'Biểu mô lát tầng không sừng hóa.' },
    { key: 'mt2', label: 'MT2 Nang giáp & Chất keo giáp', color: '#881337', text: 'Nang giáp và chất keo giáp.' }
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
          title: 'Hình 1 · Lâm sàng tuyến giáp lạc chỗ ở đáy lưỡi',
          time: '01:10 – 01:19',
          src: 'Hinh_anh_Web/Bai_09/Bai09_Clean_01.jpg',
          imgY: 72,
          stageH: 462,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Lâm sàng: dạng khối cục nằm ở vị trí đáy lưỡi trên đường giữa, kích thước lớn, niêm mạc phủ trơn láng, mỏng và nhiều mạch máu'
          },
          annotations: [
            {
              id: '09-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 316, py: 158, rx: 58, ry: 20, dashed: true }],
              note: {
                x: 8,
                y: 140,
                w: 150,
                html: '<strong>Niêm mạc phủ bề mặt</strong> trơn láng, mỏng, nổi rõ nhiều mạch máu ngoằn ngoèo (dễ chảy máu khi sinh thiết)'
              },
              leaders: [{ fromX: 158, fromY: 180, toPx: 258, toPy: 158, curve: -14 }]
            },
            {
              id: '09-1b',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 314, py: 188, rx: 108, ry: 52 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                html: '<strong>Khối cục tuyến giáp lưỡi</strong> nằm ở đáy lưỡi trên đường giữa, trồi rõ vào họng miệng, có thể gây khó nuốt, khó nói hoặc khó thở'
              },
              leaders: [{ fromX: 822, fromY: 188, toPx: 422, toPy: 188, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '01:31 – 01:47',
          src: 'Hinh_anh_Web/Bai_09/Bai09_Clean_02.jpg',
          imgY: 72,
          stageH: 466,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: mẫu lấy từ khối trồi lên của niêm mạc đáy lưỡi nên có dạng hình vòm; các nang giáp nằm ngay trong mô đệm'
          },
          annotations: [
            {
              id: '09-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 190, py: 98, rx: 38, ry: 12, rot: -46 },
                { type: 'ellipse', px: 486, py: 98, rx: 38, ry: 12, rot: 54 }
              ],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng của niêm mạc lưỡi</strong> phủ liên tục bên trên khối mô dạng hình vòm'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 172, toPy: 110, curve: -12 }]
            },
            {
              id: '09-2b',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 298, py: 86, rx: 26, ry: 30 },
                { type: 'ellipse', px: 424, py: 104, rx: 22, ry: 22 },
                { type: 'ellipse', px: 151, py: 256, rx: 22, ry: 24 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các nang giáp chứa chất keo giáp</strong> màu hồng quen thuộc nằm ngay trong mô đệm niêm mạc lưỡi'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 446, toPy: 106, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Biểu mô phủ & Các nang giáp trong mô đệm niêm mạc lưỡi',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (01:48 – 02:34)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Biểu mô lát tầng không sừng hóa phẳng & các nang giáp không có vỏ bao',
          time: '01:48 – 02:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_09/Bai09_Clean_03.jpg',
          imgY: 76,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: tuyến giáp lưỡi không có vỏ bao, phát triển đẩy lên làm mỏng biểu mô phủ và làm phẳng màng đáy'
          },
          annotations: [
            {
              id: '09-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 96, py: 102, rx: 46, ry: 12, rot: -24 },
                { type: 'ellipse', px: 296, py: 36, rx: 64, ry: 14, rot: -10 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô lát tầng không sừng hóa</strong> hơi mỏng, <strong>màng đáy phẳng</strong>, mất các mào biểu mô do mô giáp bên dưới đẩy lên'
              },
              leaders: [
                { fromX: 158, fromY: 118, toPx: 56, toPy: 112, curve: -10 },
                { fromX: 158, fromY: 96, toPx: 234, toPy: 44, curve: -16 }
              ]
            },
            {
              id: '09-3b',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 116, py: 196, rx: 48, ry: 30, rot: -12 },
                { type: 'ellipse', px: 334, py: 282, rx: 68, ry: 56 },
                { type: 'ellipse', px: 572, py: 104, rx: 30, ry: 18 },
                { type: 'ellipse', px: 612, py: 286, rx: 18, ry: 14 }
              ],
              note: {
                x: 8,
                y: 240,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các nang giáp bình thường</strong> chứa <strong>chất keo giáp màu hồng</strong>, nằm gần sát biểu mô phủ, chỉ cách bằng lớp mô sợi mỏng'
              },
              leaders: [
                { fromX: 158, fromY: 266, toPx: 70, toPy: 202, curve: -12 },
                { fromX: 158, fromY: 294, toPx: 266, toPy: 282, curve: 14 }
              ]
            },
            {
              id: '09-3c',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 448, py: 76, r: 16 },
                { type: 'ellipse', px: 586, py: 226, rx: 24, ry: 12, rot: -12 },
                { type: 'ellipse', px: 462, py: 316, rx: 26, ry: 14, rot: -16 },
                { type: 'circle', px: 74, py: 256, r: 16 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT2',
                html: '<strong>Ít mô sợi xen giữa các nang giáp</strong>; tuyến giáp lưỡi <strong>không có vỏ bao</strong> ngăn cách với mô đệm niêm mạc'
              },
              leaders: [
                { fromX: 822, fromY: 230, toPx: 610, toPy: 226, curve: -10 },
                { fromX: 822, fromY: 260, toPx: 488, toPy: 314, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Hình thái tế bào nang giáp & đại thực bào ăn chất keo trong lòng nang',
          time: '02:22 – 02:34',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_09/Bai09_Clean_04.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn: các nang giáp hình tròn, to nhỏ không đều nhau; lót bởi tế bào biểu mô vuông hoặc trụ thấp, nhân tròn đậm màu'
          },
          annotations: [
            {
              id: '09-4a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 296, py: 82, rx: 52, ry: 34, dashed: true },
                { type: 'ellipse', px: 292, py: 146, rx: 28, ry: 14, dashed: true }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các nang giáp hình tròn</strong>, kích thước to nhỏ không đều nhau, chứa đầy chất keo giáp đồng nhất màu hồng'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 244, toPy: 84, curve: -12 }]
            },
            {
              id: '09-4b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 112, py: 192, rx: 34, ry: 12, rot: -18 },
                { type: 'ellipse', px: 382, py: 282, rx: 32, ry: 12, rot: -38 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào nang giáp</strong> hình vuông hoặc trụ thấp, nhân tròn, nằm chính giữa, bắt màu đậm'
              },
              leaders: [
                { fromX: 158, fromY: 256, toPx: 82, toPy: 200, curve: -10 },
                { fromX: 158, fromY: 282, toPx: 356, toPy: 296, curve: 18 }
              ]
            },
            {
              id: '09-4c',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 556, py: 220, r: 18 }],
              note: {
                x: 822,
                y: 175,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đại thực bào ăn chất keo</strong> nằm trong lòng nang giáp, bào tương sáng nhiều không bào giống hình ảnh bọt bào'
              },
              leaders: [{ fromX: 822, fromY: 218, toPx: 574, toPy: 220, curve: 10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Nang giáp căng chất keo & Mạch máu nhỏ trong mô đệm sợi',
      subHeading: 'Mục tiêu 2 · (02:35 – 02:51)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Tế bào nang giáp bị ép dẹt & mạch máu nhỏ giữa các nang giáp',
          time: '02:35 – 02:51',
          src: 'Hinh_anh_Web/Bai_09/Bai09_Clean_05.jpg',
          imgY: 76,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: một số nang giáp tích tụ nhiều chất keo làm ép dẹt biểu mô lót; mô đệm sợi có các mạch máu nhỏ'
          },
          annotations: [
            {
              id: '09-5a',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 60, py: 292, r: 22 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mạch máu nhỏ</strong> nằm trong lớp mô đệm sợi chen giữa các nang giáp'
              },
              leaders: [{ fromX: 158, fromY: 282, toPx: 38, toPy: 292, curve: -10 }]
            },
            {
              id: '09-5b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 348, py: 174, rx: 38, ry: 10, rot: -14 },
                { type: 'ellipse', px: 494, py: 94, rx: 34, ry: 10, rot: -60 }
              ],
              note: {
                x: 822,
                y: 105,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào nang giáp bị ép dẹt</strong> dọc thành nang do nang chứa lượng lớn chất keo làm căng giãn lòng nang'
              },
              leaders: [
                { fromX: 822, fromY: 140, toPx: 512, toPy: 96, curve: -12 },
                { fromX: 822, fromY: 168, toPx: 385, toPy: 172, curve: 14 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Tuyến giáp lưỡi (02:35 – 02:51)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Biểu mô lát tầng không sừng hóa phủ bên trên:</strong> lớp biểu mô của niêm mạc đáy lưỡi trồi hình vòm, hơi mỏng, màng đáy phẳng và mất các mào biểu mô do mô giáp bên dưới đẩy lên.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Nang giáp và chất keo giáp bình thường trong mô đệm lưỡi:</strong> các nang tròn to nhỏ không đều, lót bởi tế bào vuông/trụ thấp (hoặc bị ép dẹt khi căng nhiều chất keo hồng), đôi khi có đại thực bào ăn chất keo giống bọt bào.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Mô đệm sợi &amp; không có vỏ bao:</strong> các nang giáp nằm ngay trong mô đệm lưỡi, chỉ cách biểu mô phủ bằng lớp mô sợi mỏng, xen giữa có ít mô sợi và các mạch máu nhỏ.'
      }
    ]
  }
};
