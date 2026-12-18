// Bài 38: Carcinôm tuyến phế quản — Dữ liệu khoanh mục tiêu & ghi chú vi thể (đã đối chiếu toàn bộ pha video & dùng ảnh sạch)
window.LESSON_DATA = {
  id: '38',
  title: 'Carcinôm tuyến phế quản',
  subtitle: 'Carcinôm tuyến phổi kiểu lót dọc theo vách phế nang (Lepidic)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Loại mô học thường gặp nhất của carcinôm phế quản; hay gặp ở <strong>giới nữ</strong> và <strong>người không hút thuốc lá</strong>, thường xuất phát từ <strong>phế quản nhỏ ngoại vi phổi</strong>. Tiêu bản này minh họa kiểu sắp xếp đặc biệt: tế bào u lót dọc theo vách phế nang sẵn có, tạo nhú không có trục liên kết và rớt đám tế bào u vào lòng phế nang.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào u & Tiết nhầy', color: '#7e22ce', text: 'Tế bào ung thư hình vuông hoặc hình trụ, nhân tăng sắc, dị dạng; một số tế bào có không bào tiết nhầy ở cực đỉnh.' },
    { key: 'mt2', label: 'MT2 Lót vách & Tạo nhú', color: '#1d4ed8', text: 'Tế bào ung thư lót vách phế nang, tạo nhú.' },
    { key: 'mt3', label: 'MT3 Đám tế bào rớt lòng', color: '#0f766e', text: 'Một số đám tế bào ung thư rớt vào lòng phế nang.' }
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
          title: 'Hình 1 · CT-scan & Đại thể carcinôm tuyến ngoại vi phổi phải',
          time: '00:55 – 02:09',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'CT-scan (trái) & Đại thể (phải): u ở ngoại vi thùy trên phổi phải gần màng phổi, vùng đặc trung tâm & kém đặc ngoại vi'
          },
          annotations: [
            {
              id: '38-1a',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 108, py: 158, rx: 46, ry: 34 }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                html: '<strong>CT-scan:</strong> vùng đặc trung tâm &amp; viền kính mờ kém đặc giới hạn không rõ do u lan dọc vách phế nang'
              },
              leaders: [{ fromX: 158, fromY: 155, toPx: 62, toPy: 158, curve: -14 }]
            },
            {
              id: '38-1b',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 422, py: 220, rx: 56, ry: 48 }],
              note: {
                x: 822,
                y: 145,
                w: 150,
                html: '<strong>Đại thể:</strong> khối u trắng vàng ngoại vi, các <strong>phế quản trong khối u</strong> vẫn giữ lòng rõ bình thường'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 478, toPy: 220, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:10 – 03:30',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_02.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phía trên là nhu mô phổi sáng màu còn khoang khí; phần sậm màu là khối u có vách phế nang dày đỏ & chất nhầy tím nhạt'
          },
          annotations: [
            {
              id: '38-2a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 295, py: 42, rx: 46, ry: 22 },
                { type: 'ellipse', px: 382, py: 26, rx: 38, ry: 18 }
              ],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nhu mô phổi bình thường</strong> sáng màu, vách phế nang mảnh còn chứa nhiều không khí ở rìa trên'
              },
              leaders: [{ fromX: 822, fromY: 104, toPx: 420, toPy: 26, curve: -18 }]
            },
            {
              id: '38-2b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 270, py: 209, rx: 42, ry: 32 },
                { type: 'ellipse', px: 368, py: 178, rx: 56, ry: 40 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Vùng khối u sậm màu:</strong> các vách phế nang bị tế bào u lót dày đỏ lên, viền quanh hốc chứa <strong>chất nhầy tím nhạt</strong>'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 270, toPy: 241, curve: -18 }]
            },
            {
              id: '38-2c',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 162, py: 138, rx: 28, ry: 22 }],
              note: {
                x: 8,
                y: 112,
                w: 150,
                html: '<strong>Vách xơ dày &amp; nhánh tĩnh mạch phổi</strong> đi dọc vách liên tiểu thùy phổi'
              },
              leaders: [{ fromX: 158, fromY: 145, toPx: 134, toPy: 138, curve: -14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Vùng chuyển tiếp U – Phổi bình thường & Tế bào u tiết nhầy',
      subHeading: 'Mục tiêu 1, 2 & 3 · (03:31 – 05:40)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Vùng tiếp giáp mô u với nhu mô phổi bình thường',
          time: '03:31 – 04:10',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Ranh giới u không rõ: phế nang bình thường vách mỏng (trái) chuyển dần sang phế nang bị lót tế bào u dày lên (phải)'
          },
          annotations: [
            {
              id: '38-3a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 72, py: 66, rx: 46, ry: 60 },
                { type: 'circle', px: 175, py: 118, r: 56 }
              ],
              note: {
                x: 8,
                y: 82,
                w: 150,
                html: '<strong>Phế nang bình thường vách mỏng</strong> (góc trên trái) &amp; phế nang chuyển tiếp bắt đầu bị tế bào u lót một phần'
              },
              leaders: [{ fromX: 158, fromY: 115, toPx: 118, toPy: 66, curve: -18 }]
            },
            {
              id: '38-3b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 42, py: 162, r: 16 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đám tế bào ung thư rớt vào lòng phế nang</strong> ở vùng nhu mô phổi lân cận bên trái'
              },
              leaders: [{ fromX: 158, fromY: 268, toPx: 42, toPy: 178, curve: -22 }]
            },
            {
              id: '38-3c',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 382, py: 220, rx: 64, ry: 44 }],
              note: {
                x: 822,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng mô u đậm màu:</strong> vách phế nang dày lên rõ rệt do bị tế bào u hình trụ lót dọc theo'
              },
              leaders: [{ fromX: 822, fromY: 220, toPx: 446, toPy: 220, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4a',
          title: 'Hình 4A · Tế bào u lót vách phế nang, Tạo nhú & Đại thực bào phế nang',
          time: '04:24 – 05:09',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_05.jpg',
          imgY: 78,
          stageH: 540,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 1: Quan sát tế bào u lót dọc vách phế nang, tăng sinh tạo nhú, đám u rớt lòng và các đại thực bào trong lòng phế nang'
          },
          annotations: [
            {
              id: '38-4a-1',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 486, py: 66, rx: 24, ry: 18 },
                { type: 'ellipse', px: 540, py: 76, rx: 24, ry: 18 },
                { type: 'ellipse', px: 432, py: 224, rx: 26, ry: 20 }
              ],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u hình trụ/vuông lót dọc vách phế nang:</strong> nhân tăng sắc, dị dạng tựa trên mô liên kết mạch máu'
              },
              leaders: [{ fromX: 822, fromY: 112, toPx: 564, toPy: 76, curve: -16 }]
            },
            {
              id: '38-4a-2',
              mt: 'mt2',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 294, py: 193, rx: 28, ry: 20 },
                { type: 'ellipse', px: 302, py: 235, rx: 28, ry: 20 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cấu trúc nhú không trục liên kết:</strong> tế bào u tăng sinh chồng chất nhô vào lòng phế nang'
              },
              leaders: [{ fromX: 158, fromY: 198, toPx: 266, toPy: 193, curve: -16 }]
            },
            {
              id: '38-4a-3',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [{ type: 'circle', px: 416, py: 325, r: 22 }],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Đám tế bào ung thư rớt vào lòng phế nang:</strong> cụm tế bào ác tính kết dính nằm tự do trong lòng phế nang'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 416, toPy: 347, curve: -16 }]
            },
            {
              id: '38-4a-4',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 539, py: 244, r: 44 }],
              note: {
                x: 822,
                y: 235,
                w: 150,
                html: '<strong>Đại thực bào phế nang bình thường:</strong> đứng rời rạc trong lòng phế nang, bào tương ứ đọng bụi than &amp; hemosiderin'
              },
              leaders: [{ fromX: 822, fromY: 270, toPx: 583, toPy: 244, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4B · Tế bào tiết nhầy cực đỉnh & Hàng rào tế bào u tựa vách phế nang',
          time: '05:10 – 05:40',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Pha 2 (cùng vi trường): nhận diện các tế bào biệt hóa hình đài có không bào tiết nhầy ở cực đỉnh'
          },
          annotations: [
            {
              id: '38-4b-1',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 52, py: 32, r: 28 },
                { type: 'circle', px: 380, py: 68, r: 36 }
              ],
              note: {
                x: 822,
                y: 82,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào tiết nhầy (hình đài):</strong> <strong>không bào nhầy xanh tím ở cực đỉnh</strong> đẩy lệch nhân về cực đáy'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 416, toPy: 68, curve: -22 }]
            },
            {
              id: '38-4b-2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 42, py: 188, rx: 32, ry: 26 },
                { type: 'ellipse', px: 100, py: 224, rx: 32, ry: 26 }
              ],
              note: {
                x: 8,
                y: 175,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình trụ tựa trên vách phế nang:</strong> bào tương hồng, nhân lớn dị dạng xếp hàng rõ rệt'
              },
              leaders: [{ fromX: 158, fromY: 215, toPx: 68, toPy: 224, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Tạo nhú không trục liên kết & Đám tế bào ung thư rớt lòng phế nang',
      subHeading: 'Mục tiêu 2 & Mục tiêu 3 · (05:41 – 07:21)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Tế bào u lót vách tạo nhú không trục liên kết & Đám đứt rời',
          time: '05:41 – 06:10',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_06.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Điển hình kiểu sắp xếp lót dọc vách phế nang: tế bào u tiết nhầy lót vách, chồng chất tạo nhú không trục liên kết & đứt rời vào lòng:'
          },
          annotations: [
            {
              id: '38-5a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 164, py: 36, rx: 30, ry: 24 },
                { type: 'ellipse', px: 292, py: 116, rx: 32, ry: 22 }
              ],
              note: {
                x: 8,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tạo nhú không có trục liên kết:</strong> tế bào u tăng sinh chồng chất thò vào lòng phế nang chứa chất nhầy'
              },
              leaders: [
                { fromX: 158, fromY: 105, toPx: 134, toPy: 36, curve: -18 },
                { fromX: 158, fromY: 132, toPx: 260, toPy: 116, curve: 14 }
              ]
            },
            {
              id: '38-5b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 398, py: 162, r: 20 },
                { type: 'circle', px: 86, py: 304, r: 24 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đám tế bào ung thư rớt vào lòng phế nang:</strong> các nhú đứt rời rơi tự do vào trong lòng phế nang'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 418, toPy: 162, curve: -16 }]
            },
            {
              id: '38-5c',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'ellipse', px: 333, py: 36, rx: 28, ry: 22 },
                { type: 'ellipse', px: 162, py: 222, rx: 30, ry: 22 },
                { type: 'ellipse', px: 486, py: 242, rx: 30, ry: 22 }
              ],
              note: {
                x: 8,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình trụ (có không bào tiết nhầy)</strong> lót dọc theo vách phế nang chứa nhiều mao mạch'
              },
              leaders: [{ fromX: 158, fromY: 225, toPx: 132, toPy: 222, curve: -14 }]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Phân biệt Đám tế bào ung thư rớt lòng & Đại thực bào phế nang',
          time: '06:11 – 07:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_38/Bai38_Clean_07.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Trong phế nang bình thường xa u: phân biệt đám tế bào ung thư (ác tính, kết dính) với đại thực bào phế nang (rời rạc):'
          },
          annotations: [
            {
              id: '38-6a',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 262, py: 180, rx: 46, ry: 34 },
                { type: 'ellipse', px: 392, py: 176, rx: 52, ry: 48 }
              ],
              note: {
                x: 822,
                y: 155,
                w: 150,
                badge: 'MT3',
                html: '<strong>Hai đám tế bào ung thư rớt lòng:</strong> kết dính thành đám, nhân lớn dị dạng méo mó, hạch nhân to rõ, tỉ lệ nhân/bào tương cao'
              },
              leaders: [{ fromX: 822, fromY: 195, toPx: 444, toPy: 176, curve: -16 }]
            },
            {
              id: '38-6b',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 204, py: 64, r: 16 },
                { type: 'circle', px: 356, py: 95, r: 15 },
                { type: 'circle', px: 282, py: 261, r: 16 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                html: '<strong>Đại thực bào phế nang (phân biệt):</strong> đứng rời rạc từng con, nhân nhỏ đều, bào tương chứa <strong>hạt bụi than</strong> hoặc <strong>hemosiderin nâu</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 188, toPx: 188, toPy: 64, curve: -24 },
                { fromX: 158, fromY: 220, toPx: 266, toPy: 261, curve: 18 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tuyến phế quản kiểu lót vách phế nang (06:11)',
    items: [
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">1. Tế bào ung thư hình vuông / trụ:</strong> nhân lớn tăng sắc, dị dạng, hạch nhân rõ; một số có <strong>không bào tiết nhầy</strong> xanh tím ở cực đỉnh đẩy lệch nhân về đáy.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">2. Lót vách phế nang &amp; Tạo nhú:</strong> tế bào u thay thế phế bào bình thường lót dọc vách phế nang sẵn có và chồng chất tạo <strong>nhú không có trục liên kết</strong>.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Đám tế bào u rớt vào lòng phế nang:</strong> các nhú đứt rời tạo đám tế bào ác tính kết dính trong lòng phế nang (lan tràn theo đường dẫn khí).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">4. Phân biệt đại thực bào phế nang:</strong> đại thực bào đứng rời rạc, nhân nhỏ đều, bào tương ứ đọng bụi than hoặc sắc tố hemosiderin nâu.'
      }
    ]
  }
};
