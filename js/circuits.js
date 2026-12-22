// Crisp technical SVG schematic diagrams for ELE1308 Power Electronics
window.DTCS_CIRCUITS = (function () {
  function svgWrap(viewBox, title, body) {
    return `
      <svg class="circuit-svg" viewBox="${viewBox}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--c-accent)"/>
          </marker>
          <marker id="arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--c-danger)"/>
          </marker>
          <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--c-success)"/>
          </marker>
        </defs>
        ${body}
      </svg>`;
  }

  // Reusable primitive helpers
  const wire = (d, cls = "") => `<path d="${d}" class="c-wire ${cls}" fill="none"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" class="c-node"/>`;
  const txt = (x, y, s, cls = "", anchor = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="c-label ${cls}">${s}</text>`;

  function acSource(cx, cy, r, label) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" class="c-comp"/>
      <path d="M ${cx - 10} ${cy} Q ${cx - 5} ${cy - 10} ${cx} ${cy} T ${cx + 10} ${cy}" class="c-wire-accent" fill="none"/>
      ${label ? txt(cx - r - 10, cy + 4, label, "c-bold", "end") : ""}`;
  }

  function dcSource(cx, cy, label) {
    return `
      <line x1="${cx - 16}" y1="${cy - 6}" x2="${cx + 16}" y2="${cy - 6}" class="c-wire-thick"/>
      <line x1="${cx - 9}" y1="${cy + 6}" x2="${cx + 9}" y2="${cy + 6}" class="c-wire-thick"/>
      ${txt(cx - 22, cy - 2, "+", "c-danger c-bold", "end")}
      ${txt(cx - 22, cy + 12, "−", "c-muted c-bold", "end")}
      ${label ? txt(cx - 26, cy + 4, label, "c-bold", "end") : ""}`;
  }

  function resistorH(x, y, w = 44, label = "R") {
    return `
      <rect x="${x}" y="${y - 9}" width="${w}" height="18" rx="3" class="c-comp"/>
      ${txt(x + w / 2, y + 4, label, "c-bold")}`;
  }

  function resistorV(x, y, h = 44, label = "R") {
    return `
      <rect x="${x - 10}" y="${y}" width="20" height="${h}" rx="3" class="c-comp"/>
      ${txt(x + 17, y + h / 2 + 4, label, "c-bold", "start")}`;
  }

  function inductorH(x, y, label = "L") {
    return `
      <path d="M ${x} ${y} C ${x} ${y - 14}, ${x + 12} ${y - 14}, ${x + 12} ${y}
               C ${x + 12} ${y - 14}, ${x + 24} ${y - 14}, ${x + 24} ${y}
               C ${x + 24} ${y - 14}, ${x + 36} ${y - 14}, ${x + 36} ${y}
               C ${x + 36} ${y - 14}, ${x + 48} ${y - 14}, ${x + 48} ${y}" class="c-wire-accent" fill="none"/>
      ${txt(x + 24, y - 16, label, "c-bold")}`;
  }

  function inductorV(x, y, label = "L") {
    return `
      <path d="M ${x} ${y} C ${x + 13} ${y}, ${x + 13} ${y + 11}, ${x} ${y + 11}
               C ${x + 13} ${y + 11}, ${x + 13} ${y + 22}, ${x} ${y + 22}
               C ${x + 13} ${y + 22}, ${x + 13} ${y + 33}, ${x} ${y + 33}
               C ${x + 13} ${y + 33}, ${x + 13} ${y + 44}, ${x} ${y + 44}" class="c-wire-accent" fill="none"/>
      ${txt(x + 18, y + 26, label, "c-bold", "start")}`;
  }

  function diodeH(cx, cy, dir = 1, label = "D", isScr = false) {
    const s = dir;
    const gate = isScr
      ? `<path d="M ${cx + s * 8} ${cy + 5} L ${cx + s * 16} ${cy + 14} L ${cx + s * 22} ${cy + 14}" class="c-wire-danger" fill="none"/>`
      : "";
    return `
      <polygon points="${cx - s * 10},${cy - 9} ${cx - s * 10},${cy + 9} ${cx + s * 10},${cy}" class="${isScr ? "c-scr" : "c-diode"}"/>
      <line x1="${cx + s * 10}" y1="${cy - 9}" x2="${cx + s * 10}" y2="${cy + 9}" class="c-wire-thick"/>
      ${gate}
      ${label ? txt(cx, cy - 14, label, "c-bold") : ""}`;
  }

  function diodeV(cx, cy, dir = -1, label = "D", isScr = false, labelSide = "right") {
    // dir = -1 points UP (anode bottom, cathode top); dir = 1 points DOWN
    const s = dir;
    const gate = isScr
      ? `<path d="M ${cx + 6} ${cy + s * 6} L ${cx + 15} ${cy + s * 13}" class="c-wire-danger" fill="none"/>`
      : "";
    const lx = labelSide === "right" ? cx + 18 : cx - 18;
    const anchor = labelSide === "right" ? "start" : "end";
    return `
      <polygon points="${cx - 9},${cy - s * 10} ${cx + 9},${cy - s * 10} ${cx},${cy + s * 10}" class="${isScr ? "c-scr" : "c-diode"}"/>
      <line x1="${cx - 9}" y1="${cy + s * 10}" x2="${cx + 9}" y2="${cy + s * 10}" class="c-wire-thick"/>
      ${gate}
      ${label ? txt(lx, cy + 4, label, "c-bold", anchor) : ""}`;
  }

  function switchBox(cx, cy, label = "Q", sub = "") {
    return `
      <rect x="${cx - 16}" y="${cy - 14}" width="32" height="28" rx="5" class="c-switch"/>
      ${txt(cx, cy + 4, label, "c-bold c-accent")}
      ${sub ? txt(cx, cy + 25, sub, "c-small c-muted") : ""}`;
  }

  function blockBox(x, y, w, h, line1, line2 = "", accent = false) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${accent ? "c-block-accent" : "c-block"}"/>
      ${txt(x + w / 2, y + (line2 ? h / 2 - 3 : h / 2 + 4), line1, "c-bold")}
      ${line2 ? txt(x + w / 2, y + h / 2 + 13, line2, "c-small c-muted") : ""}`;
  }

  const builders = {
    basic_waveforms() {
      return svgWrap("0 0 540 190", "Tam giác công suất phi tuyến & hệ số công suất", `
        ${blockBox(16, 28, 130, 56, "Nguồn sin u(t)", "U = 220 V, 50 Hz")}
        ${wire("M 146 56 L 194 56", "c-arrow-b")}
        ${txt(170, 46, "i(t) ≠ sin", "c-small c-danger")}
        ${blockBox(196, 28, 138, 56, "Bộ biến đổi ĐTCS", "Tải phi tuyến", true)}
        ${wire("M 334 56 L 378 56", "c-arrow-g")}
        ${blockBox(380, 28, 144, 56, "Tải tiêu thụ", "P = U·I₁·cosφ₁")}

        <rect x="16" y="106" width="508" height="72" rx="10" class="c-panel"/>
        ${txt(110, 128, "Phân tích công suất:", "c-bold")}
        ${txt(110, 148, "S² = P² + Q₁² + D²", "c-accent c-bold")}
        ${txt(110, 166, "λ = (I₁ / I) · cosφ₁", "c-small c-muted")}
        <line x1="220" y1="116" x2="220" y2="168" class="c-divider"/>
        ${txt(370, 128, "Ý nghĩa 3 thành phần:", "c-bold")}
        ${txt(370, 147, "• P, Q₁: chỉ do hài bậc 1 (I₁) tạo ra", "c-small")}
        ${txt(370, 165, "• D: công suất méo do hài bậc 3, 5, 7...", "c-small c-danger")}
      `);
    },

    rect_1p_half() {
      return svgWrap("-26 0 590 212", "Chỉnh lưu tia 1 pha có điều khiển và diode xả D0", `
        ${acSource(85, 110, 24, "u₂ (220 V)")}
        ${wire("M 85 86 L 85 48 L 195 48")}
        ${diodeH(210, 48, 1, "T (SCR)", true)}
        ${wire("M 225 48 L 395 48 L 395 72")}
        ${wire("M 85 134 L 85 172 L 395 172 L 395 152")}
        ${dot(295, 48)} ${dot(295, 172)}
        ${wire("M 295 48 L 295 96")}
        ${diodeV(295, 110, -1, "D₀ (xả)", false, "left")}
        ${wire("M 295 124 L 295 172")}
        ${resistorV(395, 72, 34, "R = 15 Ω")}
        ${wire("M 395 106 L 395 112")}
        ${inductorV(395, 112, "L → ∞")}
        ${wire("M 395 156 L 395 172")}
        ${txt(348, 38, "i_d →", "c-danger c-bold")}
        ${txt(460, 115, "+ u_d −", "c-accent c-bold")}
        ${txt(270, 198, "Chú ý: Khi tải thuần trở R (câu a), mạch không có L và D₀", "c-small c-muted")}
      `);
    },

    rect_1p_halfctrl() {
      return svgWrap("0 0 560 230", "Cầu 1 pha bán điều khiển (2 SCR + 2 Diode + D0) cấp động cơ DC", `
        ${acSource(75, 118, 22, "u₂")}
        ${wire("M 75 96 L 75 74 L 155 74")}
        ${wire("M 75 140 L 75 162 L 245 162")}
        ${dot(155, 74)} ${dot(245, 162)}
        ${wire("M 155 40 L 385 40")}
        ${wire("M 155 196 L 385 196")}
        ${wire("M 155 40 L 155 196")}
        ${wire("M 245 40 L 245 196")}
        ${diodeV(155, 56, -1, "T₁", true, "left")}
        ${diodeV(245, 56, -1, "T₂", true, "right")}
        ${diodeV(155, 178, -1, "D₁", false, "left")}
        ${diodeV(245, 178, -1, "D₂", false, "right")}
        ${dot(320, 40)} ${dot(320, 196)}
        ${wire("M 320 40 L 320 105")}
        ${diodeV(320, 118, -1, "D₀", false, "left")}
        ${wire("M 320 132 L 320 196")}
        ${wire("M 385 40 L 455 40 L 455 62")}
        ${wire("M 385 196 L 455 196 L 455 178")}
        ${resistorV(455, 62, 30, "R = 1,5 Ω")}
        ${inductorV(455, 92, "L → ∞")}
        <circle cx="455" cy="158" r="18" class="c-comp"/>
        ${txt(455, 163, "E", "c-bold c-accent")}
        ${txt(484, 152, "+ 100 V", "c-small c-danger", "start")}
        ${txt(484, 170, "− (ĐC DC)", "c-small c-muted", "start")}
        ${txt(115, 65, "i₂ →", "c-accent c-bold")}
        ${txt(410, 31, "i_d →", "c-danger c-bold")}
        ${txt(280, 219, "Nhóm trên: 2 SCR (T₁, T₂)  •  Nhóm dưới: 2 Diode (D₁, D₂)  •  D₀ xả song song tải", "c-small c-muted")}
      `);
    },

    rect_1p_fullctrl() {
      return svgWrap("-26 0 590 222", "Cầu 1 pha điều khiển đối xứng 4 SCR cấp tải thuần trở R", `
        ${acSource(80, 112, 22, "u₂ (220 V)")}
        ${wire("M 80 90 L 80 76 L 170 76")}
        ${wire("M 80 134 L 80 150 L 270 150")}
        ${dot(170, 76)} ${dot(270, 150)}
        ${wire("M 170 36 L 410 36 L 410 82")}
        ${wire("M 170 188 L 410 188 L 410 142")}
        ${wire("M 170 36 L 170 188")}
        ${wire("M 270 36 L 270 188")}
        ${diodeV(170, 56, -1, "T₁", true, "left")}
        ${diodeV(270, 56, -1, "T₃", true, "right")}
        ${diodeV(170, 168, -1, "T₄", true, "left")}
        ${diodeV(270, 168, -1, "T₂", true, "right")}
        ${resistorV(410, 82, 60, "R = 20 Ω")}
        ${txt(472, 108, "Tải thuần trở", "c-small c-danger")}
        ${txt(472, 124, "Không có L!", "c-small c-muted")}
        ${txt(340, 28, "i_d → (+ u_d −)", "c-accent c-bold")}
        ${txt(270, 210, "Cặp (T₁, T₂) dẫn [α, π]  •  Cặp (T₃, T₄) dẫn [π+α, 2π]  •  u_d ≥ 0", "c-small c-muted")}
      `);
    },

    rect_3p_diode() {
      return svgWrap("0 0 560 230", "Chỉnh lưu cầu ba pha 6 diode", `
        ${txt(36, 95, "A", "c-bold c-danger")}
        ${txt(36, 120, "B", "c-bold c-accent")}
        ${txt(36, 145, "C", "c-bold c-success")}
        ${wire("M 48 92 L 140 92")}
        ${wire("M 48 117 L 210 117")}
        ${wire("M 48 142 L 280 142")}
        ${dot(140, 92)} ${dot(210, 117)} ${dot(280, 142)}
        ${wire("M 140 36 L 440 36 L 440 70")}
        ${wire("M 140 196 L 440 196 L 440 164")}
        ${wire("M 140 36 L 140 196")}
        ${wire("M 210 36 L 210 196")}
        ${wire("M 280 36 L 280 196")}
        ${diodeV(140, 62, -1, "D₁", false, "left")}
        ${diodeV(210, 62, -1, "D₃", false, "left")}
        ${diodeV(280, 62, -1, "D₅", false, "right")}
        ${diodeV(140, 170, -1, "D₄", false, "left")}
        ${diodeV(210, 170, -1, "D₆", false, "left")}
        ${diodeV(280, 170, -1, "D₂", false, "right")}
        ${resistorV(440, 70, 42, "R = 25 Ω")}
        ${inductorV(440, 116, "L → ∞")}
        ${txt(365, 28, "i_d →  (Ud = 2,34 U₂f)", "c-accent c-bold")}
        ${txt(280, 218, "Nguồn 3 pha U₂f = 220 V  •  6 xung mỗi chu kỳ  •  UN,max = √6 U₂f", "c-small c-muted")}
      `);
    },

    rect_3p_half() {
      return svgWrap("0 0 540 220", "Chỉnh lưu tia ba pha 3 thyristor tải thuần trở R", `
        ${txt(56, 56, "u_A", "c-bold c-danger")}
        ${txt(56, 106, "u_B", "c-bold c-accent")}
        ${txt(56, 156, "u_C", "c-bold c-success")}
        ${txt(56, 190, "N (0)", "c-bold c-muted")}
        ${wire("M 78 52 L 260 52 L 260 152")}
        ${wire("M 78 102 L 260 102")}
        ${wire("M 78 152 L 260 152")}
        ${diodeH(165, 52, 1, "T₁", true)}
        ${diodeH(165, 102, 1, "T₂", true)}
        ${diodeH(165, 152, 1, "T₃", true)}
        ${dot(260, 102)}
        ${wire("M 260 102 L 405 102 L 405 118")}
        ${resistorV(405, 118, 52, "R = 10 Ω")}
        ${wire("M 405 170 L 405 186 L 78 186")}
        ${txt(335, 92, "i_d → (tải thuần trở)", "c-danger c-bold")}
        ${txt(275, 210, "Mốc chuyển mạch tự nhiên θ = 30°  •  α ≤ 30°: liên tục  •  α > 30°: gián đoạn", "c-small c-muted")}
      `);
    },

    rect_3p_semi() {
      return svgWrap("0 0 560 230", "Chỉnh lưu cầu ba pha bán điều khiển (3 SCR + 3 Diode)", `
        ${txt(36, 95, "A", "c-bold c-danger")}
        ${txt(36, 120, "B", "c-bold c-accent")}
        ${txt(36, 145, "C", "c-bold c-success")}
        ${wire("M 48 92 L 140 92")}
        ${wire("M 48 117 L 210 117")}
        ${wire("M 48 142 L 280 142")}
        ${dot(140, 92)} ${dot(210, 117)} ${dot(280, 142)}
        ${wire("M 140 36 L 440 36 L 440 70")}
        ${wire("M 140 196 L 440 196 L 440 164")}
        ${wire("M 140 36 L 140 196")}
        ${wire("M 210 36 L 210 196")}
        ${wire("M 280 36 L 280 196")}
        ${diodeV(140, 62, -1, "T₁", true, "left")}
        ${diodeV(210, 62, -1, "T₃", true, "left")}
        ${diodeV(280, 62, -1, "T₅", true, "right")}
        ${diodeV(140, 170, -1, "D₄", false, "left")}
        ${diodeV(210, 170, -1, "D₆", false, "left")}
        ${diodeV(280, 170, -1, "D₂", false, "right")}
        ${resistorV(440, 70, 42, "R = 6 Ω")}
        ${inductorV(440, 116, "L → ∞")}
        ${txt(360, 26, "Nhóm catot chung: 3 SCR", "c-danger c-small c-bold")}
        ${txt(360, 216, "Nhóm anot chung: 3 Diode  •  α > 60°: tự xả qua nhánh cùng pha (u_d ≥ 0)", "c-small c-muted")}
      `);
    },

    ac_1p_triac() {
      return svgWrap("-26 0 596 208", "Bộ điều áp xoay chiều một pha dùng TRIAC", `
        ${acSource(88, 105, 24, "u (220 V)")}
        ${wire("M 88 81 L 88 48 L 195 48")}
        <rect x="195" y="28" width="66" height="40" rx="6" class="c-panel"/>
        ${diodeH(228, 39, 1, "", true)}
        ${diodeH(228, 57, -1, "", false)}
        ${txt(228, 19, "TRIAC (≈ 2 SCR // ngược)", "c-bold c-accent")}
        ${wire("M 261 48 L 405 48 L 405 74")}
        ${resistorV(405, 74, 58, "Tải R / R-L")}
        ${wire("M 405 132 L 405 162 L 88 162 L 88 129")}
        ${txt(330, 38, "i →", "c-danger c-bold")}
        ${txt(228, 84, "+ u_triac −", "c-small c-muted")}
        ${txt(465, 110, "+ u_R −", "c-accent c-bold")}
        ${txt(270, 190, "u_R(θ) + u_triac(θ) = u(θ)  •  Dẫn đối xứng 2 bán kỳ: (α, π) và (π+α, 2π)", "c-small c-muted")}
      `);
    },

    ac_3p_y() {
      return svgWrap("0 0 560 225", "Điều áp xoay chiều ba pha đấu Y không trung tính", `
        ${txt(38, 52, "A", "c-bold c-danger")}
        ${txt(38, 108, "B", "c-bold c-accent")}
        ${txt(38, 164, "C", "c-bold c-success")}
        ${wire("M 52 48 L 150 48 M 226 48 L 340 48 M 384 48 L 465 48")}
        ${wire("M 52 104 L 150 104 M 226 104 L 340 104 M 384 104 L 465 104")}
        ${wire("M 52 160 L 150 160 M 226 160 L 340 160 M 384 160 L 465 160")}
        ${wire("M 465 48 L 465 160")}
        ${dot(465, 104)}
        <rect x="150" y="34" width="76" height="28" rx="5" class="c-switch"/>
        <rect x="150" y="90" width="76" height="28" rx="5" class="c-switch"/>
        <rect x="150" y="146" width="76" height="28" rx="5" class="c-switch"/>
        ${txt(188, 52, "2 SCR //", "c-bold c-accent")}
        ${txt(188, 108, "2 SCR //", "c-bold c-accent")}
        ${txt(188, 164, "2 SCR //", "c-bold c-accent")}
        ${resistorH(340, 48, 44, "R")}
        ${resistorH(340, 104, 44, "R")}
        ${resistorH(340, 160, 44, "R")}
        ${txt(495, 108, "Điểm sao O", "c-small c-bold", "start")}
        ${txt(495, 124, "(không N)", "c-small c-danger", "start")}
        ${txt(280, 206, "Lưới 380/220 V (U_f = 220 V)  •  R = 10 Ω/pha  •  0 ≤ α ≤ 60°", "c-small c-muted")}
      `);
    },

    thermal_mosfet() {
      return svgWrap("0 0 560 205", "Mạch nhiệt tương đương MOSFET và phân vùng chọn linh kiện", `
        ${txt(280, 22, "Mạch nhiệt tương đương: T_j = T_a + P·(R_th,jc + R_th,cs + R_th,sa)", "c-bold c-accent")}
        ${blockBox(22, 42, 92, 46, "Tổn hao P", "P_dẫn + P_sw", true)}
        ${wire("M 114 65 L 146 65", "c-arrow-r")}
        ${resistorH(148, 65, 68, "R_th,jc")}
        ${wire("M 216 65 L 244 65")}
        ${resistorH(244, 65, 68, "R_th,cs")}
        ${wire("M 312 65 L 340 65")}
        ${resistorH(340, 65, 72, "R_th,sa")}
        ${wire("M 412 65 L 444 65", "c-arrow-b")}
        ${blockBox(446, 42, 92, 46, "Môi trường", "T_a = 45°C")}
        ${txt(130, 54, "T_j", "c-danger c-bold")}
        ${txt(230, 54, "T_c", "c-small c-bold")}
        ${txt(326, 54, "T_s", "c-small c-bold")}
        ${txt(182, 96, "0,4 K/W", "c-small c-muted")}
        ${txt(278, 96, "0,5 K/W", "c-small c-muted")}
        ${txt(376, 96, "≤ 4,52 K/W", "c-small c-danger c-bold")}

        <rect x="22" y="122" width="516" height="70" rx="10" class="c-panel"/>
        ${txt(280, 142, "Bản đồ chọn nhanh van theo Tần số & Công suất", "c-bold")}
        ${txt(90, 168, "TRIAC: 50Hz nhỏ", "c-small c-accent")}
        ${txt(215, 168, "SCR: 50Hz, MW", "c-small c-danger")}
        ${txt(348, 168, "IGBT: 2–25kHz, kW", "c-small c-success")}
        ${txt(475, 168, "MOSFET: ≥50kHz", "c-small c-accent")}
      `);
    },

    dcdc_buck() {
      return svgWrap("-24 0 578 208", "Bộ băm nối tiếp (Buck) tải R-L", `
        ${dcSource(82, 105, "U = 100 V")}
        ${wire("M 82 99 L 82 48 L 160 48")}
        ${switchBox(176, 48, "Q", "f, d")}
        ${wire("M 192 48 L 285 48")}
        ${dot(246, 48)} ${dot(246, 164)}
        ${wire("M 246 48 L 246 94")}
        ${diodeV(246, 108, -1, "D₀", false, "left")}
        ${wire("M 246 122 L 246 164")}
        ${inductorH(285, 48, "L = 5 mH")}
        ${wire("M 333 48 L 415 48 L 415 76")}
        ${resistorV(415, 76, 56, "R = 5 Ω")}
        ${wire("M 415 132 L 415 164 L 82 164 L 82 111")}
        ${txt(368, 38, "i_d →", "c-danger c-bold")}
        ${txt(275, 192, "Van Q đóng (t_on = dT): u_d = U  •  Van Q mở (t_off): D₀ xả, u_d = 0  •  U_d = d·U", "c-small c-muted")}
      `);
    },

    dcdc_buck_battery() {
      return svgWrap("0 0 550 210", "Bộ sạc ắc quy Buck từ dàn pin mặt trời 72 V", `
        ${blockBox(22, 74, 96, 62, "Dàn pin PV", "72 V (hở 88 V)", true)}
        ${wire("M 118 88 L 178 88 L 178 52 L 200 52")}
        ${switchBox(216, 52, "MOS", "25 kHz")}
        ${wire("M 232 52 L 320 52")}
        ${dot(280, 52)} ${dot(280, 164)}
        ${wire("M 280 52 L 280 94")}
        ${diodeV(280, 108, -1, "D_S", false, "left")}
        ${wire("M 280 122 L 280 164")}
        ${inductorH(320, 52, "L = 470 µH")}
        ${wire("M 368 52 L 448 52 L 448 70")}
        ${resistorV(448, 70, 32, "R_b = 0,1 Ω")}
        ${wire("M 448 102 L 448 118")}
        <circle cx="448" cy="136" r="18" class="c-comp"/>
        ${txt(448, 141, "E", "c-bold c-accent")}
        ${txt(474, 134, "50 V", "c-small c-danger", "start")}
        ${txt(474, 149, "Ắc quy 48 V", "c-small c-muted", "start")}
        ${wire("M 448 154 L 448 164 L 118 164 L 118 122")}
        ${txt(275, 194, "MOSFET 150 V/≥30 A  •  Diode Schottky 150–200 V/≥20 A  •  I_nạp = 15 A", "c-small c-muted")}
      `);
    },

    dcdc_boost() {
      return svgWrap("-24 0 604 212", "Bộ băm tăng áp (Boost) 48 V lên 120 V", `
        ${dcSource(78, 108, "U_N = 48 V")}
        ${wire("M 78 102 L 78 50 L 145 50")}
        ${inductorH(145, 50, "L = 100 µH")}
        ${wire("M 193 50 L 296 50")}
        ${dot(246, 50)} ${dot(246, 164)}
        ${wire("M 246 50 L 246 92")}
        ${switchBox(246, 106, "Q", "")}
        ${wire("M 246 120 L 246 164")}
        ${diodeH(314, 50, 1, "D", false)}
        ${wire("M 326 50 L 456 50 L 456 76")}
        ${dot(380, 50)} ${dot(380, 164)}
        ${wire("M 380 50 L 380 98 M 366 98 L 394 98 M 366 108 L 394 108 M 380 108 L 380 164")}
        ${txt(362, 107, "C", "c-bold", "end")}
        ${resistorV(456, 76, 56, "Tải R")}
        ${wire("M 456 132 L 456 164 L 78 164 L 78 114")}
        ${txt(508, 108, "U_R = 120 V", "c-accent c-bold")}
        ${txt(275, 194, "U_R = U_N / (1 − d)  •  Áp trên Q và D khi khóa = U_R = 120 V  •  f = 50 kHz", "c-small c-muted")}
      `);
    },

    dcdc_hbridge() {
      return svgWrap("-26 0 598 228", "Cầu H 4 góc phần tư điều khiển động cơ DC xe điện", `
        ${dcSource(64, 110, "U = 300 V")}
        ${wire("M 64 104 L 64 36 L 315 36")}
        ${wire("M 64 116 L 64 186 L 315 186")}
        ${wire("M 145 36 L 145 186")}
        ${wire("M 315 36 L 315 186")}
        ${switchBox(145, 68, "Q₁")}
        ${switchBox(315, 68, "Q₃")}
        ${switchBox(145, 152, "Q₄")}
        ${switchBox(315, 152, "Q₂")}
        ${dot(145, 110)} ${dot(315, 110)}
        ${wire("M 145 110 L 185 110 M 275 110 L 315 110")}
        <circle cx="230" cy="110" r="24" class="c-comp"/>
        ${txt(230, 108, "ĐC DC", "c-bold c-accent")}
        ${txt(230, 122, "R_ư, L_ư, E", "c-small c-muted")}
        ${wire("M 185 110 L 206 110 M 254 110 L 275 110")}

        <rect x="372" y="34" width="168" height="154" rx="10" class="c-panel"/>
        ${wire("M 456 52 L 456 172", "c-arrow-b")}
        ${wire("M 388 112 L 524 112", "c-arrow-b")}
        ${txt(468, 56, "+U_d", "c-small c-bold", "start")}
        ${txt(524, 106, "+I_d", "c-small c-bold", "end")}
        ${txt(490, 82, "I: Thuận ĐC", "c-small c-success")}
        ${txt(420, 82, "II: Hãm TS", "c-small c-danger")}
        ${txt(420, 146, "III: Ngược ĐC", "c-small c-accent")}
        ${txt(490, 146, "IV: Hãm TS", "c-small c-danger")}
        ${txt(280, 212, "PWM lưỡng cực: U_d = (2d − 1)U  •  (Q₁, Q₂) và (Q₃, Q₄) đóng cắt bổ sung", "c-small c-muted")}
      `);
    },

    dcdc_bidir() {
      return svgWrap("0 0 560 215", "Bộ biến đổi DC-DC hai chiều nửa cầu cho siêu tụ 5 kW", `
        ${blockBox(22, 68, 96, 74, "Bus DC", "400 V", true)}
        ${wire("M 118 82 L 154 82 L 154 38 L 235 38 L 235 174 L 154 174 L 154 128 L 118 128")}
        ${switchBox(235, 72, "Q₁", "")}
        ${switchBox(235, 142, "Q₂", "")}
        ${txt(264, 72, "D₁ ↑", "c-small c-muted", "start")}
        ${txt(264, 142, "D₂ ↑", "c-small c-muted", "start")}
        ${dot(235, 108)}
        ${wire("M 235 108 L 312 108")}
        ${inductorH(312, 108, "L = 1,0 mH")}
        ${wire("M 360 108 L 424 108")}
        ${blockBox(426, 68, 112, 74, "Siêu tụ SC", "160 ÷ 320 V")}
        ${wire("M 235 174 L 482 174 L 482 142")}
        ${txt(360, 48, "Nạp (Buck): Q₁ điều khiển →", "c-small c-success c-bold")}
        ${txt(360, 65, "← Xả (Boost): Q₂ điều khiển", "c-small c-danger c-bold")}
        ${txt(280, 200, "5 kW, f = 20 kHz  •  ΔI_L đạt cực đại tại U_SC = 200 V (d = 0,5)  •  IGBT/SiC 650 V / ≥50 A", "c-small c-muted")}
      `);
    },

    inv_1p_half() {
      return svgWrap("-30 0 582 222", "Nghịch lưu nửa cầu một pha", `
        ${dcSource(64, 110, "U_DC = 400 V")}
        ${wire("M 64 104 L 64 36 L 300 36")}
        ${wire("M 64 116 L 64 184 L 300 184")}
        ${wire("M 155 36 L 155 68 M 140 68 L 170 68 M 140 78 L 170 78 M 155 78 L 155 142 M 140 142 L 170 142 M 140 152 L 170 152 M 155 152 L 155 184")}
        ${txt(130, 76, "C₁", "c-bold", "end")}
        ${txt(130, 150, "C₂", "c-bold", "end")}
        ${txt(174, 76, "200 V", "c-small c-muted", "start")}
        ${txt(174, 150, "200 V", "c-small c-muted", "start")}
        ${wire("M 300 36 L 300 184")}
        ${switchBox(300, 72, "Q₁")}
        ${switchBox(300, 148, "Q₂")}
        ${dot(155, 110)} ${dot(300, 110)}
        ${wire("M 155 110 L 204 110 M 252 110 L 300 110")}
        ${resistorH(204, 110, 48, "R = 10 Ω")}
        ${blockBox(375, 62, 146, 94, "Điện áp tải u(t)", "±U_DC/2 = ±200 V")}
        ${txt(448, 142, "U₁(vuông) = 180,1 V", "c-small c-accent")}
        ${txt(270, 208, "Hai tụ chia đôi U_DC  •  Nếu cần U₁ = 150 V bằng SPWM tuyến tính → đổi sang Cầu 1 pha (4 van)", "c-small c-muted")}
      `);
    },

    inv_3p_6switch() {
      return svgWrap("0 0 560 225", "Nghịch lưu áp ba pha cầu 6 van cấp tải đấu Y", `
        ${dcSource(58, 110, "U_DC = 600 V")}
        ${wire("M 58 104 L 58 34 L 310 34")}
        ${wire("M 58 116 L 58 186 L 310 186")}
        ${wire("M 135 34 L 135 186 M 222 34 L 222 186 M 310 34 L 310 186")}
        ${switchBox(135, 68, "Q₁")} ${switchBox(222, 68, "Q₃")} ${switchBox(310, 68, "Q₅")}
        ${switchBox(135, 152, "Q₄")} ${switchBox(222, 152, "Q₆")} ${switchBox(310, 152, "Q₂")}
        ${dot(135, 108)} ${dot(222, 116)} ${dot(310, 124)}
        ${wire("M 135 108 L 395 72 M 222 116 L 395 116 M 310 124 L 395 160")}
        ${resistorH(395, 72, 44, "R_A")}
        ${resistorH(395, 116, 44, "R_B")}
        ${resistorH(395, 160, 44, "R_C")}
        ${wire("M 439 72 L 490 72 L 490 160 L 439 160 M 439 116 L 490 116")}
        ${dot(490, 116)}
        ${txt(502, 120, "Y", "c-bold c-accent", "start")}
        ${txt(280, 210, "Dẫn 180°: 3 van cùng dẫn (áp pha 6 bước, P = 12 kW)  •  Dẫn 120°: 2 van dẫn (P = 9 kW)", "c-small c-muted")}
      `);
    },

    vfd_drive() {
      return svgWrap("0 0 560 190", "Sơ đồ khối biến tần điều khiển động cơ băng tải", `
        ${blockBox(14, 52, 86, 60, "Lưới 3 pha", "380 V / 50 Hz")}
        ${wire("M 100 82 L 122 82", "c-arrow-b")}
        ${blockBox(124, 52, 86, 60, "Chỉnh lưu", "6 Diode")}
        ${wire("M 210 82 L 232 82", "c-arrow-b")}
        ${blockBox(234, 52, 74, 60, "Tụ DC", "≈ 537 V")}
        ${wire("M 308 82 L 330 82", "c-arrow-b")}
        ${blockBox(332, 52, 98, 60, "Nghịch lưu", "6 IGBT SPWM", true)}
        ${wire("M 430 82 L 452 82", "c-arrow-r")}
        ${blockBox(454, 52, 92, 60, "ĐC KĐB 3φ", "7,5 kW • Băng tải")}
        ${txt(280, 148, "Luật U/f = const (< 50 Hz, có bù IR ở 5 Hz)  •  Trên 50 Hz: U = 380 V (giảm từ thông)", "c-small c-accent c-bold")}
        ${txt(280, 170, "Tải băng tải: Mômen không đổi (M = const) → P tỷ lệ bậc nhất tốc độ n", "c-small c-muted")}
      `);
    },

    solar_pump_inv() {
      return svgWrap("0 0 560 195", "Hệ thống bơm nước năng lượng mặt trời 5,5 kW", `
        ${blockBox(12, 48, 96, 64, "Dàn Pin PV", "600 V DC", true)}
        ${wire("M 108 80 L 128 80", "c-arrow-b")}
        ${blockBox(130, 48, 86, 64, "DC–DC MPPT", "(tùy chọn)")}
        ${wire("M 216 80 L 236 80", "c-arrow-b")}
        ${blockBox(238, 48, 66, 64, "Tụ C_DC", "Bus DC")}
        ${wire("M 304 80 L 324 80", "c-arrow-b")}
        ${blockBox(326, 48, 108, 64, "Nghịch lưu 3φ", "6 IGBT 1200 V", true)}
        ${wire("M 434 80 L 454 80", "c-arrow-r")}
        ${blockBox(456, 48, 92, 64, "Bơm 5,5 kW", "380 V / 50 Hz")}
        ${txt(280, 148, "SPWM tuyến tính: U_d1 = 0,612·m_a·U_DC  •  SVPWM mở rộng tới 0,707·U_DC", "c-small c-accent c-bold")}
        ${txt(280, 172, "Tải bơm ly tâm: Công suất tỷ lệ lập phương tốc độ  P ∝ (f / f_đm)³", "c-small c-muted")}
      `);
    }
  };

  function render(id) {
    return (builders[id] || builders.basic_waveforms)();
  }

  return { render };
})();
