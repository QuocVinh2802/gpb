// Bài 36: Carcinôm tế bào gai di căn hạch — Dữ liệu khoanh mục tiêu & ghi chú vi thể
window.LESSON_DATA = {
  id: '36',
  title: 'Carcinôm tế bào gai di căn hạch',
  subtitle: 'U ác tính thứ phát ở hạch — Carcinôm tế bào gai biệt hóa tốt',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Hạch ác tính thứ phát do ung thư di căn đến thường gặp hơn limphôm. Carcinôm &amp; mêlanôm hay di căn theo đường bạch huyết đến hạch. Mô u tại hạch mang đặc điểm của u nguyên phát: <strong>tế bào gai ác tính biệt hóa tốt</strong> (bào tương nhiều ái toan, có cầu liên bào, tạo <strong>cầu sừng</strong>) xâm nhập phá hủy nhu mô hạch.',

  objectives: [
    { key: 'mt1', label: 'MT1 Đám tế bào gai ung thư', color: '#881337', text: 'Đám tế bào gai ung thư biệt hóa tốt, xâm nhập và phá hủy nhu mô hạch.' },
    { key: 'mt2', label: 'MT2 Cầu sừng', color: '#b45309', text: 'Cầu sừng.' },
    { key: 'mt3', label: 'MT3 Nhu mô hạch còn sót', color: '#1d4ed8', text: 'Nhu mô hạch còn sót lại.' }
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
          title: 'Hình 1 · Đại thể hạch di căn carcinôm tế bào gai',
          time: '00:53',
          src: 'Hinh_anh_Giai_phau_benh/03_Anh_dai_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhDaiThe_01_Hach_CarcinomTeBaoGaiDiCan.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: vùng hạch bình thường còn lại (dấu *) đối lập với vùng ung thư di căn trắng xám, có khoang bọc thoái hóa dịch'
          },
          annotations: [
            {
              id: '36-1a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 135, py: 268, rx: 32, ry: 28 }],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô hạch bình thường còn lại</strong> (dấu * xanh nhạt)'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 103, toPy: 268, curve: 14 }]
            },
            {
              id: '36-1b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 285, py: 154, rx: 38, ry: 32 },
                { type: 'ellipse', px: 405, py: 155, rx: 24, ry: 24 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vùng di căn:</strong> mặt cắt không đồng nhất, có chỗ thoái hóa tạo <strong>khoang bọc chứa dịch</strong> (mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 822, fromY: 162, toPx: 429, toPy: 155, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản (2 mẫu hạch 1 và 2)',
          time: '01:47 – 02:22',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_01.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: Hạch 1 (trái) có ổ di căn nhỏ dưới vỏ bao; Hạch 2 (phải) bị đám tế bào gai phá hủy rộng hơn'
          },
          annotations: [
            {
              id: '36-2a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 215, py: 112, rx: 46, ry: 34 }],
              note: {
                x: 8,
                y: 102,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nhu mô hạch còn sót lại:</strong> vỏ bao sợi rõ, bên trong còn các nang limphô thứ cấp'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 169, toPy: 112, curve: -16 }]
            },
            {
              id: '36-2b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 292, py: 145, rx: 24, ry: 20 },
                { type: 'ellipse', px: 472, py: 118, rx: 42, ry: 26 },
                { type: 'ellipse', px: 536, py: 146, rx: 32, ry: 22 }
              ],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào carcinôm di căn</strong> màu hồng nằm sát dưới vỏ bao, xâm nhập phá hủy nhu mô hạch'
              },
              leaders: [{ fromX: 822, fromY: 160, toPx: 568, toPy: 146, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Xâm nhập vỏ bao, Phá hủy nhu mô hạch & Biệt hóa hướng gai',
      subHeading: 'Mục tiêu 1, 2 & 3 · (02:23 – 04:37)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Hạch di căn nhiều: Xâm nhập từ dưới vỏ bao đi sâu vào trong',
          time: '02:23 – 03:07',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_02.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phần lớn mô hạch đã bị các đám tế bào u màu hồng (liên kết chặt chẽ, tạo cầu sừng) xâm lấn phá hủy'
          },
          annotations: [
            {
              id: '36-3a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 288, py: 82, rx: 80, ry: 26 },
                { type: 'ellipse', px: 146, py: 112, rx: 46, ry: 26, rot: -25 }
              ],
              note: {
                x: 8,
                y: 96,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng lớn</strong> màu hồng đỏ đậm nằm ngay trong các đám tế bào ung thư dưới vỏ bao'
              },
              leaders: [{ fromX: 158, fromY: 132, toPx: 100, toPy: 112, curve: -16 }]
            },
            {
              id: '36-3b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 454, py: 256, rx: 48, ry: 32 }],
              note: {
                x: 822,
                y: 220,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào gai ung thư</strong> màu hồng xâm nhập sâu vào giữa nhu mô hạch'
              },
              leaders: [{ fromX: 822, fromY: 258, toPx: 502, toPy: 256, curve: 14 }]
            },
            {
              id: '36-3c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 322, py: 306, rx: 36, ry: 32 }],
              note: {
                x: 225,
                y: 452,
                w: 420,
                badge: 'MT3',
                html: '<strong>Nhu mô hạch còn sót lại</strong> (màu tím đậm) nằm chen giữa các đám tế bào ung thư'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 322, toPy: 338, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Tế bào ung thư xâm lấn ra ngay trong vỏ bao sợi',
          time: '03:08 – 03:50',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_03.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Chứng minh xâm lấn vỏ bao: vài đám nhỏ tế bào u nhân dị dạng tăng sắc nằm ngay trong lớp vỏ bao sợi của hạch'
          },
          annotations: [
            {
              id: '36-4a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 132, py: 148, rx: 24, ry: 16 },
                { type: 'ellipse', px: 344, py: 225, rx: 24, ry: 16 },
                { type: 'ellipse', px: 454, py: 198, rx: 24, ry: 16 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám nhỏ tế bào u xâm lấn vỏ bao sợi:</strong> bào tương hồng, nhân tăng sắc méo mó dị dạng'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 478, toPy: 198, curve: -14 }]
            },
            {
              id: '36-4b',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 238, py: 295, rx: 56, ry: 34 }],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT1',
                html: '<strong>Đám tế bào carcinôm dưới vỏ bao:</strong> tế bào nhiều bào tương, liên kết chặt chẽ, nhân lớn dị dạng (góc dưới trái)'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 238, toPy: 329, curve: -18 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Các đám tế bào gai tạo cầu sừng xen với mô hạch còn sót',
          time: '03:51 – 04:05',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_04.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào carcinôm xếp thành đám to nhỏ màu hồng chứa cầu sừng, phá hủy nhu mô hạch màu tím còn sót lại'
          },
          annotations: [
            {
              id: '36-5a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [
                { type: 'ellipse', px: 324, py: 138, rx: 56, ry: 28 },
                { type: 'ellipse', px: 455, py: 235, rx: 32, ry: 28 },
                { type: 'ellipse', px: 76, py: 328, rx: 32, ry: 22 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng</strong> (khối chất sừng màu đỏ hồng xếp đồng tâm như củ hành)'
              },
              leaders: [
                { fromX: 158, fromY: 195, toPx: 268, toPy: 138, curve: -20 },
                { fromX: 158, fromY: 225, toPx: 76, toPy: 306, curve: 18 }
              ]
            },
            {
              id: '36-5b',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 190, py: 178, rx: 32, ry: 32 },
                { type: 'ellipse', px: 238, py: 315, rx: 42, ry: 26 }
              ],
              note: {
                x: 245,
                y: 452,
                w: 410,
                badge: 'MT3',
                html: '<strong>Nhu mô hạch &amp; nang limphô còn sót</strong> (màu tím đậm, mũi tên xanh đậm)'
              },
              leaders: [{ fromX: 390, fromY: 452, toPx: 238, toPy: 341, curve: -16 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Biệt hóa gai (Cầu sừng, Cầu liên bào) & Tính chất ác tính',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (04:06 – 06:21)',
      figures: [
        {
          id: 'fig-6',
          title: 'Hình 6 · Đám đặc tế bào đa diện ái toan & Cầu sừng',
          time: '04:06 – 04:37',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_05.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u liên kết chặt chẽ thành đám đặc (đặc điểm carcinôm) trên nền mô hạch; bào tương hồng, tạo cầu sừng'
          },
          annotations: [
            {
              id: '36-6a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 172, py: 72, rx: 28, ry: 20 },
                { type: 'ellipse', px: 208, py: 215, rx: 32, ry: 24 },
                { type: 'ellipse', px: 525, py: 205, rx: 32, ry: 24 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào gai ung thư:</strong> hình đa diện, bào tương nhiều màu hồng, liên kết chặt chẽ trên nền hạch'
              },
              leaders: [{ fromX: 158, fromY: 205, toPx: 176, toPy: 215, curve: -14 }]
            },
            {
              id: '36-6b',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 562, py: 118, r: 30 }],
              note: {
                x: 822,
                y: 102,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng điển hình</strong> bên phải → khẳng định carcinôm tế bào gai <strong>biệt hóa tốt</strong>'
              },
              leaders: [{ fromX: 822, fromY: 138, toPx: 592, toPy: 118, curve: -14 }]
            }
          ]
        },
        {
          id: 'fig-7',
          title: 'Hình 7 · Cầu sừng lớn xếp đồng tâm & Tế bào đa diện ái toan',
          time: '04:38 – 04:54',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_07.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn: thấy rõ cầu sừng đồng tâm ở giữa và các tế bào u hình đa diện bào tương nhiều màu hồng'
          },
          annotations: [
            {
              id: '36-7a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 356, py: 146, r: 44 }],
              note: {
                x: 822,
                y: 118,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng lớn</strong> ở giữa: các tế bào sừng hóa dẹt xếp vòng đồng tâm màu đỏ hồng'
              },
              leaders: [{ fromX: 822, fromY: 155, toPx: 400, toPy: 146, curve: -18 }]
            },
            {
              id: '36-7b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 162, py: 95, rx: 28, ry: 22 },
                { type: 'circle', px: 174, py: 196, r: 16 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào gai ác tính</strong> hình đa diện, bào tương nhiều màu hồng (có cả tế bào sừng hóa riêng lẻ)'
              },
              leaders: [{ fromX: 158, fromY: 165, toPx: 158, toPy: 196, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại rất lớn: Cầu liên bào ("thanh tà vẹt") & Nhân dị dạng',
          time: '04:55 – 05:30',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_08.jpg',
          imgY: 82,
          stageH: 548,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: cầu liên bào rõ nét như thanh tà vẹt bắc ngang khe sáng giữa các tế bào u'
          },
          annotations: [
            {
              id: '36-8a',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 245, py: 326, rx: 26, ry: 18 },
                { type: 'ellipse', px: 494, py: 314, rx: 26, ry: 18 }
              ],
              note: {
                x: 205,
                y: 458,
                w: 470,
                badge: 'MT1',
                html: '<strong>Cầu liên bào:</strong> nhiều đường hồng mảnh bắc ngang khe sáng giống <em>thanh tà vẹt đường ray xe lửa</em> (2 mũi tên dưới)'
              },
              leaders: [
                { fromX: 350, fromY: 458, toPx: 245, toPy: 344, curve: -18 },
                { fromX: 520, fromY: 458, toPx: 494, toPy: 332, curve: 18 }
              ]
            },
            {
              id: '36-8b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'circle', px: 318, py: 98, r: 22 }],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhân ác tính tăng sắc, dị dạng méo mó</strong> (tế bào sừng hóa sớm ở giữa)'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 296, toPy: 98, curve: -20 }]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Phân bào bất thường & Mô limphô hạch còn lại',
          time: '05:31 – 06:21',
          src: 'Hinh_anh_Giai_phau_benh/04_Anh_vi_the/Bai_36_Carcinom_te_bao_gai_di_can_hach/Bai36_AnhViThe_09.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Vùng ít biệt hóa hơn: thấy tế bào chứa nhiều chất sừng đỏ đậm, nhiều phân bào bất thường & mô limphô hạch còn sót'
          },
          annotations: [
            {
              id: '36-9a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 318, py: 36, r: 18 }],
              note: {
                x: 8,
                y: 68,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u chứa nhiều chất sừng</strong> (bắt màu đỏ đậm nổi bật ở phía trên)'
              },
              leaders: [{ fromX: 158, fromY: 98, toPx: 300, toPy: 36, curve: -20 }]
            },
            {
              id: '36-9b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 236, py: 96, r: 14 },
                { type: 'circle', px: 328, py: 92, r: 14 },
                { type: 'circle', px: 192, py: 234, r: 14 },
                { type: 'circle', px: 306, py: 274, r: 14 }
              ],
              note: {
                x: 8,
                y: 205,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhiều phân bào &amp; phân bào bất thường</strong> trong đám tế bào u (4 mũi tên xanh đậm)'
              },
              leaders: [
                { fromX: 158, fromY: 235, toPx: 178, toPy: 234, curve: -12 },
                { fromX: 158, fromY: 255, toPx: 292, toPy: 274, curve: 18 }
              ]
            },
            {
              id: '36-9c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 598, py: 105, rx: 34, ry: 28 },
                { type: 'ellipse', px: 513, py: 305, rx: 52, ry: 34 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô limphô còn lại của hạch</strong> (dấu * xanh nhạt) xen kẽ đám tế bào ung thư'
              },
              leaders: [
                { fromX: 822, fromY: 220, toPx: 632, toPy: 105, curve: -22 },
                { fromX: 822, fromY: 240, toPx: 565, toPy: 305, curve: 18 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Carcinôm tế bào gai di căn hạch (05:31)',
    items: [
      {
        color: '#881337',
        html: '<strong style="color:#881337">1. Đám tế bào gai ung thư xâm nhập:</strong> xếp đám đặc liên kết chặt chẽ, phá hủy nhu mô hạch (có thể xâm lấn cả vỏ bao sợi).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Biệt hóa tốt (Cầu sừng &amp; Cầu liên bào):</strong> bào tương nhiều ái toan, có <strong>cầu liên bào</strong> ("thanh tà vẹt") và tạo được <strong>cầu sừng</strong> đồng tâm.'
      },
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">3. Nhu mô hạch còn sót lại:</strong> còn các nang limphô thứ cấp và mô limphô bình thường chưa bị phá hủy hết.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Tính chất ác tính:</strong> nhân lớn tăng sắc, dị dạng méo mó, nhiều phân bào và phân bào bất thường.'
      }
    ]
  }
};
