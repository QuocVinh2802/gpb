// Bài 27: Sarcôm cơ vân — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '27',
  title: 'Sarcôm cơ vân',
  subtitle: 'U trung mô ác tính biệt hóa theo hướng cơ vân (Rhabdomyosarcoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Ít gặp ở người lớn nhưng là <strong>loại sarcôm thường gặp nhất ở trẻ em</strong> (~50% các sarcôm trẻ em). Hay gặp ở vùng <strong>đầu mặt cổ</strong>, <strong>đường niệu dục</strong> và <strong>các chi</strong>. Di căn đường máu đến phổi, tủy xương và có thể di căn đường bạch huyết đến hạch. Điều trị phối hợp phẫu thuật + hóa trị ± xạ trị.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào u & Nguyên bào cơ vân', color: '#881337', text: 'Các tế bào u hình tròn hoặc biệt hóa giống nguyên bào cơ vân, xếp thành ổ đặc, ngăn cách nhau bởi vách sợi mỏng.' },
    { key: 'mt2', label: 'MT2 Hoại tử u', color: '#b45309', text: 'Hoại tử u.' }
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
          title: 'Hình 1 · Đại thể bệnh phẩm sarcôm cơ vân',
          time: '00:41 – 00:59',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: kích thước trung bình 3–4 cm, mặt cắt trơn láng màu trắng xám giống thịt cá, có vùng xuất huyết và hóa bọc'
          },
          annotations: [
            {
              id: '27-1a',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 166, py: 158, rx: 138, ry: 128, dashed: true }],
              note: {
                x: 8,
                y: 115,
                w: 150,
                html: '<strong>Giới hạn khá rõ nhưng không có vỏ bao</strong> (thường gặp ở vùng đầu cổ, đường niệu dục; u ở chi giới hạn kém rõ hơn)'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 28, toPy: 158, curve: -12 }]
            },
            {
              id: '27-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 158, py: 72, rx: 26, ry: 18 },
                { type: 'ellipse', px: 232, py: 62, rx: 24, ry: 22 }
              ],
              note: {
                x: 822,
                y: 95,
                w: 150,
                html: '<strong>Mặt cắt trắng xám như thịt cá:</strong> trơn láng, kèm các vùng <strong>xuất huyết</strong> đỏ và <strong>hóa bọc</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 256, toPy: 62, curve: -18 },
                { fromX: 822, fromY: 158, toPx: 184, toPy: 72, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản vùng niệu dục ở độ phóng đại nhỏ nhất',
          time: '01:22 – 01:40',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_02.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Toàn cảnh: khối u vùng niệu dục giới hạn khá rõ nhưng không có vỏ bao, phía ngoài là dải mô sợi màu hồng'
          },
          annotations: [
            {
              id: '27-2a',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 275, py: 185, rx: 86, ry: 62, dashed: true }],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Toàn bộ mô u sarcôm cơ vân</strong> nằm phía trong dải mô sợi hồng, giới hạn khá rõ nhưng không có vỏ bao'
              },
              leaders: [{ fromX: 158, fromY: 185, toPx: 189, toPy: 185, curve: -12 }]
            },
            {
              id: '27-2b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 368, py: 316, rx: 48, ry: 16, rot: -18 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                html: '<strong>Dải mô sợi màu hồng</strong> bao phía ngoài khối u (chỉ là mô sợi xung quanh, không phải vỏ bao thật)'
              },
              leaders: [{ fromX: 822, fromY: 300, toPx: 414, toPy: 308, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Hai dạng tế bào u, Ổ đặc ngăn bởi vách sợi mỏng & Hoại tử u',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (01:41 – 02:26)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Hai quần thể tế bào u & Vùng hoại tử u',
          time: '01:41 – 02:07',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_03.jpg',
          imgY: 76,
          stageH: 500,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: xuất hiện đồng thời tế bào u tròn nhạt màu, nguyên bào cơ vân ái toan đậm & vùng hoại tử'
          },
          annotations: [
            {
              id: '27-3a',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 18, py: 68, rx: 14, ry: 44, rot: 14 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                html: '<strong>Dải mô sợi bao quanh</strong> ở rìa trên trái khối u (không phải vỏ bao u)'
              },
              leaders: [{ fromX: 158, fromY: 105, toPx: 32, toPy: 68, curve: -14 }]
            },
            {
              id: '27-3b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 236, py: 48, rx: 86, ry: 38 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng hoại tử u</strong> bắt màu hồng nhạt ở phần trên quang trường'
              },
              leaders: [{ fromX: 822, fromY: 105, toPx: 322, toPy: 48, curve: -16 }]
            },
            {
              id: '27-3c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 286, py: 226, r: 18 },
                { type: 'circle', px: 330, py: 307, r: 18 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình tròn:</strong> ít bào tương nhạt màu, nhân đậm màu, méo mó'
              },
              leaders: [
                { fromX: 158, fromY: 268, toPx: 268, toPy: 226, curve: -14 },
                { fromX: 158, fromY: 292, toPx: 312, toPy: 307, curve: 14 }
              ]
            },
            {
              id: '27-3d',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 494, py: 196, r: 16 },
                { type: 'circle', px: 452, py: 222, r: 16 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào giống nguyên bào cơ vân:</strong> nhiều bào tương ái toan đậm, nhân đậm lệch về một phía'
              },
              leaders: [
                { fromX: 822, fromY: 262, toPx: 510, toPy: 196, curve: -14 },
                { fromX: 822, fromY: 285, toPx: 468, toPy: 222, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Ổ đặc tế bào u & Vách sợi mỏng nâng đỡ',
          time: '02:08 – 02:26',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_04.jpg',
          imgY: 78,
          stageH: 520,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Kiến trúc ổ đặc: các vách sợi mỏng chia mô u thành từng ổ đặc, tế bào u đính trực tiếp dọc trên các vách sợi'
          },
          annotations: [
            {
              id: '27-4a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 101, py: 78, r: 18 },
                { type: 'circle', px: 273, py: 72, r: 18 }
              ],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nguyên bào cơ vân ác tính:</strong> nhiều bào tương màu đỏ đậm, nhân lệch về một phía'
              },
              leaders: [
                { fromX: 158, fromY: 112, toPx: 83, toPy: 78, curve: -14 },
                { fromX: 158, fromY: 132, toPx: 255, toPy: 72, curve: -18 }
              ]
            },
            {
              id: '27-4b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 280, py: 212, rx: 18, ry: 14 },
                { type: 'ellipse', px: 338, py: 214, rx: 22, ry: 12, rot: 25 },
                { type: 'circle', px: 290, py: 244, r: 16 }
              ],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vách sợi mỏng</strong> ngăn cách các ổ tế bào u và <strong>các tế bào u đính dọc trên vách sợi</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 262, toPx: 262, toPy: 212, curve: -14 },
                { fromX: 158, fromY: 282, toPx: 274, toPy: 244, curve: 12 }
              ]
            },
            {
              id: '27-4c',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 438, py: 222, r: 16 },
                { type: 'circle', px: 539, py: 272, r: 16 }
              ],
              note: {
                x: 822,
                y: 225,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình tròn</strong> bào tương nhạt màu xếp thành ổ đặc giữa các vách sợi mỏng'
              },
              leaders: [
                { fromX: 822, fromY: 262, toPx: 454, toPy: 222, curve: -14 },
                { fromX: 822, fromY: 285, toPx: 555, toPy: 272, curve: 12 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Nguyên bào cơ vân & Vân ngang đặc trưng ở độ phóng đại lớn nhất',
      subHeading: 'Mục tiêu 1 · (02:27 – 03:21)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Chọn quang trường giàu nguyên bào cơ vân bào tương đỏ',
          time: '02:27 – 02:46',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_05.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tìm quang trường tập trung nhiều tế bào biệt hóa giống nguyên bào cơ vân màu đỏ để phóng đại lớn nhất tìm vân ngang'
          },
          annotations: [
            {
              id: '27-5a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 208, py: 124, rx: 20, ry: 14 },
                { type: 'ellipse', px: 226, py: 281, rx: 20, ry: 14 },
                { type: 'ellipse', px: 536, py: 58, rx: 20, ry: 14 }
              ],
              note: {
                x: 822,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nguyên bào cơ vân</strong> bào tương đỏ đậm — ưu tiên chọn vùng giàu các tế bào này để phóng đại lớn tìm vân ngang'
              },
              leaders: [
                { fromX: 822, fromY: 132, toPx: 556, toPy: 58, curve: -18 },
                { fromX: 822, fromY: 158, toPx: 228, toPy: 124, curve: -16 }
              ]
            },
            {
              id: '27-5b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 116, py: 179, r: 16 },
                { type: 'circle', px: 394, py: 297, r: 16 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: 'Xen kẽ nhiều <strong>tế bào u hình tròn</strong> có bào tương nhạt màu'
              },
              leaders: [
                { fromX: 158, fromY: 198, toPx: 100, toPy: 179, curve: -10 },
                { fromX: 158, fromY: 222, toPx: 378, toPy: 297, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Vân ngang trong bào tương nguyên bào cơ vân (×40)',
          time: '02:47 – 03:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_27/Bai27_Clean_06.jpg',
          imgY: 78,
          stageH: 500,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: nguyên bào cơ vân kéo dài hình thoi có các vân ngang trong bào tương — dấu hiệu chẩn đoán đặc trưng'
          },
          annotations: [
            {
              id: '27-6a',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 302, py: 168, rx: 18, ry: 28, rot: 12 }],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vân ngang rõ trong bào tương</strong> của nguyên bào cơ vân kéo dài hình thoi (đặc trưng cho biệt hóa cơ vân)'
              },
              leaders: [{ fromX: 158, fromY: 182, toPx: 284, toPy: 168, curve: -14 }]
            },
            {
              id: '27-6b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 566, py: 159, r: 18 },
                { type: 'circle', px: 322, py: 301, r: 18 }
              ],
              note: {
                x: 822,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình tròn</strong> bào tương nhạt màu, nhân dị dạng méo mó'
              },
              leaders: [
                { fromX: 822, fromY: 142, toPx: 584, toPy: 159, curve: -10 },
                { fromX: 822, fromY: 170, toPx: 340, toPy: 301, curve: 18 }
              ]
            },
            {
              id: '27-6c',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 494, py: 314, rx: 18, ry: 22, rot: 22 }],
              note: {
                x: 822,
                y: 265,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nguyên bào cơ vân góc dưới phải</strong> cũng có vân ngang trong bào tương nhưng mờ hơn'
              },
              leaders: [{ fromX: 822, fromY: 305, toPx: 512, toPy: 314, curve: 12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Sarcôm cơ vân (02:47 – 03:21)',
    items: [
      {
        color: '#881337',
        html: '<strong style="color:#881337">1. Hai quần thể tế bào u trong ổ đặc:</strong> tế bào u tròn nhạt màu (nhân đậm méo mó) xen kẽ <strong>nguyên bào cơ vân</strong> bào tương đỏ đậm, nhân lệch một phía, xếp thành ổ đặc đính trên <strong>vách sợi mỏng</strong>.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Vân ngang đặc trưng:</strong> ở độ phóng đại lớn nhất, nguyên bào cơ vân kéo dài hình thoi có <strong>các vân ngang trong bào tương</strong>.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">3. Hoại tử u:</strong> các vùng mô u hoại tử bắt màu hồng nhạt.'
      }
    ]
  }
};
