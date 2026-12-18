// Bài 35: Limphôm Hodgkin của hạch — Dữ liệu khoanh mục tiêu & ghi chú vi thể (đã đối chiếu toàn bộ pha video & dùng ảnh sạch)
window.LESSON_DATA = {
  id: '35',
  title: 'Limphôm Hodgkin của hạch',
  subtitle: 'Limphôm Hodgkin kinh điển — Tế bào Reed-Sternberg trên nền viêm phản ứng',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Chiếm ~30% các limphôm (90–95% là thể kinh điển: CD20(−), CD15(+), CD30(+)). Hai đỉnh tuổi 15–20 và &gt; 50, nam &gt; nữ. Đặc biệt: tế bào ác tính <strong>Reed-Sternberg</strong> chỉ chiếm ~<strong>10%</strong> mô u, còn <strong>90%</strong> là tế bào viêm phản ứng (limphô bào, tương bào, bạch cầu đa nhân ái toan) kèm xơ hóa.',

  objectives: [
    { key: 'mt1', label: 'MT1 Xóa cấu trúc hạch', color: '#881337', text: 'Cấu trúc hạch bị xóa.' },
    { key: 'mt2', label: 'MT2 RS & Đa dạng tế bào', color: '#1d4ed8', text: 'Đa dạng tế bào: Tế bào Reed-Sternberg kinh điển (dạng hai nhân, dạng nhiều nhân), biến thể dạng một nhân (tế bào Hodgkin), limphô bào, tương bào, bạch cầu đa nhân ái toan.' },
    { key: 'mt3', label: 'MT3 Xơ hóa', color: '#b45309', text: 'Hiện tượng xơ hóa.' }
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
          title: 'Hình 1 · Đại thể hạch trong limphôm Hodgkin kinh điển',
          time: '01:30 – 01:59',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_01.jpg',
          imgY: 66,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Hạch to 3–4 cm, mật độ chắc/cứng; mặt cắt đặc chia nốt rõ do hiện tượng xơ hóa nhiều'
          },
          annotations: [
            {
              id: '35-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 245, py: 120, rx: 36, ry: 28 },
                { type: 'ellipse', px: 158, py: 211, rx: 34, ry: 28 },
                { type: 'ellipse', px: 295, py: 212, rx: 34, ry: 28 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                html: '<strong>Dạng nốt trên mặt cắt:</strong> các dải mô xơ trắng chia cắt nhu mô hạch thành nhiều nốt'
              },
              leaders: [
                { fromX: 158, fromY: 168, toPx: 209, toPy: 120, curve: -18 },
                { fromX: 158, fromY: 196, toPx: 124, toPy: 211, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh mô học: Xóa cấu trúc hạch & Xơ hóa chia nốt',
          time: '03:16 – 03:52',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_02.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Cấu trúc hạch bình thường bị xóa hoàn toàn; các dải mô xơ mỏng chia cắt nhu mô thành các nốt'
          },
          annotations: [
            {
              id: '35-2a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 223, py: 72, rx: 34, ry: 24 },
                { type: 'ellipse', px: 455, py: 87, rx: 34, ry: 24 },
                { type: 'ellipse', px: 407, py: 194, rx: 36, ry: 26 }
              ],
              note: {
                x: 822,
                y: 96,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc hạch bị xóa hoàn toàn:</strong> không còn nang limphô &amp; xoang bạch huyết, thay bằng mô u'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 489, toPy: 87, curve: -18 },
                { fromX: 822, fromY: 162, toPx: 443, toPy: 194, curve: 14 }
              ]
            },
            {
              id: '35-2b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 232, py: 138, rx: 24, ry: 18 },
                { type: 'ellipse', px: 358, py: 128, rx: 24, ry: 22 },
                { type: 'ellipse', px: 280, py: 236, rx: 26, ry: 22 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Các dải mô xơ</strong> tăng sinh chia cắt nhu mô hạch thành nhiều nốt'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 280, toPy: 258, curve: -16 }]
            },
            {
              id: '35-2c',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 164, py: 248, rx: 28, ry: 16, rot: 28 }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vỏ bao hạch:</strong> chỉ còn sót lại từng đoạn (chỗ có, chỗ không còn nguyên vẹn)'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 140, toPy: 256, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Dải xơ hóa & Đa dạng tế bào (Reed-Sternberg, Ái toan, Limphô bào)',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (03:53 – 04:47)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng xơ hóa giàu collagen chia cắt nhu mô đa dạng tế bào',
          time: '03:53 – 04:20',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Dải mô sợi tăng sản giàu collagen màu hồng đậm chia cắt vùng mô u tím chứa dân số tế bào đa dạng'
          },
          annotations: [
            {
              id: '35-3a',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 232, py: 78, rx: 46, ry: 18, rot: -42 },
                { type: 'ellipse', px: 98, py: 222, rx: 46, ry: 18, rot: -42 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Dải xơ hóa giàu collagen</strong> màu hồng đậm chạy chéo chia cắt nhu mô thành các nốt'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 204, toPy: 92, curve: -20 },
                { fromX: 158, fromY: 200, toPx: 122, toPy: 222, curve: 14 }
              ]
            },
            {
              id: '35-3b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 430, py: 205, rx: 64, ry: 48 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mô u đa dạng tế bào:</strong> tế bào lớn 1–nhiều nhân xen giữa nền tế bào viêm phản ứng'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 494, toPy: 205, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Khung phóng to: Tế bào Reed-Sternberg, Bạch cầu ái toan & Limphô bào',
          time: '04:21 – 04:47',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trong vùng phóng đại lớn thấy rõ tế bào Reed-Sternberg 2 thùy nhân nằm giữa limphô bào & bạch cầu đa nhân ái toan'
          },
          annotations: [
            {
              id: '35-4a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 514, py: 222, r: 21 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào Reed-Sternberg:</strong> kích thước lớn, nhân chia 2 thùy (thường gọi 2 nhân)'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 535, toPy: 222, curve: 14 }]
            },
            {
              id: '35-4b',
              mt: 'mt2',
              color: '#c2410c',
              shapes: [{ type: 'circle', px: 318, py: 174, r: 15 }],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bạch cầu đa nhân ái toan:</strong> bào tương có các hạt bắt màu đỏ cam đặc trưng'
              },
              leaders: [{ fromX: 158, fromY: 172, toPx: 303, toPy: 174, curve: -18 }]
            },
            {
              id: '35-4c',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 386, py: 268, r: 14 }],
              note: {
                x: 245,
                y: 452,
                w: 390,
                badge: 'MT2',
                html: '<strong>Limphô bào nhỏ</strong> nhân tròn tím đậm, bào tương rất ít bao quanh nền viêm'
              },
              leaders: [{ fromX: 430, fromY: 452, toPx: 386, toPy: 282, curve: -16 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Các dạng Tế bào Reed-Sternberg kinh điển, Biến thể & Phân biệt Mạch máu',
      subHeading: 'Mục tiêu 2 (Độ phóng đại lớn nhất) · (04:48 – 08:36)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5A · Hai góc trên: RS kinh điển (mắt cú / 4 thùy), RS nhiều nhân & Tế bào Hodgkin',
          time: '04:48 – 06:48',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_06.jpg',
          cropTop: 0,
          cropH: 184,
          imgY: 74,
          stageH: 344,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nửa trên của slide 4 góc: nhận diện tiêu chuẩn vàng RS kinh điển và biến thể 1 nhân (tế bào Hodgkin)'
          },
          annotations: [
            {
              id: '35-5a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 132, py: 89, rx: 28, ry: 25 }],
              note: {
                x: 8,
                y: 72,
                w: 150,
                badge: 'MT2',
                html: '<strong>RS kinh điển (trên trái):</strong> 30–50 µm, hạch nhân to đỏ có khoảng sáng quanh, màng nhân dày'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 104, toPy: 89, curve: -14 }]
            },
            {
              id: '35-5b',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 112, py: 148, r: 16 },
                { type: 'circle', px: 583, py: 63, r: 18 }
              ],
              note: {
                x: 8,
                y: 182,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biến thể 1 nhân (tế bào Hodgkin):</strong> tế bào lớn 1 nhân tròn, hạch nhân đỏ rất rõ'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 98, toPy: 154, curve: 14 }]
            },
            {
              id: '35-5c',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 354, py: 109, rx: 21, ry: 18 },
                { type: 'ellipse', px: 358, py: 142, rx: 19, ry: 16 }
              ],
              note: {
                x: 822,
                y: 88,
                w: 150,
                badge: 'MT2',
                html: '<strong>RS mắt cú &amp; nhiều nhân (trên phải):</strong> 2 thùy nhân đối xứng soi gương &amp; dạng nhiều thùy ngay dưới; kèm tế bào Hodgkin góc phải'
              },
              leaders: [
                { fromX: 822, fromY: 120, toPx: 583, toPy: 81, curve: -16 },
                { fromX: 822, fromY: 170, toPx: 375, toPy: 109, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5B · Hai góc dưới: Ái toan, Bẫy Mạch máu, RS nhiều nhân & Biến thể Xác ướp',
          time: '06:49 – 07:54',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_06.jpg',
          cropTop: 178,
          cropH: 182,
          imgY: 74,
          stageH: 344,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nửa dưới của slide 4 góc: tránh nhầm mạch máu cắt ngang với tế bào RS, nhận diện biến thể xác ướp'
          },
          annotations: [
            {
              id: '35-5d',
              mt: 'mt2',
              color: '#c2410c',
              shapes: [{ type: 'circle', px: 120, py: 210, r: 15 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bạch cầu đa nhân ái toan:</strong> bào tương hạt đỏ cam rất rõ trong góc dưới trái'
              },
              leaders: [{ fromX: 158, fromY: 96, toPx: 105, toPy: 210, curve: -16 }]
            },
            {
              id: '35-5e',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 88, py: 288, rx: 38, ry: 22, rot: -12 }],
              note: {
                x: 8,
                y: 172,
                w: 150,
                html: '<strong>Bẫy chẩn đoán — Mạch máu:</strong> bào tương không đồng nhất, màng nhân mỏng (tránh nhầm RS nhiều nhân)'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 52, toPy: 288, curve: 18 }]
            },
            {
              id: '35-5f',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 585, py: 217, r: 22 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>RS kinh điển nhiều nhân:</strong> nhân chia nhiều thùy rõ, hạch nhân đỏ nổi bật'
              },
              leaders: [{ fromX: 822, fromY: 108, toPx: 607, toPy: 217, curve: -16 }]
            },
            {
              id: '35-5g',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 359, py: 325, r: 15 },
                { type: 'circle', px: 512, py: 311, r: 16 }
              ],
              note: {
                x: 822,
                y: 178,
                w: 150,
                badge: 'MT2',
                html: '<strong>Biến thể dạng xác ướp:</strong> nhân thoái hóa cô đặc tím sẫm, co cụm lại'
              },
              leaders: [
                { fromX: 822, fromY: 208, toPx: 528, toPy: 311, curve: -16 },
                { fromX: 822, fromY: 232, toPx: 374, toPy: 325, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Nền viêm phản ứng (Limphô, Ái toan, Tương bào), Phân bào & Mạch máu',
          time: '07:55 – 08:50',
          src: 'Hinh_anh_Web/Bai_35/Bai35_Clean_07.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tổng hợp nền tế bào viêm phản ứng (limphô bào, tương bào, ái toan), phân bào & mạch máu tăng sinh dễ nhầm RS'
          },
          annotations: [
            {
              id: '35-6a',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 414, py: 51, r: 13 }],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT2',
                html: '<strong>Limphô bào nhỏ:</strong> nhân tròn nhỏ bắt màu kiềm đậm'
              },
              leaders: [{ fromX: 822, fromY: 98, toPx: 427, toPy: 51, curve: -16 }]
            },
            {
              id: '35-6b',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'circle', px: 374, py: 105, r: 16 }],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT2',
                html: '<strong>Phân bào bất thường</strong> nằm xen giữa nền tế bào viêm phản ứng'
              },
              leaders: [{ fromX: 822, fromY: 180, toPx: 390, toPy: 105, curve: 14 }]
            },
            {
              id: '35-6c',
              mt: 'clinical',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 205, py: 104, rx: 26, ry: 20, rot: -15 },
                { type: 'ellipse', px: 554, py: 82, rx: 26, ry: 20, rot: 15 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                html: '<strong>Mạch máu cắt ngang/xiên:</strong> tế bào nội mô xếp thành ống — tránh nhầm tế bào RS nhiều nhân'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 179, toPy: 104, curve: -14 }]
            },
            {
              id: '35-6d',
              mt: 'mt2',
              color: '#c2410c',
              shapes: [{ type: 'circle', px: 274, py: 216, r: 14 }],
              note: {
                x: 822,
                y: 256,
                w: 150,
                badge: 'MT2',
                html: '<strong>Bạch cầu đa nhân ái toan:</strong> hạt bào tương đỏ cam đặc trưng'
              },
              leaders: [{ fromX: 822, fromY: 282, toPx: 288, toPy: 216, curve: 18 }]
            },
            {
              id: '35-6e',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 130, py: 263, r: 14 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tương bào (plasma cell):</strong> nhân lệch một bên hình bánh xe, có quầng sáng quanh nhân'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 116, toPy: 263, curve: 14 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Limphôm Hodgkin kinh điển của hạch (07:55)',
    items: [
      {
        color: '#881337',
        html: '<strong style="color:#881337">1. Cấu trúc hạch bị xóa:</strong> mất nang limphô &amp; xoang bạch huyết, vỏ bao hạch chỗ còn chỗ mất, thay thế bằng dân số tế bào đa dạng.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Tế bào Reed-Sternberg kinh điển (bắt buộc):</strong> 30–50 µm, ≥ 2 thùy nhân (điển hình 2 thùy đối xứng như <strong>mắt cú</strong> hoặc nhiều thùy), hạch nhân to đỏ có khoảng sáng quanh, màng nhân dày; kèm biến thể 1 nhân (<strong>tế bào Hodgkin</strong>) &amp; <strong>dạng xác ướp</strong>.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Nền tế bào viêm phản ứng (90%):</strong> limphô bào nhỏ, tương bào, bạch cầu đa nhân ái toan (hạt đỏ cam); phân biệt kỹ với mạch máu cắt ngang.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Hiện tượng xơ hóa:</strong> các dải sợi collagen màu hồng chia cắt nhu mô hạch thành nhiều nốt.'
      }
    ]
  }
};
