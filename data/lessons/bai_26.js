// Bài 26: Sarcôm sợi — Ảnh sạch không dấu + Khoanh & ghi chú đầy đủ các pha từ video
window.LESSON_DATA = {
  id: '26',
  title: 'Sarcôm sợi',
  subtitle: 'U trung mô ác tính biệt hóa theo hướng nguyên bào sợi (Fibrosarcoma)',
  institution: 'TIÊU BẢN THỰC TẬP GIẢI PHẪU BỆNH · Bộ môn Giải phẫu bệnh — Trường Đại học Y khoa Phạm Ngọc Thạch',
  pathogenesisHtml:
    '<strong>Đặc điểm chung:</strong> Sarcôm là nhóm u trung mô ác tính (&lt; 1% tổn thương ác tính ở người lớn, ~12% ung thư trẻ em). <strong>Sarcôm sợi</strong> biệt hóa theo hướng nguyên bào sợi, không biểu hiện dấu ấn cơ trơn, cơ vân hay thần kinh; sắp xếp thành bó đan chéo <strong>hình xương cá</strong>. Vùng hốc miệng thường gặp ở tuổi trung niên (khẩu cái, nướu răng), lớn chậm, gây đau khi loét niêm mạc bề mặt; điều trị cắt rộng, hay tái phát tại chỗ, ít di căn xa; sống thêm 5 năm ~50%.',

  objectives: [
    { key: 'mt1', label: 'MT1 Tế bào hình thoi & Xương cá', color: '#1d4ed8', text: 'Các tế bào u hình thoi, tạo thành bó đan chéo nhau (hình xương cá).' },
    { key: 'mt2', label: 'MT2 Phân bào', color: '#881337', text: 'Các hình ảnh phân bào.' }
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
          title: 'Hình 1 · Lâm sàng sarcôm sợi vùng hốc miệng (3 vị trí)',
          time: '01:20 – 01:45',
          src: 'Hinh_anh_Web/Bai_26/Bai26_Clean_01.jpg',
          cropTop: 78,
          cropH: 222,
          imgY: 66,
          stageH: 430,
          headerNote: {
            x: 170,
            y: 8,
            w: 640,
            text: 'Lâm sàng: dạng khối cục giới hạn rõ nhưng không có vỏ bao, kích thước 3–5 cm, bề mặt có thể loét gây đau'
          },
          annotations: [
            {
              id: '26-1a',
              mt: 'clinical',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 48, py: 158, rx: 24, ry: 28 }],
              note: {
                x: 8,
                y: 86,
                w: 150,
                html: '<strong>Nướu răng hàm dưới:</strong> khối cục giới hạn rõ nhô lên cạnh cung răng'
              },
              leaders: [{ fromX: 158, fromY: 122, toPx: 72, toPy: 158, curve: -12 }]
            },
            {
              id: '26-1b',
              mt: 'clinical',
              color: '#0369a1',
              shapes: [{ type: 'ellipse', px: 268, py: 218, rx: 34, ry: 34 }],
              note: {
                x: 220,
                y: 304,
                w: 340,
                html: '<strong>Niêm mạc má:</strong> khối u kích thước khá lớn, giới hạn tương đối rõ nhưng không có vỏ bao'
              },
              leaders: [{ fromX: 390, fromY: 304, toPx: 268, toPy: 252, curve: -14 }]
            },
            {
              id: '26-1c',
              mt: 'clinical',
              color: '#881337',
              shapes: [
                { type: 'ellipse', px: 476, py: 182, rx: 36, ry: 24 },
                { type: 'ellipse', px: 538, py: 226, rx: 38, ry: 24 }
              ],
              note: {
                x: 822,
                y: 86,
                w: 150,
                html: '<strong>Khẩu cái &amp; nướu hàm trên:</strong> u kích thước lớn, bề mặt loét nhiều chỗ làm bệnh nhân đau'
              },
              leaders: [
                { fromX: 822, fromY: 124, toPx: 512, toPy: 182, curve: -14 },
                { fromX: 822, fromY: 155, toPx: 576, toPy: 226, curve: 14 }
              ]
            }
          ]
        },
        {
          id: 'fig-2',
          title: 'Hình 2 · Toàn cảnh tiêu bản ở độ phóng đại nhỏ nhất',
          time: '02:05 – 02:17',
          src: 'Hinh_anh_Web/Bai_26/Bai26_Clean_02.jpg',
          imgY: 72,
          stageH: 472,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Toàn bộ tiêu bản là mô u giàu tế bào: u không có vỏ bao thật nhưng giới hạn khá rõ với mô xung quanh'
          },
          annotations: [
            {
              id: '26-2a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 340, py: 150, rx: 120, ry: 72, dashed: true }],
              note: {
                x: 8,
                y: 120,
                w: 150,
                badge: 'MT1',
                html: '<strong>Mô u đặc giàu tế bào</strong> chiếm toàn bộ mảnh mô sinh thiết, giới hạn khá rõ nhưng không có vỏ bao'
              },
              leaders: [{ fromX: 158, fromY: 162, toPx: 220, toPy: 150, curve: -12 }]
            },
            {
              id: '26-2b',
              mt: 'mt1',
              color: '#0f766e',
              shapes: [{ type: 'ellipse', px: 570, py: 200, rx: 44, ry: 18, rot: -38 }],
              note: {
                x: 822,
                y: 190,
                w: 150,
                html: '<strong>Ít mô sợi mảnh ở rìa ngoài</strong> ngăn cách khối u với mô bình thường xung quanh'
              },
              leaders: [{ fromX: 822, fromY: 225, toPx: 604, toPy: 186, curve: 14 }]
            }
          ]
        }
      ]
    },

    {
      pageNumber: 2,
      heading: '1. Kiểu sắp xếp xương cá & Tế bào u hình thoi có phân bào',
      subHeading: 'Mục tiêu 1 & Mục tiêu 2 · (02:18 – 03:25)',
      figures: [
        {
          id: 'fig-3',
          title: 'Hình 3 · Kiểu sắp xếp bó đan chéo hình xương cá đặc trưng',
          time: '02:18 – 02:37',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_26/Bai26_Clean_03.jpg',
          imgY: 76,
          stageH: 484,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại trung bình: các tế bào hình thoi, nhân bầu dục thuôn dài xếp thành từng bó chạy đan chéo nhau'
          },
          annotations: [
            {
              id: '26-3a',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [{ type: 'ellipse', px: 289, py: 178, rx: 124, ry: 158 }],
              note: {
                x: 8,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Kiểu sắp xếp hình xương cá</strong> (herringbone): các bó tế bào hình thoi chạy giao nhau tạo góc nhọn đặc trưng'
              },
              leaders: [{ fromX: 158, fromY: 182, toPx: 165, toPy: 178, curve: -12 }]
            },
            {
              id: '26-3b',
              mt: 'mt1',
              color: '#b45309',
              shapes: [{ type: 'ellipse', px: 465, py: 145, rx: 42, ry: 72, dashed: true }],
              note: {
                x: 822,
                y: 135,
                w: 150,
                badge: 'MT1',
                html: '<strong>Cấu trúc đối xứng hai bên</strong> như khung xương cá: các bó tế bào chéo hướng hội tụ dọc trục trung tâm'
              },
              leaders: [{ fromX: 822, fromY: 175, toPx: 507, toPy: 145, curve: 14 }]
            }
          ]
        },
        {
          id: 'fig-4',
          title: 'Hình 4 · Tế bào u hình thoi, sợi collagen & phân bào ở độ phóng đại lớn nhất',
          time: '02:38 – 03:25',
          highYield: 'Trọng tâm thi',
          src: 'Hinh_anh_Web/Bai_26/Bai26_Clean_04.jpg',
          imgY: 78,
          stageH: 500,
          headerNote: {
            x: 170,
            y: 10,
            w: 640,
            text: 'Độ phóng đại lớn nhất: phân tích hình thái tế bào u giống nguyên bào sợi, nền sợi collagen & hoạt động phân bào'
          },
          annotations: [
            {
              id: '26-4a',
              mt: 'mt2',
              color: '#881337',
              shapes: [
                { type: 'circle', px: 56, py: 102, r: 14 },
                { type: 'circle', px: 128, py: 139, r: 14 },
                { type: 'circle', px: 429, py: 68, r: 14 },
                { type: 'circle', px: 556, py: 46, r: 14 }
              ],
              note: {
                x: 8,
                y: 95,
                w: 150,
                badge: 'MT2',
                html: '<strong>Các hình ảnh phân bào</strong> của tế bào u ác tính (rải rác nhiều vị trí trên quang trường)'
              },
              leaders: [
                { fromX: 158, fromY: 130, toPx: 42, toPy: 102, curve: -14 },
                { fromX: 158, fromY: 152, toPx: 114, toPy: 139, curve: 12 },
                { fromX: 158, fromY: 118, toPx: 415, toPy: 68, curve: -36 }
              ]
            },
            {
              id: '26-4b',
              mt: 'mt1',
              color: '#1d4ed8',
              shapes: [
                { type: 'ellipse', px: 371, py: 192, rx: 22, ry: 12, rot: -45 },
                { type: 'ellipse', px: 496, py: 134, rx: 22, ry: 12, rot: -45 }
              ],
              note: {
                x: 822,
                y: 150,
                w: 150,
                badge: 'MT1',
                html: '<strong>Tế bào u hình thoi</strong> giống nguyên bào sợi: nhân bầu dục thuôn dài khá đồng đều, ít bào tương, giới hạn mờ, không liên kết chặt; xen giữa là <strong>sợi collagen hồng song song</strong>'
              },
              leaders: [
                { fromX: 822, fromY: 198, toPx: 512, toPy: 134, curve: -14 },
                { fromX: 822, fromY: 224, toPx: 388, toPy: 192, curve: 18 }
              ]
            }
          ]
        }
      ]
    }
  ],

  summary: {
    title: 'Tóm tắt chẩn đoán: Sarcôm sợi (02:38 – 03:25)',
    items: [
      {
        color: '#1d4ed8',
        html: '<strong style="color:#1d4ed8">1. Kiểu sắp xếp hình xương cá:</strong> các bó tế bào hình thoi chạy đan chéo giao nhau thành góc nhọn đối xứng đặc trưng.'
      },
      {
        color: '#b45309',
        html: '<strong style="color:#b45309">2. Tế bào u hình thoi &amp; Sợi collagen:</strong> giống nguyên bào sợi, nhân bầu dục thuôn dài khá đồng đều, ít bào tương, không liên kết chặt như biểu mô, xen kẽ sợi collagen hồng xếp song song.'
      },
      {
        color: '#881337',
        html: '<strong style="color:#881337">3. Hoạt động phân bào:</strong> hiện diện nhiều hình ảnh phân bào trong mô u giúp xác định bản chất ác tính.'
      }
    ]
  }
};
