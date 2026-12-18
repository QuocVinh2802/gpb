(function () {
  const manifest = window.LESSON_MANIFEST;
  if (!manifest) return;

  const DONE_KEY = 'gpb_done_lessons';
  let activeGroup = 'all';
  let activeStatus = 'all';
  let searchQuery = '';

  function getDoneSet() {
    try {
      const raw = localStorage.getItem(DONE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function normVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function renderStats(doneSet) {
    const readyCount = manifest.lessons.filter(l => l.ready).length;
    const el = document.getElementById('heroStats');
    if (!el) return;
    el.innerHTML = `
      <div class="stat-chip">
        <div class="stat-val">${manifest.totalLessons}</div>
        <div class="stat-lbl">Tổng số bài</div>
      </div>
      <div class="stat-chip">
        <div class="stat-val" style="color:#15803d">${readyCount}</div>
        <div class="stat-lbl">Đã khoanh chi tiết</div>
      </div>
      <div class="stat-chip">
        <div class="stat-val" style="color:#0066a1">${doneSet.size}/${manifest.totalLessons}</div>
        <div class="stat-lbl">Đã đánh dấu học</div>
      </div>
    `;
  }

  function renderGroupChips() {
    const wrap = document.getElementById('groupChips');
    if (!wrap) return;
    const allBtn = `<button class="chip-btn active" data-group="all">Tất cả nhóm (${manifest.totalLessons})</button>`;
    const groupBtns = manifest.groups.map(g =>
      `<button class="chip-btn" data-group="${g.id}">${g.name} (${g.range})</button>`
    ).join('');
    wrap.innerHTML = allBtn + groupBtns;

    wrap.querySelectorAll('.chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGroup = btn.dataset.group;
        wrap.querySelectorAll('.chip-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderGrid();
      });
    });
  }

  function bindStatusAndSearch() {
    const statusWrap = document.getElementById('statusChips');
    if (statusWrap) {
      statusWrap.querySelectorAll('.chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeStatus = btn.dataset.status;
          statusWrap.querySelectorAll('.chip-btn').forEach(b => b.classList.toggle('active', b === btn));
          renderGrid();
        });
      });
    }

    const input = document.getElementById('searchInput');
    if (input) {
      input.addEventListener('input', () => {
        searchQuery = normVi(input.value.trim());
        renderGrid();
      });
    }
  }

  function renderGrid() {
    const grid = document.getElementById('lessonGrid');
    if (!grid) return;

    const doneSet = getDoneSet();
    renderStats(doneSet);

    const filtered = manifest.lessons.filter(l => {
      if (activeGroup !== 'all' && l.groupId !== activeGroup) return false;
      if (activeStatus === 'ready' && !l.ready) return false;
      if (activeStatus === 'pending' && l.ready) return false;
      if (activeStatus === 'done' && !doneSet.has(l.id)) return false;
      if (searchQuery) {
        const hay = normVi(`bai ${l.id} ${l.num} ${l.title} ${l.groupName} ${l.objectives.join(' ')}`);
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Không tìm thấy bài phù hợp với bộ lọc hiện tại.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(l => {
      const isDone = doneSet.has(l.id);
      const statusHtml = l.ready
        ? `<span class="card-status ready">Đã khoanh chi tiết</span>`
        : `<span class="card-status pending">Sắp cập nhật</span>`;
      const doneHtml = isDone ? `<span class="card-done-badge">✓ Đã học</span>` : '';
      const objsHtml = l.objectives.slice(0, 3).map(o => `<li>${o}</li>`).join('');
      const moreCount = l.objectives.length > 3 ? `<li>+${l.objectives.length - 3} mục tiêu khác…</li>` : '';

      return `
        <a class="lesson-card" href="lesson.html?id=${l.id}">
          <div class="card-thumb">
            <img src="${l.thumb}" alt="Bài ${l.id}: ${l.title}" loading="lazy">
            <span class="card-num">Bài ${l.id}</span>
            ${statusHtml}
            ${doneHtml}
          </div>
          <div class="card-body">
            <div class="card-group">${l.groupName}</div>
            <h2 class="card-title">${l.title}</h2>
            <ol class="card-objs">${objsHtml}${moreCount}</ol>
            <div class="card-footer">
              <span>${l.visualCount} ảnh tiêu bản</span>
              <span>⏱ ${l.durationText} · ${l.sourceType}</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  renderGroupChips();
  bindStatusAndSearch();
  renderGrid();
})();
