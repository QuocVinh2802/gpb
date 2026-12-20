(function (global) {
  'use strict';

  const IMG_W = 640;
  const IMG_H = 360;
  const STATE_KEY = 'gpb_quiz_state_v1';
  const DONE_KEY = 'gpb_done_lessons';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const bank = global.QUIZ_BANK;
  const aliases = global.QUIZ_ALIASES;

  // ===== Text Normalization & Fuzzy Matching =====
  function normVi(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function canonicalize(str, aliasData) {
    const srcAliases = aliasData || aliases;
    let s = normVi(str);
    if (!s || !srcAliases || !Array.isArray(srcAliases.globalReplacements)) return s;
    for (const [from, to] of srcAliases.globalReplacements) {
      const fNorm = normVi(from);
      if (!fNorm) continue;
      // Strict word boundary matching so short tokens (k, tb, bm, hl, ...) never corrupt words
      const re = new RegExp(`(?:^|\\s)${escapeRegExp(fNorm)}(?=\\s|$)`, 'g');
      s = s.replace(re, match => (match.startsWith(' ') ? ' ' + to : to));
    }
    return s.replace(/\s+/g, ' ').trim();
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    let prev = new Array(n + 1);
    let curr = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[n];
  }

  function fuzzyTokenMatch(a, b) {
    if (a === b) return true;
    if (!a || !b) return false;
    const maxLen = Math.max(a.length, b.length);
    // Keep <=4-letter Vietnamese words exact so e.g. "tang" never matches "nang", "gai" never matches "day"
    if (maxLen <= 4) return false;
    const dist = levenshtein(a, b);
    if (maxLen <= 6) return dist <= 1;
    return dist <= 2;
  }

  function phraseMatches(canonInput, phrase, aliasData) {
    const p = canonicalize(phrase, aliasData);
    if (!p || !canonInput) return false;
    if (canonInput === p) return true;
    const re = new RegExp(`(?:^|\\s)${escapeRegExp(p)}(?=\\s|$)`);
    if (re.test(canonInput)) return true;

    // Fuzzy sliding-window token match for minor typos
    const inTokens = canonInput.split(' ');
    const pTokens = p.split(' ');
    if (pTokens.length > inTokens.length) return false;
    for (let i = 0; i <= inTokens.length - pTokens.length; i++) {
      let ok = true;
      for (let j = 0; j < pTokens.length; j++) {
        if (!fuzzyTokenMatch(inTokens[i + j], pTokens[j])) {
          ok = false;
          break;
        }
      }
      if (ok) return true;
    }
    return false;
  }

  function exactPhraseEquals(canonInput, phrase, aliasData) {
    const p = canonicalize(phrase, aliasData);
    if (!p || !canonInput) return false;
    if (canonInput === p) return true;
    const inTokens = canonInput.split(' ');
    const pTokens = p.split(' ');
    if (inTokens.length !== pTokens.length) return false;
    return pTokens.every((tok, idx) => fuzzyTokenMatch(inTokens[idx], tok));
  }

  // ===== Grader Core =====
  function matchLessonRule(canonInput, rule, aliasData) {
    if (!rule) return { matched: false, hitCount: 0, total: 0 };
    if (Array.isArray(rule.exactShortcuts)) {
      for (const sc of rule.exactShortcuts) {
        if (exactPhraseEquals(canonInput, sc, aliasData)) {
          return { matched: true, hitCount: rule.required.length, total: rule.required.length };
        }
      }
    }
    let hitCount = 0;
    const total = rule.required.length;
    for (const group of rule.required) {
      if (group.some(term => phraseMatches(canonInput, term, aliasData))) {
        hitCount++;
      }
    }
    return { matched: hitCount === total && total > 0, hitCount, total };
  }

  function findConfuserTip(canonInput, lessonId, rule, aliasData) {
    if (!rule || !Array.isArray(rule.confusers) || rule.confusers.length === 0) return '';
    for (const c of rule.confusers) {
      const cRule = aliasData.lessons[c.id];
      if (!cRule) continue;
      // Check exact shortcuts or full required match for the confuser lesson
      const m = matchLessonRule(canonInput, cRule, aliasData);
      if (m.matched) return c.tip;
      // Also catch subtype keywords like "mụn cóc", "hodgkin", "tạo xương", "xoang", "tuyến"
      if (c.id === '13' && phraseMatches(canonInput, 'mun coc', aliasData)) return c.tip;
      if (c.id === '12' && phraseMatches(canonInput, 'xam nhap', aliasData)) return c.tip;
      if (c.id === '35' && phraseMatches(canonInput, 'hodgkin', aliasData) && !phraseMatches(canonInput, 'khong hodgkin', aliasData)) return c.tip;
      if (c.id === '34' && phraseMatches(canonInput, 'khong hodgkin', aliasData)) return c.tip;
      if (c.id === '23' && phraseMatches(canonInput, 'tao xuong', aliasData)) return c.tip;
      if (c.id === '33' && phraseMatches(canonInput, 'xoang', aliasData)) return c.tip;
      if (c.id === '38' && phraseMatches(canonInput, 'tuyen', aliasData)) return c.tip;
    }
    return '';
  }

  function gradeDiagnosis(rawInput, lessonId, opts) {
    const aliasData = (opts && opts.aliases) || aliases;
    const bankData = (opts && opts.bank) || bank;
    const rule = aliasData && aliasData.lessons ? aliasData.lessons[lessonId] : null;
    const lesson = bankData && bankData.lessons ? bankData.lessons.find(l => l.id === lessonId) : null;
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { status: 'wrong', reason: 'Bạn chưa nhập câu trả lời.', confuserTip: '' };
    }

    const canon = canonicalize(trimmed, aliasData);
    const fullTitleCanon = lesson ? canonicalize(lesson.title, aliasData) : '';

    // 1. Check unambiguous exact shortcuts first (using raw normalized tokens too so abbreviations like BCC/NHL/HL/MEC/ACC stay exact)
    const rawNorm = normVi(trimmed);
    if (rule && Array.isArray(rule.exactShortcuts)) {
      for (const sc of rule.exactShortcuts) {
        if (rawNorm === normVi(sc) || exactPhraseEquals(canon, sc, aliasData)) {
          return { status: 'correct', reason: 'Chính xác!', confuserTip: '' };
        }
      }
    }
    if (fullTitleCanon && exactPhraseEquals(canon, fullTitleCanon, aliasData)) {
      return { status: 'correct', reason: 'Chính xác!', confuserTip: '' };
    }

    // 2. Check ambiguous shortcuts (e.g., "scc", "limphom", "sarcom") BEFORE full match
    //    so e.g. bare "scc" on Lesson 12/13/36/37 asks for subtype/location!
    if (rule && Array.isArray(rule.ambiguousShortcuts)) {
      for (const amb of rule.ambiguousShortcuts) {
        if (amb.terms.some(t => rawNorm === normVi(t) || exactPhraseEquals(canon, t, aliasData))) {
          return { status: 'partial', reason: amb.hint, confuserTip: '' };
        }
      }
    }

    // 3. Check full required concept match (all AND groups matched)
    const match = matchLessonRule(canon, rule, aliasData);
    if (match.matched) {
      // Guard against "khong hodgkin" accidentally matching Hodgkin (35) via substring "hodgkin"
      if (lessonId === '35' && phraseMatches(canon, 'khong hodgkin', aliasData)) {
        const tip = findConfuserTip(canon, lessonId, rule, aliasData);
        return {
          status: 'wrong',
          reason: 'Chưa đúng — bạn đang trả lời Limphôm KHÔNG Hodgkin (Bài 34).',
          confuserTip: tip
        };
      }
      // Guard against matching a more specific wrong confuser (e.g. subtype swaps within same family)
      const confuserTip = findConfuserTip(canon, lessonId, rule, aliasData);
      if (confuserTip && (
        (lessonId === '12' && phraseMatches(canon, 'mun coc', aliasData)) ||
        (lessonId === '13' && phraseMatches(canon, 'xam nhap', aliasData)) ||
        (lessonId === '32' && phraseMatches(canon, 'xoang', aliasData)) ||
        (lessonId === '33' && (phraseMatches(canon, 'hon hop', aliasData) || phraseMatches(canon, 'can vo', aliasData)))
      )) {
        return { status: 'wrong', reason: 'Nhầm thể bệnh trong cùng nhóm!', confuserTip };
      }
      return { status: 'correct', reason: 'Chính xác!', confuserTip: '' };
    }

    // 4. Confuser check for wrong subtype/neighboring lesson
    const confuserTip = findConfuserTip(canon, lessonId, rule, aliasData);
    if (confuserTip) {
      return {
        status: 'wrong',
        reason: 'Bạn dễ đang nhầm sang một bài khác gần giống.',
        confuserTip
      };
    }

    // 5. Partial match if at least half (or >=1 when total>=2) concept groups hit
    if (match.total >= 2 && match.hitCount >= 1) {
      return {
        status: 'partial',
        reason: `Mới đúng ${match.hitCount}/${match.total} ý chính — cần nêu rõ thể bệnh / đặc điểm phân biệt.`,
        confuserTip: ''
      };
    }

    return { status: 'wrong', reason: 'Chưa đúng với chẩn đoán tiêu bản này.', confuserTip: '' };
  }

  const STOPWORDS = new Set([
    'cac', 'cua', 'cho', 'voi', 'trong', 'tren', 'duoi', 'ben', 'nay', 'mot', 'nhieu',
    'nhung', 'dang', 'loai', 'vung', 'phan', 'lop', 'dam', 'doi', 'nho', 'lon', 'day',
    'mong', 'mau', 'hong', 'tim', 'dam', 'nhat', 'sang', 'xam', 'vang', 'trang', 'do',
    'co', 'va', 'la', 'o', 'tai', 'theo', 'khac', 'nhau', 'hinh', 'thai', 'cau', 'truc',
    'hien', 'tuong', 'viec', 'nam', 'tu', 'den', 'qua', 'hon', 'it', 'rat', 'kha'
  ]);

  function extractContentTokens(canon) {
    return canon.split(' ').filter(t => t.length >= 2 && !STOPWORDS.has(t));
  }

  function gradeTarget(rawInput, target, opts) {
    const aliasData = (opts && opts.aliases) || aliases;
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { status: 'wrong', reason: 'Bạn chưa nhập tên mục tiêu.' };
    }

    const canonIn = canonicalize(trimmed, aliasData);
    const terms = Array.isArray(target.strongTerms) && target.strongTerms.length > 0
      ? target.strongTerms
      : [target.shortAnswer];

    // Check direct or fuzzy match against any strong term
    for (const term of terms) {
      const cTerm = canonicalize(term, aliasData);
      if (!cTerm) continue;
      if (exactPhraseEquals(canonIn, cTerm, aliasData) || phraseMatches(canonIn, cTerm, aliasData)) {
        return { status: 'correct', reason: 'Chính xác mục tiêu!' };
      }
      // Check synonym groups: if target mentions a synonym in group G AND user typed any synonym in group G
      if (aliasData && Array.isArray(aliasData.targetSynonyms)) {
        for (const group of aliasData.targetSynonyms) {
          const termHas = group.some(g => phraseMatches(cTerm, g, aliasData));
          if (termHas && group.some(g => phraseMatches(canonIn, g, aliasData))) {
            return { status: 'correct', reason: 'Chính xác mục tiêu (đồng nghĩa tương đương)!' };
          }
        }
      }
    }

    // Check token overlap against shortAnswer & all strongTerms
    const inTokens = extractContentTokens(canonIn);
    if (inTokens.length === 0) {
      return { status: 'wrong', reason: 'Câu trả lời quá ngắn hoặc chưa đúng từ khóa chính.' };
    }

    let bestRatio = 0;
    let bestHits = 0;
    for (const term of terms) {
      const tTokens = extractContentTokens(canonicalize(term, aliasData));
      if (tTokens.length === 0) continue;
      let hits = 0;
      for (const tt of tTokens) {
        if (inTokens.some(it => fuzzyTokenMatch(it, tt))) hits++;
      }
      const ratio = hits / tTokens.length;
      if (ratio > bestRatio || (ratio === bestRatio && hits > bestHits)) {
        bestRatio = ratio;
        bestHits = hits;
      }
    }

    if (bestRatio >= 0.7 && bestHits >= 1) {
      return { status: 'correct', reason: 'Chính xác ý chính của mục tiêu!' };
    }
    if (bestRatio >= 0.4 && bestHits >= 1) {
      return { status: 'partial', reason: 'Gần đúng — thiếu một vài từ khóa chuyên biệt của mục tiêu.' };
    }
    return { status: 'wrong', reason: 'Chưa khớp với vùng đang khoanh.' };
  }

  // Expose grader for automated Node unit testing & external inspection
  global.GPB_QUIZ_GRADER = {
    normVi,
    canonicalize,
    levenshtein,
    fuzzyTokenMatch,
    gradeDiagnosis,
    gradeTarget
  };

  // Stop here when loaded in Node.js (no DOM)
  if (typeof document === 'undefined') return;
  if (!bank || !aliases) return;

  // ===== Browser App =====
  const imageByKey = new Map(bank.images.map(img => [img.key, img]));
  const lessonById = new Map(bank.lessons.map(l => [l.id, l]));
  const annoByImageAndId = new Map();
  for (const img of bank.images) {
    for (const a of img.annotations) {
      annoByImageAndId.set(`${img.key}::${a.id}`, a);
    }
  }

  function resolveTarget(t) {
    const img = imageByKey.get(t.imageKey);
    const lesson = lessonById.get(t.lessonId);
    const anno = annoByImageAndId.get(`${t.imageKey}::${t.annoId}`);
    const obj = lesson ? lesson.objectives.find(o => o.key.toLowerCase() === t.mt) : null;
    return {
      ...t,
      img,
      lesson,
      anno,
      mtLabel: obj ? obj.label : t.badge,
      mtObjectiveText: obj ? obj.text : ''
    };
  }

  // State persistence
  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          diag: {
            mastered: Array.isArray(parsed.diag?.mastered) ? parsed.diag.mastered : [],
            review: Array.isArray(parsed.diag?.review) ? parsed.diag.review : []
          },
          mt: {
            mastered: Array.isArray(parsed.mt?.mastered) ? parsed.mt.mastered : [],
            review: Array.isArray(parsed.mt?.review) ? parsed.mt.review : []
          }
        };
      }
    } catch (_) {}
    return { diag: { mastered: [], review: [] }, mt: { mastered: [], review: [] } };
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(quizState));
    } catch (_) {}
  }

  function getDoneLessonsSet() {
    try {
      const raw = localStorage.getItem(DONE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get('mode') === 'mt' ? 'mt' : 'diag';
  const initialLesson = params.get('lesson') && lessonById.has(params.get('lesson'))
    ? `lesson:${params.get('lesson')}`
    : 'all';

  let quizState = loadState();
  let mode = initialMode;
  let scope = initialLesson;
  let includeClinical = false;
  let showLessonInMt = true;
  let currentCard = null;
  let prevCardId = null;
  let answered = false;
  let overlayShown = false;
  let activeAnnoId = null;
  let sessionCount = 0;

  // DOM refs
  const els = {
    tabs: Array.from(document.querySelectorAll('.quiz-tab')),
    progressPill: document.getElementById('progressPill'),
    btnResetProgress: document.getElementById('btnResetProgress'),
    scopeSelect: document.getElementById('scopeSelect'),
    optClinicalWrap: document.getElementById('optClinicalWrap'),
    optClinical: document.getElementById('optClinical'),
    optShowLessonWrap: document.getElementById('optShowLessonWrap'),
    optShowLesson: document.getElementById('optShowLesson'),
    quizCard: document.getElementById('quizCard'),
    quizDoneCard: document.getElementById('quizDoneCard'),
    doneTitle: document.getElementById('doneTitle'),
    doneDesc: document.getElementById('doneDesc'),
    btnRestartScope: document.getElementById('btnRestartScope'),
    btnSwitchAll: document.getElementById('btnSwitchAll'),
    qCount: document.getElementById('qCount'),
    qStateBadge: document.getElementById('qStateBadge'),
    qLessonBadge: document.getElementById('qLessonBadge'),
    btnToggleOverlay: document.getElementById('btnToggleOverlay'),
    btnZoom: document.getElementById('btnZoom'),
    qPrompt: document.getElementById('qPrompt'),
    quizStageWrap: document.getElementById('quizStageWrap'),
    quizLegend: document.getElementById('quizLegend'),
    hintBtns: document.getElementById('hintBtns'),
    hintBody: document.getElementById('hintBody'),
    answerForm: document.getElementById('answerForm'),
    answerInput: document.getElementById('answerInput'),
    btnCheck: document.getElementById('btnCheck'),
    btnPeek: document.getElementById('btnPeek'),
    quizFeedback: document.getElementById('quizFeedback'),
    fbBadge: document.getElementById('fbBadge'),
    btnOverride: document.getElementById('btnOverride'),
    fbReason: document.getElementById('fbReason'),
    fbConfuser: document.getElementById('fbConfuser'),
    fbAnswer: document.getElementById('fbAnswer'),
    fbExplain: document.getElementById('fbExplain'),
    btnFbOverlay: document.getElementById('btnFbOverlay'),
    linkOpenLesson: document.getElementById('linkOpenLesson'),
    btnMarkReview: document.getElementById('btnMarkReview'),
    btnMarkMastered: document.getElementById('btnMarkMastered'),
    btnNext: document.getElementById('btnNext'),
    quizLightbox: document.getElementById('quizLightbox'),
    quizLbTitle: document.getElementById('quizLbTitle'),
    quizLbBody: document.getElementById('quizLbBody'),
    quizLbClose: document.getElementById('quizLbClose')
  };

  function cardId(card) {
    return mode === 'diag' ? card.key : card.id;
  }

  function populateScopeSelect() {
    const sel = els.scopeSelect;
    sel.innerHTML = '';

    const addOpt = (parent, val, text) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = text;
      parent.appendChild(o);
    };

    addOpt(sel, 'all', 'Tất cả 38 bài');
    addOpt(sel, 'review', 'Chỉ câu cần ôn lại ↻');
    addOpt(sel, 'done', 'Bài đã đánh dấu đã học ✓');

    const grpG = document.createElement('optgroup');
    grpG.label = 'Theo nhóm bệnh';
    for (const g of bank.groups) {
      addOpt(grpG, `group:${g.id}`, `${g.name} (${g.range})`);
    }
    sel.appendChild(grpG);

    const grpL = document.createElement('optgroup');
    grpL.label = 'Từng bài (01–38)';
    for (const l of bank.lessons) {
      addOpt(grpL, `lesson:${l.id}`, `Bài ${l.id} · ${l.title}`);
    }
    sel.appendChild(grpL);

    sel.value = scope;
  }

  function getScopedPool() {
    const doneSet = getDoneLessonsSet();
    const reviewSet = new Set(quizState[mode].review);

    if (mode === 'diag') {
      return bank.images.filter(img => {
        if (!includeClinical && img.kind !== 'histo') return false;
        if (scope === 'review') return reviewSet.has(img.key);
        if (scope === 'done') return doneSet.has(img.lessonId);
        if (scope.startsWith('group:')) return img.groupId === scope.slice(6);
        if (scope.startsWith('lesson:')) return img.lessonId === scope.slice(7);
        return true;
      });
    }

    return bank.targets.filter(t => {
      const img = imageByKey.get(t.imageKey);
      if (!img) return false;
      if (scope === 'review') return reviewSet.has(t.id);
      if (scope === 'done') return doneSet.has(t.lessonId);
      if (scope.startsWith('group:')) return img.groupId === scope.slice(6);
      if (scope.startsWith('lesson:')) return t.lessonId === scope.slice(7);
      return true;
    });
  }

  function updateProgressUI() {
    const pool = getScopedPool();
    const masteredSet = new Set(quizState[mode].mastered);
    const reviewSet = new Set(quizState[mode].review);
    let mCount = 0;
    let rCount = 0;
    for (const item of pool) {
      const id = cardId(item);
      if (masteredSet.has(id)) mCount++;
      else if (reviewSet.has(id)) rCount++;
    }
    els.progressPill.textContent = `Đã chắc ${mCount}/${pool.length} · Cần ôn ${rCount}`;
  }

  function pickNextCard() {
    const pool = getScopedPool();
    updateProgressUI();

    if (pool.length === 0) {
      showEmptyState(
        scope === 'review' ? 'Chưa có câu nào cần ôn lại!' :
        scope === 'done' ? 'Bạn chưa đánh dấu bài nào là "Đã học ✓" ở mục lục.' :
        'Không có câu hỏi nào trong phạm vi này.'
      );
      return;
    }

    const masteredSet = new Set(quizState[mode].mastered);
    const reviewSet = new Set(quizState[mode].review);

    const remaining = pool.filter(item => !masteredSet.has(cardId(item)));
    if (remaining.length === 0) {
      showEmptyState('Tất cả câu trong phạm vi này đã được đánh dấu "Đã chắc ✓".');
      return;
    }

    const reviewCandidates = remaining.filter(item => reviewSet.has(cardId(item)));
    const unseenCandidates = remaining.filter(item => !reviewSet.has(cardId(item)));

    // Prioritize review cards (~65% when unseen also exist), avoid immediate repeat when possible
    let bucket;
    if (reviewCandidates.length > 0 && unseenCandidates.length > 0) {
      bucket = Math.random() < 0.65 ? reviewCandidates : unseenCandidates;
    } else {
      bucket = reviewCandidates.length > 0 ? reviewCandidates : unseenCandidates;
    }

    let filtered = bucket;
    if (remaining.length > 1 && prevCardId) {
      const noRepeat = bucket.filter(item => cardId(item) !== prevCardId);
      if (noRepeat.length > 0) filtered = noRepeat;
      else {
        const alt = remaining.filter(item => cardId(item) !== prevCardId);
        if (alt.length > 0) filtered = alt;
      }
    }

    const chosen = filtered[Math.floor(Math.random() * filtered.length)];
    currentCard = mode === 'mt' ? resolveTarget(chosen) : chosen;
    prevCardId = cardId(chosen);
    sessionCount++;
    renderCard();
  }

  function showEmptyState(message) {
    currentCard = null;
    els.quizCard.style.display = 'none';
    els.quizDoneCard.style.display = 'block';
    els.doneTitle.textContent = scope === 'review' ? 'Không còn câu cần ôn!' : 'Hoàn thành phạm vi này!';
    els.doneDesc.textContent = message;
    els.btnRestartScope.style.display = (scope === 'review' || scope === 'done') ? 'none' : 'inline-flex';
  }

  // ===== Cropped Image + Exact SVG Overlay =====
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function hexToRgba(hex, alpha) {
    const h = String(hex || '#1d4ed8').replace('#', '');
    if (h.length !== 6) return `rgba(29,78,216,${alpha})`;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function buildQuizStage(container, img, annosToDraw, opts = {}) {
    container.innerHTML = '';
    const cropTop = img.cropTop || 0;
    const cropH = img.cropH || IMG_H;
    container.style.aspectRatio = `${IMG_W} / ${cropH}`;

    const imgEl = document.createElement('img');
    imgEl.src = img.src;
    imgEl.alt = 'Ảnh tiêu bản Giải phẫu bệnh';
    imgEl.style.position = 'absolute';
    imgEl.style.left = '0';
    imgEl.style.width = '100%';
    imgEl.style.top = `${-(cropTop / cropH) * 100}%`;
    imgEl.style.height = `${(IMG_H / cropH) * 100}%`;
    container.appendChild(imgEl);

    if (annosToDraw && annosToDraw.length > 0) {
      const svg = svgEl('svg', {
        class: 'quiz-svg' + (opts.pulse ? ' quiz-pulse' : ''),
        viewBox: `0 0 ${IMG_W} ${cropH}`
      });
      for (const a of annosToDraw) {
        const isDim = opts.highlightId && opts.highlightId !== a.id;
        const g = svgEl('g', {
          class: 'quiz-anno-g' + (isDim ? ' is-dimmed' : ''),
          'data-anno': a.id
        });
        for (const s of (a.shapes || [])) {
          const cy = s.py - cropTop;
          const transform = s.rot ? `rotate(${s.rot} ${s.px} ${cy})` : '';
          const dash = s.dashed ? '6 4' : '';
          const commonHalo = {
            fill: 'none',
            stroke: 'rgba(255,255,255,0.88)',
            'stroke-width': 5.2
          };
          const commonInk = {
            fill: hexToRgba(a.color, 0.08),
            stroke: a.color,
            'stroke-width': 2.8
          };
          if (s.type === 'circle') {
            g.appendChild(svgEl('circle', { cx: s.px, cy, r: s.r, ...commonHalo }));
            g.appendChild(svgEl('circle', { cx: s.px, cy, r: s.r, ...commonInk }));
          } else {
            const ah = { cx: s.px, cy, rx: s.rx, ry: s.ry, ...commonHalo };
            const ai = { cx: s.px, cy, rx: s.rx, ry: s.ry, ...commonInk };
            if (transform) { ah.transform = transform; ai.transform = transform; }
            if (dash) { ah['stroke-dasharray'] = dash; ai['stroke-dasharray'] = dash; }
            g.appendChild(svgEl('ellipse', ah));
            g.appendChild(svgEl('ellipse', ai));
          }
        }
        svg.appendChild(g);
      }
      container.appendChild(svg);
    }
  }

  function getActiveAnnosAndOpts() {
    if (!currentCard) return { img: null, annos: [], opts: {} };
    if (mode === 'diag') {
      const annos = overlayShown ? currentCard.annotations : [];
      return { img: currentCard, annos, opts: { highlightId: activeAnnoId } };
    }
    const targetAnno = currentCard.anno ? [currentCard.anno] : [];
    return { img: currentCard.img, annos: targetAnno, opts: { pulse: !answered } };
  }

  function refreshStage() {
    const { img, annos, opts } = getActiveAnnosAndOpts();
    if (!img) return;
    buildQuizStage(els.quizStageWrap, img, annos, opts);
    if (mode === 'diag' && overlayShown) {
      renderLegend(currentCard.annotations);
    } else {
      els.quizLegend.style.display = 'none';
      els.quizLegend.innerHTML = '';
    }
  }

  function renderLegend(annos) {
    if (!annos || annos.length === 0) {
      els.quizLegend.style.display = 'none';
      return;
    }
    els.quizLegend.style.display = 'flex';
    els.quizLegend.innerHTML = '';
    for (const a of annos) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'quiz-legend-chip' + (activeAnnoId === a.id ? ' active' : '');
      chip.style.borderColor = hexToRgba(a.color, 0.5);
      const badge = a.badge || (a.mt && /^mt\d+$/i.test(a.mt) ? a.mt.toUpperCase() : 'Ghi chú');
      const shortTxt = (a.html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const snippet = shortTxt.length > 52 ? shortTxt.slice(0, 52) + '…' : shortTxt;
      chip.innerHTML = `<span class="quiz-legend-dot" style="background:${a.color}">${badge}</span><span>${snippet}</span>`;
      chip.title = shortTxt;
      chip.addEventListener('click', () => {
        activeAnnoId = activeAnnoId === a.id ? null : a.id;
        refreshStage();
      });
      els.quizLegend.appendChild(chip);
    }
  }

  function maskTitleWords(text, title) {
    let out = String(text || '');
    const tWords = String(title || '')
      .replace(/[()·\-–—,:;.]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 2 && !['của', 'và', 'ở', 'do', 'bệnh', 'dạng', 'vùng', 'tế', 'bào'].includes(w.toLowerCase()));
    // Sort longest first so multi-word pieces mask cleanly
    tWords.sort((a, b) => b.length - a.length);
    for (const w of tWords) {
      const re = new RegExp(`(?<=^|\\s)${escapeRegExp(w)}(?=$|[\\s,.;:()\\-–])`, 'gi');
      out = out.replace(re, '___');
    }
    return out;
  }

  function firstLettersHint(phrase) {
    return String(phrase || '')
      .trim()
      .split(/\s+/)
      .map(w => (w.length <= 1 ? w : w[0] + '_'.repeat(Math.min(w.length - 1, 4))))
      .join(' ');
  }

  function renderHints() {
    els.hintBtns.innerHTML = '';
    els.hintBody.style.display = 'none';
    els.hintBody.innerHTML = '';

    const addHintBtn = (label, buildHtml) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-hint-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        els.hintBody.innerHTML = buildHtml();
        els.hintBody.style.display = 'block';
      });
      els.hintBtns.appendChild(btn);
    };

    if (mode === 'diag') {
      const lesson = lessonById.get(currentCard.lessonId);
      addHintBtn('Gợi ý 1: Nhóm bệnh', () => `<strong>Nhóm:</strong> ${currentCard.groupName} (${currentCard.kind === 'clinical' ? 'Đại thể / Lâm sàng' : 'Vi thể'})`);
      addHintBtn('Gợi ý 2: Mục tiêu nổi bật', () => {
        const objText = lesson && lesson.objectives[0] ? lesson.objectives[0].text : '';
        return `<strong>Đặc điểm:</strong> ${maskTitleWords(objText, currentCard.lessonTitle)}`;
      });
    } else {
      addHintBtn(showLessonInMt ? 'Gợi ý 1: Mã & mô tả MT' : 'Gợi ý 1: Tên bài học', () => {
        if (!showLessonInMt) {
          return `<strong>Bài ${currentCard.lessonId}:</strong> ${currentCard.lesson.title}`;
        }
        return `<strong>${currentCard.mtLabel}:</strong> ${currentCard.mtObjectiveText}`;
      });
      addHintBtn('Gợi ý 2: Chữ cái đầu', () => `<strong>Gợi nhớ:</strong> ${firstLettersHint(currentCard.shortAnswer)}`);
    }
  }

  function renderCard() {
    if (!currentCard) return;
    answered = false;
    overlayShown = false;
    activeAnnoId = null;

    els.quizCard.style.display = 'block';
    els.quizDoneCard.style.display = 'none';
    els.quizFeedback.style.display = 'none';
    els.answerInput.value = '';
    els.answerInput.disabled = false;
    els.btnCheck.disabled = false;
    els.btnOverride.style.display = 'none';

    els.qCount.textContent = `Câu ${sessionCount}`;

    const id = cardId(currentCard);
    if (quizState[mode].review.includes(id)) {
      els.qStateBadge.textContent = 'Cần ôn lại';
      els.qStateBadge.className = 'quiz-state-badge review';
      els.qStateBadge.style.display = 'inline-block';
    } else {
      els.qStateBadge.style.display = 'none';
    }

    if (mode === 'diag') {
      els.qPrompt.textContent = 'Nhìn hình dưới đây và nhập chẩn đoán tên bệnh / tiêu bản:';
      els.answerInput.placeholder = 'Nhập chẩn đoán ngắn... (vd: bcc, phình giáp, bọc chân răng)';
      els.qLessonBadge.style.display = 'none';
      els.btnToggleOverlay.style.display = 'none';
    } else {
      els.qPrompt.textContent = 'Vùng đang khoanh trên ảnh là cấu trúc / mục tiêu nào?';
      els.answerInput.placeholder = 'Nhập tên cấu trúc ngắn... (vd: đại bào langhans, cầu sừng, tế bào rỗng)';
      if (showLessonInMt) {
        els.qLessonBadge.textContent = `Bài ${currentCard.lessonId} · ${currentCard.lesson.title}`;
        els.qLessonBadge.style.display = 'inline-block';
      } else {
        els.qLessonBadge.style.display = 'none';
      }
      els.btnToggleOverlay.style.display = 'none';
    }

    refreshStage();
    renderHints();

    // Focus smoothly on desktop; avoid forced keyboard pop on small phones
    if (window.innerWidth > 760) {
      els.answerInput.focus();
    }
  }

  function showFeedback(result, isPeek = false) {
    answered = true;
    els.answerInput.disabled = true;
    els.btnCheck.disabled = true;
    els.quizFeedback.style.display = 'block';

    if (isPeek) {
      els.fbBadge.textContent = 'Đã xem đáp án';
      els.fbBadge.className = 'quiz-result-badge peek';
      els.btnOverride.style.display = 'none';
    } else if (result.status === 'correct') {
      els.fbBadge.textContent = 'Đúng ✓';
      els.fbBadge.className = 'quiz-result-badge correct';
      els.btnOverride.style.display = 'none';
    } else if (result.status === 'partial') {
      els.fbBadge.textContent = 'Gần đúng / Thiếu ý ~';
      els.fbBadge.className = 'quiz-result-badge partial';
      els.btnOverride.style.display = 'inline-flex';
    } else {
      els.fbBadge.textContent = 'Chưa đúng ✗';
      els.fbBadge.className = 'quiz-result-badge wrong';
      els.btnOverride.style.display = 'inline-flex';
    }

    els.fbReason.textContent = isPeek ? '' : (result.reason || '');
    els.fbReason.style.display = !isPeek && result.reason ? 'block' : 'none';

    if (!isPeek && result.confuserTip) {
      els.fbConfuser.innerHTML = `<strong>⚠ Dễ nhầm:</strong> ${result.confuserTip}`;
      els.fbConfuser.style.display = 'block';
    } else {
      els.fbConfuser.style.display = 'none';
    }

    if (mode === 'diag') {
      const lesson = lessonById.get(currentCard.lessonId);
      els.fbAnswer.innerHTML = `<strong>Đáp án chuẩn:</strong> Bài ${currentCard.lessonId} — ${currentCard.lessonTitle}`;
      const objItems = (lesson ? lesson.objectives : []).map(o => `<li><strong style="color:${o.color}">${o.label}:</strong> ${o.text}</li>`).join('');
      const headerHtml = currentCard.headerNote ? `<p class="quiz-fb-hnote">${currentCard.headerNote}</p>` : '';
      els.fbExplain.innerHTML = `${headerHtml}${objItems ? `<ul class="quiz-fb-objlist">${objItems}</ul>` : ''}`;
      els.linkOpenLesson.href = `lesson.html?id=${currentCard.lessonId}`;
      els.linkOpenLesson.textContent = `Mở bài ${currentCard.lessonId} →`;

      const n = (currentCard.annotations || []).length;
      if (n > 0) {
        els.btnFbOverlay.style.display = 'inline-flex';
        els.btnFbOverlay.textContent = `Hiện khoanh mục tiêu (${n})`;
        els.btnToggleOverlay.style.display = 'inline-flex';
        els.btnToggleOverlay.textContent = `Hiện khoanh (${n})`;
      } else {
        els.btnFbOverlay.style.display = 'none';
        els.btnToggleOverlay.style.display = 'none';
      }
    } else {
      els.fbAnswer.innerHTML = `<strong>Đáp án ngắn:</strong> ${currentCard.shortAnswer} <span class="quiz-fb-sub">(${currentCard.badge} · Bài ${currentCard.lessonId} ${currentCard.lesson.title})</span>`;
      els.fbExplain.innerHTML = `<div class="quiz-fb-note">${currentCard.anno ? currentCard.anno.html : ''}</div>`;
      els.linkOpenLesson.href = `lesson.html?id=${currentCard.lessonId}`;
      els.linkOpenLesson.textContent = `Mở bài ${currentCard.lessonId} →`;
      els.btnFbOverlay.style.display = 'none';
      els.btnToggleOverlay.style.display = 'none';
    }

    refreshStage();
  }

  function toggleOverlay() {
    if (mode !== 'diag' || !currentCard) return;
    overlayShown = !overlayShown;
    activeAnnoId = null;
    const n = (currentCard.annotations || []).length;
    const label = overlayShown ? 'Ẩn khoanh mục tiêu' : `Hiện khoanh mục tiêu (${n})`;
    els.btnFbOverlay.textContent = label;
    els.btnToggleOverlay.textContent = overlayShown ? 'Ẩn khoanh' : `Hiện khoanh (${n})`;
    refreshStage();
  }

  function markCard(kind) {
    if (!currentCard) return;
    const id = cardId(currentCard);
    const mArr = quizState[mode].mastered;
    const rArr = quizState[mode].review;

    const removeFrom = (arr, v) => {
      const idx = arr.indexOf(v);
      if (idx !== -1) arr.splice(idx, 1);
    };

    if (kind === 'mastered') {
      removeFrom(rArr, id);
      if (!mArr.includes(id)) mArr.push(id);
    } else if (kind === 'review') {
      removeFrom(mArr, id);
      if (!rArr.includes(id)) rArr.push(id);
    }
    saveState();
    pickNextCard();
  }

  function openLightbox() {
    const { img, annos, opts } = getActiveAnnosAndOpts();
    if (!img) return;
    els.quizLbTitle.textContent = answered
      ? (mode === 'diag' ? `Bài ${currentCard.lessonId} · ${currentCard.lessonTitle}` : `Bài ${currentCard.lessonId} · ${currentCard.shortAnswer}`)
      : 'Phóng to tiêu bản';
    els.quizLbBody.innerHTML = '';
    const stageWrap = document.createElement('div');
    stageWrap.className = 'quiz-stage-wrap';
    els.quizLbBody.appendChild(stageWrap);
    buildQuizStage(stageWrap, img, annos, opts);
    els.quizLightbox.classList.add('open');
  }

  function closeLightbox() {
    els.quizLightbox.classList.remove('open');
  }

  function setMode(nextMode) {
    mode = nextMode;
    els.tabs.forEach(t => {
      const active = t.dataset.mode === mode;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    els.optClinicalWrap.style.display = mode === 'diag' ? 'inline-flex' : 'none';
    els.optShowLessonWrap.style.display = mode === 'mt' ? 'inline-flex' : 'none';
    prevCardId = null;
    pickNextCard();
  }

  function resetScopeProgress() {
    const pool = getScopedPool();
    if (pool.length === 0) return;
    const label = els.scopeSelect.options[els.scopeSelect.selectedIndex]?.textContent || 'phạm vi hiện tại';
    if (!window.confirm(`Đặt lại toàn bộ trạng thái Đã chắc / Cần ôn lại trong "${label}" (${mode === 'diag' ? 'Đoán tên bệnh' : 'Đoán mục tiêu'})?`)) {
      return;
    }
    const ids = new Set(pool.map(cardId));
    quizState[mode].mastered = quizState[mode].mastered.filter(id => !ids.has(id));
    quizState[mode].review = quizState[mode].review.filter(id => !ids.has(id));
    saveState();
    pickNextCard();
  }

  // ===== Bind Events =====
  els.tabs.forEach(t => {
    t.addEventListener('click', () => setMode(t.dataset.mode));
  });

  els.scopeSelect.addEventListener('change', () => {
    scope = els.scopeSelect.value;
    prevCardId = null;
    pickNextCard();
  });

  els.optClinical.addEventListener('change', () => {
    includeClinical = els.optClinical.checked;
    prevCardId = null;
    pickNextCard();
  });

  els.optShowLesson.addEventListener('change', () => {
    showLessonInMt = els.optShowLesson.checked;
    if (mode === 'mt' && currentCard && !answered) {
      if (showLessonInMt) {
        els.qLessonBadge.textContent = `Bài ${currentCard.lessonId} · ${currentCard.lesson.title}`;
        els.qLessonBadge.style.display = 'inline-block';
      } else {
        els.qLessonBadge.style.display = 'none';
      }
      renderHints();
    }
  });

  els.answerForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!currentCard || answered) return;
    const val = els.answerInput.value;
    const result = mode === 'diag'
      ? gradeDiagnosis(val, currentCard.lessonId)
      : gradeTarget(val, currentCard);
    showFeedback(result, false);
  });

  els.btnPeek.addEventListener('click', () => {
    if (!currentCard) return;
    showFeedback(null, true);
  });

  els.btnOverride.addEventListener('click', () => {
    els.fbBadge.textContent = 'Đúng (tự xác nhận) ✓';
    els.fbBadge.className = 'quiz-result-badge correct';
    els.fbReason.textContent = 'Đã ghi nhận là đúng.';
    els.fbReason.style.display = 'block';
    els.btnOverride.style.display = 'none';
  });

  els.btnToggleOverlay.addEventListener('click', toggleOverlay);
  els.btnFbOverlay.addEventListener('click', toggleOverlay);
  els.btnMarkReview.addEventListener('click', () => markCard('review'));
  els.btnMarkMastered.addEventListener('click', () => markCard('mastered'));
  els.btnNext.addEventListener('click', pickNextCard);
  els.btnResetProgress.addEventListener('click', resetScopeProgress);
  els.btnRestartScope.addEventListener('click', () => {
    const pool = getScopedPool();
    const ids = new Set(pool.map(cardId));
    quizState[mode].mastered = quizState[mode].mastered.filter(id => !ids.has(id));
    saveState();
    pickNextCard();
  });
  els.btnSwitchAll.addEventListener('click', () => {
    scope = 'all';
    els.scopeSelect.value = 'all';
    pickNextCard();
  });

  els.btnZoom.addEventListener('click', openLightbox);
  els.quizLbClose.addEventListener('click', closeLightbox);
  els.quizLightbox.addEventListener('click', e => {
    if (e.target === els.quizLightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && els.quizLightbox.classList.contains('open')) {
      closeLightbox();
      return;
    }
    if (e.key === 'Enter' && answered && !els.quizLightbox.classList.contains('open')) {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag !== 'BUTTON' && tag !== 'A' && tag !== 'SELECT') {
        e.preventDefault();
        pickNextCard();
      }
    }
  });

  // Boot
  populateScopeSelect();
  setMode(mode);
})(typeof window !== 'undefined' ? window : globalThis);
