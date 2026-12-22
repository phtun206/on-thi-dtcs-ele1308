// Main SPA Controller for ELE1308 Study Web App
(function () {
  const ALL_LESSONS = [...window.DTCS_LESSONS_CLO1, ...window.DTCS_LESSONS_CLO2];
  const ALL_ITEMS = [...ALL_LESSONS, ...window.DTCS_MOCK_EXAM];

  const state = {
    route: localStorage.getItem("dtcs_route") || "overview",
    theme: localStorage.getItem("dtcs_theme") || "light",
    search: "",
    done: JSON.parse(localStorage.getItem("dtcs_done") || "{}"),
    rubric: JSON.parse(localStorage.getItem("dtcs_rubric") || "{}"),
    fcDone: JSON.parse(localStorage.getItem("dtcs_fc_done") || "{}"),
    fcIndex: 0,
    fcFlipped: false,
    fcDeck: [...window.DTCS_FLASHCARDS],
    showAllSolutions: false,
    examTab: "all",
    examSeconds: 75 * 60,
    examRunning: false,
    examInterval: null,
    labId: "bai-3",
    formulaFilter: "all",
    activeWaveforms: []
  };

  const els = {
    sidebar: document.getElementById("sidebar"),
    backdrop: document.getElementById("backdrop"),
    nav: document.getElementById("sidebar-nav"),
    search: document.getElementById("sidebar-search"),
    progressText: document.getElementById("progress-text"),
    progressFill: document.getElementById("progress-fill"),
    crumb: document.getElementById("topbar-crumb"),
    content: document.getElementById("main-content"),
    btnMenu: document.getElementById("btn-menu"),
    btnTheme: document.getElementById("btn-theme"),
    miniAudio: document.getElementById("mini-podcast-audio")
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dtcs_theme", theme);
    els.btnTheme.textContent = theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
    state.activeWaveforms.forEach((box) => box._redraw && box._redraw());
  }

  function fmt(s) {
    return String(s || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function saveDone() {
    localStorage.setItem("dtcs_done", JSON.stringify(state.done));
    updateProgress();
    renderNav();
  }

  function updateProgress() {
    const total = ALL_ITEMS.length;
    const count = ALL_ITEMS.filter((it) => state.done[it.id]).length;
    els.progressText.textContent = `${count}/${total} bài (${Math.round((count / total) * 100)}%)`;
    els.progressFill.style.width = `${(count / total) * 100}%`;
  }

  function cleanupWaveforms() {
    state.activeWaveforms.forEach((box) => box._cleanup && box._cleanup());
    state.activeWaveforms = [];
  }

  function navigate(route) {
    if (route !== state.route) {
      window.DTCS_TTS.stop();
    }
    state.route = route;
    localStorage.setItem("dtcs_route", route);
    els.sidebar.classList.remove("open");
    els.backdrop.classList.remove("open");
    renderNav();
    renderView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function matchesSearch(item) {
    const q = state.search.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.title || "").toLowerCase().includes(q) ||
      (item.summary || "").toLowerCase().includes(q) ||
      (item.chapter || "").toLowerCase().includes(q) ||
      (item.problemIntro || "").toLowerCase().includes(q)
    );
  }

  function renderNav() {
    const q = state.search.trim().toLowerCase();
    const mkBtn = (route, icon, label, extra = "") =>
      `<button type="button" class="nav-item ${state.route === route ? "active" : ""}" data-route="${route}">
        <span>${icon}</span><span class="nav-item-text">${label}</span>${extra}
      </button>`;

    const clo1 = window.DTCS_LESSONS_CLO1.filter(matchesSearch);
    const clo2 = window.DTCS_LESSONS_CLO2.filter(matchesSearch);
    const exam = window.DTCS_MOCK_EXAM.filter(matchesSearch);

    let html = `
      <div class="nav-group-label">Trung tâm học tập</div>
      ${mkBtn("overview", "🏠", "Tổng quan & Lộ trình 6 giờ")}
      ${mkBtn("mock-exam", "⏱️", "Đề thi thử 75 phút (4 câu)", `<span class="nav-pill">10đ</span>`)}
      ${mkBtn("lab", "📈", "Phòng thí nghiệm Dạng sóng")}
      ${mkBtn("formulas", "📐", "Tờ công thức A4 (6 chương)")}
      ${mkBtn("flashcards", "🃏", "Flashcard & Sơ đồ tư duy")}
    `;

    if (clo1.length) {
      html += `<div class="nav-group-label">Buổi 1 — CLO1 (Chỉnh lưu & ĐA AC)</div>`;
      clo1.forEach((l) => {
        const doneMark = state.done[l.id] ? `<span class="nav-done">✓</span>` : `<span class="nav-pill">${l.duration.replace(" phút", "p")}</span>`;
        html += mkBtn(`lesson:${l.id}`, `${l.number}.`, l.title, doneMark);
      });
    }

    if (clo2.length) {
      html += `<div class="nav-group-label">Buổi 2 — CLO2 (DC–DC & Nghịch lưu)</div>`;
      clo2.forEach((l) => {
        const doneMark = state.done[l.id] ? `<span class="nav-done">✓</span>` : `<span class="nav-pill">${l.duration.replace(" phút", "p")}</span>`;
        html += mkBtn(`lesson:${l.id}`, `${l.number}.`, l.title, doneMark);
      });
    }

    if (q && exam.length) {
      html += `<div class="nav-group-label">Khớp trong Đề thi thử</div>`;
      exam.forEach((c) => {
        html += mkBtn("mock-exam", "📝", c.title);
      });
    }

    els.nav.innerHTML = html;
    els.nav.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.route));
    });
  }

  function levelBadges(levels) {
    return (levels || [])
      .map((lv) => {
        const cls = lv === "CB" ? "badge-cb" : lv === "VD" ? "badge-vd" : "badge-nc";
        const name = lv === "CB" ? "Cơ bản [CB]" : lv === "VD" ? "Vận dụng [VD]" : "Nâng cao [NC]";
        return `<span class="badge ${cls}">${name}</span>`;
      })
      .join("");
  }

  function renderPartHTML(lessonId, part, isExam = false) {
    const partKey = `${lessonId}__${part.label}`;
    const partTrackId = `${lessonId}-${part.label}`;
    const rubricChecked = !!state.rubric[partKey];
    const showSol = state.showAllSolutions;
    return `
      <div class="part-card" data-part-key="${partKey}">
        <div class="part-head">
          <div class="part-q-wrap">
            <span class="part-label">${part.label}</span>
            <div class="part-question">
              ${fmt(part.question)}
              <div class="badges" style="margin-top:6px;margin-bottom:0;">
                ${levelBadges([part.level])}
                ${part.points ? `<span class="badge badge-time">${part.points} điểm</span>` : ""}
              </div>
            </div>
          </div>
          ${
            isExam && part.points
              ? `<label class="rubric-check">
                  <input type="checkbox" class="rubric-box" data-key="${partKey}" data-pts="${part.points}" ${rubricChecked ? "checked" : ""}>
                  Đúng (+${part.points}đ)
                 </label>`
              : ""
          }
        </div>
        <div class="part-toolbar">
          <span class="part-voice-slot" data-pv-id="${partTrackId}" data-pv-label="${part.label}">${window.DTCS_TTS.renderPartControl(partTrackId, part.label)}</span>
          <button type="button" class="btn btn-toggle-hint">💡 Xem gợi ý</button>
          <button type="button" class="btn btn-primary btn-toggle-sol">${showSol ? "🙈 Ẩn lời giải" : "✅ Xem lời giải chi tiết"}</button>
        </div>
        <div class="part-drawer-slot" data-pd-id="${partTrackId}" data-pd-label="${part.label}">${window.DTCS_TTS.renderPartPlayerBar(partTrackId, part.label)}</div>
        <div class="hint-box hidden"><strong>💡 Gợi ý hướng giải:</strong> ${fmt(part.hint)}</div>
        <div class="solution-box ${showSol ? "" : "hidden"}">
          ${part.steps
            .map(
              (st) => `
            <div class="step-item">
              <div class="step-title">${fmt(st.title)}</div>
              <div class="step-math">$$${st.math}$$</div>
              <div class="step-explain"><strong>Giải thích:</strong> ${fmt(st.explain)}</div>
            </div>`
            )
            .join("")}
          <div class="answer-banner">🎯 Đáp số chốt: ${fmt(part.answer)}</div>
        </div>
      </div>`;
  }

  function bindPartInteractions(container) {
    window.DTCS_TTS.bindPartControls(container);
    container.querySelectorAll(".part-card").forEach((card) => {
      const hintBtn = card.querySelector(".btn-toggle-hint");
      const solBtn = card.querySelector(".btn-toggle-sol");
      const hintBox = card.querySelector(".hint-box");
      const solBox = card.querySelector(".solution-box");
      hintBtn?.addEventListener("click", () => {
        const hidden = hintBox.classList.toggle("hidden");
        hintBtn.textContent = hidden ? "💡 Xem gợi ý" : "💡 Ẩn gợi ý";
      });
      solBtn?.addEventListener("click", () => {
        const hidden = solBox.classList.toggle("hidden");
        solBtn.textContent = hidden ? "✅ Xem lời giải chi tiết" : "🙈 Ẩn lời giải";
      });
    });
  }

  // ==================== VIEWS ====================

  function renderOverview() {
    els.crumb.textContent = "Tổng quan khóa ôn thi ELE1308 — Điện Tử Công Suất";
    const meta = window.DTCS_META;
    const doneCount = ALL_ITEMS.filter((it) => state.done[it.id]).length;

    els.content.innerHTML = `
      <div class="hero-card">
        <div class="badges">
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">⚡ ${meta.courseCode}</span>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">${meta.semester}</span>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">GV: ${meta.lecturer}</span>
        </div>
        <h1>Ôn Thi Điện Tử Công Suất — Học Dễ Hiểu, Nhìn Sóng Thấy Ngay Bản Chất</h1>
        <p>${meta.institution}. Tổng hợp trọn bộ 16 bài ôn tập (2 buổi CLO1 & CLO2), đề luyện tập 75 phút, lời giải chi tiết từng bước, sơ đồ mạch SVG, mô phỏng dạng sóng tương tác và giọng giảng tiếng Việt từ NotebookLM của bạn.</p>
        <div class="hero-actions">
          <button type="button" class="hero-btn solid" data-go="lesson:bai-1">🚀 Bắt đầu Buổi 1 (CLO1)</button>
          <button type="button" class="hero-btn" data-go="lesson:bai-9">⚡ Vào Buổi 2 (CLO2)</button>
          <button type="button" class="hero-btn" data-go="mock-exam">⏱️ Làm Đề Thi Thử 75 Phút</button>
          <button type="button" class="hero-btn" data-go="formulas">📐 Tờ Công Thức A4</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:18px;">
        <div class="stat-tile"><div class="k">Tiến độ của bạn</div><div class="v">${doneCount} / ${ALL_ITEMS.length} bài</div></div>
        <div class="stat-tile"><div class="k">Cấu trúc đề cuối kỳ</div><div class="v">4 câu × 2,5đ</div></div>
        <div class="stat-tile"><div class="k">Thời gian làm bài</div><div class="v">75 phút tự luận</div></div>
        <div class="stat-tile"><div class="k">Tài nguyên tương tác</div><div class="v">15 mạch • 13 sóng</div></div>
      </div>

      <div class="card podcast-card">
        <div class="podcast-head">
          <div>
            <div class="badges" style="margin-bottom:4px;"><span class="badge badge-clo2">🎧 Giọng giảng Podcast từ NotebookLM</span></div>
            <h2 style="margin:0;font-size:18px;">${meta.podcast.title}</h2>
            <div style="font-size:13px;color:var(--text-muted);">${meta.podcast.subtitle} — Bạn có thể bật nghe ở thanh phát phía dưới xuyên suốt lúc đọc bài!</div>
          </div>
          <div class="speed-pills">
            ${[1, 1.25, 1.5].map((sp) => `<button type="button" class="speed-pill ${sp === 1 ? "active" : ""}" data-pod-speed="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>
        <div class="podcast-sync-bar">
          <button type="button" class="btn btn-primary" id="btn-pod-play">▶ Phát Podcast giảng bài</button>
          <button type="button" class="btn" id="btn-pod-back">↺ -15s</button>
          <button type="button" class="btn" id="btn-pod-fwd">+15s ↻</button>
          <input type="range" id="pod-seek" min="0" max="100" value="0" aria-label="Tua podcast" />
          <span class="mono" style="font-size:12.5px;font-weight:700;" id="pod-time">00:00 / 18:32</span>
        </div>
        <div class="grid-2" style="gap:8px;font-size:13px;color:var(--text-body);">
          ${meta.podcast.highlights.map((h) => `<div>• ${h}</div>`).join("")}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 style="margin:0 0 10px;font-size:17px;">🎯 Cấu trúc đề thi cuối kỳ (10 điểm)</h2>
          <p style="font-size:13.5px;color:var(--text-muted);margin-top:0;">${meta.examStructure.assumptions}</p>
          <div class="table-wrap">
            <table class="dtcs-table">
              <thead><tr><th>Câu</th><th>Chuẩn</th><th>Nội dung trọng tâm</th><th>Điểm</th></tr></thead>
              <tbody>
                ${meta.examStructure.questions.map((q) => `<tr><td><strong>${q.id}</strong></td><td><span class="badge ${q.clo === "CLO1" ? "badge-clo1" : "badge-clo2"}">${q.clo}</span></td><td>${q.topic}</td><td><strong>${q.points}</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h2 style="margin:0 0 10px;font-size:17px;">🛡️ 5 quy tắc vàng để không mất điểm oan</h2>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${meta.goldenRules
              .map(
                (r) => `<div style="background:var(--bg-subtle);padding:9px 12px;border-radius:9px;">
                  <div style="font-weight:700;font-size:13.5px;">${r.title}</div>
                  <div style="font-size:12.8px;color:var(--text-body);">${r.detail}</div>
                </div>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 10px;font-size:17px;">🗓️ Lộ trình ôn tập 2 buổi (6 giờ) của giảng viên</h2>
        <div class="table-wrap">
          <table class="dtcs-table">
            <thead><tr><th>Khung giờ</th><th>Buổi 1 — CLO1 (Chỉnh lưu & Điều áp AC)</th><th>Buổi 2 — CLO2 (DC–DC, Nghịch lưu & Chọn van)</th></tr></thead>
            <tbody>
              ${meta.schedule.map((s) => `<tr><td class="mono"><strong>${s.time}</strong></td><td>${s.buoi1}</td><td>${s.buoi2}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    els.content.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => navigate(b.dataset.go)));
    const a = els.miniAudio;
    const playBtn = els.content.querySelector("#btn-pod-play");
    const seek = els.content.querySelector("#pod-seek");
    const timeEl = els.content.querySelector("#pod-time");
    const syncPodUI = () => {
      if (!a || !playBtn || !seek || !timeEl) return;
      playBtn.textContent = a.paused ? "▶ Phát Podcast giảng bài" : "⏸ Tạm dừng Podcast";
      const dur = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 1112;
      seek.value = String(Math.round((a.currentTime / dur) * 100));
      timeEl.textContent = `${formatTimer(Math.floor(a.currentTime))} / ${formatTimer(Math.floor(dur))}`;
    };
    if (a) {
      playBtn?.addEventListener("click", () => (a.paused ? a.play() : a.pause()));
      els.content.querySelector("#btn-pod-back")?.addEventListener("click", () => { a.currentTime = Math.max(0, a.currentTime - 15); });
      els.content.querySelector("#btn-pod-fwd")?.addEventListener("click", () => { a.currentTime = Math.min(a.duration || 1112, a.currentTime + 15); });
      seek?.addEventListener("input", () => {
        const dur = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 1112;
        a.currentTime = (parseFloat(seek.value) / 100) * dur;
      });
      a.ontimeupdate = syncPodUI;
      a.onplay = syncPodUI;
      a.onpause = syncPodUI;
      a.onloadedmetadata = syncPodUI;
      syncPodUI();
    }
    els.content.querySelectorAll("[data-pod-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sp = parseFloat(btn.dataset.podSpeed);
        if (a) a.playbackRate = sp;
        els.content.querySelectorAll("[data-pod-speed]").forEach((x) => x.classList.toggle("active", x === btn));
      });
    });
    renderMath(els.content);
  }

  function renderLesson(id) {
    const idx = ALL_LESSONS.findIndex((l) => l.id === id);
    const lesson = ALL_LESSONS[idx] || ALL_LESSONS[0];
    els.crumb.textContent = `${lesson.session} (${lesson.clo}) › Bài ${lesson.number}: ${lesson.title}`;

    const prev = idx > 0 ? ALL_LESSONS[idx - 1] : null;
    const next = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
    const isDone = !!state.done[lesson.id];

    els.content.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <div class="badges">
              <span class="badge ${lesson.clo === "CLO1" ? "badge-clo1" : "badge-clo2"}">${lesson.session} • ${lesson.clo}</span>
              <span class="badge badge-time">${lesson.chapter}</span>
              <span class="badge badge-time">⏱ ${lesson.duration}</span>
              ${levelBadges(lesson.levels)}
            </div>
            <h1 style="margin:0 0 6px;font-size:22px;">Bài ${lesson.number} — ${lesson.title}</h1>
            <p style="margin:0;color:var(--text-body);font-size:14px;">${lesson.summary}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn" id="btn-toggle-all-sol">${state.showAllSolutions ? "🙈 Ẩn tất cả lời giải" : "👁 Hiện tất cả lời giải"}</button>
            <button type="button" class="btn btn-success ${isDone ? "is-done" : ""}" id="btn-mark-done">${isDone ? "✓ Đã nắm vững bài này" : "○ Đánh dấu đã hiểu"}</button>
          </div>
        </div>
      </div>

      <div id="lesson-tts-slot">${window.DTCS_TTS.renderWidget(lesson.id, lesson.voiceScript, `Nghe giảng tổng quan Bài ${lesson.number}`, [lesson.id, ...lesson.parts.map((p) => `${lesson.id}-${p.label}`)])}</div>

      <div class="visual-grid">
        <div class="visual-box">
          <div class="visual-title">🔌 Sơ đồ mạch động lực minh họa</div>
          ${window.DTCS_CIRCUITS.render(lesson.circuitId)}
        </div>
        <div class="visual-box" id="lesson-waveform"></div>
      </div>

      <div class="card" style="background:var(--bg-accent-soft);border-color:color-mix(in srgb, var(--c-accent) 35%, transparent);">
        <strong>📋 Đề bài gốc:</strong> ${fmt(lesson.problemIntro)}
      </div>

      <div id="parts-list">
        ${lesson.parts.map((pt) => renderPartHTML(lesson.id, pt, false)).join("")}
      </div>

      ${
        lesson.pitfalls && lesson.pitfalls.length
          ? `<div class="pitfall-card">
              <h3>⚠️ Cạm bẫy sinh viên hay mất điểm ở Bài ${lesson.number}</h3>
              <ul>${lesson.pitfalls.map((pf) => `<li>${fmt(pf)}</li>`).join("")}</ul>
            </div>`
          : ""
      }

      <div class="lesson-nav-footer">
        ${prev ? `<button type="button" class="btn" data-go="lesson:${prev.id}">← Bài ${prev.number}: ${prev.title}</button>` : `<span></span>`}
        ${next ? `<button type="button" class="btn btn-primary" data-go="lesson:${next.id}">Bài ${next.number}: ${next.title} →</button>` : `<button type="button" class="btn btn-primary" data-go="mock-exam">⏱️ Sang Đề Thi Thử 75 Phút →</button>`}
      </div>
    `;

    // Bind interactive elements
    const wfBox = els.content.querySelector("#lesson-waveform");
    if (wfBox && lesson.waveform) {
      window.DTCS_WAVEFORMS.mount(wfBox, lesson.waveform);
      state.activeWaveforms.push(wfBox);
    }

    const ttsSlot = els.content.querySelector("#lesson-tts-slot");
    const playlistIds = [lesson.id, ...lesson.parts.map((p) => `${lesson.id}-${p.label}`)];
    window.DTCS_TTS.bindWidget(ttsSlot, lesson.id);
    ttsSlot._rerender = () => {
      ttsSlot.innerHTML = window.DTCS_TTS.renderWidget(lesson.id, lesson.voiceScript, `Nghe giảng tổng quan Bài ${lesson.number}`, playlistIds);
      window.DTCS_TTS.bindWidget(ttsSlot, lesson.id);
    };

    bindPartInteractions(els.content);

    els.content.querySelector("#btn-mark-done").addEventListener("click", () => {
      state.done[lesson.id] = !state.done[lesson.id];
      saveDone();
      renderLesson(lesson.id);
    });

    els.content.querySelector("#btn-toggle-all-sol").addEventListener("click", () => {
      state.showAllSolutions = !state.showAllSolutions;
      renderLesson(lesson.id);
    });

    els.content.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => navigate(b.dataset.go)));
    renderMath(els.content);
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function calcExamScore() {
    let total = 0;
    window.DTCS_MOCK_EXAM.forEach((q) => {
      q.parts.forEach((p) => {
        if (state.rubric[`${q.id}__${p.label}`]) total += p.points || 0;
      });
    });
    return total;
  }

  function renderMockExam() {
    els.crumb.textContent = "Đề luyện tập tổng hợp 75 phút (4 câu × 2,5 điểm)";
    const list =
      state.examTab === "all"
        ? window.DTCS_MOCK_EXAM
        : window.DTCS_MOCK_EXAM.filter((q) => q.id === state.examTab);
    const score = calcExamScore();

    els.content.innerHTML = `
      <div class="exam-bar">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <div>
            <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Đồng hồ thi thử 75 phút</div>
            <div class="timer-display ${state.examSeconds < 900 ? "urgent" : ""}" id="exam-timer-val">${formatTimer(state.examSeconds)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-primary" id="btn-timer-toggle">${state.examRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu tính giờ"}</button>
            <button type="button" class="btn" id="btn-timer-reset">↺ Đặt lại 75:00</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="font-size:13.5px;font-weight:700;">Điểm tự chấm: <span style="color:var(--c-success);font-size:18px;" id="exam-score-val">${score.toFixed(1)}</span> / 10,0</div>
          <button type="button" class="btn" id="btn-exam-sol-all">${state.showAllSolutions ? "🙈 Ẩn đáp án" : "👁 Hiện toàn bộ đáp án"}</button>
        </div>
      </div>

      <div class="pill-tabs">
        <button type="button" class="pill-tab ${state.examTab === "all" ? "active" : ""}" data-etab="all">Tất cả 4 câu (10đ)</button>
        ${window.DTCS_MOCK_EXAM.map((q) => `<button type="button" class="pill-tab ${state.examTab === q.id ? "active" : ""}" data-etab="${q.id}">Câu ${q.number} (${q.clo})</button>`).join("")}
      </div>

      ${list
        .map(
          (q) => `
        <div class="card" style="border-top:4px solid ${q.clo === "CLO1" ? "var(--c-accent)" : "var(--c-purple)"};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <div>
              <div class="badges">
                <span class="badge ${q.clo === "CLO1" ? "badge-clo1" : "badge-clo2"}">${q.clo} • ${q.points} điểm</span>
                <span class="badge badge-time">${q.chapter}</span>
                ${levelBadges(q.levels)}
              </div>
              <h2 style="margin:0 0 6px;font-size:19px;">${q.title}</h2>
              <p style="margin:0;font-size:14.5px;color:var(--text-main);"><strong>Đề bài:</strong> ${fmt(q.problemIntro)}</p>
            </div>
            <button type="button" class="btn btn-success ${state.done[q.id] ? "is-done" : ""}" data-mark-exam="${q.id}">${state.done[q.id] ? "✓ Đã hoàn thành" : "○ Đánh dấu xong"}</button>
          </div>

          <div class="exam-tts-slot" data-qid="${q.id}">${window.DTCS_TTS.renderWidget(q.id, q.voiceScript, `Nghe giảng tổng quan Câu ${q.number}`, [q.id, ...q.parts.map((p) => `${q.id}-${p.label}`)])}</div>

          <div class="visual-grid">
            <div class="visual-box">
              <div class="visual-title">🔌 Sơ đồ mạch Câu ${q.number}</div>
              ${window.DTCS_CIRCUITS.render(q.circuitId)}
            </div>
            <div class="visual-box exam-wf" data-qid="${q.id}"></div>
          </div>

          ${q.parts.map((pt) => renderPartHTML(q.id, pt, true)).join("")}

          ${
            q.pitfalls && q.pitfalls.length
              ? `<div class="pitfall-card" style="margin-bottom:0;">
                  <h3>⚠️ Lưu ý chống mất điểm Câu ${q.number}</h3>
                  <ul>${q.pitfalls.map((pf) => `<li>${fmt(pf)}</li>`).join("")}</ul>
                </div>`
              : ""
          }
        </div>`
        )
        .join("")}
    `;

    // Mount waveforms & TTS for shown exam questions
    list.forEach((q) => {
      const wf = els.content.querySelector(`.exam-wf[data-qid="${q.id}"]`);
      if (wf && q.waveform) {
        window.DTCS_WAVEFORMS.mount(wf, q.waveform);
        state.activeWaveforms.push(wf);
      }
      const slot = els.content.querySelector(`.exam-tts-slot[data-qid="${q.id}"]`);
      if (slot) {
        const qPlaylist = [q.id, ...q.parts.map((p) => `${q.id}-${p.label}`)];
        window.DTCS_TTS.bindWidget(slot, q.id);
        slot._rerender = () => {
          slot.innerHTML = window.DTCS_TTS.renderWidget(q.id, q.voiceScript, `Nghe giảng tổng quan Câu ${q.number}`, qPlaylist);
          window.DTCS_TTS.bindWidget(slot, q.id);
        };
      }
    });

    bindPartInteractions(els.content);

    els.content.querySelectorAll(".rubric-box").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.rubric[cb.dataset.key] = cb.checked;
        localStorage.setItem("dtcs_rubric", JSON.stringify(state.rubric));
        const scEl = document.getElementById("exam-score-val");
        if (scEl) scEl.textContent = calcExamScore().toFixed(1);
      });
    });

    els.content.querySelectorAll("[data-mark-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.markExam;
        state.done[id] = !state.done[id];
        saveDone();
        renderMockExam();
      });
    });

    els.content.querySelectorAll("[data-etab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examTab = btn.dataset.etab;
        renderMockExam();
      });
    });

    els.content.querySelector("#btn-exam-sol-all").addEventListener("click", () => {
      state.showAllSolutions = !state.showAllSolutions;
      renderMockExam();
    });

    els.content.querySelector("#btn-timer-toggle").addEventListener("click", () => {
      if (state.examRunning) {
        clearInterval(state.examInterval);
        state.examRunning = false;
      } else {
        state.examRunning = true;
        state.examInterval = setInterval(() => {
          if (state.examSeconds > 0) state.examSeconds--;
          else {
            clearInterval(state.examInterval);
            state.examRunning = false;
          }
          const el = document.getElementById("exam-timer-val");
          if (el) {
            el.textContent = formatTimer(state.examSeconds);
            el.classList.toggle("urgent", state.examSeconds < 900);
          }
        }, 1000);
      }
      renderMockExam();
    });

    els.content.querySelector("#btn-timer-reset").addEventListener("click", () => {
      clearInterval(state.examInterval);
      state.examRunning = false;
      state.examSeconds = 75 * 60;
      renderMockExam();
    });

    renderMath(els.content);
  }

  function renderLab() {
    els.crumb.textContent = "Phòng thí nghiệm Dạng sóng & Sơ đồ mạch tương tác";
    const cur = ALL_ITEMS.find((x) => x.id === state.labId) || ALL_ITEMS[2];

    els.content.innerHTML = `
      <div class="card">
        <h1 style="margin:0 0 6px;font-size:21px;">📈 Phòng Thí Nghiệm Mô Phỏng Mạch & Dạng Sóng</h1>
        <p style="margin:0 0 14px;font-size:14px;color:var(--text-body);">Chọn nhanh bất kỳ mạch nào trong 20 bài thi, kéo thanh trượt góc kích $\\alpha$, hệ số điều chế $d$, $m_a$, tần số $f$ hoặc điện áp bus để quan sát trực tiếp quy luật biến đổi dạng sóng và thông số!</p>
        <div class="pill-tabs">
          ${ALL_ITEMS.map(
            (it) => `<button type="button" class="pill-tab ${it.id === cur.id ? "active" : ""}" data-lab="${it.id}">${it.id.startsWith("de-") ? "Đề Câu " + it.number : "Bài " + it.number} (${it.chapter.split(" ")[1] || it.clo})</button>`
          ).join("")}
        </div>
      </div>

      <div class="visual-grid">
        <div class="visual-box">
          <div class="visual-title">🔌 Sơ đồ mạch — ${cur.title}</div>
          ${window.DTCS_CIRCUITS.render(cur.circuitId)}
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-primary" data-open-item="${cur.id}">📖 Mở bài giải chi tiết của mạch này</button>
          </div>
        </div>
        <div class="visual-box" id="lab-wf-box"></div>
      </div>
    `;

    const box = els.content.querySelector("#lab-wf-box");
    window.DTCS_WAVEFORMS.mount(box, cur.waveform);
    state.activeWaveforms.push(box);

    els.content.querySelectorAll("[data-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labId = btn.dataset.lab;
        cleanupWaveforms();
        renderLab();
      });
    });

    els.content.querySelector("[data-open-item]").addEventListener("click", () => {
      if (cur.id.startsWith("de-")) {
        state.examTab = cur.id;
        navigate("mock-exam");
      } else {
        navigate(`lesson:${cur.id}`);
      }
    });

    renderMath(els.content);
  }

  function renderFormulas() {
    els.crumb.textContent = "Tờ công thức A4 trọng tâm (6 chương)";
    const list =
      state.formulaFilter === "all"
        ? window.DTCS_FORMULAS
        : window.DTCS_FORMULAS.filter((f) => f.id === state.formulaFilter || f.tag === state.formulaFilter);

    els.content.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h1 style="margin:0 0 4px;font-size:21px;">📐 Bảng Công Thức Trọng Tâm (Chuẩn Tờ A4 Ôn Thi)</h1>
            <div style="font-size:13.5px;color:var(--text-muted);">Đầy đủ 6 chương theo tài liệu của ThS. Võ Minh Tài — có giọng đọc tóm tắt từng chương và nút in A4.</div>
          </div>
          <button type="button" class="btn btn-primary no-print" onclick="window.print()">🖨️ In tờ A4</button>
        </div>
        <div class="pill-tabs no-print">
          <button type="button" class="pill-tab ${state.formulaFilter === "all" ? "active" : ""}" data-ff="all">Tất cả 6 chương</button>
          <button type="button" class="pill-tab ${state.formulaFilter === "CLO1" ? "active" : ""}" data-ff="CLO1">Chỉ CLO1</button>
          <button type="button" class="pill-tab ${state.formulaFilter === "CLO2" ? "active" : ""}" data-ff="CLO2">Chỉ CLO2</button>
          ${window.DTCS_FORMULAS.map((f) => `<button type="button" class="pill-tab ${state.formulaFilter === f.id ? "active" : ""}" data-ff="${f.id}">${f.chapter}</button>`).join("")}
        </div>
      </div>

      ${list
        .map(
          (ch) => `
        <div class="card">
          <div class="badges">
            <span class="badge ${ch.tag === "CLO1" ? "badge-clo1" : "badge-clo2"}">${ch.chapter} • ${ch.tag}</span>
          </div>
          <h2 style="margin:0 0 6px;font-size:18px;">${ch.title}</h2>
          <p style="margin:0 0 12px;font-size:13.8px;color:var(--text-body);">${ch.summary}</p>
          <div class="formula-tts-slot" data-fid="${ch.id}">${window.DTCS_TTS.renderWidget("f-" + ch.id, ch.voiceScript, `Nghe tóm tắt ${ch.chapter}`)}</div>

          ${
            ch.rectifierTable
              ? `<div class="table-wrap"><table class="dtcs-table">
                  <thead><tr><th>Sơ đồ chỉnh lưu (L → ∞)</th><th>$U_d$</th><th>$I_{T,\\text{tb}}$</th><th>$I_{T,\\text{hd}}$</th><th>$U_{N,\\max}$</th><th>$\\lambda$</th></tr></thead>
                  <tbody>${ch.rectifierTable.map((r) => `<tr><td><strong>${r.topology}</strong></td><td>${r.ud}</td><td>${r.itb}</td><td>${r.ihd}</td><td>${r.unmax}</td><td>${r.pf}</td></tr>`).join("")}</tbody>
                 </table></div>`
              : ""
          }

          ${
            ch.dcdcTable
              ? `<div class="table-wrap"><table class="dtcs-table">
                  <thead><tr><th>Bộ biến đổi DC–DC</th><th>Quan hệ điện áp</th><th>Nhấp nhô dòng $\\Delta I$</th><th>Áp cực đại trên van</th></tr></thead>
                  <tbody>${ch.dcdcTable.map((r) => `<tr><td><strong>${r.type}</strong></td><td>${r.vRatio}</td><td>${r.ripple}</td><td>${r.vSwitch}</td></tr>`).join("")}</tbody>
                 </table></div>`
              : ""
          }

          ${
            ch.componentTable
              ? `<div class="table-wrap"><table class="dtcs-table">
                  <thead><tr><th>Linh kiện</th><th>Dải áp</th><th>Tần số</th><th>Điểm mạnh</th><th>Ứng dụng hay thi</th></tr></thead>
                  <tbody>${ch.componentTable.map((r) => `<tr><td><strong>${r.device}</strong></td><td>${r.voltage}</td><td>${r.freq}</td><td>${r.strength}</td><td>${r.useCase}</td></tr>`).join("")}</tbody>
                 </table></div>`
              : ""
          }

          ${ch.items
            .map(
              (it) => `
            <div class="step-item">
              <div class="step-title">${it.name}</div>
              <div class="step-math">$$${it.latex}$$</div>
              <div class="step-explain">${fmt(it.note)}</div>
            </div>`
            )
            .join("")}
        </div>`
        )
        .join("")}
    `;

    list.forEach((ch) => {
      const slot = els.content.querySelector(`.formula-tts-slot[data-fid="${ch.id}"]`);
      if (slot) {
        window.DTCS_TTS.bindWidget(slot, "f-" + ch.id, ch.voiceScript);
        slot._rerender = () => {
          slot.innerHTML = window.DTCS_TTS.renderWidget("f-" + ch.id, ch.voiceScript, `Nghe tóm tắt ${ch.chapter}`);
          window.DTCS_TTS.bindWidget(slot, "f-" + ch.id, ch.voiceScript);
        };
      }
    });

    els.content.querySelectorAll("[data-ff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaFilter = btn.dataset.ff;
        renderFormulas();
      });
    });

    renderMath(els.content);
  }

  function renderMindMapNode(node, open = true) {
    if (!node.children || !node.children.length) {
      return `<div class="mm-node"><div class="mm-leaf">• ${node.name}</div></div>`;
    }
    return `
      <div class="mm-node">
        <details ${open ? "open" : ""}>
          <summary class="mm-summary">▸ ${node.name}</summary>
          ${node.children.map((ch) => renderMindMapNode(ch, false)).join("")}
        </details>
      </div>`;
  }

  function renderFlashcards() {
    els.crumb.textContent = "Flashcard ôn nhanh & Sơ đồ tư duy từ NotebookLM";
    const card = state.fcDeck[state.fcIndex] || state.fcDeck[0];
    const knownCount = window.DTCS_FLASHCARDS.filter((_, i) => state.fcDone[i]).length;

    els.content.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h1 style="margin:0 0 4px;font-size:21px;">🃏 Flashcard Nhớ Nhanh Công Thức & Bẫy Đề Thi</h1>
            <div style="font-size:13.5px;color:var(--text-muted);">Thẻ ${state.fcIndex + 1} / ${state.fcDeck.length} • Đã thuộc ${knownCount}/${window.DTCS_FLASHCARDS.length} thẻ • Bấm vào thẻ để lật đáp án.</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn" id="btn-fc-shuffle">🔀 Xáo trộn</button>
            <button type="button" class="btn btn-success ${state.fcDone[state.fcIndex] ? "is-done" : ""}" id="btn-fc-known">${state.fcDone[state.fcIndex] ? "✓ Đã thuộc thẻ này" : "○ Đánh dấu đã thuộc"}</button>
          </div>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${state.fcFlipped ? "flipped" : ""}" id="fc-card">
            <div class="fc-face">
              <div class="fc-tag">CÂU HỎI • ${card.tag}</div>
              <div class="fc-text">${fmt(card.q)}</div>
              <div class="fc-hint">👆 Bấm vào thẻ để xem đáp án</div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-tag" style="color:var(--c-success);">ĐÁP ÁN CHUẨN • ${card.tag}</div>
              <div class="fc-text" style="font-size:15.5px;font-weight:500;">${fmt(card.a)}</div>
              <div class="fc-hint">👆 Bấm lại để lật về câu hỏi</div>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px;">
          <button type="button" class="btn" id="btn-fc-prev">← Thẻ trước</button>
          <button type="button" class="btn btn-primary" id="btn-fc-flip">🔄 Lật thẻ</button>
          <button type="button" class="btn" id="btn-fc-next">Thẻ tiếp →</button>
        </div>
      </div>

      <div class="grid-2">
        ${window.DTCS_MINDMAPS.map(
          (mm) => `
          <div class="card">
            <div class="badges"><span class="badge badge-clo2">🧠 ${mm.source}</span></div>
            <h2 style="margin:0 0 10px;font-size:17px;">${mm.title}</h2>
            <div class="mm-root">${renderMindMapNode(mm.tree, true)}</div>
          </div>`
        ).join("")}
      </div>
    `;

    const toggleFlip = () => {
      state.fcFlipped = !state.fcFlipped;
      els.content.querySelector("#fc-card").classList.toggle("flipped", state.fcFlipped);
    };
    els.content.querySelector("#fc-card").addEventListener("click", toggleFlip);
    els.content.querySelector("#btn-fc-flip").addEventListener("click", toggleFlip);
    els.content.querySelector("#btn-fc-prev").addEventListener("click", () => {
      state.fcIndex = (state.fcIndex - 1 + state.fcDeck.length) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcards();
    });
    els.content.querySelector("#btn-fc-next").addEventListener("click", () => {
      state.fcIndex = (state.fcIndex + 1) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcards();
    });
    els.content.querySelector("#btn-fc-known").addEventListener("click", () => {
      state.fcDone[state.fcIndex] = !state.fcDone[state.fcIndex];
      localStorage.setItem("dtcs_fc_done", JSON.stringify(state.fcDone));
      renderFlashcards();
    });
    els.content.querySelector("#btn-fc-shuffle").addEventListener("click", () => {
      state.fcDeck = [...window.DTCS_FLASHCARDS].sort(() => Math.random() - 0.5);
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderFlashcards();
    });

    renderMath(els.content);
  }

  function renderView() {
    cleanupWaveforms();
    if (state.route === "overview") renderOverview();
    else if (state.route === "mock-exam") renderMockExam();
    else if (state.route === "lab") renderLab();
    else if (state.route === "formulas") renderFormulas();
    else if (state.route === "flashcards") renderFlashcards();
    else if (state.route.startsWith("lesson:")) renderLesson(state.route.slice(7));
    else renderOverview();
  }

  // Subscribe Voice Tutor updates: smooth progress sync on timeupdate, full widget refresh on play/pause/track change
  window.DTCS_TTS.subscribe((st) => {
    if (st.kind === "time") {
      window.DTCS_TTS.syncLiveDom(st);
      return;
    }
    document.querySelectorAll("#lesson-tts-slot, .exam-tts-slot, .formula-tts-slot").forEach((slot) => {
      if (typeof slot._rerender === "function") slot._rerender();
    });
    document.querySelectorAll(".part-voice-slot").forEach((slot) => {
      slot.innerHTML = window.DTCS_TTS.renderPartControl(slot.dataset.pvId, slot.dataset.pvLabel);
    });
    document.querySelectorAll(".part-drawer-slot").forEach((slot) => {
      slot.innerHTML = window.DTCS_TTS.renderPartPlayerBar(slot.dataset.pdId, slot.dataset.pdLabel);
    });
    window.DTCS_TTS.bindPartControls(els.content);
  });

  // Global Events
  els.btnTheme.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  els.btnMenu.addEventListener("click", () => {
    els.sidebar.classList.toggle("open");
    els.backdrop.classList.toggle("open");
  });
  els.backdrop.addEventListener("click", () => {
    els.sidebar.classList.remove("open");
    els.backdrop.classList.remove("open");
  });
  els.search.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderNav();
  });

  // Init
  applyTheme(state.theme);
  updateProgress();
  renderNav();
  renderView();
})();
