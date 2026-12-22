// Interactive HTML5 Canvas Oscilloscope & Live Power Electronics Waveform Simulator
window.DTCS_WAVEFORMS = (function () {
  const DEG = Math.PI / 180;

  function themeColor(varName, fallback) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    return val || fallback;
  }

  function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width || 640));
    const h = Math.max(220, Math.floor(rect.height || 260));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawAxes(ctx, x0, y0, pw, ph, xLabels, yMidFrac = 0.5) {
    const grid = themeColor("--wf-grid", "rgba(148,163,184,0.22)");
    const axis = themeColor("--wf-axis", "rgba(100,116,139,0.7)");
    const text = themeColor("--text-muted", "#64748b");

    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 8; i++) {
      const x = x0 + (pw * i) / 8;
      ctx.beginPath();
      ctx.moveTo(x, y0);
      ctx.lineTo(x, y0 + ph);
      ctx.stroke();
    }
    for (let j = 0; j <= 4; j++) {
      const y = y0 + (ph * j) / 4;
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x0 + pw, y);
      ctx.stroke();
    }

    const zy = y0 + ph * yMidFrac;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x0, zy);
    ctx.lineTo(x0 + pw, zy);
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0, y0 + ph);
    ctx.stroke();

    ctx.fillStyle = text;
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    if (xLabels && xLabels.length) {
      xLabels.forEach((lbl, idx) => {
        const x = x0 + (pw * idx) / (xLabels.length - 1);
        ctx.fillText(lbl, x, y0 + ph + 15);
      });
    }
    return zy;
  }

  function plotFn(ctx, x0, zy, pw, scaleY, samples, fn, color, width = 2.2, dashed = false, fillAlpha = 0) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const val = fn(t);
      const x = x0 + t * pw;
      const y = zy - val * scaleY;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (fillAlpha > 0) {
      ctx.lineTo(x0 + pw, zy);
      ctx.lineTo(x0, zy);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = fillAlpha;
      ctx.fill();
    }
    ctx.restore();
  }

  function legend(ctx, x, y, items) {
    const maxW = ctx.canvas.width / (window.devicePixelRatio || 1) - 10;
    ctx.font = "600 11px 'Be Vietnam Pro', sans-serif";
    ctx.textAlign = "left";
    let cx = x;
    let cy = y;
    items.forEach((it) => {
      const itemW = ctx.measureText(it.label).width + 26;
      if (cx > x && cx + itemW > maxW) {
        cx = x;
        cy += 14;
      }
      ctx.fillStyle = it.color;
      ctx.fillRect(cx, cy - 8, 11, 3.5);
      ctx.fillStyle = themeColor("--text-main", "#0f172a");
      ctx.fillText(it.label, cx + 15, cy - 3);
      cx += itemW;
    });
  }

  // Solve AC 1-phase R-L extinction angle beta via bisection
  function solveBetaRL(alphaRad, phiRad) {
    if (alphaRad <= phiRad) return alphaRad + Math.PI;
    const tanPhi = Math.tan(phiRad);
    const f = (b) => Math.sin(b - phiRad) - Math.sin(alphaRad - phiRad) * Math.exp(-(b - alphaRad) / tanPhi);
    let lo = Math.PI;
    let hi = alphaRad + Math.PI;
    for (let i = 0; i < 40; i++) {
      const mid = 0.5 * (lo + hi);
      if (f(mid) > 0) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  const SIMS = {
    pulse_basic: {
      controls: [
        { key: "D", label: "Hệ số lấp đầy D", min: 0.1, max: 0.9, step: 0.05, unit: "" },
        { key: "Im", label: "Biên độ I_m", min: 5, max: 40, step: 1, unit: " A" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "T/2", "T", "3T/2", "2T"], 0.78);
        const c1 = themeColor("--c-accent", "#2563eb");
        const c2 = themeColor("--c-danger", "#dc2626");
        const c3 = themeColor("--c-success", "#059669");
        const sc = (ph * 0.65) / Math.max(20, p.Im);

        const Itb = p.D * p.Im;
        const Ihd = p.Im * Math.sqrt(p.D);
        const Khd = Ihd / Itb;

        plotFn(ctx, x0, zy, pw, sc, 400, (t) => ((t * 2) % 1 < p.D ? p.Im : 0), c1, 2.4, false, 0.14);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Itb, c3, 2, true);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Ihd, c2, 2, true);
        legend(ctx, x0, 18, [
          { label: "i(t) xung chữ nhật", color: c1 },
          { label: `I_tb = ${Itb.toFixed(2)} A`, color: c3 },
          { label: `I_hd = ${Ihd.toFixed(2)} A`, color: c2 }
        ]);
        return [
          { k: "I_tb = D·I_m", v: `${Itb.toFixed(2)} A` },
          { k: "I_hd = I_m√D", v: `${Ihd.toFixed(2)} A` },
          { k: "K_hd = I_hd/I_tb", v: `${Khd.toFixed(2)}` },
          { k: "Xung vuông ±100 V", v: "U₁ = 90 V • THD = 48,4%" }
        ];
      }
    },

    rect_1p_half: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α", min: 0, max: 160, step: 5, unit: "°" },
        { key: "loadType", label: "Loại tải", type: "select", options: [
          { value: "R", label: "Tải thuần trở R (Câu a)" },
          { value: "RL_D0", label: "Tải R–L rất lớn + D₀ (Câu b)" }
        ]}
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "π/2", "π", "3π/2", "2π"], 0.55);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cI = themeColor("--c-danger", "#dc2626");
        const cD0 = themeColor("--c-success", "#059669");

        const a = p.alphaDeg * DEG;
        const Um = Math.SQRT2 * p.U;
        const sc = (ph * 0.45) / Um;

        const Ud = (Um / (2 * Math.PI)) * (1 + Math.cos(a));
        const Id = Ud / p.R;
        const UR = p.U * Math.sqrt((Math.PI - a) / (2 * Math.PI) + Math.sin(2 * a) / (4 * Math.PI));

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Um * Math.sin(t * 2 * Math.PI), cRef, 1.3, true);
        plotFn(ctx, x0, zy, pw, sc, 360, (t) => {
          const th = t * 2 * Math.PI;
          return th >= a && th <= Math.PI ? Um * Math.sin(th) : 0;
        }, cU, 2.5, false, 0.16);

        if (p.loadType === "RL_D0") {
          const scI = (ph * 0.36) / Math.max(10, Id * 1.4);
          plotFn(ctx, x0, zy, pw, scI, 360, (t) => {
            const th = t * 2 * Math.PI;
            return th >= a && th <= Math.PI ? Id : 0;
          }, cI, 2.2);
          plotFn(ctx, x0, zy, pw, scI, 360, (t) => {
            const th = t * 2 * Math.PI;
            return th >= a && th <= Math.PI ? 0 : Id;
          }, cD0, 1.8, true);
          legend(ctx, x0, 18, [
            { label: "u nguồn", color: cRef },
            { label: "u_d(θ)", color: cU },
            { label: "i_T (SCR)", color: cI },
            { label: "i_D0 (xả)", color: cD0 }
          ]);
          const ITtb = Id * (Math.PI - a) / (2 * Math.PI);
          const IThd = Id * Math.sqrt((Math.PI - a) / (2 * Math.PI));
          const ID0tb = Id * (Math.PI + a) / (2 * Math.PI);
          return [
            { k: "U_d", v: `${Ud.toFixed(2)} V` },
            { k: "I_d (phẳng)", v: `${Id.toFixed(2)} A` },
            { k: "I_T,tb / I_T,hd", v: `${ITtb.toFixed(2)} / ${IThd.toFixed(2)} A` },
            { k: "I_D0,tb", v: `${ID0tb.toFixed(2)} A` }
          ];
        } else {
          const I = UR / p.R;
          const P = (UR * UR) / p.R;
          const pf = P / (p.U * I || 1);
          legend(ctx, x0, 18, [
            { label: "u nguồn", color: cRef },
            { label: "u_d & i_d (tải thuần trở R)", color: cU }
          ]);
          return [
            { k: "U_d", v: `${Ud.toFixed(2)} V` },
            { k: "U_R (hiệu dụng)", v: `${UR.toFixed(2)} V` },
            { k: "Công suất P", v: `${P.toFixed(1)} W` },
            { k: "Hệ số CS λ", v: `${pf.toFixed(3)}` }
          ];
        }
      }
    },

    rect_1p_bridge_semi: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α", min: 0, max: 150, step: 2, unit: "°" },
        { key: "E", label: "Sức phản điện động E", min: 0, max: 180, step: 10, unit: " V" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "π/2", "π", "3π/2", "2π"], 0.56);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cI = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const a = p.alphaDeg * DEG;
        const Um = Math.SQRT2 * p.U2;
        const sc = (ph * 0.46) / Um;

        const Ud = 0.45 * p.U2 * (1 + Math.cos(a));
        const Id = Math.max(0, (Ud - p.E) / p.R);
        const I2 = Id * Math.sqrt((Math.PI - a) / Math.PI);
        const Pd = Ud * Id;
        const pf = I2 > 0 ? Pd / (p.U2 * I2) : 0;

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Um * Math.sin(t * 2 * Math.PI), cRef, 1.2, true);
        plotFn(ctx, x0, zy, pw, sc, 360, (t) => {
          const th = t * 2 * Math.PI;
          const m = th % Math.PI;
          return m >= a ? Math.abs(Um * Math.sin(th)) : 0;
        }, cU, 2.5, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 10, () => p.E, cG, 1.8, true);

        const scI = (ph * 0.35) / Math.max(50, Id * 1.2);
        plotFn(ctx, x0, zy, pw, scI, 360, (t) => {
          const th = t * 2 * Math.PI;
          if (th >= a && th <= Math.PI) return Id;
          if (th >= Math.PI + a && th <= 2 * Math.PI) return -Id;
          return 0;
        }, cI, 2.0);

        legend(ctx, x0, 18, [
          { label: "u_d(θ)", color: cU },
          { label: "Dòng nguồn i₂(θ)", color: cI },
          { label: `E = ${p.E} V`, color: cG }
        ]);
        return [
          { k: "U_d (bán ĐK)", v: `${Ud.toFixed(1)} V` },
          { k: "I_d động cơ", v: Id > 0 ? `${Id.toFixed(2)} A` : "0 A (U_d < E!)" },
          { k: "P_d tải", v: `${Pd.toFixed(0)} W` },
          { k: "λ phía nguồn", v: `${pf.toFixed(3)}` }
        ];
      }
    },

    rect_cap_and_3p: {
      controls: [
        { key: "C_uF", label: "Tụ lọc C (Câu a)", min: 1000, max: 10000, step: 200, unit: " µF" },
        { key: "Id", label: "Dòng tải I (Câu a)", min: 0.5, max: 3.0, step: 0.25, unit: " A" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "5 ms", "10 ms", "15 ms", "20 ms"], 0.86);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cG = themeColor("--c-success", "#059669");

        const Um = Math.SQRT2 * p.U2 - 1.6;
        const dU = p.Id / (2 * 50 * p.C_uF * 1e-6);
        const Umin = Math.max(0, Um - dU);
        const Utb = Um - dU / 2;
        const sc = (ph * 0.78) / 28;

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Math.max(0, Math.abs(Math.SQRT2 * p.U2 * Math.sin(t * 2 * Math.PI)) - 1.6), cRef, 1.3, true);
        plotFn(ctx, x0, zy, pw, sc, 360, (t) => {
          const half = (t * 2) % 1;
          const wave = Math.max(0, Um * Math.sin(half * Math.PI));
          const decay = Um - dU * ((half + 0.75) % 1);
          return Math.max(wave, Math.max(Umin, decay));
        }, cU, 2.5, false, 0.14);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Utb, cG, 1.6, true);

        legend(ctx, x0, 18, [
          { label: "Sau cầu diode (trừ 1,6 V)", color: cRef },
          { label: "Áp trên tụ lọc C", color: cU },
          { label: `U_tb ≈ ${Utb.toFixed(1)} V`, color: cG }
        ]);
        return [
          { k: "U_m đỉnh", v: `${Um.toFixed(2)} V` },
          { k: "Độ gợn ΔU", v: `${dU.toFixed(2)} V ${dU <= 2 ? "✓ Đạt" : "⚠ > 2 V"}` },
          { k: "U_d,tb", v: `${Utb.toFixed(1)} V` },
          { k: "Cầu 3φ (Câu b)", v: "U_d = 514,8 V • P = 10,6 kW" }
        ];
      }
    },

    rect_3p_half: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α (mốc 30°!)", min: 0, max: 135, step: 5, unit: "°" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0°", "90°", "180°", "270°", "360°"], 0.62);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");

        const Um = Math.SQRT2 * p.U2f;
        const sc = (ph * 0.52) / Um;
        const aDeg = p.alphaDeg;
        const isCont = aDeg <= 30;
        const Ud = isCont
          ? 1.17 * p.U2f * Math.cos(aDeg * DEG)
          : 0.675 * p.U2f * (1 + Math.cos((aDeg + 30) * DEG));
        const UdWrong = 1.17 * p.U2f * Math.cos(aDeg * DEG);

        [0, 120, 240].forEach((shift) => {
          plotFn(ctx, x0, zy, pw, sc, 360, (t) => Um * Math.sin((t * 360 - shift) * DEG), cRef, 1.0, true);
        });

        plotFn(ctx, x0, zy, pw, sc, 720, (t) => {
          const deg = t * 360;
          let activePhase = -1;
          for (let k = -1; k <= 3; k++) {
            const start = 30 + k * 120 + aDeg;
            const end = start + 120;
            if (deg >= start && deg < end) {
              activePhase = ((k % 3) + 3) % 3;
              break;
            }
          }
          if (activePhase < 0) return 0;
          const v = Um * Math.sin((deg - activePhase * 120) * DEG);
          return Math.max(0, v);
        }, cU, 2.6, false, 0.18);

        legend(ctx, x0, 18, [
          { label: "3 pha u_A, u_B, u_C", color: cRef },
          { label: isCont ? "u_d LIÊN TỤC (α ≤ 30°)" : "u_d GIÁN ĐOẠN (α > 30°)", color: isCont ? cU : cR }
        ]);
        const errPct = isCont ? 0 : ((UdWrong - Ud) / Ud) * 100;
        return [
          { k: "Chế độ dòng", v: isCont ? "Liên tục (α ≤ 30°)" : "Gián đoạn (α > 30°)" },
          { k: "U_d đúng", v: `${Ud.toFixed(1)} V` },
          { k: "I_d / I_T,tb", v: `${(Ud / p.R).toFixed(2)} / ${(Ud / p.R / 3).toFixed(2)} A` },
          { k: "Nếu dùng nhầm cosα", v: isCont ? "Trùng khớp (0%)" : `${UdWrong.toFixed(1)} V (sai ${errPct.toFixed(1)}%)` }
        ];
      }
    },

    rect_3p_semi: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α (mốc 60°)", min: 0, max: 165, step: 5, unit: "°" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0°", "90°", "180°", "270°", "360°"], 0.82);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cG = themeColor("--c-success", "#059669");

        const UlinePk = Math.sqrt(6) * p.U2f;
        const sc = (ph * 0.72) / UlinePk;
        const aDeg = p.alphaDeg;
        const Ud = ((3 * Math.sqrt(6)) / (2 * Math.PI)) * p.U2f * (1 + Math.cos(aDeg * DEG));
        const Id = Ud / p.R;
        const P = Ud * Id;

        // Upper rail: 3 SCRs conduct from 30+k*120+alpha; Lower rail: 3 diodes always track min phase
        plotFn(ctx, x0, zy, pw, sc, 720, (t) => {
          const deg = t * 360;
          const phs = [0, 120, 240].map((s) => Math.SQRT2 * p.U2f * Math.sin((deg - s) * DEG));
          return Math.max(...phs) - Math.min(...phs);
        }, cRef, 1.1, true);

        plotFn(ctx, x0, zy, pw, sc, 720, (t) => {
          const deg = t * 360;
          const phs = [0, 120, 240].map((s) => Math.SQRT2 * p.U2f * Math.sin((deg - s) * DEG));
          const vBot = Math.min(...phs);
          let idx = 0;
          for (let k = -2; k <= 4; k++) {
            const st = 30 + k * 120 + aDeg;
            if (deg >= st && deg < st + 120) {
              idx = ((k % 3) + 3) % 3;
              break;
            }
          }
          return Math.max(0, phs[idx] - vBot);
        }, cU, 2.5, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Ud, cG, 1.8, true);

        legend(ctx, x0, 18, [
          { label: "Đường bao α = 0°", color: cRef },
          { label: "u_d(θ) luôn ≥ 0 (tự xả khi α > 60°)", color: cU },
          { label: `U_d = ${Ud.toFixed(1)} V`, color: cG }
        ]);
        return [
          { k: "U_d (bán ĐK)", v: `${Ud.toFixed(1)} V` },
          { k: "I_d tải", v: `${Id.toFixed(2)} A` },
          { k: "Công suất P", v: `${(P / 1000).toFixed(2)} kW` },
          { k: "Cầu 6 SCR cùng α", v: `${(2.34 * p.U2f * Math.cos(aDeg * DEG)).toFixed(1)} V` }
        ];
      }
    },

    ac_1p_r: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α", min: 0, max: 165, step: 1, unit: "°" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "π/2", "π", "3π/2", "2π"], 0.5);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");

        const a = p.alphaDeg * DEG;
        const Um = Math.SQRT2 * p.U;
        const sc = (ph * 0.44) / Um;

        const UR = p.U * Math.sqrt(Math.max(0, 1 - a / Math.PI + Math.sin(2 * a) / (2 * Math.PI)));
        const I = UR / p.R;
        const P = (UR * UR) / p.R;
        const pf = UR / p.U;

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Um * Math.sin(t * 2 * Math.PI), cRef, 1.1, true);
        plotFn(ctx, x0, zy, pw, sc, 400, (t) => {
          const th = t * 2 * Math.PI;
          const m = th % Math.PI;
          return m >= a ? Um * Math.sin(th) : 0;
        }, cU, 2.5, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 400, (t) => {
          const th = t * 2 * Math.PI;
          const m = th % Math.PI;
          return m < a ? Um * Math.sin(th) : 0;
        }, cR, 1.8, true);

        legend(ctx, x0, 18, [
          { label: "u_R(θ) trên tải", color: cU },
          { label: "u_triac(θ) trên van", color: cR }
        ]);
        return [
          { k: "U_R hiệu dụng", v: `${UR.toFixed(1)} V` },
          { k: "Dòng tải I", v: `${I.toFixed(2)} A` },
          { k: "Công suất P", v: `${P.toFixed(1)} W` },
          { k: "Hệ số CS λ = U_R/U", v: `${pf.toFixed(3)}` }
        ];
      }
    },

    rect_1p_bridge_r: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α", min: 0, max: 165, step: 1, unit: "°" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "π/2", "π", "3π/2", "2π"], 0.56);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");

        const a = p.alphaDeg * DEG;
        const Um = Math.SQRT2 * p.U2;
        const sc = (ph * 0.48) / Um;

        const Ud = 0.45 * p.U2 * (1 + Math.cos(a));
        const UR = p.U2 * Math.sqrt(Math.max(0, 1 - a / Math.PI + Math.sin(2 * a) / (2 * Math.PI)));
        const P = (UR * UR) / p.R;
        const pf = UR / p.U2;

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Um * Math.sin(t * 2 * Math.PI), cRef, 1.1, true);
        plotFn(ctx, x0, zy, pw, sc, 400, (t) => {
          const th = t * 2 * Math.PI;
          const m = th % Math.PI;
          return m >= a ? Math.abs(Um * Math.sin(th)) : 0;
        }, cU, 2.5, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 400, (t) => {
          const th = t * 2 * Math.PI;
          return th >= a && th <= Math.PI ? Um * Math.sin(th) * 0.55 : 0;
        }, cR, 2.0, true);

        legend(ctx, x0, 18, [
          { label: "u_d(θ) cầu 4 SCR tải R (luôn ≥ 0)", color: cU },
          { label: "i_T1 (tỷ lệ)", color: cR }
        ]);
        return [
          { k: "U_d = 0,45U₂(1+cosα)", v: `${Ud.toFixed(1)} V` },
          { k: "U_R hiệu dụng", v: `${UR.toFixed(1)} V` },
          { k: "Công suất P (= AC)", v: `${P.toFixed(0)} W` },
          { k: "λ = U_R / U₂", v: `${pf.toFixed(3)}` }
        ];
      }
    },

    ac_1p_rl: {
      controls: [
        { key: "alphaDeg", label: "Góc kích α (φ = 45°)", min: 20, max: 160, step: 2, unit: "°" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0°", "90°", "180°", "270°", "360°"], 0.5);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cI = themeColor("--c-danger", "#dc2626");

        const phi = Math.atan2(p.XL, p.R);
        const a = p.alphaDeg * DEG;
        const Z = Math.hypot(p.R, p.XL);
        const Um = Math.SQRT2 * p.U;
        const Im = Um / Z;
        const beta = solveBetaRL(a, phi);
        const gammaDeg = (beta - a) / DEG;

        const scU = (ph * 0.42) / Um;
        const scI = (ph * 0.38) / Im;

        plotFn(ctx, x0, zy, pw, scU, 360, (t) => Um * Math.sin(t * 2 * Math.PI), cRef, 1.1, true);
        plotFn(ctx, x0, zy, pw, scI, 500, (t) => {
          const th = t * 2 * Math.PI;
          if (a <= phi) return Im * Math.sin(th - phi);
          let val = 0;
          if (th >= a && th <= beta) {
            val += Im * (Math.sin(th - phi) - Math.sin(a - phi) * Math.exp(-(th - a) / Math.tan(phi)));
          }
          const th2 = th - Math.PI;
          if (th2 >= a && th2 <= beta) {
            val -= Im * (Math.sin(th2 - phi) - Math.sin(a - phi) * Math.exp(-(th2 - a) / Math.tan(phi)));
          }
          const thPrev = th + Math.PI;
          if (thPrev >= a && thPrev <= beta) {
            val -= Im * (Math.sin(thPrev - phi) - Math.sin(a - phi) * Math.exp(-(thPrev - a) / Math.tan(phi)));
          }
          return val;
        }, cI, 2.5, false, 0.14);

        legend(ctx, x0, 18, [
          { label: "u nguồn (220 V)", color: cRef },
          { label: "Dòng tải i(θ) kéo dài tới β > 180°", color: cI }
        ]);
        const warning = a < phi ? "⚠ Xung hẹp sẽ sinh dòng DC!" : "Dải điều khiển chuẩn (α ≥ φ)";
        return [
          { k: "Góc tải φ", v: `${(phi / DEG).toFixed(1)}°` },
          { k: "Góc tắt dòng β", v: a <= phi ? "Liên tục" : `${(beta / DEG).toFixed(1)}°` },
          { k: "Góc dẫn γ = β−α", v: a <= phi ? "180°" : `${gammaDeg.toFixed(1)}°` },
          { k: "Trạng thái", v: warning }
        ];
      }
    },

    ac_3p_vs_cycle: {
      controls: [
        { key: "alphaDeg", label: "Góc pha α (0–60°)", min: 0, max: 60, step: 3, unit: "°" },
        { key: "N", label: "Chu kỳ đóng N (trong M=20)", min: 2, max: 20, step: 1, unit: "" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "5T", "10T", "15T", "20T"], 0.5);
        const cU = themeColor("--c-accent", "#2563eb");
        const cG = themeColor("--c-success", "#059669");

        const a = p.alphaDeg * DEG;
        const UR = p.Uf * Math.sqrt(Math.max(0, 1 - (3 * a) / (2 * Math.PI) + (3 * Math.sin(2 * a)) / (4 * Math.PI)));
        const Ppha = (3 * UR * UR) / p.R;
        const Pmax = (3 * p.Uf * p.Uf) / p.R;
        const Pcyc = Pmax * (p.N / p.M);
        const pfCyc = Math.sqrt(p.N / p.M);

        const sc = ph * 0.4;
        plotFn(ctx, x0, zy, pw, sc, 600, (t) => {
          const cyc = t * p.M;
          return cyc < p.N ? Math.sin(cyc * 2 * Math.PI) : 0;
        }, cG, 2.0, false, 0.14);

        legend(ctx, x0, 18, [
          { label: `Điều khiển theo chu kỳ: đóng ${p.N}/${p.M} chu kỳ (tại điểm 0 — ít sóng hài)`, color: cG }
        ]);
        return [
          { k: "ĐK pha: U_R / P", v: `${UR.toFixed(1)} V / ${(Ppha / 1000).toFixed(2)} kW` },
          { k: "ĐK pha: I_T,hd", v: `${(UR / p.R / Math.SQRT2).toFixed(2)} A` },
          { k: "ĐK chu kỳ: P", v: `${(Pcyc / 1000).toFixed(2)} kW` },
          { k: "ĐK chu kỳ: λ = √(N/M)", v: `${pfCyc.toFixed(3)}` }
        ];
      }
    },

    thermal_loss: {
      controls: [
        { key: "f_kHz", label: "Tần số f", min: 5, max: 60, step: 5, unit: " kHz" },
        { key: "Rth_sa", label: "Nhiệt trở tản nhiệt R_th,sa", min: 1.0, max: 6.0, step: 0.2, unit: " K/W" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 52, y0 = 32, pw = w - 74, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["5 kHz", "20 kHz", "35 kHz", "50 kHz", "60 kHz"], 0.92);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const RdsHot = p.Rds25_mOhm * p.kTemp * 1e-3;
        const Pcond = p.Ihd * p.Ihd * RdsHot;
        const Psw = p.Esw_mJ * p.f_kHz;
        const Ptot = Pcond + Psw;
        const Tj = 45 + Ptot * (0.4 + 0.5 + p.Rth_sa);
        const RthMax = (110 - 45) / Ptot - 0.9;

        const sc = (ph * 0.84) / 25;
        plotFn(ctx, x0, zy, pw, sc, 200, () => Pcond, cU, 2.2, true);
        plotFn(ctx, x0, zy, pw, sc, 200, (t) => {
          const fk = 5 + t * 55;
          return Pcond + p.Esw_mJ * fk;
        }, cR, 2.5, false, 0.14);

        const fx = x0 + ((p.f_kHz - 5) / 55) * pw;
        ctx.fillStyle = cG;
        ctx.beginPath();
        ctx.arc(fx, zy - Ptot * sc, 5.5, 0, Math.PI * 2);
        ctx.fill();

        legend(ctx, x0, 18, [
          { label: `P_dẫn (110°C) = ${Pcond.toFixed(1)} W`, color: cU },
          { label: "Tổng tổn hao P(f) = P_dẫn + E_sw·f", color: cR }
        ]);
        return [
          { k: "P_dẫn / P_sw", v: `${Pcond.toFixed(1)} W / ${Psw.toFixed(1)} W` },
          { k: "Tổng P", v: `${Ptot.toFixed(1)} W` },
          { k: "Nhiệt độ mối nối T_j", v: `${Tj.toFixed(1)}°C ${Tj <= 110 ? "✓ An toàn" : "⚠ QUÁ NHIỆT!"}` },
          { k: "R_th,sa tối đa", v: `≤ ${RthMax.toFixed(2)} K/W` }
        ];
      }
    },

    dcdc_buck: {
      controls: [
        { key: "d", label: "Hệ số điều chế d", min: 0.15, max: 0.85, step: 0.05, unit: "" },
        { key: "f_kHz", label: "Tần số f", min: 1, max: 30, step: 1, unit: " kHz" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "T", "2T", "3T"], 0.86);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cI = themeColor("--c-danger", "#dc2626");

        const Ud = p.d * p.U;
        const E = p.E || 0;
        const Id = p.isBattery ? Math.max(0, (Ud - E) / p.R) : Ud / p.R;
        const L = p.L_mH * 1e-3;
        const f = p.f_kHz * 1e3;
        const dIapprox = (p.U * p.d * (1 - p.d)) / (L * f);

        let Imax, Imin;
        if (!p.isBattery) {
          const tau = L / p.R;
          const T = 1 / f;
          const ton = p.d * T;
          Imax = (p.U / p.R) * ((1 - Math.exp(-ton / tau)) / (1 - Math.exp(-T / tau)));
          Imin = (p.U / p.R) * ((Math.exp(ton / tau) - 1) / (Math.exp(T / tau) - 1));
        } else {
          Imax = Id + dIapprox / 2;
          Imin = Math.max(0, Id - dIapprox / 2);
        }
        const dIexact = Imax - Imin;
        const scI = (ph * 0.72) / Math.max(20, Imax * 1.25);

        plotFn(ctx, x0, zy, pw, (ph * 0.65) / p.U, 360, (t) => ((t * 3) % 1 < p.d ? p.U * 0.35 : 0), cRef, 1.2, true);
        plotFn(ctx, x0, zy, pw, scI, 450, (t) => {
          const cyc = (t * 3) % 1;
          if (cyc < p.d) return Imin + (Imax - Imin) * (cyc / p.d);
          return Imax - (Imax - Imin) * ((cyc - p.d) / (1 - p.d));
        }, cI, 2.5, false, 0.14);
        plotFn(ctx, x0, zy, pw, scI, 10, () => Id, cU, 1.7, true);

        legend(ctx, x0, 18, [
          { label: "Dòng cuộn cảm i_L(t)", color: cI },
          { label: `I_d = ${Id.toFixed(2)} A`, color: cU },
          { label: "Xung đóng cắt u_d", color: cRef }
        ]);
        return [
          { k: "U_d = d·U", v: `${Ud.toFixed(1)} V` },
          { k: "I_max / I_min", v: `${Imax.toFixed(2)} / ${Imin.toFixed(2)} A` },
          { k: "ΔI chính xác", v: `${dIexact.toFixed(2)} A` },
          { k: "ΔI gần đúng", v: `${dIapprox.toFixed(2)} A` }
        ];
      }
    },

    dcdc_boost: {
      controls: [
        { key: "P_W", label: "Công suất tải P (biên 138 W!)", min: 60, max: 800, step: 20, unit: " W" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "T", "2T", "3T"], 0.86);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const d = 1 - p.Un / p.Ur;
        const L = p.L_uH * 1e-6;
        const f = p.f_kHz * 1e3;
        const dIL = (p.Un * d) / (L * f);
        const IL = p.P_W / p.Un;
        const isCCM = IL >= dIL / 2;
        const Ipk = isCCM ? IL + dIL / 2 : dIL;
        const Imin = Math.max(0, IL - dIL / 2);
        const sc = (ph * 0.72) / Math.max(18, Ipk * 1.15);

        plotFn(ctx, x0, zy, pw, sc, 450, (t) => {
          const cyc = (t * 3) % 1;
          if (isCCM) {
            return cyc < d ? Imin + dIL * (cyc / d) : Ipk - dIL * ((cyc - d) / (1 - d));
          }
          const tFall = Math.min(1 - d, (d * p.Un) / (p.Ur - p.Un) * 0.65);
          if (cyc < d) return dIL * (cyc / d);
          if (cyc < d + tFall) return dIL * (1 - (cyc - d) / tFall);
          return 0;
        }, isCCM ? cU : cR, 2.5, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 10, () => IL, cG, 1.7, true);

        legend(ctx, x0, 18, [
          { label: isCCM ? "Dòng cuộn cảm i_L — LIÊN TỤC (CCM)" : "⚠ Dòng chạm 0 — GIÁN ĐOẠN (DCM)!", color: isCCM ? cU : cR },
          { label: `I_L,tb = ${IL.toFixed(2)} A`, color: cG }
        ]);
        return [
          { k: "Chế độ dòng", v: isCCM ? "Liên tục (CCM)" : "⚠ Gián đoạn (DCM → áp vọt!)" },
          { k: "d / ΔI_L", v: `${d.toFixed(2)} / ${dIL.toFixed(2)} A` },
          { k: "I_L,tb / I_đỉnh", v: `${IL.toFixed(2)} / ${Ipk.toFixed(2)} A` },
          { k: "P_min biên CCM", v: `${((p.Un * dIL) / 2).toFixed(0)} W` }
        ];
      }
    },

    dcdc_hbridge: {
      controls: [
        { key: "quad", label: "Chế độ 4 góc phần tư", type: "select", options: [
          { value: "I", label: "Góc phần tư I: Quay thuận, động cơ (E=+200 V, Id=+25 A)" },
          { value: "II", label: "Góc phần tư II: Quay thuận, hãm tái sinh (E=+200 V, Id=−25 A)" },
          { value: "III", label: "Góc phần tư III: Quay ngược, động cơ (E=−200 V, Id=−25 A)" },
          { value: "IV", label: "Góc phần tư IV: Quay ngược, hãm tái sinh (E=−200 V, Id=+25 A)" }
        ]},
        { key: "pwmMode", label: "Kiểu PWM", type: "select", options: [
          { value: "bipolar", label: "PWM Lưỡng cực (±U, f)" },
          { value: "unipolar", label: "PWM Đơn cực (0/+U, 2f)" }
        ]}
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "T", "2T", "3T"], 0.5);
        const cU = themeColor("--c-accent", "#2563eb");
        const cG = themeColor("--c-success", "#059669");

        const qMap = {
          I: { E: 200, Id: 25, label: "I (Thuận ĐC)" },
          II: { E: 200, Id: -25, label: "II (Thuận Hãm TS)" },
          III: { E: -200, Id: -25, label: "III (Ngược ĐC)" },
          IV: { E: -200, Id: 25, label: "IV (Ngược Hãm TS)" }
        };
        const qInfo = qMap[p.quad || "I"] || qMap.I;
        const Ud = qInfo.E + p.R * qInfo.Id;
        const dBi = 0.5 * (1 + Ud / p.U);
        const dUni = Math.abs(Ud) / p.U;
        const L = p.L_mH * 1e-3;
        const f = p.f_kHz * 1e3;
        const dIbi = ((p.U - Math.abs(Ud)) * Math.max(dBi, 1 - dBi)) / (L * f);
        const dIuni = ((p.U - Math.abs(Ud)) * dUni) / (L * 2 * f);
        const sc = (ph * 0.42) / p.U;

        const sign = Ud >= 0 ? 1 : -1;
        plotFn(ctx, x0, zy, pw, sc, 450, (t) => {
          if (p.pwmMode === "bipolar") {
            return (t * 3) % 1 < dBi ? p.U : -p.U;
          }
          return (t * 6) % 1 < dUni ? sign * p.U : 0;
        }, cU, 2.3, false, 0.14);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Ud, cG, 2, true);

        const quad = qInfo.label;

        legend(ctx, x0, 18, [
          { label: p.pwmMode === "bipolar" ? "u_d PWM Lưỡng cực (±300 V)" : "u_d PWM Đơn cực (0 / ±300 V, 2f)", color: cU },
          { label: `U_d = ${Ud.toFixed(0)} V`, color: cG }
        ]);
        return [
          { k: "Góc phần tư", v: quad },
          { k: "U_d = E + R_ư·I_d", v: `${Ud > 0 ? "+" : ""}${Ud.toFixed(0)} V` },
          { k: "d (lưỡng cực)", v: `${dBi.toFixed(3)}` },
          { k: "Nhấp nhô ΔI", v: p.pwmMode === "bipolar" ? `${dIbi.toFixed(2)} A (lưỡng cực)` : `${dIuni.toFixed(2)} A (đơn cực)` }
        ];
      }
    },

    dcdc_bidir: {
      controls: [
        { key: "Usc", label: "Điện áp siêu tụ U_SC (160–320 V)", min: 160, max: 320, step: 10, unit: " V" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 52, y0 = 32, pw = w - 74, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["160 V", "200 V*", "240 V", "280 V", "320 V"], 0.9);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const L = p.L_mH * 1e-3;
        const f = p.f_kHz * 1e3;
        const rippleAt = (u) => (u * (1 - u / p.Udc)) / (L * f);
        const curRipple = rippleAt(p.Usc);
        const IL = p.P_W / p.Usc;
        const sc = (ph * 0.8) / 6;

        plotFn(ctx, x0, zy, pw, sc, 200, (t) => rippleAt(160 + t * 160), cU, 2.6, false, 0.16);
        plotFn(ctx, x0, zy, pw, sc, 10, () => 5.0, cR, 1.6, true);

        const px = x0 + ((p.Usc - 160) / 160) * pw;
        ctx.fillStyle = cG;
        ctx.beginPath();
        ctx.arc(px, zy - curRipple * sc, 5.5, 0, Math.PI * 2);
        ctx.fill();

        legend(ctx, x0, 18, [
          { label: "ΔI_L(U_SC) — cực đại tại 200 V", color: cU },
          { label: "Giới hạn 5 A", color: cR }
        ]);
        return [
          { k: "d nạp / d xả", v: `${(p.Usc / p.Udc).toFixed(2)} / ${(1 - p.Usc / p.Udc).toFixed(2)}` },
          { k: "I_L ở 5 kW", v: `${IL.toFixed(2)} A` },
          { k: "ΔI_L (L = 1 mH)", v: `${curRipple.toFixed(2)} A` },
          { k: "I_đỉnh ước tính", v: `${(IL + curRipple / 2).toFixed(1)} A` }
        ];
      }
    },

    inv_1p_spwm: {
      controls: [
        { key: "ma", label: "Chỉ số điều chế m_a", min: 0.2, max: 1.2, step: 0.05, unit: "" },
        { key: "topology", label: "Cấu hình", type: "select", options: [
          { value: "half", label: "Nửa cầu (2 van)" },
          { value: "full", label: "Cầu 1 pha (4 van)" }
        ]}
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0", "5 ms", "10 ms", "15 ms", "20 ms"], 0.5);
        const cRef = themeColor("--wf-ref", "#94a3b8");
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");

        const Uamp = p.topology === "half" ? p.Udc / 2 : p.Udc;
        const U1 = p.topology === "half" ? (p.ma * p.Udc) / (2 * Math.SQRT2) : (p.ma * p.Udc) / Math.SQRT2;
        const sc = (ph * 0.42) / Uamp;

        // Triangle carrier & SPWM output
        const mf = 21;
        plotFn(ctx, x0, zy, pw, sc, 720, (t) => {
          const sinRef = p.ma * Math.sin(t * 2 * Math.PI);
          const triPhase = (t * mf) % 1;
          const tri = triPhase < 0.25 ? triPhase * 4 : triPhase < 0.75 ? 2 - triPhase * 4 : triPhase * 4 - 4;
          return sinRef >= tri ? Uamp : -Uamp;
        }, cU, 1.5, false, 0.1);
        plotFn(ctx, x0, zy, pw, sc, 360, (t) => Math.min(1, p.ma) * Uamp * Math.sin(t * 2 * Math.PI), cR, 2.3);
        legend(ctx, x0, 18, [
          { label: "Xung SPWM (m_f = 21)", color: cU },
          { label: `Thành phần cơ bản U₁ = ${U1.toFixed(1)} V`, color: cR }
        ]);
        return [
          { k: "Cấu hình", v: p.topology === "half" ? "Nửa cầu (±200 V)" : "Cầu 1 pha (±400 V)" },
          { k: "U₁ cơ bản", v: `${U1.toFixed(1)} V` },
          { k: "Vùng làm việc", v: p.ma <= 1 ? "Tuyến tính ✓" : "⚠ Quá điều chế (méo!)" },
          { k: "Nhóm hài chính", v: `${mf * 50} Hz (dễ lọc LC)` }
        ];
      }
    },

    inv_3p_6step: {
      controls: [
        { key: "conductionDeg", label: "Chế độ dẫn", type: "select", options: [
          { value: "180", label: "Dẫn 180° (6 bước — 12 kW)" },
          { value: "120", label: "Dẫn 120° (9 kW)" }
        ]}
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 46, y0 = 32, pw = w - 68, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0°", "90°", "180°", "270°", "360°"], 0.5);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");

        const is180 = String(p.conductionDeg) === "180";
        const sc = (ph * 0.42) / p.Udc;

        plotFn(ctx, x0, zy, pw, sc, 360, (t) => {
          const step = Math.floor(t * 6) % 6;
          if (is180) {
            const levels = [1 / 3, 2 / 3, 1 / 3, -1 / 3, -2 / 3, -1 / 3];
            return levels[step] * p.Udc;
          }
          const levels = [0.5, 0.5, 0, -0.5, -0.5, 0];
          return levels[step] * p.Udc;
        }, cU, 2.6, false, 0.16);

        if (is180) {
          plotFn(ctx, x0, zy, pw, sc, 360, (t) => {
            const step = Math.floor(t * 6) % 6;
            const line = [1, 1, 0, -1, -1, 0];
            return line[step] * p.Udc;
          }, cR, 1.8, true);
        }

        const Uf = is180 ? (Math.SQRT2 / 3) * p.Udc : (p.Udc / 2) * Math.sqrt(2 / 3);
        const Uf1 = is180 ? (Math.SQRT2 / Math.PI) * p.Udc : (4 / (Math.PI * Math.SQRT2)) * (p.Udc / 2) * Math.sin(60 * DEG);
        const P = (3 * Uf * Uf) / p.R;

        legend(ctx, x0, 18, is180
          ? [{ label: "Áp pha u_A (6 bước ±200/±400 V)", color: cU }, { label: "Áp dây u_AB (±600 V)", color: cR }]
          : [{ label: "Áp pha u_A dẫn 120° (±300 V / 0 V)", color: cU }]);
        return [
          { k: "U_f hiệu dụng", v: `${Uf.toFixed(1)} V` },
          { k: "U_f1 cơ bản", v: `${Uf1.toFixed(1)} V` },
          { k: "Tổng công suất P", v: `${(P / 1000).toFixed(1)} kW` },
          { k: "So sánh", v: is180 ? "+33,3% công suất (cần dead-time)" : "An toàn 60° nghỉ, CS thấp hơn" }
        ];
      }
    },

    vfd_uf_curve: {
      controls: [
        { key: "f_run", label: "Tần số chạy f", min: 5, max: 70, step: 1, unit: " Hz" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 50, y0 = 32, pw = w - 72, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["0 Hz", "20 Hz", "40 Hz", "50 Hz", "70 Hz"], 0.9);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const Uat = (f) => (f <= p.fdm ? Math.min(p.Udm, p.Udm * (f / p.fdm)) : p.Udm);
        const fluxAt = (f) => (f <= p.fdm ? 100 : (p.fdm / f) * 100);
        const scU = (ph * 0.8) / 420;
        const scF = (ph * 0.72) / 115;

        plotFn(ctx, x0, zy, pw, scU, 200, (t) => Uat(t * 70), cU, 2.5, false, 0.12);
        plotFn(ctx, x0, zy, pw, scF, 200, (t) => fluxAt(Math.max(1, t * 70)), cR, 2.0, true);

        const Ucur = Uat(p.f_run);
        const n0 = (60 * p.f_run) / p.p;
        const n = Math.max(0, n0 - (1500 - p.ndm));
        const flux = fluxAt(p.f_run);
        const Pcur = p.Pdm * (n / p.ndm);

        const px = x0 + (p.f_run / 70) * pw;
        ctx.fillStyle = cG;
        ctx.beginPath();
        ctx.arc(px, zy - Ucur * scU, 5.5, 0, Math.PI * 2);
        ctx.fill();

        legend(ctx, x0, 18, [
          { label: "Điện áp U(f) [V]", color: cU },
          { label: "Từ thông Φ (% định mức)", color: cR }
        ]);
        return [
          { k: "Điện áp U", v: `${Ucur.toFixed(0)} V ${p.f_run <= 10 ? "(cần bù IR!)" : ""}` },
          { k: "n₀ / n thực", v: `${n0.toFixed(0)} / ${n.toFixed(0)} vg/ph` },
          { k: "Từ thông Φ", v: `${flux.toFixed(1)}% ${flux < 99 ? "⚠ Giảm mômen!" : "✓ Đủ"}` },
          { k: "P cơ (M = const)", v: `${Pcur.toFixed(2)} kW` }
        ];
      }
    },

    solar_spwm_3p: {
      controls: [
        { key: "Udc", label: "Điện áp dàn PV (U_DC)", min: 440, max: 660, step: 10, unit: " V" },
        { key: "f_run", label: "Tần số bơm f", min: 25, max: 50, step: 1, unit: " Hz" }
      ],
      render(canvas, p) {
        const { ctx, w, h } = setupCanvas(canvas);
        const x0 = 50, y0 = 32, pw = w - 72, ph = h - 58;
        const zy = drawAxes(ctx, x0, y0, pw, ph, ["25 Hz", "31 Hz", "38 Hz", "44 Hz", "50 Hz"], 0.9);
        const cU = themeColor("--c-accent", "#2563eb");
        const cR = themeColor("--c-danger", "#dc2626");
        const cG = themeColor("--c-success", "#059669");

        const Ureq = p.Udm * (p.f_run / p.fdm);
        const Ud1max = 0.612 * p.Udc;
        const Ud1sv = 0.707 * p.Udc;
        const ma = Ureq / Ud1max;
        const Ppump = p.Pdm * Math.pow(p.f_run / p.fdm, 3);
        const sc = (ph * 0.8) / 450;

        plotFn(ctx, x0, zy, pw, sc, 100, (t) => p.Udm * ((25 + t * 25) / 50), cU, 2.5);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Ud1max, cR, 2.0, true);
        plotFn(ctx, x0, zy, pw, sc, 10, () => Ud1sv, cG, 1.8, true);

        const px = x0 + ((p.f_run - 25) / 25) * pw;
        ctx.fillStyle = ma <= 1 ? cG : cR;
        ctx.beginPath();
        ctx.arc(px, zy - Ureq * sc, 6, 0, Math.PI * 2);
        ctx.fill();

        legend(ctx, x0, 18, [
          { label: "Áp động cơ U(f)", color: cU },
          { label: `Trần SPWM: ${Ud1max.toFixed(0)} V`, color: cR },
          { label: `Trần SVPWM: ${Ud1sv.toFixed(0)} V`, color: cG }
        ]);
        return [
          { k: "U yêu cầu / m_a", v: `${Ureq.toFixed(1)} V / m_a = ${ma.toFixed(3)}` },
          { k: "Trạng thái SPWM", v: ma <= 1 ? "Tuyến tính ✓" : "⚠ Quá điều chế → dùng SVPWM" },
          { k: "f_max (SPWM / SVPWM)", v: `${Math.min(50, Ud1max / 7.6).toFixed(1)} / ${Math.min(50, Ud1sv / 7.6).toFixed(1)} Hz` },
          { k: "P bơm ∝ (f/50)³", v: `${Ppump.toFixed(2)} kW` }
        ];
      }
    }
  };

  function mount(container, config) {
    const sim = SIMS[config.mode];
    if (!sim) return;
    const state = Object.assign({}, config.params);

    container.innerHTML = `
      <div class="wf-header">
        <span class="wf-badge">⚡ Mô phỏng tương tác</span>
        <strong>${config.title || "Biểu đồ dạng sóng"}</strong>
      </div>
      <div class="wf-canvas-wrap"><canvas class="wf-canvas"></canvas></div>
      <div class="wf-readout"></div>
      <div class="wf-controls"></div>
    `;

    const canvas = container.querySelector("canvas");
    const readout = container.querySelector(".wf-readout");
    const ctrlWrap = container.querySelector(".wf-controls");

    function update() {
      const stats = sim.render(canvas, state) || [];
      readout.innerHTML = stats
        .map((s) => `<div class="wf-stat"><span>${s.k}</span><strong>${s.v}</strong></div>`)
        .join("");
    }

    sim.controls.forEach((ctrl) => {
      const wrap = document.createElement("label");
      wrap.className = "wf-ctrl";
      if (ctrl.type === "select") {
        wrap.innerHTML = `<span>${ctrl.label}</span>
          <select>${ctrl.options.map((o) => `<option value="${o.value}" ${String(state[ctrl.key]) === String(o.value) ? "selected" : ""}>${o.label}</option>`).join("")}</select>`;
        wrap.querySelector("select").addEventListener("change", (e) => {
          state[ctrl.key] = e.target.value;
          update();
        });
      } else {
        wrap.innerHTML = `<div class="wf-ctrl-top"><span>${ctrl.label}</span><strong class="wf-val">${state[ctrl.key]}${ctrl.unit || ""}</strong></div>
          <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${state[ctrl.key]}">`;
        const inp = wrap.querySelector("input");
        const valEl = wrap.querySelector(".wf-val");
        inp.addEventListener("input", () => {
          state[ctrl.key] = parseFloat(inp.value);
          valEl.textContent = `${state[ctrl.key]}${ctrl.unit || ""}`;
          update();
        });
      }
      ctrlWrap.appendChild(wrap);
    });

    // Defer initial draw until layout has non-zero width
    requestAnimationFrame(update);
    const onResize = () => update();
    window.addEventListener("resize", onResize);
    container._cleanup = () => window.removeEventListener("resize", onResize);
    container._redraw = update;
  }

  return { mount, SIMS };
})();
