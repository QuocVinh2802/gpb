// Bài 04: HSIL cổ tử cung — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '04',
  title: 'HSIL cổ tử cung',
  subtitle: 'Tổn thương trong biểu mô gai bậc cao (High-grade Squamous Intraepithelial Lesion)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Cơ chế &amp; Phân loại (WHO 2014):</strong> Nghịch sản là biểu hiện hình thái của tình trạng rối loạn tăng sinh tế bào do chuỗi đột biến (ở cổ tử cung thường xuất phát tại <strong>vùng chuyển dạng</strong>, liên quan chặt chẽ với nhiễm <strong>virus HPV</strong>). Phân loại WHO 2014 chia làm <strong>LSIL</strong> (nghịch sản nhẹ — giới hạn 1/3 dưới) và <strong>HSIL</strong> (gồm nghịch sản vừa, <strong>nghịch sản nặng</strong> và <strong>carcinôm tại chỗ</strong>). Vì đại thể HSIL rất giống lộ tuyến chuyển sản gai nên cần tầm soát định kỳ bằng phết mỏng tế bào học cổ tử cung; xử trí HSIL bằng cắt vòng điện hoặc khoét chóp cổ tử cung.',

  objectives: [
    {
      key: 'mt1',
      label: 'MT1 Nghịch sản nặng',
      color: '#1d4ed8',
      text: 'Tổn thương nghịch sản nặng: tế bào sắp xếp thẳng góc màng đáy, hình dạng & kích thước thay đổi, nhân tăng sắc méo mó, phân bào tăng không giới hạn lớp đáy, lan tới 1/3 trên chiều dày biểu mô nhưng lớp tế bào bề mặt vẫn có nhân dẹt bình thường.'
    },
    {
      key: 'mt2',
      label: 'MT2 Carcinôm tại chỗ',
      color: '#881337',
      text: 'Carcinôm tại chỗ: hình ảnh nghịch sản chiếm toàn bộ chiều dày biểu mô, lớp tế bào bề mặt có nhân tăng sắc méo mó.'
    }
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
          title: 'Hình 1 · Sơ đồ & đối chiếu vi thể các mức độ nghịch sản cổ tử cung (WHO 2014)',
          time: '00:34 – 01:45',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_01.jpg',
          imgY: 68,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tiến triển từ biểu mô bình thường → LSIL (nghịch sản nhẹ) → HSIL (nghịch sản vừa, nghịch sản nặng, carcinôm tại chỗ)'
          },
          annotations: [
            {
              id: '04-1a',
              mt: 'clinical',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 190, py: 280, rx: 56, ry: 68, dashed: true }],
              note: {
                x: 8,
                y: 150,
                w: 150,
                html: '<strong>LSIL (Nghịch sản nhẹ):</strong> rối loạn kích thước, nhân tăng sắc và định hướng tế bào còn giới hạn ở <strong>1/3 dưới</strong> bề dày biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 224, toPx: 134, toPy: 280, curve: -12 }]
            },
            {
              id: '04-1b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 444, py: 280, rx: 56, ry: 68 }],
              note: {
                x: 340,
                y: 446,
                w: 300,
                badge: 'MT1',
                html: '<strong>HSIL — Nghịch sản nặng:</strong> biến đổi lan lên <strong>1/3 trên</strong> bề dày biểu mô nhưng còn chừa lại lớp tế bào bề mặt bình thường (nghịch sản vừa lên 1/3 giữa)'
              },
              leaders: [{ fromX: 540, fromY: 446, toPx: 444, toPy: 348, curve: -10 }]
            },
            {
              id: '04-1c',
              mt: 'mt2',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 574, py: 280, rx: 56, ry: 68 }],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT2',
                html: '<strong>HSIL — Carcinôm tại chỗ:</strong> tế bào nghịch sản chiếm <strong>toàn bộ chiều dày</strong> biểu mô kể cả lớp bề mặt; WHO 2014 gộp cùng nhóm HSIL'
              },
              leaders: [{ fromX: 822, fromY: 224, toPx: 630, toPy: 280, curve: 12 }]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Hình ảnh đại thể tổn thương HSIL khi thăm khám phụ khoa',
          time: '01:46 – 02:01',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_02.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đại thể HSIL giống cổ tử cung lộ tuyến chuyển sản gai nên dễ bị bỏ sót nếu chỉ khám mắt thường — cần tầm soát tế bào học định kỳ'
          },
          annotations: [
            {
              id: '04-2a',
              mt: 'clinical',
              color: '#881337',
              shapes: [{ type: 'ellipse', px: 336, py: 158, rx: 82, ry: 62 }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                html: '<strong>Vùng tổn thương quanh lỗ ngoài:</strong> màu đỏ, gồ ghề nhẹ, đại thể giống hệt lộ tuyến chuyển sản gai nên khó phân biệt bằng mắt thường'
              },
              leaders: [{ fromX: 822, fromY: 168, toPx: 418, toPy: 158, curve: -10 }]
            },
            {
              id: '04-2b',
              mt: 'clinical',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 282, py: 256, rx: 68, ry: 34, dashed: true }],
              note: {
                x: 8,
                y: 160,
                w: 150,
                html: '<strong>Niêm mạc cổ ngoài lân cận:</strong> hồng trơn láng; cần làm phết mỏng tế bào học cổ tử cung định kỳ để phát hiện sớm tiền ung thư'
              },
              leaders: [{ fromX: 158, fromY: 222, toPx: 214, toPy: 256, curve: 12 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Toàn cảnh mẫu sinh thiết & Đối chiếu biểu mô lát tầng bình thường',
      subHeading: 'Phân biệt nhanh vùng biểu mô hồng lợt (bình thường) và tím đậm (nghịch sản) · (02:43 – 04:20)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Toàn cảnh mẫu sinh thiết kềm bấm cổ tử cung ở vật kính nhỏ nhất',
          time: '02:43 – 03:33',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_03.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Mẫu sinh thiết kềm bấm kích thước nhỏ: hai cực đối lập rõ giữa phần biểu mô tím đậm (nghịch sản) và mảnh biểu mô hồng lợt (bình thường)'
          },
          annotations: [
            {
              id: '04-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 382, py: 64, rx: 146, ry: 24, rot: 10 }],
              note: {
                x: 822,
                y: 74,
                w: 150,
                badge: 'MT1',
                html: '<strong>Biểu mô nghịch sản màu tím đậm:</strong> do rối loạn tăng sinh nên mật độ tế bào rất cao, nhân lớn tăng sắc dị dạng chiếm ưu thế màu tím'
              },
              leaders: [{ fromX: 822, fromY: 106, toPx: 524, toPy: 86, curve: -10 }]
            },
            {
              id: '04-3b',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 440, py: 258, rx: 38, ry: 16, rot: -26 }],
              note: {
                x: 822,
                y: 244,
                w: 150,
                html: '<strong>Mảnh biểu mô lát tầng bình thường màu hồng lợt:</strong> mật độ tế bào bình thường nên nổi bật chủ yếu màu hồng của bào tương'
              },
              leaders: [{ fromX: 822, fromY: 288, toPx: 474, toPy: 244, curve: 12 }]
            },
            {
              id: '04-3c',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 178, py: 156, rx: 34, ry: 22, rot: 10 }],
              note: {
                x: 8,
                y: 74,
                w: 150,
                html: '<strong>Vị trí kềm bấm sinh thiết nghiến vào mẫu mô:</strong> làm nhân các tế bào viêm và tế bào sợi bị ép dẹp và kéo dài dọc bờ mô'
              },
              leaders: [{ fromX: 158, fromY: 124, toPx: 144, toPy: 156, curve: -12 }]
            },
            {
              id: '04-3d',
              mt: 'clinical',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 332, py: 168, rx: 86, ry: 52, dashed: true }],
              note: {
                x: 8,
                y: 230,
                w: 150,
                html: '<strong>Mô đệm sợi xơ xuất huyết &amp; thâm nhập tế bào viêm</strong> nằm ở trung tâm mảnh sinh thiết, phía dưới lớp biểu mô'
              },
              leaders: [{ fromX: 158, fromY: 274, toPx: 248, toPy: 184, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Chi tiết mảnh biểu mô lát tầng bình thường & hình ảnh đối chứng nguyên vẹn',
          time: '03:34 – 04:20',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_04.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Đối chiếu biểu mô bình thường: nhân nhỏ đều, thưa thớt, tỉ lệ nhân/bào tương thấp, trục nhân song song màng đáy và dẹt dần lên bề mặt'
          },
          annotations: [
            {
              id: '04-4a',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 344, py: 102, rx: 64, ry: 24, rot: 36 }],
              note: {
                x: 8,
                y: 76,
                w: 150,
                html: '<strong>Biểu mô bình thường bị tróc lớp đáy:</strong> tế bào trung gian đa diện dẹt dần lên bề mặt, nhân nhỏ thưa màu tím nhạt song song màng đáy, nổi bật màu hồng bào tương'
              },
              leaders: [{ fromX: 158, fromY: 120, toPx: 292, toPy: 84, curve: -16 }]
            },
            {
              id: '04-4b',
              mt: 'clinical',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 196, py: 224, rx: 70, ry: 56, dashed: true }],
              note: {
                x: 8,
                y: 252,
                w: 150,
                html: '<strong>Mô đệm xuất huyết &amp; tế bào viêm:</strong> tách rời khỏi dải biểu mô bình thường do tác động cơ học của lực sinh thiết'
              },
              leaders: [{ fromX: 158, fromY: 294, toPx: 126, toPy: 224, curve: 10 }]
            },
            {
              id: '04-4c',
              mt: 'clinical',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 548, py: 82, rx: 74, ry: 54 }],
              note: {
                x: 822,
                y: 80,
                w: 150,
                html: '<strong>Biểu mô lát tầng không sừng hóa bình thường (đối chứng):</strong> còn đầy đủ lớp đáy hình vuông, lớp trung gian đa diện dẹt dần hướng lên bề mặt, nhân nhỏ đều'
              },
              leaders: [{ fromX: 822, fromY: 132, toPx: 622, toPy: 82, curve: -10 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 3,
      heading: '2. Tổn thương Nghịch sản nặng & Carcinôm tại chỗ (HSIL)',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 — Tiêu chuẩn phân biệt tại lớp tế bào bề mặt · (04:21 – 05:52)',
      figures: [
        {
          id: 'fig-5a',
          title: 'Hình 5A · Nghịch sản nặng: mất định hướng tế bào, nhân dị dạng tăng sắc & phân bào tầng cao',
          time: '04:21 – 04:53',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_05.jpg',
          imgY: 68,
          stageH: 526,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Tổn thương nằm trọn trong biểu mô phía trên màng đáy: mật độ tế bào dày đặc, dựng đứng, nhân dị dạng tăng sắc và phân bào lên tới 1/3 trên'
          },
          annotations: [
            {
              id: '04-5a1',
              mt: 'mt1',
              color: '#881337',
              shapes: [{ type: 'circle', px: 270, py: 64, r: 13 }],
              note: {
                x: 8,
                y: 66,
                w: 150,
                badge: 'MT1',
                html: '<strong>Phân bào ở tầng trên biểu mô:</strong> hoạt động phân bào tăng mạnh và không còn giới hạn ở lớp đáy như bình thường'
              },
              leaders: [{ fromX: 158, fromY: 102, toPx: 257, toPy: 64, curve: -16 }]
            },
            {
              id: '04-5a2',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 168, py: 162, rx: 38, ry: 48 }],
              note: {
                x: 8,
                y: 206,
                w: 150,
                badge: 'MT1',
                html: '<strong>Rối loạn định hướng &amp; nhân dị dạng:</strong> tế bào to nhỏ không đều, nhân tăng sắc méo mó, tỉ lệ nhân/bào tương tăng, trục tế bào dựng đứng thẳng góc màng đáy'
              },
              leaders: [{ fromX: 158, fromY: 256, toPx: 130, toPy: 162, curve: 14 }]
            },
            {
              id: '04-5a3',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [{ type: 'ellipse', px: 506, py: 204, rx: 52, ry: 112, rot: 22, dashed: true }],
              note: {
                x: 822,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Chiếm gần trọn chiều dày biểu mô:</strong> các biến đổi nghịch sản lan từ lớp đáy lên tận 1/3 trên bề dày biểu mô'
              },
              leaders: [{ fromX: 822, fromY: 168, toPx: 562, toPy: 186, curve: -12 }]
            },
            {
              id: '04-5a4',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 300, py: 334, rx: 92, ry: 18, dashed: true }],
              note: {
                x: 280,
                y: 446,
                w: 380,
                html: '<strong>Mô đệm dưới màng đáy nguyên vẹn:</strong> chỉ có xuất huyết và thâm nhập ít tế bào viêm, chưa có xâm nhập mô đệm'
              },
              leaders: [{ fromX: 470, fromY: 446, toPx: 300, toPy: 352, curve: 0 }]
            }
          ]
        },
        {
          id: 'fig-5b',
          title: 'Hình 5B · Tiêu chuẩn nhận diện Nghịch sản nặng: lớp tế bào bề mặt còn nhân dẹt bình thường',
          time: '04:54 – 05:03',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_05.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Điểm phân biệt then chốt với carcinôm tại chỗ: lớp tế bào bề mặt vẫn bảo tồn nhân dẹt với trục nhân nằm song song màng đáy'
          },
          annotations: [
            {
              id: '04-5b1',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 56, py: 85, rx: 14, ry: 9, rot: -32 },
                { type: 'ellipse', px: 238, py: 37, rx: 14, ry: 8, rot: -5 }
              ],
              note: {
                x: 8,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Lớp tế bào bề mặt còn bình thường:</strong> nhân dẹt, trục nhân song song với màng đáy dọc phần trái và đỉnh vòm biểu mô'
              },
              leaders: [
                { fromX: 158, fromY: 112, toPx: 224, toPy: 37, curve: -18 },
                { fromX: 158, fromY: 144, toPx: 44, toPy: 85, curve: 12 }
              ]
            },
            {
              id: '04-5b2',
              mt: 'mt1',
              color: '#0284c7',
              shapes: [
                { type: 'ellipse', px: 440, py: 51, rx: 14, ry: 8, rot: 12 },
                { type: 'ellipse', px: 514, py: 72, rx: 14, ry: 8, rot: 18 }
              ],
              note: {
                x: 822,
                y: 78,
                w: 150,
                badge: 'MT1',
                html: '<strong>Hàng tế bào dẹt bề mặt được bảo tồn:</strong> phủ mỏng bên trên khối tế bào nghịch sản dựng đứng → chẩn đoán <strong>nghịch sản nặng</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 108, toPx: 454, toPy: 51, curve: -18 },
                { fromX: 822, fromY: 138, toPx: 528, toPy: 72, curve: 12 }
              ]
            }
          ]
        },
        {
          id: 'fig-6',
          title: 'Hình 6 · Carcinôm tại chỗ (HSIL): tế bào bề mặt nhân lớn dị dạng tăng sắc dựng đứng',
          time: '05:04 – 05:52',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_04/Bai04_Clean_06.jpg',
          imgY: 68,
          stageH: 468,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Carcinôm tại chỗ xen kẽ với nghịch sản nặng trên cùng tiêu bản → chọn tổn thương nặng nhất để chẩn đoán và xếp chung vào HSIL theo WHO 2014'
          },
          annotations: [
            {
              id: '04-6a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 181, py: 222, r: 13 },
                { type: 'circle', px: 305, py: 154, r: 13 }
              ],
              note: {
                x: 8,
                y: 110,
                w: 150,
                badge: 'MT2',
                html: '<strong>Tế bào bề mặt nghịch sản nặng nề:</strong> không còn tế bào dẹt bình thường mà bị thay thế bằng tế bào nhân lớn, dị dạng, tăng sắc, dựng đứng ngay trên bề mặt → <strong>carcinôm tại chỗ</strong>'
              },
              leaders: [
                { fromX: 158, fromY: 162, toPx: 292, toPy: 154, curve: -14 },
                { fromX: 158, fromY: 204, toPx: 168, toPy: 222, curve: 12 }
              ]
            },
            {
              id: '04-6b',
              mt: 'mt2',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 440, py: 180, rx: 108, ry: 78, rot: -32, dashed: true }],
              note: {
                x: 822,
                y: 88,
                w: 150,
                badge: 'MT2',
                html: '<strong>Nghịch sản toàn bộ chiều dày biểu mô:</strong> mật độ tế bào rất cao, nhân tăng sắc méo mó, mất cực tính hoàn toàn từ màng đáy đến bề mặt'
              },
              leaders: [{ fromX: 822, fromY: 138, toPx: 530, toPy: 152, curve: -12 }]
            },
            {
              id: '04-6c',
              mt: 'clinical',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 572, py: 320, rx: 56, ry: 22, rot: -30, dashed: true }],
              note: {
                x: 822,
                y: 274,
                w: 150,
                html: '<strong>Màng đáy &amp; mô đệm bên dưới còn nguyên vẹn:</strong> tổn thương khu trú hoàn toàn trong biểu mô, chưa xâm nhập mô đệm (xử trí cắt vòng điện hoặc khoét chóp)'
              },
              leaders: [{ fromX: 822, fromY: 322, toPx: 616, toPy: 306, curve: 10 }]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: HSIL cổ tử cung (02:43 – 05:52)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Nghịch sản nặng (MT1):</strong> tế bào mất định hướng dựng đứng thẳng góc màng đáy, to nhỏ không đều, nhân tăng sắc méo mó, tỉ lệ nhân/bào tương tăng, nhiều phân bào lên tới 1/3 trên bề dày biểu mô, <em>nhưng lớp tế bào bề mặt vẫn còn nhân dẹt song song màng đáy</em>.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">2. Carcinôm tại chỗ (MT2):</strong> hình ảnh nghịch sản chiếm toàn bộ 3/3 chiều dày biểu mô; lớp tế bào bề mặt dẹt bình thường biến mất, bị thay thế bởi các tế bào nhân lớn, tăng sắc, dị dạng, có thể dựng đứng trên bề mặt (màng đáy vẫn nguyên vẹn).'
      },
      {
        color: '#0f766e',
        html: '<strong style="color:#0f766e">3. Phân loại &amp; Xử trí (WHO 2014):</strong> khi nghịch sản nặng và carcinôm tại chỗ xen kẽ trên cùng tiêu bản, chọn tổn thương nặng nhất và chẩn đoán chung là <strong>HSIL</strong>; xử trí cắt bỏ tổn thương bằng vòng điện hoặc khoét chóp cổ tử cung.'
      }
    ]
  }
};
