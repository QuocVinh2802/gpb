// Bài 35: Limphôm Hodgkin của hạch — Dữ liệu khoanh mục tiêu & ghi chú vi thể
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
          time: '01:30',
          src: 'Hinh_anh_Giai_phau_benh/03_Anh_dai_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhDaiThe_01_Hach_LimphomHodgkin.jpg',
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
                { type: 'ellipse', px: 256, py: 120, rx: 32, ry: 26 },
                { type: 'ellipse', px: 152, py: 211, rx: 32, ry: 28 },
                { type: 'ellipse', px: 318, py: 212, rx: 32, ry: 28 }
              ],
              note: {
                x: 8,
                y: 135,
                w: 150,
                html: '<strong>Dạng nốt trên mặt cắt:</strong> các dải xơ trắng chia cắt nhu mô hạch thành nhiều nốt'
              },
              leaders: [{ fromX: 158, fromY: 185, toPx: 120, toPy: 211, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh mô học: Xóa cấu trúc hạch & Xơ hóa chia nốt',
          time: '03:16 – 03:52',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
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
                html: '<strong>Cấu trúc hạch bị xóa hoàn toàn</strong> (dấu * xanh nhạt): thay bằng mô u đa dạng tế bào'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 489, toPy: 87, curve: -20 },
                { fromX: 822, fromY: 152, toPx: 443, toPy: 194, curve: 14 }
              ]
            },
            {
              id: '35-2b',
              mt: 'mt3',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 358, py: 128, rx: 22, ry: 24 },
                { type: 'ellipse', px: 232, py: 138, rx: 24, ry: 18 },
                { type: 'ellipse', px: 282, py: 232, rx: 24, ry: 24 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Các dải mô xơ</strong> chia cắt nhu mô hạch thành nhiều nốt (vỏ bao hạch chỗ có chỗ không)'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 282, toPy: 256, curve: -18 }]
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
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhViThe_02.jpg',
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
                { type: 'ellipse', px: 222, py: 120, rx: 48, ry: 18, rot: -45 },
                { type: 'ellipse', px: 96, py: 262, rx: 48, ry: 18, rot: -45 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Dải xơ hóa giàu collagen</strong> màu hồng đậm chạy chéo chia cắt nhu mô thành các nốt'
              },
              leaders: [
                { fromX: 158, fromY: 175, toPx: 186, toPy: 120, curve: -18 },
                { fromX: 158, fromY: 205, toPx: 72, toPy: 262, curve: 18 }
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
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhViThe_04.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trong vòng tròn phóng to thấy rõ tế bào Reed-Sternberg 2 nhân nằm giữa nền limphô bào & bạch cầu đa nhân ái toan'
          },
          annotations: [
            {
              id: '35-4a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'circle', px: 514, py: 222, r: 20 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào Reed-Sternberg</strong> nhân hai thùy (thường gọi 2 nhân — mũi tên xanh nhạt)'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 534, toPy: 222, curve: 14 }]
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
                html: '<strong>Bạch cầu đa nhân ái toan:</strong> bào tương có hạt màu đỏ cam (mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 158, fromY: 172, toPx: 303, toPy: 174, curve: -18 }]
            },
            {
              id: '35-4c',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 384, py: 268, r: 14 }],
              note: {
                x: 245,
                y: 452,
                w: 390,
                badge: 'MT2',
                html: '<strong>Limphô bào nhỏ</strong> nhân tròn tím đậm (mũi tên xanh dương)'
              },
              leaders: [{ fromX: 430, fromY: 452, toPx: 384, toPy: 282, curve: -16 }]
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
          id: 'fig-5',
          title: 'Hình 5 · Slide ghép 4 ảnh: RS kinh điển (mắt cú / nhiều nhân), Hodgkin, Xác ướp & Bẫy chẩn đoán',
          time: '04:48 – 07:54',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhViThe_05.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'So sánh 4 góc ở độ phóng đại lớn nhất — nhận diện chuẩn các dạng Reed-Sternberg và tránh nhầm mạch máu:'
          },
          annotations: [
            {
              id: '35-5a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 130, py: 88, rx: 28, ry: 26 },
                { type: 'circle', px: 112, py: 152, r: 16 }
              ],
              note: {
                x: 8,
                y: 88,
                w: 150,
                badge: 'MT2',
                html: '<strong>Trên trái:</strong> <strong>RS kinh điển</strong> (30–50 µm, hạch nhân to đỏ có khoảng sáng quanh, màng nhân dày) &amp; <strong>tế bào Hodgkin</strong> 1 nhân bên dưới'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 102, toPy: 88, curve: -16 }]
            },
            {
              id: '35-5b',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 352, py: 86, rx: 24, ry: 22 },
                { type: 'ellipse', px: 360, py: 126, rx: 20, ry: 18 },
                { type: 'circle', px: 588, py: 66, r: 18 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT2',
                html: '<strong>Trên phải:</strong> <strong>RS kinh điển điển hình (mắt cú)</strong>, RS nhiều nhân bên dưới &amp; tế bào Hodgkin (phải)'
              },
              leaders: [{ fromX: 822, fromY: 112, toPx: 606, toPy: 66, curve: -18 }]
            },
            {
              id: '35-5c',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 86, py: 286, rx: 34, ry: 24 },
                { type: 'circle', px: 165, py: 246, r: 17 }
              ],
              note: {
                x: 8,
                y: 285,
                w: 150,
                html: '<strong>Dưới trái (bẫy):</strong> <strong>Mạch máu cắt ngang</strong> (bào tương không đồng nhất, màng nhân mỏng — tránh nhầm RS!) &amp; bạch cầu ái toan phía trên'
              },
              leaders: [{ fromX: 158, fromY: 325, toPx: 52, toPy: 286, curve: 18 }]
            },
            {
              id: '35-5d',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 586, py: 218, r: 20 },
                { type: 'circle', px: 364, py: 322, r: 15 },
                { type: 'circle', px: 512, py: 306, r: 16 }
              ],
              note: {
                x: 822,
                y: 255,
                w: 150,
                badge: 'MT2',
                html: '<strong>Dưới phải:</strong> <strong>RS kinh điển nhiều nhân</strong> (4 thùy, mũi tên cyan) &amp; <strong>biến thể xác ướp</strong> thoái hóa (2 mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 822, fromY: 295, toPx: 606, toPy: 218, curve: -20 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Thành phần viêm phản ứng, Phân bào & Phân biệt Mạch máu',
          time: '07:55 – 08:36',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_35_Limphom_Hodgkin_cua_hach/Bai35_AnhViThe_06.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nền viêm phản ứng (limphô bào, tương bào, bạch cầu ái toan), phân bào bất thường & các mạch máu dễ nhầm với RS'
          },
          annotations: [
            {
              id: '35-6a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 204, py: 108, rx: 26, ry: 22 },
                { type: 'ellipse', px: 538, py: 76, rx: 24, ry: 20 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Mạch máu cắt ngang</strong> (mũi tên cyan): cần phân biệt với tế bào RS kinh điển nhiều nhân'
              },
              leaders: [{ fromX: 158, fromY: 155, toPx: 178, toPy: 108, curve: -18 }]
            },
            {
              id: '35-6b',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'circle', px: 375, py: 92, r: 16 }],
              note: {
                x: 822,
                y: 125,
                w: 150,
                badge: 'MT2',
                html: '<strong>Phân bào bất thường</strong> nằm giữa nền tế bào viêm (limphô bào, tương bào, ái toan)'
              },
              leaders: [{ fromX: 822, fromY: 158, toPx: 391, toPy: 92, curve: -22 }]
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
        html: '<strong style="color:#881337">1. Cấu trúc hạch bị xóa:</strong> thay thế bằng dân số tế bào đa dạng.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Tế bào Reed-Sternberg kinh điển (bắt buộc):</strong> 30–50 µm, ≥ 2 thùy nhân (điển hình 2 thùy đối xứng như <strong>mắt cú</strong>), hạch nhân to đỏ có khoảng sáng quanh, màng nhân dày; kèm biến thể 1 nhân (<strong>tế bào Hodgkin</strong>) &amp; <strong>dạng xác ướp</strong>.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Nền tế bào viêm phản ứng (90%):</strong> limphô bào, tương bào, bạch cầu đa nhân ái toan (hạt đỏ cam).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Hiện tượng xơ hóa:</strong> các dải sợi collagen màu hồng chia cắt nhu mô hạch thành nhiều nốt.'
      }
    ]
  }
};
