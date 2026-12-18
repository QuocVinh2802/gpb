// Bài 33: Hạch tăng sản xoang — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '33',
  title: 'Hạch tăng sản xoang',
  subtitle: 'Sinus histiocytosis — Giãn rộng xoang bạch huyết chứa đầy mô bào',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Tăng số lượng tế bào trong xoang hạch, đặc biệt là <strong>mô bào</strong>, làm xoang bạch huyết giãn rộng và chèn ép mô limphô xung quanh. Không đặc hiệu nguyên nhân; thường gặp ở hạch dẫn lưu ổ ung thư (như hạch nách trong ung thư vú, hạch mạc treo trong ung thư đại tràng).',

  objectives: [
    { key: 'mt1', label: 'MT1 Xoang giãn rộng & Mô bào', color: '#0284c7', text: 'Các xoang bạch huyết giãn rộng, chứa đầy mô bào tăng sản.' }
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
          title: 'Hình 1 · Toàn cảnh hạch tăng sản xoang ở độ phóng đại nhỏ nhất',
          time: '00:40 – 01:45',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_33_Hach_tang_san_xoang/Bai33_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Hạch bầu dục bọc trong vỏ bao sợi mỏng & mô mỡ quanh hạch; các xoang màu hồng giãn rộng chèn ép mô limphô tím'
          },
          annotations: [
            {
              id: '33-1a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 356, py: 90, rx: 46, ry: 24 },
                { type: 'ellipse', px: 452, py: 185, rx: 42, ry: 28 }
              ],
              note: {
                x: 822,
                y: 92,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các xoang bạch huyết giãn rộng</strong> màu hồng chạy len lỏi giữa các dải mô limphô màu tím'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 402, toPy: 90, curve: -20 },
                { fromX: 822, fromY: 152, toPx: 494, toPy: 185, curve: 14 }
              ]
            },
            {
              id: '33-1b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 345, py: 175, rx: 40, ry: 26 }],
              note: {
                x: 8,
                y: 135,
                w: 150,
                html: '<strong>Vùng rốn hạch:</strong> mô mỡ &amp; mạch máu thọc vào giữa mô hạch (vòng tròn đen)'
              },
              leaders: [{ fromX: 158, fromY: 172, toPx: 305, toPy: 175, curve: -18 }]
            },
            {
              id: '33-1c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 548, py: 258, rx: 72, ry: 72 }],
              note: {
                x: 822,
                y: 268,
                w: 150,
                html: '<strong>Tế bào mỡ trưởng thành</strong> xâm nhập mô hạch (hiện tượng lão hóa bình thường, không phải ứ đọng mỡ)'
              },
              leaders: [{ fromX: 822, fromY: 308, toPx: 620, toPy: 258, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Nửa dưới phải của hạch: Mô limphô bị chèn ép & Xoang giãn rộng',
          time: '01:46 – 02:02',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_33_Hach_tang_san_xoang/Bai33_AnhViThe_02.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mô limphô vùng vỏ & cận vỏ bị chèn ép thành những dải màu tím nằm xen giữa các xoang bạch huyết giãn rộng màu hồng'
          },
          annotations: [
            {
              id: '33-2a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 60, py: 130, rx: 28, ry: 22 },
                { type: 'ellipse', px: 258, py: 194, rx: 30, ry: 22 }
              ],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Xoang bạch huyết giãn rộng</strong> màu hồng (dấu * xanh nhạt)'
              },
              leaders: [{ fromX: 158, fromY: 142, toPx: 88, toPy: 130, curve: -16 }]
            },
            {
              id: '33-2b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 105, py: 172, rx: 24, ry: 18 },
                { type: 'ellipse', px: 198, py: 224, rx: 26, ry: 18 },
                { type: 'ellipse', px: 188, py: 294, rx: 24, ry: 18 }
              ],
              note: {
                x: 205,
                y: 452,
                w: 440,
                html: '<strong>Dải mô limphô vùng vỏ &amp; cận vỏ bị chèn ép</strong> thành các dải tím xen giữa các xoang'
              },
              leaders: [{ fromX: 350, fromY: 452, toPx: 188, toPy: 312, curve: -18 }]
            },
            {
              id: '33-2c',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 452, py: 136, rx: 56, ry: 66, rot: 25 }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                html: '<strong>Các mạch máu ra vào vùng rốn hạch</strong> (vòng tròn đen)'
              },
              leaders: [{ fromX: 822, fromY: 170, toPx: 508, toPy: 136, curve: -16 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xoang bạch huyết giãn rộng & Mô bào tăng sản trong xoang',
      subHeading: 'Mục tiêu 1 · (02:03 – 02:50)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Các xoang giãn rất rộng thông nối nhau & Vách sợi',
          time: '02:03 – 02:26',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_33_Hach_tang_san_xoang/Bai33_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Xoang có màu hồng do ứ đầy mô bào; mô limphô bị ép thành dải và thấy vách sợi từ vỏ bao đi vào'
          },
          annotations: [
            {
              id: '33-3a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 345, py: 90, rx: 46, ry: 28 },
                { type: 'ellipse', px: 482, py: 252, rx: 44, ry: 30 }
              ],
              note: {
                x: 822,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Xoang bạch huyết giãn rộng thông nối nhau</strong> màu hồng do chứa đầy mô bào (dấu *)'
              },
              leaders: [
                { fromX: 822, fromY: 152, toPx: 391, toPy: 90, curve: -22 },
                { fromX: 822, fromY: 172, toPx: 526, toPy: 252, curve: 18 }
              ]
            },
            {
              id: '33-3b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 165, py: 220, rx: 48, ry: 32 },
                { type: 'ellipse', px: 505, py: 138, rx: 32, ry: 40 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                html: '<strong>Mô limphô bị chèn ép</strong> thành các dải màu tím nằm xen với xoang bạch huyết'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 117, toPy: 220, curve: 14 }]
            },
            {
              id: '33-3c',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 96, py: 310, rx: 52, ry: 16, rot: 22 }],
              note: {
                x: 205,
                y: 452,
                w: 410,
                html: '<strong>Dải mô sợi màu hồng</strong> — phần vách sợi xuất phát từ vỏ bao hạch đi vào nhu mô hạch'
              },
              leaders: [{ fromX: 340, fromY: 452, toPx: 96, toPy: 326, curve: -22 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Độ phóng đại lớn nhất: Mô bào tăng sản lấp đầy xoang bạch huyết',
          time: '02:27 – 02:50',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_33_Hach_tang_san_xoang/Bai33_AnhViThe_04.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Xoang bạch huyết giãn rộng chứa đầy mô bào tăng sản (màu hồng sáng) xen giữa các dải mô limphô sậm màu:'
          },
          annotations: [
            {
              id: '33-4a',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 472, py: 104, rx: 34, ry: 24 },
                { type: 'ellipse', px: 382, py: 242, rx: 34, ry: 24 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô bào tăng sản trong xoang:</strong> nhân tròn/bầu dục, có 1 hạch nhân nhỏ, bào tương nhiều màu hồng, <strong>giới hạn tế bào không rõ</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 185, toPx: 506, toPy: 104, curve: -22 },
                { fromX: 822, fromY: 205, toPx: 416, toPy: 242, curve: 18 }
              ]
            },
            {
              id: '33-4b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 132, py: 78, rx: 56, ry: 34 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Dải mô limphô vùng vỏ / cận vỏ</strong> (limphô bào nhỏ nhân tím đậm) bị xoang giãn rộng chèn ép'
              },
              leaders: [{ fromX: 158, fromY: 158, toPx: 132, toPy: 112, curve: -18 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Hạch tăng sản xoang (02:27)',
    items: [
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">1. Xoang bạch huyết giãn rộng:</strong> chứa đầy các <strong>mô bào tăng sản</strong> tạo thành các dải/khoang màu hồng thông nối nhau.'
      },
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">2. Hình thái mô bào:</strong> nhân tròn hoặc bầu dục, có 1 hạch nhân nhỏ, bào tương nhiều màu hồng, giới hạn giữa các tế bào không rõ.'
      },
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">3. Mô limphô xung quanh:</strong> các vùng vỏ, cận vỏ, vùng tủy bị chèn ép thành những dải màu tím nhưng vẫn còn hiện diện.'
      },
      {
        color: '#475569',
        html: '<strong style="color:#475569">4. Ý nghĩa lâm sàng:</strong> thường gặp ở hạch dẫn lưu vùng có khối u ác tính (hạch nách / ung thư vú, hạch mạc treo / ung thư đại tràng).'
      }
    ]
  }
};
