// Bài 38: Carcinôm tuyến phế quản — Dữ liệu khoanh mục tiêu & ghi chú vi thể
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
          time: '00:55',
          src: 'Hinh_anh_Giai_phau_benh/02_Anh_dau_hieu_lam_sang/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhDauHieu_01_PheQuan_CarcinomTuyen.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'CT-scan (trái) & Đại thể (phải): u ở ngoại vi thùy trên phổi phải gần màng phổi, vùng đặc trung tâm (*) & kém đặc ngoại vi'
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
                html: '<strong>CT-scan:</strong> vùng đặc trung tâm (*) &amp; viền kém đặc giới hạn không rõ do u lan dọc vách phế nang'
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
                html: '<strong>Đại thể:</strong> khối u trắng vàng ngoại vi, các <strong>phế quản trong khối u</strong> vẫn giữ lòng rõ bình thường (mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 478, toPy: 220, curve: 16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:10 – 03:30',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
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
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 382, py: 175, rx: 56, ry: 42 },
                { type: 'ellipse', px: 282, py: 215, rx: 42, ry: 32 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT2',
                html: '<strong>Vùng khối u sậm màu:</strong> các đường gân đỏ (vách phế nang bị lót tế bào u dày lên) viền quanh hốc chứa <strong>chất nhầy tím nhạt</strong>'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 282, toPy: 247, curve: -18 }]
            },
            {
              id: '38-2b',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 162, py: 138, rx: 28, ry: 22 }],
              note: {
                x: 8,
                y: 112,
                w: 150,
                html: '<strong>Vách xơ dày &amp; nhánh tĩnh mạch phổi</strong> đi dọc vách tiểu thùy phổi (mũi tên xanh đậm)'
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
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_02.jpg',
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
                { type: 'ellipse', px: 72, py: 66, rx: 46, ry: 64 },
                { type: 'circle', px: 175, py: 118, r: 58 }
              ],
              note: {
                x: 8,
                y: 82,
                w: 150,
                html: '<strong>Phế nang bình thường vách mỏng</strong> (có đại thực bào bụi than) &amp; phế nang bắt đầu bị tế bào u lót một phần'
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
                html: '<strong>Đám tế bào ung thư rớt vào lòng phế nang</strong> ở xa khối u (mũi tên xanh nhạt bên trái)'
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
                html: '<strong>Vùng mô u:</strong> vách phế nang dày lên rõ rệt do bị tế bào u hình trụ lót dọc theo'
              },
              leaders: [{ fromX: 822, fromY: 220, toPx: 446, toPy: 220, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Phế nang bình thường vách mỏng & Mô u lót vách kế cận',
          time: '04:11 – 04:23',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Góc trên phải (vòng tròn đen): phế nang bình thường vách rất mỏng, chứa các đại thực bào ứ đọng bụi carbon'
          },
          annotations: [
            {
              id: '38-4a',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'circle', px: 522, py: 112, r: 96 }],
              note: {
                x: 822,
                y: 112,
                w: 150,
                html: '<strong>Phế nang bình thường:</strong> vách mỏng manh, lòng chứa các <strong>đại thực bào bụi carbon</strong> (tế bào bụi)'
              },
              leaders: [{ fromX: 822, fromY: 145, toPx: 618, toPy: 112, curve: -14 }]
            },
            {
              id: '38-4b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 195, py: 185, rx: 64, ry: 52 }],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vùng tế bào u</strong> hình vuông/trụ lót dọc theo vách phế nang tạo cấu trúc nhú bên trái'
              },
              leaders: [{ fromX: 158, fromY: 198, toPx: 131, toPy: 185, curve: -14 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Tế bào u hình trụ lót vách phế nang & Không bào tiết nhầy cực đỉnh',
          time: '04:24 – 05:40',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_04.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u hình trụ tựa trên mô liên kết mạch máu vách phế nang; một số biệt hóa hình đài có không bào tiết nhầy cực đỉnh'
          },
          annotations: [
            {
              id: '38-5a',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 46, py: 32, r: 28 },
                { type: 'circle', px: 380, py: 66, r: 36 }
              ],
              note: {
                x: 822,
                y: 82,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào tiết nhầy (vòng tròn):</strong> hình đài, <strong>không bào nhầy xanh tím ở cực đỉnh</strong> đẩy lệch nhân về cực đáy'
              },
              leaders: [{ fromX: 822, fromY: 118, toPx: 416, toPy: 66, curve: -22 }]
            },
            {
              id: '38-5b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 68, py: 215, rx: 46, ry: 44 }],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u hình trụ tựa trên vách phế nang</strong> (2 mũi tên xanh nhạt bên trái)'
              },
              leaders: [{ fromX: 158, fromY: 220, toPx: 22, toPy: 215, curve: 14 }]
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
          id: 'fig-6',
          title: 'Hình 6 · Tế bào u lót vách tạo nhú không trục liên kết & Đám đứt rời',
          time: '05:41 – 06:10',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_05.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Điển hình kiểu sắp xếp lót dọc vách phế nang: tế bào u chồng chất tạo nhú không trục liên kết và đứt rời vào lòng:'
          },
          annotations: [
            {
              id: '38-6a',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 168, py: 38, rx: 32, ry: 26 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tạo nhú không có trục liên kết:</strong> tế bào u tăng sinh chồng chất thò vào lòng phế nang'
              },
              leaders: [{ fromX: 158, fromY: 105, toPx: 136, toPy: 38, curve: -18 }]
            },
            {
              id: '38-6b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 394, py: 161, r: 18 },
                { type: 'circle', px: 88, py: 303, r: 22 }
              ],
              note: {
                x: 822,
                y: 145,
                w: 150,
                badge: 'MT3',
                html: '<strong>Đám tế bào ung thư rớt vào lòng phế nang</strong> (các nhú đứt rời rơi tự do — mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 822, fromY: 185, toPx: 412, toPy: 161, curve: -16 }]
            },
            {
              id: '38-6c',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 288, py: 116, rx: 32, ry: 22 }],
              note: {
                x: 8,
                y: 185,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình trụ (có tế bào tiết nhầy)</strong> lót dọc theo vách phế nang'
              },
              leaders: [{ fromX: 158, fromY: 215, toPx: 256, toPy: 116, curve: -22 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Phân biệt Đám tế bào ung thư rớt lòng & Đại thực bào phế nang',
          time: '06:11 – 07:21',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_38_Carcinom_tuyen_phe_quan/Bai38_AnhViThe_06.jpg',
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
              id: '38-7a',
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
              id: '38-7b',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 214, py: 63, r: 16 },
                { type: 'circle', px: 356, py: 94, r: 15 },
                { type: 'circle', px: 282, py: 261, r: 16 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                html: '<strong>Đại thực bào phế nang (phân biệt):</strong> đứng rời rạc từng con, nhân nhỏ đều, bào tương chứa <strong>hạt bụi than</strong> hoặc <strong>hemosiderin nâu</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 188, toPx: 198, toPy: 63, curve: -24 },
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
