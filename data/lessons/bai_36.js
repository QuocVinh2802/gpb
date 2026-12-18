// Bài 36: Carcinôm tế bào gai di căn hạch — Dữ liệu khoanh mục tiêu & ghi chú vi thể (đã đối chiếu toàn bộ pha video & dùng ảnh sạch)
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
          time: '00:53 – 01:46',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_01.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại thể: vùng mô hạch bình thường còn sót đối lập với vùng ung thư di căn trắng xám, có khoang bọc thoái hóa dịch'
          },
          annotations: [
            {
              id: '36-1a',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 132, py: 260, rx: 34, ry: 28 }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô hạch bình thường còn lại:</strong> vùng mô mềm vàng hồng chưa bị khối u xâm lấn'
              },
              leaders: [{ fromX: 158, fromY: 266, toPx: 98, toPy: 260, curve: 14 }]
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
                html: '<strong>Vùng di căn:</strong> mặt cắt trắng xám không đồng nhất, có chỗ thoái hóa tạo <strong>khoang bọc chứa dịch</strong>'
              },
              leaders: [{ fromX: 822, fromY: 162, toPx: 429, toPy: 155, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản (2 mẫu hạch 1 và 2)',
          time: '01:47 – 02:22',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_02.jpg',
          imgY: 78,
          stageH: 540,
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
              shapes: [
                { type: 'ellipse', px: 215, py: 112, rx: 32, ry: 26 },
                { type: 'ellipse', px: 455, py: 218, rx: 46, ry: 28 }
              ],
              note: {
                x: 8,
                y: 96,
                w: 150,
                badge: 'MT3',
                html: '<strong>Nang limphô &amp; nhu mô hạch còn sót:</strong> giữ cấu trúc nang thứ cấp ở hạch 1 và phần dưới hạch 2'
              },
              leaders: [
                { fromX: 158, fromY: 132, toPx: 183, toPy: 112, curve: -14 },
                { fromX: 158, fromY: 175, toPx: 409, toPy: 218, curve: 22 }
              ]
            },
            {
              id: '36-2b',
              mt: 'mt3',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 318, py: 44, rx: 28, ry: 16, rot: 25 },
                { type: 'ellipse', px: 576, py: 105, rx: 28, ry: 16, rot: 30 }
              ],
              note: {
                x: 822,
                y: 72,
                w: 150,
                badge: 'MT3',
                html: '<strong>Vỏ bao sợi của hạch:</strong> giới hạn bên ngoài cả hai mẫu hạch 1 và 2'
              },
              leaders: [{ fromX: 822, fromY: 102, toPx: 604, toPy: 105, curve: -14 }]
            },
            {
              id: '36-2c',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 298, py: 145, r: 22 },
                { type: 'ellipse', px: 495, py: 138, rx: 58, ry: 34 }
              ],
              note: {
                x: 822,
                y: 180,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào carcinôm di căn</strong> màu hồng kèm cầu sừng nằm sát dưới vỏ bao ở hạch 1 &amp; lan rộng ở hạch 2'
              },
              leaders: [{ fromX: 822, fromY: 220, toPx: 553, toPy: 138, curve: 14 }]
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
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_03.jpg',
          imgY: 78,
          stageH: 540,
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
              shapes: [{ type: 'ellipse', px: 288, py: 84, rx: 78, ry: 26 }],
              note: {
                x: 8,
                y: 84,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng lớn</strong> màu hồng đỏ đậm nằm ngay trong các đám tế bào ung thư dưới vỏ bao'
              },
              leaders: [{ fromX: 158, fromY: 112, toPx: 210, toPy: 84, curve: -16 }]
            },
            {
              id: '36-3b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 222, py: 207, rx: 32, ry: 24 },
                { type: 'ellipse', px: 472, py: 262, rx: 46, ry: 30 }
              ],
              note: {
                x: 822,
                y: 190,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào gai ung thư</strong> màu hồng xâm nhập sâu và chia cắt nhu mô hạch'
              },
              leaders: [{ fromX: 822, fromY: 228, toPx: 518, toPy: 262, curve: 14 }]
            },
            {
              id: '36-3c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 216, py: 134, rx: 28, ry: 22 },
                { type: 'ellipse', px: 392, py: 127, rx: 34, ry: 24 },
                { type: 'ellipse', px: 328, py: 302, rx: 38, ry: 32 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Nhu mô hạch còn sót lại</strong> (màu tím đậm) &amp; <strong>vỏ bao hạch</strong> phía trên bị mô u xâm lấn'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 328, toPy: 334, curve: -16 }]
            },
            {
              id: '36-3d',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'ellipse', px: 166, py: 66, rx: 26, ry: 14 },
                { type: 'ellipse', px: 572, py: 88, rx: 32, ry: 16, rot: 25 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Vỏ bao sợi của hạch:</strong> bị các đám tế bào ung thư đẩy sát và xâm nhập'
              },
              leaders: [{ fromX: 822, fromY: 110, toPx: 604, toPy: 88, curve: -14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Tế bào ung thư xâm lấn ra ngay trong vỏ bao sợi',
          time: '03:08 – 03:50',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_04.jpg',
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
                { type: 'ellipse', px: 142, py: 150, rx: 26, ry: 16 },
                { type: 'ellipse', px: 360, py: 225, rx: 26, ry: 16 },
                { type: 'ellipse', px: 472, py: 199, rx: 26, ry: 16 }
              ],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám nhỏ tế bào u xâm lấn vỏ bao sợi:</strong> bào tương hồng, nhân tăng sắc méo mó dị dạng'
              },
              leaders: [{ fromX: 822, fromY: 205, toPx: 498, toPy: 199, curve: -14 }]
            },
            {
              id: '36-4b',
              mt: 'mt1',
              color: '#0369a1',
              shapes: [
                { type: 'ellipse', px: 162, py: 249, rx: 32, ry: 22 },
                { type: 'ellipse', px: 288, py: 326, rx: 42, ry: 24 }
              ],
              note: {
                x: 215,
                y: 452,
                w: 440,
                badge: 'MT1',
                html: '<strong>Đám tế bào carcinôm dưới vỏ bao:</strong> tế bào nhiều bào tương, liên kết chặt chẽ, nhân lớn dị dạng (góc dưới trái)'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 288, toPy: 350, curve: -16 }]
            }
          ]
        },
        {
          id: 'fig-5',
          title: 'Hình 5 · Các đám tế bào gai tạo cầu sừng xen với mô hạch còn sót',
          time: '03:51 – 04:05',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_05.jpg',
          imgY: 78,
          stageH: 540,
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
                { type: 'ellipse', px: 332, py: 138, rx: 52, ry: 28 },
                { type: 'ellipse', px: 536, py: 270, rx: 36, ry: 28 },
                { type: 'ellipse', px: 84, py: 336, rx: 32, ry: 22 }
              ],
              note: {
                x: 8,
                y: 235,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng</strong> (khối chất sừng màu đỏ hồng xếp đồng tâm như củ hành)'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 116, toPy: 336, curve: 18 }]
            },
            {
              id: '36-5b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 58, py: 152, rx: 28, ry: 24 }],
              note: {
                x: 8,
                y: 108,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám nhỏ tế bào gai ung thư</strong> màu hồng xâm nhập giữa mô limphô'
              },
              leaders: [{ fromX: 158, fromY: 142, toPx: 86, toPy: 152, curve: -14 }]
            },
            {
              id: '36-5c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 365, py: 28, rx: 32, ry: 20 },
                { type: 'ellipse', px: 185, py: 173, rx: 34, ry: 32 },
                { type: 'ellipse', px: 240, py: 318, rx: 40, ry: 28 }
              ],
              note: {
                x: 225,
                y: 452,
                w: 440,
                badge: 'MT3',
                html: '<strong>Nhu mô hạch &amp; nang limphô còn sót</strong> (màu tím đậm) nằm chen giữa các đám tế bào ung thư'
              },
              leaders: [{ fromX: 435, fromY: 452, toPx: 240, toPy: 346, curve: -16 }]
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
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_06.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tế bào u liên kết chặt chẽ thành đám đặc (đặc điểm carcinôm) trên nền hạch; bào tương hồng, tạo cầu sừng'
          },
          annotations: [
            {
              id: '36-6a',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 165, py: 73, rx: 28, ry: 22 },
                { type: 'ellipse', px: 205, py: 218, rx: 32, ry: 24 },
                { type: 'ellipse', px: 532, py: 204, rx: 32, ry: 24 },
                { type: 'ellipse', px: 100, py: 315, rx: 28, ry: 20 }
              ],
              note: {
                x: 8,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đám tế bào gai ung thư:</strong> hình đa diện, bào tương nhiều màu hồng, liên kết chặt chẽ trên nền hạch'
              },
              leaders: [
                { fromX: 158, fromY: 195, toPx: 173, toPy: 218, curve: -14 },
                { fromX: 158, fromY: 225, toPx: 100, toPy: 295, curve: 14 }
              ]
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
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_07.jpg',
          imgY: 78,
          stageH: 538,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Phóng đại lớn: thấy rõ cầu sừng đồng tâm ở giữa và các tế bào u hình đa diện, nhiều tế bào sừng hóa riêng lẻ'
          },
          annotations: [
            {
              id: '36-7a',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'circle', px: 356, py: 142, r: 46 }],
              note: {
                x: 822,
                y: 118,
                w: 150,
                badge: 'MT2',
                html: '<strong>Cầu sừng lớn</strong> ở giữa: các tế bào sừng hóa dẹt xếp vòng đồng tâm màu đỏ hồng'
              },
              leaders: [{ fromX: 822, fromY: 155, toPx: 402, toPy: 142, curve: -18 }]
            },
            {
              id: '36-7b',
              mt: 'mt1',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 178, py: 78, rx: 28, ry: 22 },
                { type: 'circle', px: 180, py: 194, r: 16 },
                { type: 'ellipse', px: 136, py: 280, rx: 26, ry: 20 },
                { type: 'circle', px: 422, py: 342, r: 16 }
              ],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào gai ác tính</strong> hình đa diện, bào tương nhiều màu hồng (có cả tế bào sừng hóa riêng lẻ)'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 164, toPy: 194, curve: 14 },
                { fromX: 158, fromY: 195, toPx: 110, toPy: 280, curve: 16 }
              ]
            }
          ]
        },
        {
          id: 'fig-8',
          title: 'Hình 8 · Phóng đại rất lớn: Cầu liên bào ("thanh tà vẹt") & Nhân dị dạng',
          time: '04:55 – 05:30',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_08.jpg',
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
                { type: 'ellipse', px: 248, py: 334, rx: 26, ry: 18 },
                { type: 'ellipse', px: 500, py: 316, rx: 26, ry: 18 }
              ],
              note: {
                x: 205,
                y: 458,
                w: 470,
                badge: 'MT1',
                html: '<strong>Cầu liên bào:</strong> nhiều đường hồng mảnh bắc ngang khe sáng giống <em>thanh tà vẹt đường ray xe lửa</em>'
              },
              leaders: [
                { fromX: 350, fromY: 458, toPx: 248, toPy: 352, curve: -18 },
                { fromX: 520, fromY: 458, toPx: 500, toPy: 334, curve: 18 }
              ]
            },
            {
              id: '36-8b',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'circle', px: 316, py: 97, r: 22 }],
              note: {
                x: 8,
                y: 105,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhân ác tính tăng sắc, dị dạng méo mó</strong> (tế bào sừng hóa sớm ở giữa)'
              },
              leaders: [{ fromX: 158, fromY: 140, toPx: 294, toPy: 97, curve: -20 }]
            }
          ]
        },
        {
          id: 'fig-9',
          title: 'Hình 9 · Phân bào bất thường & Mô limphô hạch còn lại',
          time: '05:31 – 06:21',
          src: 'Hinh_anh_Web/Bai_36/Bai36_Clean_09.jpg',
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
              shapes: [{ type: 'circle', px: 326, py: 38, r: 18 }],
              note: {
                x: 8,
                y: 68,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào u chứa nhiều chất sừng</strong> (bắt màu đỏ đậm nổi bật ở phía trên)'
              },
              leaders: [{ fromX: 158, fromY: 98, toPx: 308, toPy: 38, curve: -20 }]
            },
            {
              id: '36-9b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 242, py: 99, r: 14 },
                { type: 'circle', px: 337, py: 94, r: 14 },
                { type: 'circle', px: 194, py: 234, r: 14 },
                { type: 'circle', px: 312, py: 276, r: 14 }
              ],
              note: {
                x: 8,
                y: 205,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nhiều phân bào &amp; phân bào bất thường</strong> trong các đám tế bào u'
              },
              leaders: [
                { fromX: 158, fromY: 235, toPx: 180, toPy: 234, curve: -12 },
                { fromX: 158, fromY: 255, toPx: 298, toPy: 276, curve: 18 }
              ]
            },
            {
              id: '36-9c',
              mt: 'mt3',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 598, py: 106, rx: 34, ry: 28 },
                { type: 'ellipse', px: 123, py: 206, rx: 30, ry: 24 },
                { type: 'ellipse', px: 514, py: 305, rx: 52, ry: 34 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT3',
                html: '<strong>Mô limphô còn lại của hạch</strong> xen kẽ giữa các đám tế bào ung thư'
              },
              leaders: [
                { fromX: 822, fromY: 220, toPx: 632, toPy: 106, curve: -22 },
                { fromX: 822, fromY: 240, toPx: 566, toPy: 305, curve: 18 }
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
