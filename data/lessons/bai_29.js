// Bài 29: Sarcôm cơ trơn di căn gan — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ 7 pha từ video
window.LESSON_DATA = {
  id: '29',
  title: 'Sarcôm cơ trơn di căn gan',
  subtitle: 'U trung mô ác tính biệt hóa cơ trơn di căn thứ phát đến gan (Metastatic Leiomyosarcoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Sarcôm cơ trơn là u ác tính nguồn gốc trung mô, biệt hóa theo hướng cơ trơn; có thể gặp ở phần mềm, phúc mạc, tử cung, đường tiêu hóa, tĩnh mạch chủ dưới; hay gặp ở <strong>tuổi trung niên và người cao tuổi</strong>. Nguy cơ diễn tiến di căn lên đến <strong>40%</strong>; khi đã di căn tiên lượng rất xấu (sống thêm ~10–30 tháng). Hai vị trí di căn thường gặp nhất là <strong>gan và phổi</strong>.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào u cơ trơn ác tính', color: '#7e22ce', text: 'Các đám tế bào u cơ trơn ác tính, nhân dị dạng, có khuynh hướng tạo bó.' },
    { key: 'mt2', label: 'MT2 Mô gan bình thường', color: '#0f766e', text: 'Mô gan bình thường.' }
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
          title: 'Hình 1 · Đại thể sarcôm cơ trơn di căn gan (Hình A & B)',
          time: '00:57 – 01:21',
          src: 'Hinh_anh_Web/Bai_29/Bai29_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: có thể di căn đơn ổ hoặc đa ổ trong mô gan, kích thước từ 2 cm đến rất lớn 25 cm'
          },
          annotations: [
            {
              id: '29-1a',
              mt: 'clinical',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 162, py: 109, rx: 46, ry: 42 },
                { type: 'ellipse', px: 214, py: 257, rx: 56, ry: 46 }
              ],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>Hình A (bề mặt):</strong> khối u di căn gan tạo thành <strong>nhiều thùy</strong> gồ lên trên nền nhu mô gan'
              },
              leaders: [
                { fromX: 158, fromY: 152, toPx: 116, toPy: 109, curve: -12 },
                { fromX: 158, fromY: 185, toPx: 158, toPy: 257, curve: 18 }
              ]
            },
            {
              id: '29-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 452, py: 172, rx: 74, ry: 66 }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                html: '<strong>Hình B (mặt cắt):</strong> u màu xám nhạt, mật độ không đồng nhất, nhiều chỗ <strong>xuất huyết và hoại tử</strong>'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 526, toPy: 172, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất (2 mảnh mô)',
          time: '01:39 – 02:14',
          src: 'Hinh_anh_Web/Bai_29/Bai29_Clean_02.jpg',
          imgY: 74,
          stageH: 486,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trên cả mảnh lớn và mảnh nhỏ (đứt rời) đều hiện diện song song mô gan lành màu hồng và ổ mô u di căn màu tím'
          },
          annotations: [
            {
              id: '29-2a',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 256, py: 143, rx: 56, ry: 48 },
                { type: 'ellipse', px: 254, py: 314, rx: 22, ry: 22 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mô gan bình thường màu hồng:</strong> rải rác các mạch máu (bộ ba khoảng cửa hoặc tĩnh mạch trung tâm tiểu thùy)'
              },
              leaders: [
                { fromX: 158, fromY: 152, toPx: 200, toPy: 143, curve: -10 },
                { fromX: 158, fromY: 185, toPx: 232, toPy: 314, curve: 22 }
              ]
            },
            {
              id: '29-2b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 434, py: 195, rx: 76, ry: 58 },
                { type: 'ellipse', px: 196, py: 296, rx: 42, ry: 34 }
              ],
              note: {
                x: 822,
                y: 160,
                w: 150,
                badge: 'MT1',
                html: '<strong>Phần mô u di căn màu tím</strong> do mật độ tế bào rất cao, nhân tế bào u dị dạng và tăng sắc'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 510, toPy: 195, curve: -12 },
                { fromX: 822, fromY: 225, toPx: 238, toPy: 296, curve: 24 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Vùng tiếp giáp mô gan bình thường & Ổ di căn sarcôm cơ trơn',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:15 – 02:44)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Ranh giới tiếp giáp giữa mô gan lành (trái) & ổ di căn (phải)',
          time: '02:15 – 02:44',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_29/Bai29_Clean_03.jpg',
          imgY: 78,
          stageH: 525,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đối chiếu trực tiếp hai nửa quang trường: bên trái là nhu mô gan bình thường, bên phải là ổ di căn tạo bó ngắn'
          },
          annotations: [
            {
              id: '29-3a',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 128, py: 215, rx: 106, ry: 112, dashed: true },
                { type: 'circle', px: 72, py: 122, r: 18 },
                { type: 'circle', px: 222, py: 250, r: 18 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nhu mô gan bình thường (nửa trái):</strong> tế bào gan đa diện, bào tương hồng, nhân tròn giữa tế bào, xếp thành bè (chưa thấy rõ xoang ở độ phóng đại này)'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 22, toPy: 215, curve: -12 }]
            },
            {
              id: '29-3b',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 526, py: 31, rx: 34, ry: 20 },
                { type: 'ellipse', px: 316, py: 166, rx: 38, ry: 26, rot: -65 },
                { type: 'ellipse', px: 528, py: 221, rx: 38, ry: 26, rot: -75 }
              ],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Ổ di căn sarcôm cơ trơn (nửa phải):</strong> tế bào u hình thoi, ít bào tương hồng, nhân dị dạng, khuynh hướng xếp thành <strong>các bó ngắn</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 170, toPx: 560, toPy: 31, curve: -16 },
                { fromX: 822, fromY: 205, toPx: 554, toPy: 221, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Chi tiết tế bào u cơ trơn ác tính & Mô gan quanh u',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:45 – 03:52)',
      figures: [
        {
          id: 'fig-4',
          title: 'Hình 4 · Độ phóng đại lớn: Tế bào u cơ trơn ác tính & Mạch máu mô đệm',
          time: '02:45 – 03:28',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_29/Bai29_Clean_04.jpg',
          imgY: 78,
          stageH: 500,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u hình thoi xếp thành các bó ngắn chạy nhiều hướng; nhân dị dạng nhưng còn giữ dáng bầu dục thuôn dài của cơ trơn'
          },
          annotations: [
            {
              id: '29-4a',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 92, py: 188, rx: 26, ry: 14, rot: -40 },
                { type: 'ellipse', px: 376, py: 105, rx: 28, ry: 14, rot: -25 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u cơ trơn ác tính:</strong> hình thoi, bào tương hồng, nhân nhiễm sắc thô, tăng sắc dị dạng nhưng còn giữ dáng <strong>bầu dục thuôn dài</strong>; ít phân bào'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 72, toPy: 188, curve: -12 },
                { fromX: 158, fromY: 145, toPx: 350, toPy: 105, curve: -24 }
              ]
            },
            {
              id: '29-4b',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 242, py: 234, rx: 18, ry: 12 },
                { type: 'ellipse', px: 588, py: 239, rx: 24, ry: 16, rot: -20 }
              ],
              note: {
                x: 822,
                y: 200,
                w: 150,
                html: '<strong>Mô đệm u</strong> gồm nhiều mạch máu trên nền mô sợi (khó phân tách rạch ròi mô chủ u và mô đệm u trong u trung mô)'
              },
              leaders: [
                { fromX: 822, fromY: 238, toPx: 610, toPy: 239, curve: -10 },
                { fromX: 822, fromY: 265, toPx: 260, toPy: 234, curve: 18 }
              ]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Mô gan bình thường quanh u & Các khoảng cửa',
          time: '03:29 – 03:52',
          src: 'Hinh_anh_Web/Bai_29/Bai29_Clean_05.jpg',
          imgY: 76,
          stageH: 492,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Nhu mô gan bình thường quanh ổ di căn với các bè tế bào gan lành và bộ ba khoảng cửa'
          },
          annotations: [
            {
              id: '29-5a',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 222, py: 87, rx: 24, ry: 22 },
                { type: 'ellipse', px: 82, py: 280, rx: 46, ry: 24, rot: 15 },
                { type: 'ellipse', px: 602, py: 316, rx: 28, ry: 22, rot: -20 }
              ],
              note: {
                x: 8,
                y: 225,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các khoảng cửa</strong> trong mô gan quanh u — thấy rõ nhất các thành phần bộ ba khoảng cửa ở góc dưới trái'
              },
              leaders: [
                { fromX: 158, fromY: 255, toPx: 198, toPy: 87, curve: -22 },
                { fromX: 158, fromY: 280, toPx: 36, toPy: 280, curve: 12 }
              ]
            },
            {
              id: '29-5b',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 380, py: 175, rx: 84, ry: 48, dashed: true }],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các bè tế bào gan bình thường</strong> bao quanh ổ di căn ác tính'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 464, toPy: 175, curve: -12 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Sarcôm cơ trơn di căn gan (02:45 – 03:52)',
    items: [
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">1. Đám tế bào u cơ trơn ác tính:</strong> tế bào hình thoi, bào tương hồng, nhân nhiễm sắc thô tăng sắc dị dạng nhưng còn giữ dáng <strong>bầu dục thuôn dài</strong>, xếp thành <strong>các bó ngắn</strong> chạy nhiều hướng.'
      },
      {
        color: '#0369a1',
        html: '<strong style="color:#0369a1">2. Mô đệm &amp; Phân bào:</strong> mô đệm u chứa nhiều mạch máu trên nền mô sợi; mật độ phân bào không nhiều (chỉ gặp rải rác ở một số quang trường).'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Mô gan bình thường:</strong> các bè tế bào gan đa diện nhân tròn đều cùng các <strong>khoảng cửa</strong> nằm kế cận và bao quanh ổ u di căn.'
      }
    ]
  }
};
