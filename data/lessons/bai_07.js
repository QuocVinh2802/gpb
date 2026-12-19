// Bài 07: Viêm lao hạch — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '07',
  title: 'Viêm lao hạch',
  subtitle: 'Viêm hạt mạn tính đặc hiệu do vi khuẩn lao ở hạch lymphô (Tuberculous Lymphadenitis)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> <strong>Viêm lao hạch</strong> là dạng viêm mạn tính đặc hiệu với tổn thương vi thể đặc trưng là <strong>nang lao</strong> — cơ chế giúp cơ thể khu trú, nhốt giữ tác nhân khó bị tiêu diệt như vi khuẩn lao. Nang lao hình thành qua <strong>đáp ứng miễn dịch qua trung gian tế bào</strong>: tế bào T hỗ trợ <strong>CD4</strong> tiết các chất trung gian hóa học làm chuyển dạng đại thực bào thành <strong>tế bào dạng biểu mô</strong> và hòa nhập thành <strong>đại bào Langhans</strong>; tế bào T gây độc <strong>CD8</strong> tiêu hủy các đại thực bào mang vi khuẩn lao tạo <strong>chất hoại tử bã đậu</strong> ở trung tâm. Lâm sàng thường gặp hạch vùng cổ, nách, trên đòn, to thành chuỗi, tròn, chắc, kích thước <strong>1–4 cm</strong>.',

  objectives: [
    { key: 'mt1', label: 'MT1 Nang lao (4 thành phần)', color: '#be123c', text: 'Nang lao: tế bào dạng biểu mô, đại bào Langhans, chất hoại tử bã đậu, viền lymphô bào – tương bào.' },
    { key: 'mt2', label: 'MT2 Mô lymphô bình thường', color: '#1d4ed8', text: 'Mô lymphô bình thường còn lại của hạch.' }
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
          title: 'Hình 1 · Đại thể mặt cắt hạch lymphô viêm lao',
          time: '01:20 – 02:06',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_01.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Hạch lao to 1–4 cm (thường ở cổ, nách, trên đòn), tròn, chắc; mặt cắt nổi bật nhiều vùng vàng trắng tương phản mô hạch xám đậm'
          },
          annotations: [
            {
              id: '07-1a',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 206, py: 118, rx: 58, ry: 66, dashed: true }],
              note: {
                x: 8,
                y: 70,
                w: 150,
                html: '<strong>Nang lao trên mặt cắt:</strong> các vùng màu vàng trắng kích thước lớn, nhiều nang hợp lại chiếm phần lớn diện cắt hạch'
              },
              leaders: [{ fromX: 158, fromY: 108, toPx: 148, toPy: 118, curve: -10 }]
            },
            {
              id: '07-1b',
              mt: 'clinical',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 192, py: 106, rx: 32, ry: 34 }],
              note: {
                x: 8,
                y: 215,
                w: 150,
                html: '<strong>Chất hoại tử bã đậu</strong> (<em>caseous</em>): khối màu vàng kem, mềm, khô vụn giống phô mai nằm ở trung tâm nang lao'
              },
              leaders: [{ fromX: 158, fromY: 245, toPx: 170, toPy: 130, curve: 14 }]
            },
            {
              id: '07-1c',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 472, py: 202, rx: 54, ry: 50, rot: -15 }],
              note: {
                x: 822,
                y: 155,
                w: 150,
                html: '<strong>Nhu mô hạch bình thường còn lại:</strong> phần mô màu xám đậm chưa bị hoại tử bã đậu thay thế hoàn toàn'
              },
              leaders: [{ fromX: 822, fromY: 198, toPx: 524, toPy: 202, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-2a',
          title: 'Hình 2a · Nhận diện cấu trúc hạch lymphô ở độ phóng đại nhỏ nhất',
          time: '02:47 – 03:10',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_02.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Độ phóng đại nhỏ nhất: nhận diện vỏ bao sợi bao quanh và nhu mô hạch màu tím đậm đặc trưng của mô lymphô'
          },
          annotations: [
            {
              id: '07-2a-1',
              mt: 'mt2',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 296, py: 90, rx: 34, ry: 11, rot: -38 }],
              note: {
                x: 8,
                y: 80,
                w: 150,
                badge: 'MT2',
                html: '<strong>Vỏ bao sợi của hạch:</strong> dải mô liên kết sợi màu hồng bao bọc bên ngoài nhu mô hạch'
              },
              leaders: [{ fromX: 158, fromY: 115, toPx: 270, toPy: 104, curve: -12 }]
            },
            {
              id: '07-2a-2',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 438, py: 66, rx: 46, ry: 22, rot: -15 },
                { type: 'ellipse', px: 562, py: 134, rx: 34, ry: 44, rot: -8 }
              ],
              note: {
                x: 822,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nhu mô hạch bình thường:</strong> phần mô lymphô bắt màu tím đậm dày đặc còn lại ở vùng vỏ và cận vỏ hạch'
              },
              leaders: [
                { fromX: 822, fromY: 135, toPx: 482, toPy: 62, curve: -14 },
                { fromX: 822, fromY: 165, toPx: 596, toPy: 134, curve: 10 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Phân bố nang lao, trung tâm mầm & mô hạch bình thường còn lại',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (03:11 – 04:08)',
      figures: [
        {
          id: 'fig-2b',
          title: 'Hình 2b · Các nang lao màu hồng trong nhu mô hạch, trung tâm mầm & mô mỡ ngoài hạch',
          time: '03:11 – 03:42',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_02.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Nhiều nang lao màu hồng tương phản rõ trên nền lymphô bào tím đậm, thường hợp lưu thành mảng rất lớn'
          },
          annotations: [
            {
              id: '07-2b-1',
              mt: 'mt1',
              color: '#be123c',
              shapes: [
                { type: 'ellipse', px: 300, py: 158, rx: 32, ry: 28 },
                { type: 'ellipse', px: 374, py: 254, rx: 68, ry: 52, dashed: true }
              ],
              note: {
                x: 8,
                y: 130,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nang lao hợp lưu lớn:</strong> nhiều cấu trúc màu hồng hợp lại thành nang lao kích thước rất lớn trong nhu mô hạch'
              },
              leaders: [
                { fromX: 158, fromY: 160, toPx: 268, toPy: 158, curve: -12 },
                { fromX: 158, fromY: 195, toPx: 306, toPy: 254, curve: 12 }
              ]
            },
            {
              id: '07-2b-2',
              mt: 'mt1',
              color: '#db2777',
              shapes: [
                { type: 'circle', px: 499, py: 145, r: 16 },
                { type: 'ellipse', px: 518, py: 274, rx: 28, ry: 22, rot: -25 }
              ],
              note: {
                x: 460,
                y: 446,
                w: 340,
                badge: 'MT1',
                html: '<strong>Nang lao rải rác:</strong> các ổ màu hồng tròn hoặc bầu dục nằm tách biệt lẫn cận rìa trên nền lymphô bào tím đậm'
              },
              leaders: [
                { fromX: 665, fromY: 446, toPx: 499, toPy: 161, curve: -18 },
                { fromX: 688, fromY: 446, toPx: 518, toPy: 296, curve: 10 }
              ]
            },
            {
              id: '07-2b-4',
              mt: 'mt2',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 604, py: 38, rx: 24, ry: 22, rot: 20, dashed: true }],
              note: {
                x: 822,
                y: 60,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mô mỡ ngoài hạch:</strong> các tế bào mỡ sáng, dạng lưới mảnh nằm bên ngoài vỏ bao sợi của hạch'
              },
              leaders: [{ fromX: 822, fromY: 88, toPx: 626, toPy: 38, curve: -10 }]
            },
            {
              id: '07-2b-3',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [
                { type: 'circle', px: 546, py: 39, r: 14 },
                { type: 'circle', px: 577, py: 78, r: 14 }
              ],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT2',
                html: '<strong>Trung tâm mầm của nang lymphô thứ cấp:</strong> cấu trúc tròn màu tím nhạt nằm tại vùng vỏ hạch bình thường còn lại'
              },
              leaders: [
                { fromX: 822, fromY: 215, toPx: 558, toPy: 45, curve: -14 },
                { fromX: 822, fromY: 238, toPx: 589, toPy: 83, curve: 10 }
              ]
            }
          ]
        },
        {
          id: 'fig-3a',
          title: 'Hình 3a · Nang lao nhiều kích cỡ trên nền mô hạch bình thường & tâm mầm',
          time: '03:42 – 04:08',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_03.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Độ phóng đại trung bình: đối chiếu các nang lao màu hồng nhiều kích cỡ với nền mô hạch tím đậm và tâm mầm nang lymphô thứ cấp'
          },
          annotations: [
            {
              id: '07-3a-1',
              mt: 'mt1',
              color: '#be123c',
              shapes: [
                { type: 'circle', px: 132, py: 114, r: 22 },
                { type: 'ellipse', px: 242, py: 68, rx: 42, ry: 30, rot: -25 }
              ],
              note: {
                x: 8,
                y: 72,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nang lao nhiều kích cỡ:</strong> khối màu hồng giới hạn khá rõ nổi bật trên nền mô hạch tím đậm'
              },
              leaders: [
                { fromX: 158, fromY: 95, toPx: 202, toPy: 76, curve: -12 },
                { fromX: 158, fromY: 115, toPx: 110, toPy: 114, curve: 10 }
              ]
            },
            {
              id: '07-3a-2',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 238, py: 276, rx: 52, ry: 34, rot: -15, dashed: true }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mô hạch bình thường còn lại:</strong> nền lymphô bào dày đặc bắt màu tím đậm nằm xen kẽ quanh các nang lao'
              },
              leaders: [{ fromX: 158, fromY: 270, toPx: 188, toPy: 276, curve: 10 }]
            },
            {
              id: '07-3a-3',
              mt: 'mt2',
              color: '#0369a1',
              shapes: [{ type: 'circle', px: 576, py: 334, r: 22 }],
              note: {
                x: 822,
                y: 260,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tâm mầm của nang lymphô thứ cấp:</strong> vùng tròn bắt màu tím nhạt hơn nằm gọn trong mô hạch còn lại'
              },
              leaders: [{ fromX: 822, fromY: 305, toPx: 598, toPy: 334, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Nang lao nhỏ, nang lao lớn hoại tử bã đậu & đại bào Langhans (vật kính trung bình)',
      subHeading: 'Mục tiêu 1 · (04:09 – 05:20)',
      figures: [
        {
          id: 'fig-3b',
          title: 'Hình 3b · Phân biệt nang lao nhỏ chưa hoại tử & nang lao lớn có hoại tử bã đậu ở giữa',
          time: '04:09 – 04:52',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_03.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Nang lao nhỏ chưa có hoại tử trung tâm; nhiều nang nhỏ hợp lưu thành nang lao lớn chứa vùng hoại tử bã đậu hồng đậm ở giữa'
          },
          annotations: [
            {
              id: '07-3b-1',
              mt: 'mt1',
              color: '#db2777',
              shapes: [
                { type: 'ellipse', px: 244, py: 69, rx: 42, ry: 30, rot: -25 },
                { type: 'ellipse', px: 560, py: 38, rx: 28, ry: 34, rot: 12 }
              ],
              note: {
                x: 8,
                y: 70,
                w: 150,
                badge: 'MT1',
                html: '<strong>Các nang lao nhỏ chưa có hoại tử ở giữa:</strong> cấu tạo toàn bộ bởi thành phần tế bào, chưa xuất hiện vùng hoại tử trung tâm'
              },
              leaders: [{ fromX: 158, fromY: 105, toPx: 204, toPy: 74, curve: -12 }]
            },
            {
              id: '07-3b-2',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 398, py: 230, rx: 112, ry: 112, dashed: true }],
              note: {
                x: 822,
                y: 180,
                w: 150,
                badge: 'MT1',
                html: '<strong>Nang lao lớn hợp lưu:</strong> do nhiều nang lao nhỏ kết hợp lại, bao quanh vùng hoại tử bã đậu là các thành phần tế bào của nang lao'
              },
              leaders: [{ fromX: 822, fromY: 222, toPx: 510, toPy: 230, curve: 12 }]
            },
            {
              id: '07-3b-3',
              mt: 'mt1',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 384, py: 248, rx: 44, ry: 82, rot: -8 }],
              note: {
                x: 370,
                y: 446,
                w: 360,
                badge: 'MT1',
                html: '<strong>Chất hoại tử bã đậu ở giữa nang lao lớn:</strong> vùng màu hồng đậm gần như đỏ, dạng hạt mịn, vô định hình và không chứa tế bào'
              },
              leaders: [{ fromX: 554, fromY: 446, toPx: 384, toPy: 330, curve: 0 }]
            }
          ]
        },
        {
          id: 'fig-3c',
          title: 'Hình 3c · Nhận diện các đại bào Langhans ở độ phóng đại trung bình',
          time: '04:53 – 05:20',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_03.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Ở độ phóng đại trung bình đã thấy rõ đại bào Langhans kích thước rất lớn; các chấm tím nhạt li ti là tế bào dạng biểu mô cần vật kính lớn hơn'
          },
          annotations: [
            {
              id: '07-3c-1',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 238, py: 78, r: 12 },
                { type: 'circle', px: 307, py: 107, r: 13 },
                { type: 'circle', px: 329, py: 244, r: 12 }
              ],
              note: {
                x: 8,
                y: 115,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đại bào Langhans rải rác trong nang lao:</strong> tế bào khổng lồ bào tương hồng nổi bật và nhiều nhân sậm màu ở ngoại vi'
              },
              leaders: [
                { fromX: 158, fromY: 135, toPx: 226, toPy: 78, curve: -14 },
                { fromX: 158, fromY: 155, toPx: 294, toPy: 107, curve: -6 },
                { fromX: 158, fromY: 180, toPx: 317, toPy: 244, curve: 14 }
              ]
            },
            {
              id: '07-3c-2',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [
                { type: 'circle', px: 558, py: 142, r: 15 },
                { type: 'circle', px: 449, py: 244, r: 13 },
                { type: 'circle', px: 539, py: 276, r: 13 }
              ],
              note: {
                x: 822,
                y: 140,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đại bào Langhans điển hình quanh vùng hoại tử:</strong> kích thước rất lớn dễ nhận biết ngay từ vật kính trung bình; xung quanh là nền tế bào dạng biểu mô lấm tấm tím nhạt'
              },
              leaders: [
                { fromX: 822, fromY: 165, toPx: 573, toPy: 142, curve: -12 },
                { fromX: 822, fromY: 198, toPx: 462, toPy: 244, curve: 6 },
                { fromX: 822, fromY: 222, toPx: 552, toPy: 276, curve: 14 }
              ]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 4,
      heading: '3. Phân tích chi tiết các thành phần nang lao ở độ phóng đại lớn',
      subHeading: 'Mục tiêu 1 · (05:21 – 07:16)',
      figures: [
        {
          id: 'fig-4a',
          title: 'Hình 4a · Chất hoại tử bã đậu & đại bào Langhans điển hình hình móng ngựa',
          time: '05:21 – 06:18',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_04.jpg',
          imgY: 70,
          stageH: 470,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Quan sát nang lao đi từ trong ra ngoài (trái sang phải): từ trung tâm hoại tử bã đậu ra lớp đại bào Langhans và tế bào dạng biểu mô'
          },
          annotations: [
            {
              id: '07-4a-1',
              mt: 'mt1',
              color: '#be123c',
              shapes: [{ type: 'ellipse', px: 92, py: 105, rx: 76, ry: 72, rot: -15, dashed: true }],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chất hoại tử bã đậu</strong> ở góc trên trái (trung tâm nang lao): chất vô định hình dạng hạt, bắt màu hồng đậm, không còn cấu trúc tế bào'
              },
              leaders: [{ fromX: 158, fromY: 135, toPx: 18, toPy: 105, curve: -10 }]
            },
            {
              id: '07-4a-2',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 421, py: 211, rx: 27, ry: 40, rot: 6 }],
              note: {
                x: 822,
                y: 165,
                w: 150,
                badge: 'MT1',
                html: '<strong>Đại bào Langhans điển hình:</strong> tế bào khổng lồ bào tương màu hồng phong phú, nhiều nhân bầu dục sáng xếp vòng quanh ngoại vi như <strong>hình móng ngựa</strong>'
              },
              leaders: [{ fromX: 822, fromY: 210, toPx: 448, toPy: 211, curve: 10 }]
            }
          ]
        },
        {
          id: 'fig-4b',
          title: 'Hình 4b · Nhận diện tế bào dạng biểu mô xung quanh đại bào Langhans',
          time: '06:19 – 07:16',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_04.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Đại bào Langhans do các tế bào dạng biểu mô hòa nhập tạo thành nên có hình thái nhân hoàn toàn tương đồng để đối chiếu'
          },
          annotations: [
            {
              id: '07-4b-1',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 368, py: 148, r: 12 },
                { type: 'circle', px: 342, py: 243, r: 12 },
                { type: 'circle', px: 320, py: 270, r: 12 }
              ],
              note: {
                x: 8,
                y: 145,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào dạng biểu mô:</strong> nhân hình bầu dục thuôn, sáng màu, có một hạch nhân nhỏ nằm rải rác quanh đại bào Langhans'
              },
              leaders: [
                { fromX: 158, fromY: 165, toPx: 356, toPy: 148, curve: -14 },
                { fromX: 158, fromY: 195, toPx: 330, toPy: 243, curve: 6 },
                { fromX: 158, fromY: 220, toPx: 308, toPy: 270, curve: 14 }
              ]
            },
            {
              id: '07-4b-2',
              mt: 'mt1',
              color: '#b45309',
              shapes: [
                { type: 'circle', px: 485, py: 178, r: 13 },
                { type: 'circle', px: 487, py: 263, r: 13 }
              ],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT1',
                html: '<strong>Bào tương tế bào dạng biểu mô:</strong> bào tương nhiều, bắt màu hồng nhưng ranh giới mờ, trông như dính kết chặt nhau giống tế bào biểu mô'
              },
              leaders: [
                { fromX: 822, fromY: 182, toPx: 498, toPy: 178, curve: -10 },
                { fromX: 822, fromY: 218, toPx: 500, toPy: 263, curve: 12 }
              ]
            },
            {
              id: '07-4b-3',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 421, py: 211, rx: 26, ry: 38, rot: 6, dashed: true }],
              note: {
                x: 410,
                y: 446,
                w: 360,
                badge: 'MT1',
                html: '<strong>Mẹo đối chiếu nhân:</strong> quan sát nhân bầu dục sáng có hạch nhân nhỏ của đại bào Langhans rồi tìm các nhân tương tự xung quanh sẽ nhận ra ngay tế bào dạng biểu mô'
              },
              leaders: [{ fromX: 591, fromY: 446, toPx: 421, toPy: 249, curve: 0 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 5,
      heading: '4. Viền lymphô bào – tương bào tại vùng tiếp giáp nang lao & mô hạch',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (07:17 – 07:55)',
      figures: [
        {
          id: 'fig-5',
          title: 'Hình 5 · Viền lymphô bào – tương bào ở vùng tiếp giáp giữa nang lao và mô hạch bình thường',
          time: '07:17 – 07:55',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_07/Bai07_Clean_05.jpg',
          imgY: 70,
          stageH: 528,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Di chuyển ra rìa ngoài nang lao nơi tiếp giáp mô hạch tím đậm: thấy rải rác các lymphô bào nhỏ và tương bào trên nền hồng của nang lao'
          },
          annotations: [
            {
              id: '07-5a',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [
                { type: 'circle', px: 478, py: 26, r: 10 },
                { type: 'circle', px: 485, py: 81, r: 10 }
              ],
              note: {
                x: 822,
                y: 55,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lymphô bào nhỏ:</strong> nhân tròn nhỏ, bắt màu tím đậm đồng nhất, bào tương rất ít, nằm rải rác ở viền ngoài nang lao'
              },
              leaders: [
                { fromX: 822, fromY: 75, toPx: 488, toPy: 26, curve: -12 },
                { fromX: 822, fromY: 98, toPx: 495, toPy: 81, curve: 10 }
              ]
            },
            {
              id: '07-5b',
              mt: 'mt1',
              color: '#be123c',
              shapes: [{ type: 'circle', px: 542, py: 104, r: 12 }],
              note: {
                x: 822,
                y: 195,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tương bào:</strong> tế bào lớn hơn lymphô bào, nhân tròn lệch về một phía, bào tương nhiều hơn; hợp cùng lymphô bào tạo <strong>viền lymphô bào – tương bào</strong>'
              },
              leaders: [{ fromX: 822, fromY: 225, toPx: 554, toPy: 108, curve: 14 }]
            },
            {
              id: '07-5c',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 108, py: 185, rx: 48, ry: 92, rot: 12, dashed: true }],
              note: {
                x: 8,
                y: 125,
                w: 150,
                badge: 'MT2',
                html: '<strong>Mô hạch bình thường tiếp giáp:</strong> vùng lymphô bào dày đặc màu tím đậm bao quanh rìa ngoài nang lao màu hồng'
              },
              leaders: [{ fromX: 158, fromY: 170, toPx: 60, toPy: 185, curve: -10 }]
            },
            {
              id: '07-5d',
              mt: 'mt1',
              color: '#7e22ce',
              shapes: [{ type: 'ellipse', px: 376, py: 138, rx: 32, ry: 44, rot: -18, dashed: true }],
              note: {
                x: 370,
                y: 446,
                w: 350,
                badge: 'MT1',
                html: '<strong>Đại bào Langhans &amp; tế bào dạng biểu mô</strong> bên trong nang lao nằm ngay kế cận vùng viền lymphô bào – tương bào'
              },
              leaders: [{ fromX: 546, fromY: 446, toPx: 376, toPy: 182, curve: 0 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Viêm lao hạch (07:36 – 08:01)',
    items: [
      {
        color: '#be123c',
        html: '<strong style="color:#be123c">1. Chất hoại tử bã đậu:</strong> nằm ở trung tâm nang lao lớn; đại thể màu vàng kem khô vụn như phô mai, vi thể là vùng hồng đậm vô định hình dạng hạt, không có tế bào.'
      },
      {
        color: '#7e22ce',
        html: '<strong style="color:#7e22ce">2. Đại bào Langhans:</strong> tế bào khổng lồ nhiều bào tương màu hồng, nhiều nhân bầu dục sáng xếp vòng quanh như hình móng ngựa (do tế bào dạng biểu mô hòa nhập tạo thành).'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">3. Tế bào dạng biểu mô:</strong> nhân bầu dục sáng có một hạch nhân nhỏ giống nhân đại bào Langhans, bào tương hồng nhiều nhưng ranh giới mờ tạo cảm giác dính kết.'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">4. Viền lymphô bào – tương bào &amp; Mô hạch bình thường còn lại:</strong> lymphô bào nhỏ và tương bào viền ngoài nang lao, đặt trên nền nhu mô hạch tím đậm còn vỏ bao sợi và trung tâm mầm nang lymphô thứ cấp.'
      }
    ]
  }
};
