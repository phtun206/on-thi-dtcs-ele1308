// Real HTML5 MP3 Voice Lecture Engine (94 pre-synthesized Vietnamese tracks — zero Web Speech API bugs!)
window.DTCS_TTS = (function () {
  const audio = new Audio();
  audio.preload = "metadata";

  let rate = parseFloat(localStorage.getItem("dtcs_voice_rate") || "1.0");
  let activeId = null;
  let playlist = [];
  let playlistIdx = -1;
  let lastError = "";
  let listeners = [];

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function audioUrl(id) {
    return `audio/voices/${encodeURIComponent(id)}.mp3`;
  }

  function getTranscript(id, fallback = "") {
    return (window.DTCS_VOICE_TRANSCRIPTS && window.DTCS_VOICE_TRANSCRIPTS[id]) || fallback;
  }

  function notify(kind = "state") {
    const st = getState();
    st.kind = kind;
    listeners.forEach((fn) => fn(st));
  }

  function pauseBackgroundPodcast() {
    const pod = document.getElementById("mini-podcast-audio");
    if (pod && !pod.paused) pod.pause();
  }

  function stop() {
    audio.pause();
    audio.currentTime = 0;
    activeId = null;
    playlist = [];
    playlistIdx = -1;
    lastError = "";
    notify("state");
  }

  function playTrack(id, nextPlaylist = null, idx = -1) {
    if (nextPlaylist) {
      playlist = nextPlaylist;
      playlistIdx = idx;
    } else if (playlistIdx < 0) {
      playlist = [];
    }
    lastError = "";
    pauseBackgroundPodcast();

    if (activeId === id && audio.src) {
      if (audio.paused) {
        audio.playbackRate = rate;
        audio.play().catch((err) => {
          lastError = "Không phát được âm thanh (" + (err?.message || "lỗi trình duyệt") + "). Hãy thử bấm lại.";
          notify("state");
        });
      } else {
        audio.pause();
      }
      notify("state");
      return;
    }

    activeId = id;
    audio.src = audioUrl(id);
    audio.playbackRate = rate;
    audio.currentTime = 0;
    audio.play().catch((err) => {
      lastError = "Không tải được file âm thanh " + audioUrl(id) + " (" + (err?.message || "lỗi mạng") + ").";
      notify("state");
    });
    notify("state");
  }

  function playPlaylist(ids) {
    if (!ids || !ids.length) return;
    playTrack(ids[0], ids, 0);
  }

  function seekFraction(frac) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, frac * audio.duration));
    notify("time");
  }

  function jump(deltaSec) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + deltaSec));
    notify("time");
  }

  function setRate(r) {
    rate = parseFloat(r) || 1.0;
    localStorage.setItem("dtcs_voice_rate", String(rate));
    audio.playbackRate = rate;
    notify("state");
  }

  audio.addEventListener("timeupdate", () => notify("time"));
  audio.addEventListener("loadedmetadata", () => notify("time"));
  audio.addEventListener("play", () => {
    pauseBackgroundPodcast();
    notify("state");
  });
  audio.addEventListener("pause", () => notify("state"));
  audio.addEventListener("error", () => {
    if (activeId) {
      lastError = `Không tải được file audio/voices/${activeId}.mp3. Kiểm tra lại kết nối mạng hoặc tải lại trang.`;
      notify("state");
    }
  });
  audio.addEventListener("ended", () => {
    if (playlist.length && playlistIdx >= 0 && playlistIdx + 1 < playlist.length) {
      playlistIdx++;
      playTrack(playlist[playlistIdx], playlist, playlistIdx);
    } else {
      activeId = null;
      playlist = [];
      playlistIdx = -1;
      notify("state");
    }
  });

  // Pause voice lecture if user starts the 18:32 NotebookLM background podcast
  window.addEventListener("DOMContentLoaded", () => {
    const pod = document.getElementById("mini-podcast-audio");
    if (pod) {
      pod.addEventListener("play", () => {
        if (!audio.paused) audio.pause();
      });
    }
  });

  function getState() {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    return {
      activeId,
      isPlaying: !!activeId && !audio.paused,
      isPaused: !!activeId && audio.paused,
      currentTime: cur,
      duration: dur,
      timeText: `${fmtTime(cur)} / ${dur ? fmtTime(dur) : "--:--"}`,
      progressPct: dur > 0 ? Math.round((cur / dur) * 1000) / 10 : 0,
      rate,
      playlist,
      playlistIdx,
      lastError
    };
  }

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter((f) => f !== fn);
    };
  }

  function renderWidget(id, fallbackScript, label = "Nghe giảng bài này", playlistIds = null) {
    const st = getState();
    const isThis = st.activeId === id;
    const isInPlaylist = playlistIds && playlistIds.length > 1 && st.playlist.length && playlistIds.includes(st.activeId);
    const activePlay = isThis && st.isPlaying;
    const transcript = getTranscript(id, fallbackScript);
    const playlistJson = playlistIds ? JSON.stringify(playlistIds).replace(/"/g, "&quot;") : "";

    return `
      <div class="tts-bar ${isThis || isInPlaylist ? "tts-active" : ""}" data-tts-id="${id}">
        <div class="tts-top">
          <div class="tts-controls">
            <button type="button" class="btn-tts-play" data-action="play">
              ${activePlay ? "⏸ Tạm dừng giảng" : isThis && st.isPaused ? "▶ Tiếp tục giảng" : "🎙️ " + label}
            </button>
            ${
              playlistIds && playlistIds.length > 1
                ? `<button type="button" class="btn btn-tts-seq" data-action="playlist" data-playlist="${playlistJson}">
                    ${isInPlaylist && st.isPlaying ? `🔊 Đang phát chuỗi (${st.playlistIdx + 1}/${st.playlist.length})` : `▶ Nghe trọn bài (Tổng quan → ${playlistIds.slice(1).map((x) => x.split("-").pop()).join(" → ")})`}
                   </button>`
                : ""
            }
            ${isThis || isInPlaylist ? `<button type="button" class="btn-tts-stop" data-action="stop">⏹ Dừng</button>` : ""}
          </div>
          <div class="tts-settings">
            <select class="tts-rate" title="Tốc độ giảng">
              ${[0.85, 1.0, 1.15, 1.3, 1.5].map((r) => `<option value="${r}" ${Math.abs(st.rate - r) < 0.01 ? "selected" : ""}>${r}x</option>`).join("")}
            </select>
            <button type="button" class="btn btn-tts-script" data-action="toggle-script">📄 Lời giảng</button>
          </div>
        </div>
        <div class="tts-player-row ${isThis ? "" : "hidden"}" data-progress-for="${id}">
          <button type="button" class="btn-mini" data-action="back5">↺ -5s</button>
          <input type="range" class="tts-seek" min="0" max="100" step="0.5" value="${isThis ? st.progressPct : 0}" aria-label="Tua giọng giảng" />
          <button type="button" class="btn-mini" data-action="fwd5">+5s ↻</button>
          <span class="mono tts-time">${isThis ? st.timeText : "00:00 / --:--"}</span>
        </div>
        ${isThis && st.lastError ? `<div class="tts-error">⚠️ ${st.lastError}</div>` : ""}
        <div class="tts-transcript hidden">${transcript}</div>
      </div>`;
  }

  function renderPartControl(partTrackId, partLabel) {
    const st = getState();
    const isThis = st.activeId === partTrackId;
    const playing = isThis && st.isPlaying;
    return `
      <button type="button" class="btn btn-part-voice ${isThis ? "is-playing" : ""}" data-part-voice="${partTrackId}">
        ${playing ? `⏸ Đang giảng ý ${partLabel}` : isThis ? `▶ Tiếp tục ý ${partLabel}` : `🎧 Nghe giảng ý ${partLabel}`}
      </button>`;
  }

  function renderPartPlayerBar(partTrackId, partLabel) {
    const st = getState();
    const isThis = st.activeId === partTrackId;
    const transcript = getTranscript(partTrackId, "");
    return `
      <div class="part-audio-drawer ${isThis ? "" : "hidden"}" data-part-drawer="${partTrackId}">
        <div class="tts-player-row">
          <button type="button" class="btn-mini" data-paction="toggle">${isThis && st.isPlaying ? "⏸" : "▶"}</button>
          <button type="button" class="btn-mini" data-paction="back5">-5s</button>
          <input type="range" class="tts-seek" min="0" max="100" step="0.5" value="${isThis ? st.progressPct : 0}" aria-label="Tua giọng giảng ý ${partLabel}" />
          <button type="button" class="btn-mini" data-paction="fwd5">+5s</button>
          <span class="mono tts-time">${isThis ? st.timeText : "00:00 / --:--"}</span>
          <select class="tts-rate part-rate" title="Tốc độ">
            ${[0.85, 1.0, 1.15, 1.3, 1.5].map((r) => `<option value="${r}" ${Math.abs(st.rate - r) < 0.01 ? "selected" : ""}>${r}x</option>`).join("")}
          </select>
          <button type="button" class="btn-mini" data-paction="script">📄</button>
          <button type="button" class="btn-mini" data-paction="stop">⏹</button>
        </div>
        ${isThis && st.lastError ? `<div class="tts-error">⚠️ ${st.lastError}</div>` : ""}
        <div class="tts-transcript hidden">${transcript}</div>
      </div>`;
  }

  function bindWidget(container, id) {
    const bar = container.querySelector(`.tts-bar[data-tts-id="${id}"]`);
    if (!bar) return;
    bar.querySelector('[data-action="play"]')?.addEventListener("click", () => {
      playlist = [];
      playlistIdx = -1;
      playTrack(id);
    });
    bar.querySelector('[data-action="playlist"]')?.addEventListener("click", (e) => {
      const list = JSON.parse(e.currentTarget.dataset.playlist || "[]");
      playPlaylist(list);
    });
    bar.querySelector('[data-action="stop"]')?.addEventListener("click", stop);
    bar.querySelector('[data-action="back5"]')?.addEventListener("click", () => jump(-5));
    bar.querySelector('[data-action="fwd5"]')?.addEventListener("click", () => jump(5));
    bar.querySelector(".tts-seek")?.addEventListener("input", (e) => seekFraction(parseFloat(e.target.value) / 100));
    bar.querySelector(".tts-rate")?.addEventListener("change", (e) => setRate(e.target.value));
    bar.querySelector('[data-action="toggle-script"]')?.addEventListener("click", () => {
      bar.querySelector(".tts-transcript")?.classList.toggle("hidden");
    });
  }

  function bindPartControls(container) {
    container.querySelectorAll("[data-part-voice]").forEach((btn) => {
      const tid = btn.dataset.partVoice;
      btn.addEventListener("click", () => {
        playlist = [];
        playlistIdx = -1;
        playTrack(tid);
      });
    });
    container.querySelectorAll("[data-part-drawer]").forEach((drawer) => {
      const tid = drawer.dataset.partDrawer;
      drawer.querySelector('[data-paction="toggle"]')?.addEventListener("click", () => playTrack(tid));
      drawer.querySelector('[data-paction="back5"]')?.addEventListener("click", () => jump(-5));
      drawer.querySelector('[data-paction="fwd5"]')?.addEventListener("click", () => jump(5));
      drawer.querySelector('[data-paction="stop"]')?.addEventListener("click", stop);
      drawer.querySelector('[data-paction="script"]')?.addEventListener("click", () => {
        drawer.querySelector(".tts-transcript")?.classList.toggle("hidden");
      });
      drawer.querySelector(".tts-seek")?.addEventListener("input", (e) => seekFraction(parseFloat(e.target.value) / 100));
      drawer.querySelector(".part-rate")?.addEventListener("change", (e) => setRate(e.target.value));
    });
  }

  function syncLiveDom(st) {
    if (!st.activeId) return;
    // Smooth in-place progress update without tearing down DOM or losing slider drag!
    document.querySelectorAll(`.tts-player-row[data-progress-for="${st.activeId}"], [data-part-drawer="${st.activeId}"]`).forEach((el) => {
      const seek = el.querySelector(".tts-seek");
      const tm = el.querySelector(".tts-time");
      if (seek && document.activeElement !== seek) seek.value = String(st.progressPct);
      if (tm) tm.textContent = st.timeText;
    });
  }

  return {
    play: playTrack,
    playPlaylist,
    stop,
    setRate,
    getState,
    subscribe,
    renderWidget,
    renderPartControl,
    renderPartPlayerBar,
    bindWidget,
    bindPartControls,
    syncLiveDom
  };
})();
