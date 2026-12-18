// Bài 37: Carcinôm tế bào gai phế quản — Dữ liệu khoanh mục tiêu & ghi chú vi thể (đã đối chiếu toàn bộ pha video & dùng ảnh sạch)
window.LESSON_DATA = {
  id: '37',
  title: 'Carcinôm tế bào gai phế quản',
  subtitle: 'Carcinôm tế bào gai xâm lấn phế quản biệt hóa vừa',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Đứng thứ 2 sau carcinôm tuyến, liên quan chặt chẽ với <strong>khói thuốc lá</strong>, thường xuất phát ở <strong>phế quản lớn vị trí trung tâm</strong> (nam &gt; nữ). Diễn tiến: biểu mô trụ giả tầng có lông chuyển → chuyển sản gai → nghịch sản → carcinôm tại chỗ → carcinôm tế bào gai xâm lấn (biệt hóa vừa: có cầu liên bào nhưng <strong>không tạo cầu sừng</strong>).',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám tế bào gai ung thư', color: '#881337', text: 'Đám tế bào gai ung thư biệt hóa vừa xâm nhập nhu mô phổi.' },
    { key: 'mt2', label: 'MT2 Hoại tử trung tâm', color: '#b45309', text: 'Hiện tượng hoại tử trung tâm.' },
    { key: 'mt3', label: 'MT3 Phổi viêm / xuất huyết / xơ hóa', color: '#0284c7', text: 'Nhu mô phổi quanh u bị viêm, xuất huyết, xơ hóa.' }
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
          title: 'Hình 1 · Đại thể carcinôm tế bào gai phế quản trung tâm',
          time: '01:11 – 02:11',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Khối u xuất phát từ phế quản lớn trung tâm phổi phải: bít lòng phế quản, ăn lan tới màng phổi & di căn hạch chạc ba'
          },
          annotations: [
            {
              id: '37-1a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 215, py: 215, rx: 68, ry: 58 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                html: '<strong>Khối u trung tâm phổi phải:</strong> làm bít tắc phế quản lớn và xâm lấn nhu mô xung quanh'
              },
              leaders: [{ fromX: 158, fromY: 138, toPx: 147, toPy: 215, curve: -16 }]
            },
            {
              id: '37-1b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 96, py: 230, rx: 24, ry: 24 },
                { type: 'ellipse', px: 376, py: 156, rx: 38, ry: 24 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Xâm lấn ra tận màng phổi</strong> (rìa trái) &amp; <strong>di căn hạch chạc ba khí phế quản</strong> (giữa phải)'
              },
              leaders: [{ fromX: 822, fromY: 158, toPx: 414, toPy: 156, curve: -14 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:12 – 03:13',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_02.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng đậm màu là khối u (có hoại tử trung tâm đỏ đậm); vùng lợt màu bên phải là nhu mô phổi bị viêm xơ hóa đặc lại tới sát màng phổi'
          },
          annotations: [
            {
              id: '37-2a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 162, py: 165, rx: 56, ry: 44 },
                { type: 'ellipse', px: 342, py: 62, rx: 34, ry: 26 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng khối u đậm màu</strong> gồm các đám đặc tế bào gai ung thư xâm nhập'
              },
              leaders: [{ fromX: 158, fromY: 185, toPx: 106, toPy: 165, curve: -16 }]
            },
            {
              id: '37-2b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 354, py: 124, r: 16 },
                { type: 'circle', px: 336, py: 178, r: 16 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Hoại tử trung tâm</strong> màu đỏ đậm nằm ở chính giữa các đám tế bào u'
              },
              leaders: [{ fromX: 400, fromY: 452, toPx: 336, toPy: 194, curve: -18 }]
            },
            {
              id: '37-2c',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 472, py: 180, rx: 58, ry: 44 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nhu mô phổi quanh u lợt màu hơn:</strong> mất khoang khí bình thường, chỉ còn các khe hẹp do viêm &amp; xơ hóa vách phế nang'
              },
              leaders: [{ fromX: 822, fromY: 162, toPx: 530, toPy: 180, curve: -16 }]
            },
            {
              id: '37-2d',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 586, py: 326, rx: 42, ry: 18, rot: -12 }],
              note: {
                x: 822,
                y: 268,
                w: 150,
                badge: 'MT3',
                html: '<strong>Màng phổi tạng:</strong> dày xơ hóa trắng hồng ở bờ ngoài cùng vùng phổi bị xẹp viêm'
              },
              leaders: [{ fromX: 822, fromY: 302, toPx: 626, toPy: 326, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Ranh giới U – Phổi viêm & Cấu trúc Đám đặc tế bào u – Hoại tử trung tâm',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:14 – 04:53)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Đối chiếu vùng U (trái) & vùng Phổi viêm xơ hóa (phải)',
          time: '03:14 – 03:45',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'U không có vỏ bao nhưng giới hạn tương đối rõ bởi dải mô sợi mỏng ngăn cách với phổi viêm có các khe phế nang hẹp'
          },
          annotations: [
            {
              id: '37-3a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 122, py: 100, rx: 38, ry: 28 }],
              note: {
                x: 8,
                y: 96,
                w: 150,
                badge: 'MT2',
                html: '<strong>Đám đặc tế bào u &amp; hoại tử trung tâm</strong> màu đỏ đậm ở giữa vùng u'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 84, toPy: 100, curve: -16 }]
            },
            {
              id: '37-3b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 205, py: 175, rx: 28, ry: 72, rot: 14 }],
              note: {
                x: 205,
                y: 452,
                w: 420,
                badge: 'MT1',
                html: '<strong>Dải mô sợi mỏng</strong> ngăn cách tương đối rõ giữa mô u (trái) và nhu mô phổi viêm (phải)'
              },
              leaders: [{ fromX: 350, fromY: 452, toPx: 205, toPy: 247, curve: -18 }]
            },
            {
              id: '37-3c',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 422, py: 91, rx: 28, ry: 18 },
                { type: 'ellipse', px: 376, py: 189, rx: 28, ry: 18 },
                { type: 'ellipse', px: 440, py: 252, rx: 28, ry: 18 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT3',
                html: '<strong>Phổi viêm quanh u:</strong> các khe sáng hẹp là lòng phế nang bị thu hẹp do vách phế nang xơ hóa dày lên'
              },
              leaders: [{ fromX: 822, fromY: 200, toPx: 468, toPy: 252, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phóng đại vừa vùng u: Các đám đặc chen chúc & Mô đệm mạch máu hẹp',
          time: '03:46 – 04:19',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_04.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u bào tương hồng kết nối chặt chẽ thành đám đặc (u biểu mô), chen giữa là các khe mô đệm mạch máu hẹp'
          },
          annotations: [
            {
              id: '37-4a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 382, py: 66, rx: 34, ry: 22 },
                { type: 'ellipse', px: 512, py: 112, rx: 34, ry: 22 },
                { type: 'ellipse', px: 100, py: 172, rx: 34, ry: 22 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám đặc tế bào gai ung thư:</strong> bào tương nhiều màu hồng, liên kết chặt chẽ nhau'
              },
              leaders: [{ fromX: 158, fromY: 178, toPx: 66, toPy: 172, curve: 14 }]
            },
            {
              id: '37-4b',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 248, py: 136, rx: 24, ry: 16, rot: -25 },
                { type: 'ellipse', px: 382, py: 148, rx: 24, ry: 16, rot: -25 },
                { type: 'ellipse', px: 212, py: 255, rx: 24, ry: 16, rot: -25 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT1',
                html: '<strong>Khe mô đệm – mạch máu hẹp:</strong> dải mô liên kết sợi mạch mảnh len lỏi giữa các đám đặc tế bào u'
              },
              leaders: [{ fromX: 400, fromY: 452, toPx: 212, toPy: 271, curve: -18 }]
            },
            {
              id: '37-4c',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 593, py: 34, rx: 30, ry: 22 }],
              note: {
                x: 822,
                y: 86,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nhu mô phổi bị viêm</strong> ở góc trên bên phải, ngăn cách bởi ít mô xơ'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 623, toPy: 34, curve: -18 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Hoại tử trung tâm (mảnh vỡ nhân & bào tương ái toan đỏ đậm)',
          time: '04:20 – 04:53',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Ở trung tâm đám u (do thiếu máu nuôi): tế bào chết vỡ vụn thành mảnh bào tương đỏ đậm & nhân vụn tím đậm'
          },
          annotations: [
            {
              id: '37-5a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 351, py: 173, rx: 56, ry: 42 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT2',
                html: '<strong>Hoại tử trung tâm:</strong> mảnh vỡ bào tương ái toan đỏ đậm &amp; mảnh nhân vỡ vụn do thiếu máu nuôi'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 407, toPy: 173, curve: -18 }]
            },
            {
              id: '37-5b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 230, py: 64, rx: 32, ry: 20 },
                { type: 'ellipse', px: 88, py: 254, rx: 28, ry: 20 },
                { type: 'ellipse', px: 472, py: 258, rx: 28, ry: 20 },
                { type: 'ellipse', px: 538, py: 154, rx: 28, ry: 20 }
              ],
              note: {
                x: 8,
                y: 215,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u ngoại vi</strong> nhân to nhỏ không đều, méo mó, chất nhiễm sắc thô bao quanh ổ hoại tử'
              },
              leaders: [{ fromX: 158, fromY: 250, toPx: 60, toPy: 254, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Biệt hóa gai vừa (Cầu liên bào, Không cầu sừng) & Phổi viêm quanh u',
      subHeading: 'Mục tiêu 1 & Mục tiêu 3 · (04:54 – 07:36)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Độ phóng đại lớn nhất: Cầu liên bào, Không cầu sừng & Phân bào bất thường',
          time: '04:54 – 06:11',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_06.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Xác định biệt hóa vừa: có cầu liên bào & tế bào chứa chất sừng riêng lẻ nhưng KHÔNG tạo được cầu sừng:'
          },
          annotations: [
            {
              id: '37-6a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'circle', px: 254, py: 176, r: 14 },
                { type: 'circle', px: 280, py: 162, r: 18 },
                { type: 'circle', px: 390, py: 240, r: 16 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cầu liên bào</strong> rõ nét &amp; tế bào lớn chứa chất sừng màu hồng đậm (nhưng <strong>không có cầu sừng</strong> → biệt hóa vừa)'
              },
              leaders: [{ fromX: 822, fromY: 215, toPx: 406, toPy: 240, curve: 16 }]
            },
            {
              id: '37-6b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 47, py: 282, r: 14 },
                { type: 'circle', px: 83, py: 294, r: 14 },
                { type: 'circle', px: 176, py: 312, r: 14 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhiều phân bào &amp; phân bào bất thường</strong> ở góc dưới trái trong đám tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 275, toPx: 61, toPy: 282, curve: -18 },
                { fromX: 158, fromY: 295, toPx: 162, toPy: 312, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Màng phổi phủ tơ huyết & Phế nang chứa khối tơ huyết',
          time: '06:12 – 06:50',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_07.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng phổi bị tắc nghẽn thông khí do u chèn ép: màng phổi phủ dịch xuất tơ huyết đỏ, lòng phế nang chứa các cục tơ huyết'
          },
          annotations: [
            {
              id: '37-7a',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 202, py: 52, rx: 28, ry: 16 },
                { type: 'ellipse', px: 88, py: 90, rx: 28, ry: 16, rot: -35 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT3',
                html: '<strong>Màng phổi xơ hóa</strong> có lớp dịch xuất <strong>tơ huyết màu đỏ</strong> phủ lên bề mặt'
              },
              leaders: [{ fromX: 158, fromY: 108, toPx: 66, toPy: 90, curve: -14 }]
            },
            {
              id: '37-7b',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 294, py: 326, rx: 30, ry: 22 },
                { type: 'ellipse', px: 438, py: 298, rx: 30, ry: 22 }
              ],
              note: {
                x: 225,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Lòng phế nang bị thu hẹp</strong> chứa các <strong>khối tơ huyết lớn</strong>; vách phế nang thấm nhập viêm &amp; xơ hóa dày lên'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 294, toPy: 348, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · So sánh Phổi xa khối u (trái) & Phổi sát khối u bị xơ hóa chèn ép (phải)',
          time: '06:51 – 07:36',
          src: 'Hinh_anh_Web/Bai_37/Bai37_Clean_08.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trái (xa u): vách phế nang còn mỏng, lòng chứa cục tơ huyết. Phải (sát u): vách phế nang xơ hóa dày, lòng còn khe hẹp'
          },
          annotations: [
            {
              id: '37-8a',
              mt: 'mt3',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 178, py: 230, rx: 36, ry: 28 },
                { type: 'ellipse', px: 212, py: 216, rx: 14, ry: 12 }
              ],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT3',
                html: '<strong>Xa khối u (trái):</strong> vách phế nang còn mỏng, bên trong lòng chứa các <strong>cục tơ huyết lớn</strong>'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 142, toPy: 230, curve: 12 }]
            },
            {
              id: '37-8b',
              mt: 'mt3',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 435, py: 134, rx: 28, ry: 20 },
                { type: 'ellipse', px: 444, py: 158, rx: 26, ry: 12 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Sát khối u (phải):</strong> vách phế nang xơ hóa &amp; thấm nhập viêm mạn dày lên, ép lòng phế nang thành khe hẹp'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 470, toPy: 158, curve: 14 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tế bào gai phế quản biệt hóa vừa (06:51)',
    items: [
      {
        color: '#881337',
        html: '<strong style="color:#881337">1. Đám tế bào gai ung thư biệt hóa vừa:</strong> xếp đám đặc liên kết chặt chẽ xâm nhập nhu mô phổi; có <strong>cầu liên bào</strong> &amp; tế bào sừng hóa riêng lẻ nhưng <strong>không tạo cầu sừng</strong>.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Hoại tử trung tâm:</strong> chính giữa các đám đặc tế bào u bị hoại tử vỡ vụn (mảnh bào tương đỏ đậm &amp; nhân vụn tím đậm) do thiếu máu nuôi.'
      },
      {
        color: '#0284c7',
        html: '<strong style="color:#0284c7">3. Nhu mô phổi quanh u:</strong> viêm mạn tính, xuất huyết, xơ hóa dày vách phế nang, lòng phế nang hẹp chứa tơ huyết; màng phổi phủ dịch xuất tơ huyết.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Tính chất ác tính:</strong> nhân to nhỏ không đều, méo mó, chất nhiễm sắc thô, nhiều phân bào và phân bào bất thường.'
      }
    ]
  }
};
