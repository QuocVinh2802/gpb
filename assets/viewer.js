(function () {
  const STAGE_W = 980;
  const IMG_X = 170;
  const IMG_W = 640;
  const IMG_H = 360;
  const DONE_KEY = 'gpb_done_lessons';
  const FALLBACK_COLORS = ['#1d4ed8', '#0284c7', '#881337', '#b45309', '#15803d', '#7e22ce'];

  const manifest = window.LESSON_MANIFEST;
  if (!manifest) return;

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get('id') || '30';
  const numId = parseInt(rawId, 10);
  const lessonId = Number.isFinite(numId) ? String(numId).padStart(2, '0') : '30';
  const meta = manifest.lessons.find(l => l.id === lessonId) || manifest.lessons.find(l => l.id === '30');

  let currentFilter = 'all';

  function getDoneSet() {
    try {
      const raw = localStorage.getItem(DONE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify([...set]));
    } catch {
      /* ignore storage quota errors */
    }
  }

  function setupToolbarMeta() {
    document.title = `Bài ${meta.id}. ${meta.title} — Giải phẫu bệnh`;
    const brandPill = document.getElementById('brandPill');
    if (brandPill) brandPill.textContent = `Bài ${meta.id} · ${meta.title}`;

    const idx = manifest.lessons.findIndex(l => l.id === meta.id);
    const prev = idx > 0 ? manifest.lessons[idx - 1] : null;
    const next = idx >= 0 && idx < manifest.lessons.length - 1 ? manifest.lessons[idx + 1] : null;

    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    if (btnPrev) {
      if (prev) btnPrev.href = `lesson.html?id=${prev.id}`;
      else btnPrev.classList.add('disabled');
    }
    if (btnNext) {
      if (next) btnNext.href = `lesson.html?id=${next.id}`;
      else btnNext.classList.add('disabled');
    }

    const btnQuizLesson = document.getElementById('btnQuizLesson');
    if (btnQuizLesson) {
      btnQuizLesson.href = `quiz.html?lesson=${meta.id}`;
    }

    const btnDone = document.getElementById('btnDone');
    if (btnDone) {
      const syncDone = () => {
        const isDone = getDoneSet().has(meta.id);
        btnDone.classList.toggle('is-done', isDone);
        btnDone.textContent = isDone ? 'Đã học ✓' : 'Đánh dấu đã học';
      };
      syncDone();
      btnDone.addEventListener('click', () => {
        const set = getDoneSet();
        if (set.has(meta.id)) set.delete(meta.id);
        else set.add(meta.id);
        saveDoneSet(set);
        syncDone();
      });
    }
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function toStage(fig, px, py) {
    return {
      x: IMG_X + px,
      y: fig.imgY + py - (fig.cropTop || 0)
    };
  }

  function quadBezierPath(x1, y1, x2, y2, curve = 0) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const cx = mx + nx * curve;
    const cy = my + ny * curve;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function buildStage(fig, isLightbox = false) {
    const stage = document.createElement('div');
    stage.className = 'stage';
    stage.style.aspectRatio = `${STAGE_W} / ${fig.stageH}`;

    const cropTop = fig.cropTop || 0;
    const cropH = fig.cropH || IMG_H;
    const frame = document.createElement('div');
    frame.className = 'img-frame';
    frame.style.left = `${(IMG_X / STAGE_W) * 100}%`;
    frame.style.top = `${(fig.imgY / fig.stageH) * 100}%`;
    frame.style.width = `${(IMG_W / STAGE_W) * 100}%`;
    frame.style.height = `${(cropH / fig.stageH) * 100}%`;

    const img = document.createElement('img');
    img.src = fig.src;
    img.alt = fig.title;
    if (cropTop > 0 || cropH !== IMG_H) {
      img.style.position = 'absolute';
      img.style.left = '0';
      img.style.top = `${-(cropTop / cropH) * 100}%`;
      img.style.width = '100%';
      img.style.height = `${(IMG_H / cropH) * 100}%`;
    }
    frame.appendChild(img);
    stage.appendChild(frame);

    if (fig.headerNote) {
      const hn = document.createElement('div');
      hn.className = 'stage-header-note';
      hn.style.left = `${(fig.headerNote.x / STAGE_W) * 100}%`;
      hn.style.top = `${(fig.headerNote.y / fig.stageH) * 100}%`;
      hn.style.width = `${(fig.headerNote.w / STAGE_W) * 100}%`;
      hn.textContent = fig.headerNote.text;
      stage.appendChild(hn);
    }

    const svg = svgEl('svg', {
      class: 'stage-svg',
      viewBox: `0 0 ${STAGE_W} ${fig.stageH}`
    });

    const defs = svgEl('defs');
    const usedColors = new Set(fig.annotations.map(a => a.color));
    for (const color of usedColors) {
      const cid = color.replace('#', '');
      const marker = svgEl('marker', {
        id: `arr-${fig.id}-${isLightbox ? 'lb-' : ''}${cid}`,
        viewBox: '0 0 10 10',
        refX: '8.2',
        refY: '5',
        markerWidth: '5.5',
        markerHeight: '5.5',
        orient: 'auto-start-reverse'
      });
      marker.appendChild(svgEl('path', { d: 'M 1 1.5 L 9 5 L 1 8.5 z', fill: color }));
      defs.appendChild(marker);
    }
    svg.appendChild(defs);

    const noteEls = [];

    for (const anno of fig.annotations) {
      const g = svgEl('g', {
        class: 'anno-group',
        'data-anno': anno.id,
        'data-mt': anno.mt
      });

      for (const s of anno.shapes) {
        const c = toStage(fig, s.px, s.py);
        const transform = s.rot ? `rotate(${s.rot} ${c.x} ${c.y})` : '';
        const dash = s.dashed ? '6 4' : '';

        if (s.type === 'circle') {
          g.appendChild(svgEl('circle', {
            cx: c.x, cy: c.y, r: s.r,
            fill: 'none', stroke: 'rgba(255,255,255,0.78)', 'stroke-width': 4.4
          }));
          g.appendChild(svgEl('circle', {
            class: 'shape-ink',
            cx: c.x, cy: c.y, r: s.r,
            fill: hexToRgba(anno.color, 0.05),
            stroke: anno.color,
            'stroke-width': 2.3
          }));
        } else {
          const attrsHalo = {
            cx: c.x, cy: c.y, rx: s.rx, ry: s.ry,
            fill: 'none', stroke: 'rgba(255,255,255,0.78)', 'stroke-width': 4.4
          };
          const attrsInk = {
            class: 'shape-ink',
            cx: c.x, cy: c.y, rx: s.rx, ry: s.ry,
            fill: hexToRgba(anno.color, 0.05),
            stroke: anno.color,
            'stroke-width': 2.3
          };
          if (transform) {
            attrsHalo.transform = transform;
            attrsInk.transform = transform;
          }
          if (dash) {
            attrsHalo['stroke-dasharray'] = dash;
            attrsInk['stroke-dasharray'] = dash;
          }
          g.appendChild(svgEl('ellipse', attrsHalo));
          g.appendChild(svgEl('ellipse', attrsInk));
        }
      }

      const cid = anno.color.replace('#', '');
      for (const ld of anno.leaders) {
        const to = toStage(fig, ld.toPx, ld.toPy);
        const d = quadBezierPath(ld.fromX, ld.fromY, to.x, to.y, ld.curve || 0);
        g.appendChild(svgEl('path', {
          d,
          fill: 'none',
          stroke: 'rgba(255,255,255,0.72)',
          'stroke-width': 3.6,
          'stroke-linecap': 'round'
        }));
        const ink = svgEl('path', {
          class: 'leader-ink',
          d,
          fill: 'none',
          stroke: anno.color,
          'stroke-width': 1.85,
          'stroke-linecap': 'round',
          'marker-end': `url(#arr-${fig.id}-${isLightbox ? 'lb-' : ''}${cid})`
        });
        if (ld.dashed) ink.setAttribute('stroke-dasharray', '5 4');
        g.appendChild(ink);
      }

      svg.appendChild(g);

      const note = document.createElement('div');
      note.className = 'note';
      note.dataset.anno = anno.id;
      note.dataset.mt = anno.mt;
      note.style.left = `${(anno.note.x / STAGE_W) * 100}%`;
      note.style.top = `${(anno.note.y / fig.stageH) * 100}%`;
      note.style.width = `${(anno.note.w / STAGE_W) * 100}%`;
      note.style.color = anno.color;
      note.style.borderColor = hexToRgba(anno.color, 0.28);

      const badgeHtml = anno.note.badge
        ? `<span class="mt-tag" style="background:${anno.color}">${anno.note.badge}</span>`
        : '';
      note.innerHTML = `<span class="note-body">${badgeHtml}${anno.note.html}</span>`;

      const setHover = (on) => {
        g.classList.toggle('is-hovered', on);
        note.classList.toggle('is-hovered', on);
      };
      note.addEventListener('mouseenter', () => setHover(true));
      note.addEventListener('mouseleave', () => setHover(false));
      g.addEventListener('mouseenter', () => setHover(true));
      g.addEventListener('mouseleave', () => setHover(false));

      const toggleReveal = () => {
        if (document.body.classList.contains('quiz-mode')) {
          note.classList.toggle('revealed');
        }
      };
      note.addEventListener('click', toggleReveal);
      g.addEventListener('click', toggleReveal);

      noteEls.push(note);
    }

    stage.appendChild(svg);
    for (const n of noteEls) stage.appendChild(n);
    return stage;
  }

  function applyFilter(mt) {
    currentFilter = mt;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === mt);
    });
    document.querySelectorAll('[data-mt]').forEach(el => {
      if (mt === 'all') el.classList.remove('is-dimmed');
      else el.classList.toggle('is-dimmed', el.dataset.mt !== mt);
    });
  }

  function buildFilterBar(objectives) {
    const bar = document.getElementById('filterBar');
    if (!bar) return;
    bar.innerHTML = `<button class="filter-btn active" data-filter="all">Tất cả</button>` +
      objectives.map(obj => `
        <button class="filter-btn" data-filter="${obj.key}">
          <span class="dot" style="background:${obj.color}"></span>${obj.label}
        </button>
      `).join('');

    bar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
  }

  function openLightbox(fig) {
    const lb = document.getElementById('lightbox');
    const lbBody = document.getElementById('lightboxBody');
    const lbTitle = document.getElementById('lightboxTitle');
    if (!lb || !lbBody || !lbTitle) return;
    lbTitle.textContent = `${fig.title} (${fig.time})`;
    lbBody.innerHTML = '';
    lbBody.appendChild(buildStage(fig, true));
    applyFilter(currentFilter);
    lb.classList.add('open');
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    const lbBody = document.getElementById('lightboxBody');
    if (!lb || !lbBody) return;
    lb.classList.remove('open');
    lbBody.innerHTML = '';
  }

  function renderReadyLesson(lesson) {
    buildFilterBar(lesson.objectives);

    const notebook = document.getElementById('notebook');
    notebook.innerHTML = '';
    const totalPages = lesson.pages.length;

    lesson.pages.forEach((pageData, pageIdx) => {
      const section = document.createElement('section');
      section.className = 'page';
      section.id = `page-${pageData.pageNumber}`;

      const badge = document.createElement('span');
      badge.className = 'page-badge';
      badge.textContent = `Trang ${pageData.pageNumber} / ${totalPages}`;
      section.appendChild(badge);

      if (pageData.showHeader) {
        const metaDiv = document.createElement('div');
        metaDiv.className = 'lesson-meta';
        metaDiv.textContent = lesson.institution;
        section.appendChild(metaDiv);

        const objBox = document.createElement('div');
        objBox.className = 'objectives-box';
        objBox.innerHTML = `
          <h1 class="objectives-title">MỤC TIÊU CẦN TÌM</h1>
          <ol class="objectives-list">
            ${lesson.objectives.map((o, i) => `
              <li data-jump="${o.key}">
                <span class="obj-num" style="background:${o.color}">${i + 1}</span>
                <span>${o.text}</span>
              </li>
            `).join('')}
          </ol>
        `;
        objBox.querySelectorAll('li[data-jump]').forEach(li => {
          li.addEventListener('click', () => {
            const mt = li.dataset.jump;
            applyFilter(currentFilter === mt ? 'all' : mt);
          });
        });
        section.appendChild(objBox);

        if (lesson.pathogenesisHtml) {
          const strip = document.createElement('div');
          strip.className = 'pathogenesis-strip';
          strip.innerHTML = lesson.pathogenesisHtml;
          section.appendChild(strip);
        }
      }

      if (pageData.heading) {
        const h2 = document.createElement('h2');
        h2.className = 'section-heading';
        h2.innerHTML = `<span>${pageData.heading}</span><span class="section-sub">${pageData.subHeading || ''}</span>`;
        section.appendChild(h2);
      }

      for (const fig of pageData.figures) {
        const card = document.createElement('article');
        card.className = 'figure-card';
        card.id = fig.id;

        const topbar = document.createElement('div');
        topbar.className = 'figure-topbar';

        const leftTag = document.createElement('div');
        leftTag.style.display = 'flex';
        leftTag.style.alignItems = 'center';
        leftTag.style.gap = '6px';
        leftTag.style.flexWrap = 'wrap';

        const tag = document.createElement('span');
        tag.className = 'figure-tag';
        tag.innerHTML = `<span>${fig.title}</span><span class="time-chip">⏱ ${fig.time}</span>`;
        leftTag.appendChild(tag);

        if (fig.highYield) {
          const hy = document.createElement('span');
          hy.className = 'high-yield-chip';
          hy.textContent = `★ ${fig.highYield}`;
          leftTag.appendChild(hy);
        }

        const zoomBtn = document.createElement('button');
        zoomBtn.className = 'zoom-btn';
        zoomBtn.textContent = 'Phóng to ⤢';
        zoomBtn.addEventListener('click', () => openLightbox(fig));

        topbar.appendChild(leftTag);
        topbar.appendChild(zoomBtn);
        card.appendChild(topbar);
        card.appendChild(buildStage(fig, false));
        section.appendChild(card);
      }

      if (pageIdx === totalPages - 1 && lesson.summary) {
        const sumCard = document.createElement('div');
        sumCard.className = 'summary-card';
        sumCard.innerHTML = `
          <h3>${lesson.summary.title}</h3>
          <div class="summary-grid">
            ${lesson.summary.items.map(it => `
              <div class="summary-item" style="border-left-color:${it.color}">${it.html}</div>
            `).join('')}
          </div>
        `;
        section.appendChild(sumCard);
      }

      notebook.appendChild(section);
    });
  }

  function renderPendingLesson() {
    const bar = document.getElementById('filterBar');
    if (bar) bar.style.display = 'none';
    const btnQuiz = document.getElementById('btnQuiz');
    const btnFont = document.getElementById('btnFont');
    if (btnQuiz) btnQuiz.style.display = 'none';
    if (btnFont) btnFont.style.display = 'none';

    const notebook = document.getElementById('notebook');
    notebook.innerHTML = `
      <section class="page">
        <span class="page-badge">Bài ${meta.id} / 38</span>
        <div class="lesson-meta">${manifest.institution} · ${meta.groupName}</div>
        <div class="objectives-box">
          <h1 class="objectives-title">Bài ${meta.id}. ${meta.title}</h1>
          <ol class="objectives-list">
            ${meta.objectives.map((txt, i) => `
              <li>
                <span class="obj-num" style="background:${FALLBACK_COLORS[i % FALLBACK_COLORS.length]}">${i + 1}</span>
                <span>${txt}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <div class="pending-preview">
          <div class="pending-thumb">
            <img src="${meta.thumb}" alt="Bài ${meta.id}: ${meta.title}">
          </div>
          <div class="pending-box">
            <h3>Chưa có dữ liệu khoanh chi tiết</h3>
            <p>
              Bài <strong>${meta.id}. ${meta.title}</strong> đã được lập chỉ mục mục tiêu cần tìm và ảnh tiêu bản (${meta.visualCount} ảnh · ⏱ ${meta.durationText}).
              File dữ liệu khoanh vùng &amp; ghi chú chi tiết (<code>data/lessons/bai_${meta.id}.js</code>) sẽ được bổ sung ở bước tiếp theo.
            </p>
            <a class="btn-primary-link" href="lesson.html?id=30">Xem mẫu Bài 30 · Bọc chân răng</a>
            <a class="btn-secondary-link" href="index.html">← Về mục lục</a>
          </div>
        </div>
      </section>
    `;
  }

  function bindGlobalControls() {
    const btnFont = document.getElementById('btnFont');
    if (btnFont) {
      btnFont.addEventListener('click', () => {
        const isPrint = document.body.classList.toggle('font-print');
        btnFont.textContent = isPrint ? 'Chữ in ✓' : 'Chữ viết tay ✓';
      });
    }

    const btnQuiz = document.getElementById('btnQuiz');
    if (btnQuiz) {
      btnQuiz.addEventListener('click', () => {
        const on = document.body.classList.toggle('quiz-mode');
        btnQuiz.classList.toggle('toggled', on);
        btnQuiz.textContent = on ? 'Đang tự kiểm tra ✓' : 'Tự kiểm tra';
        if (!on) {
          document.querySelectorAll('.note.revealed').forEach(n => n.classList.remove('revealed'));
        }
      });
    }

    const btnPrint = document.getElementById('btnPrint');
    if (btnPrint) btnPrint.addEventListener('click', () => window.print());

    const lbClose = document.getElementById('lightboxClose');
    const lb = document.getElementById('lightbox');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lb && lb.classList.contains('open')) closeLightbox();
    });
  }

  setupToolbarMeta();
  bindGlobalControls();

  if (meta.ready) {
    const script = document.createElement('script');
    script.src = `data/lessons/bai_${meta.id}.js?v=6`;
    script.onload = () => {
      if (window.LESSON_DATA) renderReadyLesson(window.LESSON_DATA);
      else renderPendingLesson();
    };
    script.onerror = () => renderPendingLesson();
    document.body.appendChild(script);
  } else {
    renderPendingLesson();
  }
})();
