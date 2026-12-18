// Bài 32: Hạch tăng sản hỗn hợp nang và cận vỏ — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '32',
  title: 'Hạch tăng sản hỗn hợp nang và cận vỏ',
  subtitle: 'Tổn thương hạch lành tính bảo tồn nguyên vẹn cấu trúc',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Hạch to lành tính (&lt; 1,5 cm, mềm dẹt, di động, không đau) do viêm phản ứng với kích thích kháng nguyên. Cấu trúc hạch <strong>được bảo tồn nguyên vẹn</strong> (các vùng tăng sản nở rộng chèn ép vùng khác chứ không phá vỡ/xóa cấu trúc). Trong tiêu bản này, tăng sản nang chiếm ưu thế kết hợp tăng sản cận vỏ.',

  objectives: [
    { key: 'mt1', label: 'MT1 Cấu trúc hạch còn nguyên', color: '#1d4ed8', text: 'Cấu trúc hạch còn nguyên vẹn: vùng vỏ, vùng cận vỏ, vùng tủy và các xoang bạch huyết.' },
    { key: 'mt2', label: 'MT2 Tăng sản nang', color: '#7e22ce', text: 'Tăng sản nang: vùng vỏ có các nang limphô tăng sản, xếp thành nhiều lớp, kích thước không đều; trung tâm mầm giãn rộng với sự đa dạng tế bào.' },
    { key: 'mt3', label: 'MT3 Tăng sản cận vỏ', color: '#0f766e', text: 'Tăng sản vùng cận vỏ: vùng cận vỏ giãn rộng, có nhiều limphô bào, nguyên bào T và tĩnh mạch sau mao mạch tăng sản.' }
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
          title: 'Hình 1 · Lâm sàng hạch tăng sản phản ứng vùng sau tai',
          time: '01:14',
          src: 'Hinh_anh_Giai_phau_benh/02_Anh_dau_hieu_lam_sang/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhDauHieu_01_VungHam_HachTangSanHonHop.jpg',
          imgY: 66,
          stageH: 465,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: hạch vùng sau tai tăng sản phản ứng (thường đi kèm nhiễm trùng vùng tai mũi họng)'
          },
          annotations: [
            {
              id: '32-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 356, py: 220, rx: 32, ry: 26 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                html: '<strong>Hạch sau tai tăng sản:</strong> kích thước &lt; 1,5 cm, mềm dẹt hoặc hơi chắc, di động tốt'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 388, toPy: 220, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh hạch tăng sản ở độ phóng đại nhỏ nhất',
          time: '02:01 – 02:32',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hạch hình bầu dục, vỏ bao rõ; vùng vỏ & cận vỏ nở rộng nhưng vẫn tôn trọng cấu trúc bình thường của hạch'
          },
          annotations: [
            {
              id: '32-2a',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 312, py: 86, rx: 30, ry: 24 },
                { type: 'ellipse', px: 254, py: 164, rx: 28, ry: 26 }
              ],
              note: {
                x: 8,
                y: 112,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các nang limphô tăng sản</strong> ở vùng vỏ: xếp nhiều lớp, kích thước không đều, trung tâm mầm sáng màu'
              },
              leaders: [
                { fromX: 158, fromY: 145, toPx: 282, toPy: 86, curve: -20 },
                { fromX: 158, fromY: 165, toPx: 226, toPy: 164, curve: 14 }
              ]
            },
            {
              id: '32-2b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 562, py: 166, rx: 22, ry: 32 }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT1',
                html: '<strong>Xoang bạch huyết</strong> màu hồng dưới vỏ bao (bên phải), phân biệt với mô limphô màu tím'
              },
              leaders: [{ fromX: 822, fromY: 180, toPx: 584, toPy: 166, curve: -16 }]
            },
            {
              id: '32-2c',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 348, py: 210, rx: 38, ry: 32 }],
              note: {
                x: 245,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Vùng cận vỏ tăng sản</strong> đẩy các nang limphô ra xa (hơi sáng màu hơn do nhiều nguyên bào T &amp; tĩnh mạch sau mao mạch)'
              },
              leaders: [{ fromX: 430, fromY: 452, toPx: 348, toPy: 242, curve: -18 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Tăng sản nang limphô, Trung tâm mầm & Vùng cận vỏ',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (02:33 – 04:18)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng vỏ: Nang limphô tăng sản xếp nhiều lớp & Vùng cận vỏ giãn rộng',
          time: '02:33 – 03:34',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhViThe_02.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nang limphô tăng sản gồm viền limphô bào nhỏ tím đậm bao quanh trung tâm mầm giãn rộng sáng màu (hình ảnh bầu trời đầy sao)'
          },
          annotations: [
            {
              id: '32-3a',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 175, py: 194, rx: 36, ry: 32 },
                { type: 'ellipse', px: 62, py: 268, rx: 42, ry: 38 }
              ],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Trung tâm mầm giãn rộng:</strong> có nhiều hốc sáng như <em>ngôi sao trên bầu trời</em> (đại thực bào ăn thể bắt màu)'
              },
              leaders: [
                { fromX: 158, fromY: 215, toPx: 139, toPy: 194, curve: -16 },
                { fromX: 158, fromY: 240, toPx: 104, toPy: 268, curve: 18 }
              ]
            },
            {
              id: '32-3b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 246, py: 268, rx: 56, ry: 74, rot: -38 }],
              note: {
                x: 245,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Vùng cận vỏ tăng sản</strong> (vòng tròn đen): nền tím limphô bào nhỏ xen đốm sáng của <strong>nguyên bào T</strong> tăng sản'
              },
              leaders: [{ fromX: 430, fromY: 452, toPx: 246, toPy: 342, curve: -18 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phóng đại lớn ranh giới Nang limphô tăng sản & Vùng cận vỏ',
          time: '03:35 – 04:18',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đối chiếu 3 vùng: Vùng cận vỏ tăng sản (trái) – Viền limphô bào nhỏ (giữa) – Trung tâm mầm đa dạng tế bào (phải)'
          },
          annotations: [
            {
              id: '32-4a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 82, py: 112, rx: 46, ry: 40 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vùng cận vỏ tăng sản</strong> nằm kế cận phía ngoài nang limphô (dấu * xanh nhạt)'
              },
              leaders: [{ fromX: 158, fromY: 155, toPx: 36, toPy: 112, curve: -20 }]
            },
            {
              id: '32-4b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 258, py: 158, rx: 24, ry: 48, rot: -20 }],
              note: {
                x: 225,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Viền limphô bào nhỏ</strong> màu tím đậm bao quanh trung tâm mầm (3 mũi tên xanh nhạt ở giữa)'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 258, toPy: 206, curve: -18 }]
            },
            {
              id: '32-4c',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 420, py: 175, rx: 44, ry: 48 }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT2',
                html: '<strong>Trung tâm mầm:</strong> đa dạng tế bào + nhiều <strong>đại thực bào ăn thể bắt màu</strong> (hốc sáng)'
              },
              leaders: [{ fromX: 822, fromY: 195, toPx: 464, toPy: 175, curve: -18 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chi tiết tế bào Trung tâm mầm & Vùng cận vỏ (Phóng đại lớn nhất)',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (04:19 – 05:38)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Trung tâm mầm: Nguyên tâm bào, Tâm bào & Viền limphô bào nhỏ',
          time: '04:19 – 04:50',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhViThe_04.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phân biệt các loại tế bào trong nang limphô tăng sản ở độ phóng đại lớn nhất:'
          },
          annotations: [
            {
              id: '32-5a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 60, py: 178, rx: 22, ry: 34 }],
              note: {
                x: 8,
                y: 155,
                w: 150,
                badge: 'MT2',
                html: '<strong>Viền limphô bào nhỏ</strong> (6–12 µm): nhân tròn tím đậm (2 mũi tên đen bên trái)'
              },
              leaders: [{ fromX: 158, fromY: 190, toPx: 38, toPy: 178, curve: -16 }]
            },
            {
              id: '32-5b',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 218, py: 162, r: 17 },
                { type: 'circle', px: 245, py: 226, r: 17 }
              ],
              note: {
                x: 822,
                y: 112,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nguyên tâm bào</strong> (~20 µm, lớn gấp 3× hồng cầu): nhân tròn, hạch nhân bám màng nhân (2 mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 822, fromY: 155, toPx: 235, toPy: 162, curve: -26 },
                { fromX: 822, fromY: 175, toPx: 262, toPy: 226, curve: 22 }
              ]
            },
            {
              id: '32-5c',
              mt: 'mt2',
              color: '#0284c7',
              shapes: [
                { type: 'circle', px: 342, py: 250, r: 16 },
                { type: 'circle', px: 418, py: 260, r: 16 }
              ],
              note: {
                x: 245,
                y: 458,
                w: 440,
                badge: 'MT2',
                html: '<strong>Tâm bào</strong> (12–20 µm): nhân có <strong>khía lõm</strong>, hạch nhân không rõ (2 mũi tên xanh nhạt)'
              },
              leaders: [
                { fromX: 400, fromY: 458, toPx: 342, toPy: 266, curve: -18 },
                { fromX: 500, fromY: 458, toPx: 418, toPy: 276, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Vùng cận vỏ tăng sản: Nguyên bào T & Tĩnh mạch sau mao mạch',
          time: '04:51 – 05:38',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_32_Hach_tang_san_hon_hop_nang_va_can_vo/Bai32_AnhViThe_05.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phía ngoài các nang limphô (vùng cận vỏ): nhiều nguyên bào T tăng sản & tĩnh mạch sau mao mạch có nội mô cao'
          },
          annotations: [
            {
              id: '32-6a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 142, py: 108, r: 16 },
                { type: 'circle', px: 126, py: 276, r: 16 },
                { type: 'circle', px: 176, py: 322, r: 16 }
              ],
              note: {
                x: 8,
                y: 160,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nguyên bào T tăng sản:</strong> kích thước lớn, nhân sáng, <strong>hạch nhân to rõ nằm giữa nhân</strong> (mũi tên xanh nhạt)'
              },
              leaders: [
                { fromX: 158, fromY: 185, toPx: 126, toPy: 108, curve: -22 },
                { fromX: 158, fromY: 225, toPx: 110, toPy: 276, curve: 18 },
                { fromX: 158, fromY: 245, toPx: 160, toPy: 322, curve: 22 }
              ]
            },
            {
              id: '32-6b',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 264, py: 74, rx: 24, ry: 18 },
                { type: 'ellipse', px: 246, py: 174, rx: 26, ry: 22 },
                { type: 'ellipse', px: 410, py: 180, rx: 26, ry: 20 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Tĩnh mạch sau mao mạch tăng sản:</strong> tế bào nội mô cao, nhân to và sáng (mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 822, fromY: 175, toPx: 288, toPy: 74, curve: -32 },
                { fromX: 822, fromY: 195, toPx: 436, toPy: 180, curve: 16 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Hạch tăng sản hỗn hợp nang và cận vỏ (04:51)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Cấu trúc hạch còn nguyên vẹn:</strong> không bị phá vỡ/xóa bỏ; các vùng tăng sản chỉ nở rộng và chèn ép vùng kế cận.'
      },
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">2. Tăng sản nang (vùng vỏ):</strong> nang limphô nhiều lớp, kích thước không đều; trung tâm mầm giãn rộng, đa dạng tế bào (nguyên tâm bào, tâm bào, đại thực bào ăn thể bắt màu "bầu trời đầy sao").'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Tăng sản vùng cận vỏ:</strong> giãn rộng sáng màu hơn, chứa nhiều <strong>nguyên bào T</strong> (hạch nhân to giữa nhân) và <strong>tĩnh mạch sau mao mạch</strong> nội mô cao.'
      },
      {
        color: '#475569',
        html: '<strong style="color:#475569">4. Tính chất lành tính:</strong> phân biệt rõ với limphôm (xóa cấu trúc hạch, tăng sinh đơn dạng) — khi hết kích thích kháng nguyên, hạch có thể nhỏ lại bình thường.'
      }
    ]
  }
};
