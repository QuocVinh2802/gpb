// Canonicalization rules, abbreviations, synonyms & confuser tips for all 38 GPB lessons
window.QUIZ_ALIASES = {
  // Applied AFTER normVi() (lowercase, accents stripped, đ -> d, punctuation -> spaces).
  // Order matters: longest phrases first. Single/short tokens use strict word boundaries.
  globalReplacements: [
    ['ung thu bieu mo', 'carcinom'],
    ['bcdn trung tinh', 'bach cau da nhan trung tinh'],
    ['da nhan trung tinh', 'bach cau da nhan trung tinh'],
    ['neutrophils', 'bach cau da nhan trung tinh'],
    ['neutrophil', 'bach cau da nhan trung tinh'],
    ['lymphocytes', 'lympho bao'],
    ['lymphocyte', 'lympho bao'],
    ['sui mao ga', 'condilom'],
    ['condyloma acuminatum', 'condilom'],
    ['condyloma', 'condilom'],
    ['ami dan', 'amidan'],
    ['amygdale', 'amidan'],
    ['haemosiderin', 'hemosiderin'],
    ['carcinoma', 'carcinom'],
    ['sarcoma', 'sarcom'],
    ['melanoma', 'melanom'],
    ['lymphoma', 'limphom'],
    ['limphoma', 'limphom'],
    ['limpho', 'lympho'],
    ['nevus', 'nevi'],
    ['tophus', 'tophi'],
    ['gout', 'gut'],
    ['urac', 'urat'],
    ['hodkin', 'hodgkin'],
    ['wartin', 'warthin'],
    ['langhan', 'langhans'],
    ['fibrosarcoma', 'sarcom soi'],
    ['rhabdomyosarcoma', 'sarcom co van'],
    ['osteosarcoma', 'sarcom xuong'],
    ['leiomyosarcoma', 'sarcom co tron'],
    ['ameloblastoma', 'u nguyen bao tao men'],
    ['radicular cyst', 'boc chan rang'],
    ['pyogenic granuloma', 'u hat sinh mu'],
    ['squamous cell carcinoma', 'carcinom te bao gai'],
    ['basal cell carcinoma', 'carcinom te bao day'],
    ['verrucous carcinoma', 'carcinom te bao gai dang mun coc'],
    ['adenoid cystic carcinoma', 'carcinom boc dang tuyen'],
    ['mucoepidermoid carcinoma', 'carcinom nhay bi'],
    ['pleomorphic adenoma', 'u tuyen da dang'],
    ['papilloma', 'u nhu'],
    ['lipoma', 'u mo'],
    ['hemangioma', 'u mach mau'],
    ['keloid', 'seo loi'],
    ['goiter', 'phinh giap'],
    ['utbm', 'carcinom'],
    ['bcdn', 'bach cau da nhan'],
    ['dtb', 'dai thuc bao'],
    ['nbs', 'nguyen bao soi'],
    ['tbs', 'te bao soi'],
    ['tbg', 'te bao gai'],
    ['tbd', 'te bao day'],
    ['vrt', 'viem ruot thua'],
    ['ctc', 'co tu cung'],
    ['tnb', 'tuyen nuoc bot'],
    ['bm', 'bieu mo'],
    ['tb', 'te bao'],
    ['mm', 'mach mau'],
    ['hq', 'hach'],
    ['k', 'carcinom']
  ],

  // All 38 lessons:
  // - required: array of concept groups (AND between groups, OR within each group).
  // - exactShortcuts: unambiguous short answers/abbreviations -> immediate 'correct'.
  // - ambiguousShortcuts: incomplete terms/abbreviations -> 'partial' with hint.
  // - optionalLabel: human-readable hint if user missed a discriminating subtype.
  // - confusers: if user's wrong/partial input matches another lesson ID, show tip.
  lessons: {
    '01': {
      required: [
        ['tophi', 'gut', 'urat']
      ],
      exactShortcuts: ['tophi', 'not tophi', 'benh gut', 'gut', 'tophi gut', 'not tophi benh gut'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '06', tip: 'Khác viêm loét da mạn tính ở đám tinh thể muối urát hình kim/tím hồng nhạt có đại bào ăn dị vật bao quanh.' }
      ]
    },
    '02': {
      required: [
        ['phinh giap', 'buou giap', 'buou co', 'tang san giap', 'giap keo']
      ],
      exactShortcuts: ['phinh giap', 'phinh giap da hat', 'phinh giap keo', 'buou giap', 'buou giap keo'],
      ambiguousShortcuts: [
        { terms: ['giap', 'tuyen giap'], hint: 'Cần nêu rõ bệnh lý tuyến giáp: đây là phình giáp (tăng sản + thoái hóa bọc chứa keo) hay tuyến giáp lưỡi.' }
      ],
      confusers: [
        { id: '09', tip: 'Khác tuyến giáp lưỡi (Bài 09) vì tuyến giáp lưỡi có biểu mô lát tầng không sừng hóa phủ bên trên.' }
      ]
    },
    '03': {
      required: [
        ['chuyen san', 'lo tuyen'],
        ['gai', 'vay', 'lat tang']
      ],
      exactShortcuts: ['chuyen san gai', 'chuyen san gai co tu cung', 'chuyen san gai ctc'],
      ambiguousShortcuts: [
        { terms: ['chuyen san', 'lo tuyen'], hint: 'Cần nêu rõ loại chuyển sản: chuyển sản gai (cổ tử cung).' }
      ],
      confusers: [
        { id: '04', tip: 'Bài 03 là chuyển sản gai lành tính (nhân đều, không dị dạng), còn Bài 04 (HSIL) có nghịch sản nặng/nhân tăng sắc méo mó.' }
      ]
    },
    '04': {
      required: [
        ['hsil', 'nghich san nang', 'carcinom tai cho', 'cin 2', 'cin 3', 'cin2', 'cin3', 'ton thuong noi bieu mo gai do cao']
      ],
      exactShortcuts: ['hsil', 'hsil co tu cung', 'hsil ctc', 'nghich san nang', 'carcinom tai cho', 'cin 3', 'cin3'],
      ambiguousShortcuts: [
        { terms: ['nghich san', 'cin', 'lo tuyen', 'co tu cung'], hint: 'Cần ghi rõ mức độ cao: HSIL / nghịch sản nặng / carcinôm tại chỗ.' }
      ],
      confusers: [
        { id: '03', tip: 'Bài 04 là HSIL (mất cực tính, nhân tăng sắc méo mó lan 1/3 trên hoặc toàn bề dày), khác chuyển sản gai lành tính (Bài 03).' }
      ]
    },
    '05': {
      required: [
        ['viem ruot thua', 'ruot thua'],
        ['cap', 'viem']
      ],
      exactShortcuts: ['viem ruot thua cap', 'viem ruot thua', 'ruot thua viem cap', 'ruot thua cap'],
      ambiguousShortcuts: [
        { terms: ['viem cap'], hint: 'Cần nêu rõ cơ quan bị viêm: viêm ruột thừa cấp.' }
      ],
      confusers: [
        { id: '06', tip: 'Bài 05 là viêm cấp (bạch cầu đa nhân trung tính chiếm ưu thế, sung huyết/dịch xuất), khác viêm loét da mạn tính (Bài 06 — tế bào đơn nhân).' }
      ]
    },
    '06': {
      required: [
        ['viem'],
        ['man', 'man tinh', 'loet da']
      ],
      exactShortcuts: ['viem loet da man tinh', 'viem loet da man', 'viem loet da', 'loet da man tinh', 'viem man tinh'],
      ambiguousShortcuts: [
        { terms: ['loet da', 'viem da'], hint: 'Cần nói rõ tính chất: viêm loét da mạn tính.' }
      ],
      confusers: [
        { id: '05', tip: 'Bài 06 là viêm mạn tính (lymphô bào, tương bào, đại thực bào, mô hạt mạch máu), khác viêm ruột thừa cấp (Bài 05).' },
        { id: '07', tip: 'Khác viêm lao hạch (Bài 07) vì không có nang lao, đại bào Langhans hay hoại tử bã đậu.' }
      ]
    },
    '07': {
      required: [
        ['lao']
      ],
      exactShortcuts: ['viem lao hach', 'lao hach', 'viem lao', 'lao'],
      ambiguousShortcuts: [
        { terms: ['hach', 'viem hach'], hint: 'Cần nêu rõ nguyên nhân đặc hiệu: viêm lao hạch.' }
      ],
      confusers: [
        { id: '32', tip: 'Bài 07 có nang lao (tế bào dạng biểu mô, Langhans, hoại tử bã đậu); hạch tăng sản (Bài 32/33) không có hoại tử bã đậu.' },
        { id: '33', tip: 'Bài 07 có nang lao và hoại tử bã đậu, khác hạch tăng sản xoang (Bài 33).' },
        { id: '35', tip: 'Khác Hodgkin (Bài 35 — tế bào Reed-Sternberg hai nhân mắt cú) vì Bài 07 là đại bào Langhans nhân xếp hình móng ngựa.' }
      ]
    },
    '08': {
      required: [
        ['seo loi', 'seo']
      ],
      exactShortcuts: ['seo loi', 'seo loi da', 'seo'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '26', tip: 'Sẹo lồi (Bài 08) có bó sợi collagen dày hyalin hóa lành tính, không có nhân dị dạng hay phân bào ác tính như sarcôm sợi (Bài 26).' }
      ]
    },
    '09': {
      required: [
        ['tuyen giap', 'giap'],
        ['luoi', 'lac cho']
      ],
      exactShortcuts: ['tuyen giap luoi', 'giap luoi', 'tuyen giap lac cho o luoi', 'tuyen giap lac cho'],
      ambiguousShortcuts: [
        { terms: ['tuyen giap', 'giap'], hint: 'Cần nêu rõ vị trí lạc chỗ: tuyến giáp lưỡi.' }
      ],
      confusers: [
        { id: '02', tip: 'Bài 09 là tuyến giáp lạc chỗ ở đáy lưỡi (có biểu mô lát tầng không sừng hóa phủ bên trên), khác phình giáp (Bài 02).' }
      ]
    },
    '10': {
      required: [
        ['u nhu']
      ],
      exactShortcuts: ['u nhu', 'u nhu o luoi', 'u nhu luoi'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '11', tip: 'U nhú ở lưỡi (Bài 10) không có tế bào rỗng (koilocyte) hay tăng sản lớp đáy mạnh như conđilôm sùi (Bài 11).' }
      ]
    },
    '11': {
      required: [
        ['condilom', 'u nhu sui']
      ],
      exactShortcuts: ['condilom', 'condilom sui', 'sui'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '10', tip: 'Conđilôm sùi (Bài 11) có tế bào rỗng (koilocyte) đặc hiệu nhiễm HPV ở lớp trung gian/bề mặt, khác u nhú thường (Bài 10).' }
      ]
    },
    '12': {
      required: [
        ['carcinom', 'scc'],
        ['gai', 'vay', 'scc'],
        ['xam nhap', 'xam lan', 'invasive']
      ],
      exactShortcuts: ['carcinom te bao gai xam nhap', 'carcinom te bao gai xam nhap o luoi', 'scc xam nhap', 'scc xam nhap luoi'],
      ambiguousShortcuts: [
        { terms: ['scc', 'carcinom te bao gai', 'carcinom gai'], hint: 'Đúng họ carcinôm tế bào gai! Cần nói rõ thể/vị trí: xâm nhập ở lưỡi (khác mụn cóc, di căn hạch, phế quản).' }
      ],
      confusers: [
        { id: '13', tip: 'Bài 12 là thể XÂM NHẬP (đám tế bào gai phá màng đáy, dị dạng rõ, cầu sừng), còn Bài 13 là dạng mụn cóc (bờ đẩy lấn, ít dị dạng).' },
        { id: '36', tip: 'Bài 12 là u nguyên phát ở lưỡi (có biểu mô niêm mạc/cơ vân), còn Bài 36 là di căn trong mô lymphô hạch.' },
        { id: '37', tip: 'Bài 12 ở lưỡi (bó cơ vân), còn Bài 37 ở phế quản (mô phổi, sụn/tuyến phế quản, sắc tố than).' }
      ]
    },
    '13': {
      required: [
        ['carcinom', 'scc'],
        ['gai', 'vay', 'mun coc', 'scc'],
        ['mun coc', 'verrucous']
      ],
      exactShortcuts: ['carcinom te bao gai dang mun coc', 'carcinom dang mun coc', 'carcinom mun coc', 'scc dang mun coc', 'scc mun coc'],
      ambiguousShortcuts: [
        { terms: ['scc', 'carcinom te bao gai', 'carcinom gai'], hint: 'Đúng họ carcinôm tế bào gai! Cần nói rõ thể: dạng mụn cóc (ở lưỡi).' }
      ],
      confusers: [
        { id: '12', tip: 'Bài 13 là dạng MỤN CÓC (biệt hóa rất cao, tăng sừng/cắm sâu kiểu đẩy lấn), khác thể xâm nhập (Bài 12).' },
        { id: '10', tip: 'Khác u nhú lành tính (Bài 10) nhờ bờ nhú đẩy sâu xuống dưới và khe sừng sâu.' }
      ]
    },
    '14': {
      required: [
        ['carcinom', 'bcc'],
        ['day', 'bcc']
      ],
      exactShortcuts: ['bcc', 'carcinom te bao day', 'carcinom te bao day cua da', 'carcinom day', 'ung thu te bao day'],
      ambiguousShortcuts: [
        { terms: ['carcinom', 'ung thu da'], hint: 'Cần nêu rõ loại tế bào: carcinôm tế bào đáy (BCC).' }
      ],
      confusers: [
        { id: '15', tip: 'Bài 14 (BCC) có tế bào đáy xếp hàng rào ngoại vi + khe sáng quanh ổ u; Bài 15 (nêvi nội bì) là ổ tế bào nêvi lành tính có sắc tố melanin.' },
        { id: '16', tip: 'Bài 14 (BCC) nhân đồng dạng xếp hàng rào, khác mêlanôm ác (Bài 16) nhân rất dị dạng, hạch nhân đỏ nổi rõ.' }
      ]
    },
    '15': {
      required: [
        ['nevi', 'not ruoi'],
        ['noi bi', 'trong bi', 'nevi']
      ],
      exactShortcuts: ['nevi noi bi', 'nevi trong bi', 'nevi', 'not ruoi'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '16', tip: 'Nêvi nội bì (Bài 15) lành tính, nhân đều nhỏ và trưởng thành dần xuống sâu; mêlanôm ác (Bài 16) dị dạng mạnh, hạch nhân rõ.' },
        { id: '14', tip: 'Khác carcinôm tế bào đáy (Bài 14) không có hàng rào ngoại vi hay khe co rút quanh đám u.' }
      ]
    },
    '16': {
      required: [
        ['melanom', 'u hac to ac']
      ],
      exactShortcuts: ['melanom', 'melanom ac', 'melanom ac nuou rang', 'melanom ac cua nuou rang', 'u hac to ac'],
      ambiguousShortcuts: [
        { terms: ['hac to', 'sac to'], hint: 'Cần nêu rõ tên u ác tính: mêlanôm ác (của nướu răng).' }
      ],
      confusers: [
        { id: '15', tip: 'Mêlanôm ác (Bài 16) ác tính, tế bào dị dạng nhân lớn hạch nhân nổi bật; khác nêvi nội bì lành tính (Bài 15).' }
      ]
    },
    '17': {
      required: [
        ['boc nhay', 'nang nhay', 'u nhay', 'mucocele']
      ],
      exactShortcuts: ['boc nhay', 'boc nhay do thoat dich', 'mucocele', 'nang nhay', 'thoat dich nhay'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '20', tip: 'Bọc nhầy (Bài 17) là hồ nhầy không có vỏ biểu mô thật (chỉ đại thực bào/mô hạt bao quanh), khác carcinôm nhầy bì ác tính (Bài 20).' }
      ]
    },
    '18': {
      required: [
        ['u tuyen', 'u hon hop'],
        ['da dang', 'hon hop']
      ],
      exactShortcuts: ['u tuyen da dang', 'u tuyen da dang tuyen nuoc bot', 'u hon hop tuyen nuoc bot', 'u hon hop'],
      ambiguousShortcuts: [
        { terms: ['u tuyen', 'u tuyen nuoc bot'], hint: 'Cần nêu rõ loại u lành tuyến nước bọt: u tuyến đa dạng (u hỗn hợp).' }
      ],
      confusers: [
        { id: '20', tip: 'U tuyến đa dạng (Bài 18) có vỏ bao, mô đệm nhầy/sụn lành tính; khác carcinôm nhầy bì ác tính (Bài 20).' },
        { id: '21', tip: 'Khác carcinôm bọc dạng tuyến (Bài 21 — cấu trúc tổ ong/sàng xâm nhập thần kinh).' }
      ]
    },
    '19': {
      required: [
        ['warthin', 'u tuyen bach huyet', 'u tuyen nhu lympho', 'cystadenolymphoma']
      ],
      exactShortcuts: ['u warthin', 'warthin', 'cystadenolymphoma'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '18', tip: 'U Warthin (Bài 19) đặc trưng bởi 2 lớp tế bào ưa eosin tạo nhú + mô lymphô có trung tâm mầm ngay dưới.' }
      ]
    },
    '20': {
      required: [
        ['carcinom', 'mec'],
        ['nhay bi', 'mec']
      ],
      exactShortcuts: ['mec', 'carcinom nhay bi', 'carcinom nhay bi tuyen nuoc bot'],
      ambiguousShortcuts: [
        { terms: ['carcinom tuyen nuoc bot'], hint: 'Cần nói rõ loại: carcinôm nhầy bì (MEC) hay carcinôm bọc dạng tuyến (ACC).' }
      ],
      confusers: [
        { id: '21', tip: 'Bài 20 (MEC) gồm tế bào nhầy, dạng biểu bì và trung gian; Bài 21 (ACC) đặc trưng cấu trúc sàng/tổ ong và xâm nhập quanh dây thần kinh.' },
        { id: '17', tip: 'Khác bọc nhầy lành tính (Bài 17) vì có ổ tế bào dạng biểu bì và tế bào trung gian ác tính.' }
      ]
    },
    '21': {
      required: [
        ['carcinom', 'acc'],
        ['boc dang tuyen', 'dang nang tuyen', 'tru', 'acc']
      ],
      exactShortcuts: ['acc', 'carcinom boc dang tuyen', 'carcinom boc dang tuyen tuyen nuoc bot', 'cylindroma'],
      ambiguousShortcuts: [
        { terms: ['carcinom tuyen nuoc bot'], hint: 'Cần nói rõ loại: carcinôm bọc dạng tuyến (ACC) hay carcinôm nhầy bì (MEC).' }
      ],
      confusers: [
        { id: '20', tip: 'Bài 21 (ACC) có kiểu sắp xếp dạng sàng/tổ ong, ống tuyến và đặc; khác MEC (Bài 20).' }
      ]
    },
    '22': {
      required: [
        ['u hat'],
        ['sinh mu', 'tao mu', 'mach mau']
      ],
      exactShortcuts: ['u hat sinh mu', 'u hat mu'],
      ambiguousShortcuts: [
        { terms: ['u hat'], hint: 'Cần nói rõ loại: u hạt sinh mủ.' }
      ],
      confusers: [
        { id: '23', tip: 'Bài 22 (u hạt sinh mủ) chủ yếu là tăng sinh tiểu thùy mao mạch + viêm loét; Bài 23 có thêm các bè xương/chất dạng xương trong mô sợi.' },
        { id: '25', tip: 'Khác u mạch máu dạng hang (Bài 25) vì Bài 22 là mao mạch nhỏ dạng tiểu thùy kèm thấm nhập viêm nhiều.' }
      ]
    },
    '23': {
      required: [
        ['u soi'],
        ['tao xuong', 'xuong', 'voi hoa']
      ],
      exactShortcuts: ['u soi tao xuong ngoai vi', 'u soi tao xuong', 'u soi xuong'],
      ambiguousShortcuts: [
        { terms: ['u soi'], hint: 'Cần nêu rõ đặc điểm: u sợi tạo xương ngoại vi.' }
      ],
      confusers: [
        { id: '22', tip: 'Bài 23 có mô sợi giàu tế bào kèm các bè xương non/xi măng; khác u hạt sinh mủ (Bài 22 — tăng sinh mao mạch viêm).' },
        { id: '28', tip: 'Bài 23 là tổn thương lành tính ở nướu, không có tạo xương ác tính hay nhân dị dạng như sarcôm xương (Bài 28).' }
      ]
    },
    '24': {
      required: [
        ['u mo']
      ],
      exactShortcuts: ['u mo', 'u mo nuou rang', 'u mo nuou'],
      ambiguousShortcuts: [],
      confusers: []
    },
    '25': {
      required: [
        ['u', 'lanh'],
        ['mach mau', 'huyet quan'],
        ['hang']
      ],
      exactShortcuts: ['u mach mau dang hang', 'u lanh mach mau dang hang', 'u lanh mach mau dang hang o luoi', 'u mach hang'],
      ambiguousShortcuts: [
        { terms: ['u mach mau', 'u mach'], hint: 'Đúng họ u mạch máu! Cần ghi rõ dạng: dạng hang (ở lưỡi).' }
      ],
      confusers: [
        { id: '22', tip: 'Bài 25 là các hồ/hang mạch máu giãn rộng lót nội mô dẹt chứa hồng cầu (có thể có huyết khối), khác mao mạch nhỏ trong u hạt sinh mủ (Bài 22).' }
      ]
    },
    '26': {
      required: [
        ['sarcom'],
        ['soi']
      ],
      exactShortcuts: ['sarcom soi', 'sarcom soi vung hoc mieng'],
      ambiguousShortcuts: [
        { terms: ['sarcom'], hint: 'Cần nêu rõ loại mô liên kết: sarcôm sợi / cơ vân / xương / cơ trơn.' }
      ],
      confusers: [
        { id: '29', tip: 'Sarcôm sợi (Bài 26) tế bào hình thoi nhọn đầu xếp xương cá; sarcôm cơ trơn (Bài 29) nhân tù hai đầu (điếu xì gà) và di căn trong nhu mô gan.' },
        { id: '08', tip: 'Khác sẹo lồi lành tính (Bài 08) vì sarcôm sợi giàu tế bào dị dạng và phân bào.' }
      ]
    },
    '27': {
      required: [
        ['sarcom'],
        ['co van']
      ],
      exactShortcuts: ['sarcom co van'],
      ambiguousShortcuts: [
        { terms: ['sarcom'], hint: 'Cần nêu rõ loại mô: sarcôm cơ vân.' }
      ],
      confusers: [
        { id: '29', tip: 'Bài 27 là sarcôm cơ vân (bào tương đỏ eosin đậm, có vân ngang/nguyên bào cơ vân), khác sarcôm cơ trơn (Bài 29).' }
      ]
    },
    '28': {
      required: [
        ['sarcom'],
        ['xuong']
      ],
      exactShortcuts: ['sarcom xuong'],
      ambiguousShortcuts: [
        { terms: ['sarcom'], hint: 'Cần nêu rõ loại mô: sarcôm xương.' }
      ],
      confusers: [
        { id: '23', tip: 'Sarcôm xương (Bài 28) ác tính, tạo chất dạng xương (osteoid) trực tiếp bởi tế bào u dị dạng; khác u sợi tạo xương lành tính (Bài 23).' }
      ]
    },
    '29': {
      required: [
        ['sarcom'],
        ['co tron']
      ],
      exactShortcuts: ['sarcom co tron di can gan', 'sarcom co tron', 'sarcom co tron gan'],
      ambiguousShortcuts: [
        { terms: ['sarcom'], hint: 'Cần nêu rõ loại mô: sarcôm cơ trơn (di căn gan).' }
      ],
      confusers: [
        { id: '26', tip: 'Bài 29 là sarcôm cơ trơn (bó đan xen, nhân hình điếu xì gà hai đầu tù) nằm trong mô gan bị chèn ép; khác sarcôm sợi (Bài 26).' },
        { id: '27', tip: 'Khác sarcôm cơ vân (Bài 27) vì không có tế bào nòng nọc/vân ngang.' }
      ]
    },
    '30': {
      required: [
        ['boc chan rang', 'nang chan rang', 'nang quanh chop']
      ],
      exactShortcuts: ['boc chan rang', 'nang chan rang', 'nang quanh chop'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '31', tip: 'Bọc chân răng (Bài 30) là nang viêm lót biểu mô lát tầng không sừng hóa + tinh thể cholesterol; khác u nguyên bào tạo men (Bài 31).' }
      ]
    },
    '31': {
      required: [
        ['u nguyen bao tao men', 'nguyen bao tao men', 'tao men', 'men rang']
      ],
      exactShortcuts: ['u nguyen bao tao men', 'u men', 'nguyen bao tao men'],
      ambiguousShortcuts: [],
      confusers: [
        { id: '30', tip: 'Bài 31 là u răng có tế bào ngoại vi hình trụ xếp hàng rào + nhân cực tính ngược + lưới sao trung tâm; khác bọc chân răng (Bài 30).' }
      ]
    },
    '32': {
      required: [
        ['tang san'],
        ['hon hop', 'nang', 'can vo']
      ],
      exactShortcuts: ['hach tang san hon hop', 'tang san hon hop nang va can vo', 'hach tang san hon hop nang va can vo', 'tang san hon hop'],
      ambiguousShortcuts: [
        { terms: ['hach tang san', 'tang san hach', 'hach phan ung'], hint: 'Đúng hạch tăng sản phản ứng! Cần nói rõ kiểu: hỗn hợp nang và cận vỏ (Bài 32) hay xoang (Bài 33).' }
      ],
      confusers: [
        { id: '33', tip: 'Bài 32 nổi bật nang lymphô thứ phát lớn có trung tâm mầm rõ & vùng cận vỏ mở rộng; Bài 33 nổi bật xoang dưới bao/xoang tủy giãn rộng chứa mô bào.' },
        { id: '34', tip: 'Tăng sản phản ứng (Bài 32) vẫn bảo tồn cấu trúc hạch và nang lymphô có đại thực bào bầu trời sao, khác limphôm (Bài 34).' }
      ]
    },
    '33': {
      required: [
        ['tang san'],
        ['xoang']
      ],
      exactShortcuts: ['hach tang san xoang', 'tang san xoang', 'mo bao xoang'],
      ambiguousShortcuts: [
        { terms: ['hach tang san', 'tang san hach', 'hach phan ung'], hint: 'Đúng hạch tăng sản phản ứng! Cần nói rõ kiểu: xoang (Bài 33) hay hỗn hợp nang và cận vỏ (Bài 32).' }
      ],
      confusers: [
        { id: '32', tip: 'Bài 33 nổi bật các xoang hạch giãn rộng chứa đầy mô bào bào tương sáng hồng; Bài 32 nổi bật nang và cận vỏ.' },
        { id: '36', tip: 'Coi chừng nhầm di căn hạch (Bài 36)! Trong Bài 33, tế bào trong xoang là mô bào lành tính nhân đều sáng, không dị dạng hay tạo cầu sừng.' }
      ]
    },
    '34': {
      required: [
        ['nhl', 'khong hodgkin']
      ],
      exactShortcuts: ['nhl', 'limphom khong hodgkin', 'limphom khong hodgkin o amidan', 'khong hodgkin'],
      ambiguousShortcuts: [
        { terms: ['limphom', 'u lympho'], hint: 'Đúng limphôm! Cần nói rõ là KHÔNG Hodgkin (NHL) hay Hodgkin (HL).' }
      ],
      confusers: [
        { id: '35', tip: 'Bài 34 (NHL) là quần thể tế bào lymphô ác tính đơn dạng xóa cấu trúc amiđan; Bài 35 (Hodgkin) có nền tế bào viêm hỗn tạp kèm tế bào Reed-Sternberg.' }
      ]
    },
    '35': {
      required: [
        ['hl', 'hodgkin']
      ],
      exactShortcuts: ['hl', 'hodgkin', 'limphom hodgkin', 'limphom hodgkin cua hach'],
      ambiguousShortcuts: [
        { terms: ['limphom', 'u lympho'], hint: 'Đúng limphôm! Cần nói rõ là Hodgkin (HL) hay KHÔNG Hodgkin (NHL).' }
      ],
      confusers: [
        { id: '34', tip: 'Bài 35 (Hodgkin) đặc trưng tế bào Reed-Sternberg hai nhân "mắt cú" trên nền viêm hỗn tạp; khác NHL đơn dạng (Bài 34).' },
        { id: '07', tip: 'Coi chừng nhầm đại bào Langhans trong lao (Bài 07) với Reed-Sternberg trong Hodgkin (Bài 35).' }
      ]
    },
    '36': {
      required: [
        ['carcinom', 'scc'],
        ['gai', 'vay', 'scc'],
        ['di can', 'hach']
      ],
      exactShortcuts: ['carcinom te bao gai di can hach', 'scc di can hach', 'di can hach'],
      ambiguousShortcuts: [
        { terms: ['scc', 'carcinom te bao gai', 'carcinom gai'], hint: 'Đúng họ carcinôm tế bào gai! Cần nói rõ vị trí: di căn hạch.' }
      ],
      confusers: [
        { id: '12', tip: 'Bài 36 là tế bào gai ác tính di căn nằm TRONG mô lymphô hạch (thường còn xoang/nang lymphô), khác u nguyên phát ở lưỡi (Bài 12).' },
        { id: '33', tip: 'Đừng nhầm với tăng sản xoang (Bài 33): ở Bài 36 các đám tế bào trong hạch có nhân dị dạng, sừng hóa ác tính.' }
      ]
    },
    '37': {
      required: [
        ['carcinom', 'scc'],
        ['gai', 'vay', 'scc'],
        ['phe quan', 'phoi']
      ],
      exactShortcuts: ['carcinom te bao gai phe quan', 'scc phe quan', 'carcinom gai phe quan'],
      ambiguousShortcuts: [
        { terms: ['scc', 'carcinom te bao gai', 'carcinom gai'], hint: 'Đúng họ carcinôm tế bào gai! Cần nói rõ vị trí: phế quản (phổi).' }
      ],
      confusers: [
        { id: '38', tip: 'Bài 37 (gai phế quản) tạo đám đặc, cầu sừng, cầu liên bào; Bài 38 (tuyến phế quản) tạo cấu trúc tuyến/nhú và có thể tiết nhầy.' },
        { id: '12', tip: 'Bài 37 có mô phổi/sụn/sắc tố than cạnh u, khác carcinôm gai ở lưỡi (Bài 12).' }
      ]
    },
    '38': {
      required: [
        ['carcinom'],
        ['tuyen'],
        ['phe quan', 'phoi']
      ],
      exactShortcuts: ['carcinom tuyen phe quan', 'carcinom tuyen phoi', 'adenocarcinoma phe quan', 'adenocarcinoma phoi'],
      ambiguousShortcuts: [
        { terms: ['carcinom tuyen', 'adenocarcinoma'], hint: 'Đúng carcinôm tuyến! Cần nói rõ cơ quan: phế quản (phổi).' }
      ],
      confusers: [
        { id: '37', tip: 'Bài 38 tạo lòng tuyến/cấu trúc nhú rõ, khác carcinôm tế bào gai phế quản (Bài 37 — tạo cầu sừng, đám đặc).' }
      ]
    }
  },

  // Synonyms used in Mode 2 (Đoán khoanh mục tiêu) to accept equivalent short terminology.
  // Keys and values are matched after canonicalization.
  targetSynonyms: [
    ['dai bao langhans', 'te bao khong lo langhans', 'langhans'],
    ['dai bao an di vat', 'dai thuc bao an di vat', 'dai bao di vat'],
    ['hoai tu ba dau', 'chat hoai tu ba dau', 'ba dau'],
    ['te bao dang bieu mo', 'te bao ban bieu mo'],
    ['cau sung', 'ngoc sung', 'hat sung'],
    ['cau noi gian bao', 'cau lien bao'],
    ['te bao rong', 'koilocyte', 'koilocytes'],
    ['reed sternberg', 'te bao rs', 'mat cu', 'reed-sternberg'],
    ['hang rao', 'xep hang rao', 'palisading', 'kieu hang rao'],
    ['luoi sao', 'hinh sao', 'stellate'],
    ['hinh banh xe', 'banh xe', 'nan hoa'],
    ['tinh the cholesterol', 'cholesterol', 'khe cholesterol'],
    ['tinh the urat', 'urat', 'muoi urat'],
    ['hemosiderin', 'sac to sat', 'dai thuc bao u dong hemosiderin'],
    ['hyalin', 'hyalin hoa', 'bo soi hyalin'],
    ['sung huyet', 'gian mach sung huyet', 'u mau'],
    ['phu viem', 'dich xuat', 'dich xuat to huyet', 'dich xuat mu', 'dich xuat thanh huyet'],
    ['bach cau da nhan trung tinh', 'bach cau trung tinh', 'bc trung tinh'],
    ['collagen', 'bo soi collagen', 'soi collagen'],
    ['mo hat', 'mo hat viem'],
    ['truc lien ket mach mau', 'truc lkmm', 'truc lien ket'],
    ['nang giap', 'chat keo giap', 'chat keo'],
    ['to ong', 'dang sang', 'cribriform'],
    ['chat dang xuong', 'osteoid', 'xuong ac tinh'],
    ['te bao nhay', 'te bao tiet nhay'],
    ['te bao dang bieu bi', 'te bao bieu bi'],
    ['te bao trung gian'],
    ['te bao co van', 'nguyen bao co van'],
    ['nhan dieu xi ga', 'dieu xi ga'],
    ['bo dan xen', 'dan xen'],
    ['mach mau tan sinh', 'tan sinh mach mau', 'mao mach tan sinh'],
    ['tuong bao', 'plasma cell'],
    ['dai thuc bao', 'mo bao', 'macrophage'],
    ['lympho bao', 'te bao lympho'],
    ['nguyen bao soi', 'fibroblast'],
    ['te bao soi', 'fibrocyte'],
    ['bieu mo lat tang khong sung hoa', 'bieu mo lat tang', 'bm lat tang'],
    ['bieu mo tru don', 'bm tru don'],
    ['chuyen san gai', 'chuyen san'],
    ['nghich san nang', 'carcinom tai cho', 'hsil'],
    ['trung tam mam', 'nang lympho thu phat', 'dai thuc bao bau troi sao'],
    ['xoang duoi bao', 'xoang tuy', 'gian xoang'],
    ['than', 'sac to than', 'bui than', 'anthracosis'],
    ['tang gai', 'qua san gai'],
    ['phan bao', 'phan bao bat thuong'],
    ['hoai tu', 'hoai tu niem mac'],
    ['huyet khoi', 'cuc huyet khoi'],
    ['xam nhap than kinh', 'xam nhap quanh day than kinh', 'day than kinh'],
    ['co van', 'bo co van'],
    ['tuyen nhay', 'tuyen nuoc bot']
  ]
};
