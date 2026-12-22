// Vietnamese Voice Tutor (Web Speech API) + NotebookLM Studio Audio Controller
window.DTCS_TTS = (function () {
  let voices = [];
  let selectedVoiceURI = localStorage.getItem("dtcs_voice_uri") || "";
  let rate = parseFloat(localStorage.getItem("dtcs_voice_rate") || "1.05");
  let queue = [];
  let currentIdx = -1;
  let speakingId = null;
  let isPaused = false;
  let listeners = [];

  function notify() {
    const state = getState();
    listeners.forEach((fn) => fn(state));
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return [];
    voices = window.speechSynthesis.getVoices() || [];
    if (!selectedVoiceURI && voices.length) {
      const vi =
        voices.find((v) => /vi/i.test(v.lang) && /hoaimy|natural|online|google/i.test(v.name)) ||
        voices.find((v) => /vi/i.test(v.lang)) ||
        voices[0];
      if (vi) selectedVoiceURI = vi.voiceURI;
    }
    notify();
    return voices;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function splitSentences(text) {
    return (text || "")
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?:;])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function stop() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    queue = [];
    currentIdx = -1;
    speakingId = null;
    isPaused = false;
    notify();
  }

  function speakNext() {
    if (currentIdx + 1 >= queue.length) {
      stop();
      return;
    }
    currentIdx++;
    const sentence = queue[currentIdx];
    const utter = new SpeechSynthesisUtterance(sentence);
    utter.lang = "vi-VN";
    utter.rate = rate;
    const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (chosen) utter.voice = chosen;
    utter.onend = () => {
      if (speakingId) speakNext();
    };
    utter.onerror = () => {
      stop();
    };
    notify();
    window.speechSynthesis.speak(utter);
  }

  function play(id, text) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt hiện tại không hỗ trợ Web Speech API. Bạn hãy mở bằng Microsoft Edge hoặc Google Chrome nhé!");
      return;
    }
    if (speakingId === id && isPaused) {
      window.speechSynthesis.resume();
      isPaused = false;
      notify();
      return;
    }
    stop();
    queue = splitSentences(text);
    if (!queue.length) return;
    speakingId = id;
    isPaused = false;
    speakNext();
  }

  function togglePause() {
    if (!("speechSynthesis" in window) || !speakingId) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      isPaused = false;
    } else {
      window.speechSynthesis.pause();
      isPaused = true;
    }
    notify();
  }

  function setRate(r) {
    rate = parseFloat(r) || 1.0;
    localStorage.setItem("dtcs_voice_rate", String(rate));
    notify();
  }

  function setVoice(uri) {
    selectedVoiceURI = uri;
    localStorage.setItem("dtcs_voice_uri", uri);
    notify();
  }

  function getState() {
    const viVoices = voices.filter((v) => /vi/i.test(v.lang));
    return {
      supported: "speechSynthesis" in window,
      voices,
      viVoices,
      selectedVoiceURI,
      rate,
      speakingId,
      isPaused,
      currentSentence: currentIdx >= 0 ? queue[currentIdx] : "",
      progressText: queue.length ? `${currentIdx + 1}/${queue.length}` : ""
    };
  }

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter((f) => f !== fn);
    };
  }

  function renderWidget(id, script, label = "Nghe giảng bài này") {
    const st = getState();
    const isThis = st.speakingId === id;
    const voiceList = st.viVoices.length ? st.viVoices : st.voices.slice(0, 8);
    return `
      <div class="tts-bar ${isThis ? "tts-active" : ""}" data-tts-id="${id}">
        <div class="tts-top">
          <div class="tts-controls">
            <button type="button" class="btn-tts-play" data-action="play">
              ${isThis && !st.isPaused ? "⏸ Tạm dừng giảng" : isThis && st.isPaused ? "▶ Tiếp tục giảng" : "🎙️ " + label}
            </button>
            ${isThis ? `<button type="button" class="btn-tts-stop" data-action="stop">⏹ Dừng</button>` : ""}
          </div>
          <div class="tts-settings">
            <select class="tts-rate" title="Tốc độ giảng">
              ${[0.85, 1.0, 1.05, 1.15, 1.3].map((r) => `<option value="${r}" ${Math.abs(st.rate - r) < 0.01 ? "selected" : ""}>${r}x</option>`).join("")}
            </select>
            ${
              voiceList.length
                ? `<select class="tts-voice" title="Chọn giọng đọc">
                    ${voiceList.map((v) => `<option value="${v.voiceURI}" ${v.voiceURI === st.selectedVoiceURI ? "selected" : ""}>${v.name.replace(/Microsoft |Google /g, "")}</option>`).join("")}
                   </select>`
                : `<span class="tts-note">Mở bằng Edge/Chrome để có giọng tiếng Việt</span>`
            }
          </div>
        </div>
        ${
          isThis && st.currentSentence
            ? `<div class="tts-subtitle"><span class="tts-step">Câu ${st.progressText}</span> ${st.currentSentence}</div>`
            : `<div class="tts-hint">Mẹo: Mở bằng <strong>Microsoft Edge</strong> sẽ có giọng tiếng Việt tự nhiên (HoaiMy / NamMinh) cực kỳ rõ ràng.</div>`
        }
      </div>`;
  }

  function bindWidget(container, id, script) {
    const bar = container.querySelector(`.tts-bar[data-tts-id="${id}"]`);
    if (!bar) return;
    bar.querySelector('[data-action="play"]')?.addEventListener("click", () => {
      if (speakingId === id) togglePause();
      else play(id, script);
    });
    bar.querySelector('[data-action="stop"]')?.addEventListener("click", stop);
    bar.querySelector(".tts-rate")?.addEventListener("change", (e) => setRate(e.target.value));
    bar.querySelector(".tts-voice")?.addEventListener("change", (e) => setVoice(e.target.value));
  }

  return { play, togglePause, stop, setRate, setVoice, getState, subscribe, renderWidget, bindWidget };
})();
