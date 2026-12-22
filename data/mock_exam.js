window.DTCS_MOCK_EXAM = [
  {
    id: "de-cau-1",
    number: 1,
    session: "Đề luyện tập 75 phút",
    clo: "CLO1",
    chapter: "Chương 3 — Chỉnh lưu",
    points: 2.5,
    title: "Câu 1 — Cầu ba pha bán điều khiển (α = 90°)",
    duration: "18 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Cầu 3 pha bán điều khiển (3 SCR + 3 Diode), giải thích cơ chế tự xả không có đoạn âm khi α > 60° và so sánh với cầu 3 pha đối xứng ở α = 90°.",
    circuitId: "rect_3p_semi",
    waveform: {
      mode: "rect_3p_semi",
      title: "Mô phỏng Cầu 3 pha bán điều khiển — kéo α qua mốc 60° xem cơ chế kẹp u_d = 0!",
      params: { U2f: 220, R: 6, alphaDeg: 90 }
    },
    voiceScript: "Câu 1 đề thi thử là cầu ba pha bán điều khiển gồm 3 thyristor nhóm catot chung và 3 diode nhóm anot chung, điện áp pha 220 vôn, tải R bằng 6 ôm nối tiếp L rất lớn, góc kích 90 độ. Mấu chốt của câu a: tại sao u d không có đoạn âm? Vì khi an-pha lớn hơn 60 độ và điện áp dây đổi dấu, diode nằm cùng pha với thyristor đang dẫn sẽ tự mở ra tạo đường xả ngắn mạch qua tải, giữ u d bằng 0 thay vì bị kéo xuống âm! Sang câu b: dùng đúng công thức cầu 3 pha bán điều khiển U d bằng 1 phẩy 17 nhân U 2 pha nhân 1 cộng cos an-pha; với an-pha 90 độ ra đúng 257 phẩy 3 vôn, dòng tải 42 phẩy 88 ampe. Dòng qua mỗi thyristor trung bình chia 3 bằng 14 phẩy 29 ampe, hiệu dụng chia căn 3 bằng 24 phẩy 76 ampe, điện áp ngược cực đại căn 6 nhân 220 bằng 538 phẩy 9 vôn. Câu c: công suất tải đạt 11 phẩy 03 ki-lô-oát; trong khi đó cầu 3 pha điều khiển đối xứng ở cùng góc 90 độ lại cho U d bằng 2 phẩy 34 nhân 220 nhân cos 90 độ bằng đúng 0 vôn! Cuối cùng câu d: muốn công suất đạt 20 ki-lô-oát thì U d cần bằng căn của P nhân R bằng 346 phẩy 4 vôn, giải ra 1 cộng cos an-pha bằng 1 phẩy 346 suy ra an-pha xấp xỉ 69 phẩy 7 độ.",
    problemIntro: "Cầu ba pha bán điều khiển (3 thyristor nhóm catot chung, 3 diode nhóm anot chung), $U_{2f} = 220\\text{ V}, 50\\text{ Hz}$, tải $R = 6\\,\\Omega$ nối tiếp $L$ rất lớn, $\\alpha = 90^\\circ$.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Vẽ sơ đồ và dạng sóng $u_d$. Vì sao $u_d$ không có đoạn âm?",
        hint: "Xét thời điểm $\\alpha > 60^\\circ$ khi điện áp pha đang dẫn giảm xuống thấp hơn điện áp pha nối với diode.",
        steps: [
          {
            title: "Phân tích hoạt động và giải thích vì sao $u_d \\ge 0$",
            math: "\\alpha > 60^\\circ \\implies \\text{Diode cùng pha với SCR đang dẫn tự mở} \\implies \\text{tạo đường xả dòng tải } (u_d = 0)",
            explain: "Nhóm diode luôn nối điểm dưới tải với điện áp pha âm nhất; nhóm thyristor nối điểm trên tải với pha dương sau góc kích $\\alpha$. Khi $\\alpha > 60^\\circ$, lúc điện áp dây chuẩn bị đổi dấu âm, **diode nằm cùng nhánh pha với thyristor đang dẫn** sẽ thuận áp và tự mở ra, tạo mạch vòng xả dòng tải (giống vai trò diode $D_0$) nên $u_d = 0$ chứ không bao giờ âm!"
          }
        ],
        answer: "Khi $\\alpha > 60^\\circ$, diode cùng pha với SCR đang dẫn tự mở tạo đường xả dòng tải nên $u_d = 0$, không có đoạn âm."
      },
      {
        label: "b",
        level: "VD",
        points: 1.0,
        question: "(1,0 điểm) Tính $U_d, I_d$, dòng trung bình và hiệu dụng qua thyristor, điện áp ngược lớn nhất $U_{N,\\max}$.",
        hint: "Dùng công thức cầu 3 pha bán ĐK: $U_d = \\frac{3\\sqrt{6}}{2\\pi}U_{2f}(1+\\cos\\alpha) = 1{,}17\\,U_{2f}(1+\\cos\\alpha)$.",
        steps: [
          {
            title: "Bước 1 — Điện áp và dòng tải",
            math: "U_d = \\frac{3\\sqrt{6}}{2\\pi}U_{2f}(1 + \\cos\\alpha) = 1{,}17 \\cdot 220 \\cdot (1 + \\cos 90^\\circ) = 257{,}3\\text{ V}\\\\ I_d = \\frac{U_d}{R} = \\frac{257{,}3}{6} = 42{,}88\\text{ A}",
            explain: "Chính xác $\\frac{3\\sqrt{6}}{2\\pi}\\cdot 220 = 257{,}3\\text{ V}$ (nếu bấm $1{,}17\\cdot 220$ ra $257{,}4\\text{ V}$, đều được chấp nhận)."
          },
          {
            title: "Bước 2 — Dòng và điện áp ngược cực đại trên mỗi SCR",
            math: "I_{T,\\text{tb}} = \\frac{I_d}{3} = 14{,}29\\text{ A}, \\quad I_{T,\\text{hd}} = \\frac{I_d}{\\sqrt{3}} = 24{,}76\\text{ A}, \\quad U_{N,\\max} = \\sqrt{6}\\,U_{2f} = 538{,}9\\text{ V}",
            explain: "Mỗi SCR vẫn dẫn đủ $120^\\circ$ trong mỗi chu kỳ (bao gồm cả khoảng dẫn nối nguồn và khoảng xả cùng diode nhánh đó) nên $I_{T,\\text{tb}} = I_d/3$ và $I_{T,\\text{hd}} = I_d/\\sqrt{3}$."
          }
        ],
        answer: "$U_d = 257{,}3\\text{ V}$; $I_d = 42{,}88\\text{ A}$; $I_{T,\\text{tb}} = 14{,}29\\text{ A}$; $I_{T,\\text{hd}} = 24{,}76\\text{ A}$; $U_{N,\\max} = 538{,}9\\text{ V}$"
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Tính công suất tải $P$. So sánh $U_d$ với cầu điều khiển đối xứng ở cùng $\\alpha$.",
        hint: "Tải $L$ rất lớn nên $P = U_d I_d$. Cầu 3 pha đối xứng: $U_d = 2{,}34\\,U_{2f}\\cos\\alpha$.",
        steps: [
          {
            title: "Công suất và so sánh với cầu 3 pha 6 SCR",
            math: "P = U_d I_d = 257{,}3 \\cdot 42{,}88 = 11{,}03\\text{ kW}\\\\ U_{d,\\text{đối xứng}} = 2{,}34 \\cdot 220 \\cdot \\cos 90^\\circ = 0\\text{ V}",
            explain: "Tại $\\alpha = 90^\\circ$, cầu 3 pha điều khiển đối xứng có phần diện tích âm bằng đúng phần dương nên $U_d = 0\\text{ V}$, còn cầu bán điều khiển vẫn cho tới $257{,}3\\text{ V}$ và $11{,}03\\text{ kW}$!"
          }
        ],
        answer: "$P = 11{,}03\\text{ kW}$; cầu đối xứng ở $\\alpha = 90^\\circ$ cho $U_d = 0\\text{ V}$."
      },
      {
        label: "d",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Tìm $\\alpha$ để công suất tải đạt $20\\text{ kW}$.",
        hint: "Từ $P = U_d^2 / R \\Rightarrow U_d = \\sqrt{PR}$, sau đó giải $1 + \\cos\\alpha = U_d / 257{,}3$.",
        steps: [
          {
            title: "Giải ngược tìm góc $\\alpha$",
            math: "U_d = \\sqrt{P R} = \\sqrt{20000 \\cdot 6} = 346{,}4\\text{ V}\\\\ 1 + \\cos\\alpha = \\frac{346{,}4}{257{,}3} = 1{,}346 \\implies \\cos\\alpha = 0{,}346 \\implies \\alpha \\approx 69{,}7^\\circ",
            explain: "Muốn tăng công suất từ $11{,}03\\text{ kW}$ lên $20\\text{ kW}$, cần giảm góc kích $\\alpha$ từ $90^\\circ$ xuống $69{,}7^\\circ$."
          }
        ],
        answer: "$\\alpha \\approx 69{,}7^\\circ$"
      }
    ],
    pitfalls: [
      "Nhầm hệ số cầu 3 pha bán điều khiển là $2{,}34(1+\\cos\\alpha)$ thay vì $1{,}17(1+\\cos\\alpha)$ — sẽ làm $U_d$ gấp đôi vô lý ($> 514\\text{ V}$!)."
    ]
  },
  {
    id: "de-cau-2",
    number: 2,
    session: "Đề luyện tập 75 phút",
    clo: "CLO1",
    chapter: "Chương 5 — Điều áp AC",
    points: 2.5,
    title: "Câu 2 — Triac điều khiển lò sưởi thuần trở (α = 75° & Giải lặp tìm α)",
    duration: "18 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Đúng bài toán bạn đang xem trong NotebookLM: tính U_R, I, P, dòng mỗi nửa chu kỳ Triac, giải thích λ < 1 và kỹ thuật giải lặp phương trình siêu việt tìm α cho U_R = 150 V!",
    circuitId: "ac_1p_triac",
    waveform: {
      mode: "ac_1p_r",
      title: "Mô phỏng Triac tải thuần trở R = 30 Ω — kéo α đến 75° và 93,2° xem U_R = 150 V!",
      params: { U: 220, R: 30, alphaDeg: 75 }
    },
    voiceScript: "Câu 2 chính là câu bạn đang mở trên màn hình NotebookLM lúc nãy! Triac điều khiển lò sưởi thuần trở R bằng 30 ôm, nguồn 220 vôn 50 héc, góc kích 75 độ. Câu a vẽ dạng sóng: u R trùng với u nguồn trong hai khoảng từ 75 đến 180 độ và từ 255 đến 360 độ; còn điện áp trên triac u triac chính là phần bù còn lại khi triac khóa! Câu b đổi 75 độ ra radian bằng 1 phẩy 309 hoặc dùng tỷ số 75 chia 180, bấm công thức U R bằng 220 nhân căn của 1 trừ 75 chia 180 cộng sin 150 độ chia 2 pi, ra 179 phẩy 1 vôn, dòng tải 5 phẩy 97 ampe, công suất 1069 phẩy 5 oát. Mỗi nửa chu kỳ dẫn của triac có dòng trung bình 2 phẩy 08 ampe và hiệu dụng 4 phẩy 22 ampe. Câu c: hệ số công suất lam-đa bằng U R chia U bằng 0 phẩy 814; giải thích ăn trọn điểm là vì dòng bị cắt xén không còn hình sin nên chứa nhiều sóng hài và thành phần cơ bản trễ pha so với áp nguồn, khiến S lớn hơn P nên lam-đa nhỏ hơn 1 dù tải thuần trở! Cuối cùng câu d cực hay: phương trình 1 trừ an-pha chia pi cộng sin 2 an-pha chia 2 pi bằng 150 chia 220 tất cả bình phương bằng 0 phẩy 4649 là phương trình siêu việt không giải đại số trực tiếp được, nên ta giải lặp thử dần trên máy tính cầm tay: an-pha 92 độ cho 152 phẩy 1 vôn, 93 độ cho 150 phẩy 3 vôn, 94 độ cho 148 phẩy 5 vôn, nội suy ra an-pha xấp xỉ 93 phẩy 2 độ!",
    problemIntro: "Triac điều khiển lò sưởi thuần trở $R = 30\\,\\Omega$ từ nguồn $220\\text{ V}, 50\\text{ Hz}, \\alpha = 75^\\circ$.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Vẽ sơ đồ và dạng sóng $u_R, i, u_{\\text{triac}}$.",
        hint: "Luôn đảm bảo $u_R(\\theta) + u_{\\text{triac}}(\\theta) = u(\\theta)$ tại mọi thời điểm!",
        steps: [
          {
            title: "Mô tả 3 dạng sóng $u_R, i, u_{\\text{triac}}$",
            math: "\\begin{aligned} &\\theta \\in (\\alpha,\\,\\pi) \\cup (\\pi+\\alpha,\\,2\\pi):\\quad u_R = u,\\; i = \\frac{u}{R},\\; u_{\\text{triac}} = 0 \\\\ &\\theta \\in (0,\\,\\alpha) \\cup (\\pi,\\,\\pi+\\alpha):\\quad u_R = 0,\\; i = 0,\\; u_{\\text{triac}} = u \\end{aligned}",
            explain: "Tải thuần trở nên dòng $i$ đồng dạng với $u_R$. Khi Triac khóa, toàn bộ điện áp nguồn rơi trên Triac ($u_{\\text{triac}} = u$)."
          }
        ],
        answer: "Xem sơ đồ và dạng sóng trực quan $u_R, i, u_{\\text{triac}}$ phía trên."
      },
      {
        label: "b",
        level: "VD",
        points: 1.0,
        question: "(1,0 điểm) Tính $U_R, I, P$ và dòng trung bình, hiệu dụng ứng với mỗi nửa chu kỳ dẫn của triac.",
        hint: "Thay $\\alpha/\\pi = 75^\\circ/180^\\circ$ và $2\\alpha = 150^\\circ$ vào công thức $U_R$. Dùng $I_{\\text{tb}} = \\frac{\\sqrt{2}U(1+\\cos\\alpha)}{2\\pi R}$ và $I_{\\text{hd}} = I/\\sqrt{2}$.",
        steps: [
          {
            title: "Bước 1 — Điện áp hiệu dụng $U_R$, dòng $I$ và công suất $P$",
            math: "U_R = 220\\sqrt{1 - \\frac{75}{180} + \\frac{\\sin 150^\\circ}{2\\pi}} = 220\\sqrt{0{,}6629} = 179{,}1\\text{ V}\\\\ I = \\frac{U_R}{R} = \\frac{179{,}1}{30} = 5{,}97\\text{ A}, \\quad P = I^2 R = 5{,}97^2 \\cdot 30 = 1069{,}5\\text{ W}",
            explain: "Tính chi tiết trong căn: $1 - 0{,}4167 + 0{,}5/6{,}2832 = 1 - 0{,}4167 + 0{,}0796 = 0{,}6629$."
          },
          {
            title: "Bước 2 — Dòng trung bình và hiệu dụng mỗi nửa chu kỳ dẫn của Triac",
            math: "I_{\\text{tb}} = \\frac{\\sqrt{2}\\cdot 220\\cdot (1 + \\cos 75^\\circ)}{2\\pi \\cdot 30} = \\frac{311{,}13 \\cdot 1{,}2588}{188{,}50} = 2{,}08\\text{ A}\\\\ I_{\\text{hd}} = \\frac{I}{\\sqrt{2}} = \\frac{5{,}97}{\\sqrt{2}} = 4{,}22\\text{ A}",
            explain: "Mỗi chiều dẫn của Triac hoạt động tương đương một SCR mắc song song ngược."
          }
        ],
        answer: "$U_R = 179{,}1\\text{ V}$; $I = 5{,}97\\text{ A}$; $P = 1069{,}5\\text{ W}$; mỗi nửa chu kỳ: $I_{\\text{tb}} = 2{,}08\\text{ A}$, $I_{\\text{hd}} = 4{,}22\\text{ A}$"
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Tính hệ số công suất $\\lambda$ và giải thích.",
        hint: "Với tải thuần trở $R$, $P = U_R I$ và $S = U I \\Rightarrow \\lambda = U_R/U$. Giải thích theo 2 nguyên nhân: sóng hài + trễ pha.",
        steps: [
          {
            title: "Hệ số công suất và giải thích vật lý",
            math: "\\lambda = \\frac{P}{S} = \\frac{U_R}{U} = \\frac{179{,}1}{220} = 0{,}814 < 1",
            explain: "**Giải thích:** Dù tải là thuần trở, dòng điện qua mạch bị cắt xén ở đầu mỗi bán kỳ nên dạng sóng không còn hình sin (chứa nhiều sóng hài bậc cao) và thành phần dòng cơ bản bị trễ pha so với điện áp nguồn, làm công suất biểu kiến $S > P$ nên hệ số công suất $\\lambda < 1$."
          }
        ],
        answer: "$\\lambda = 0{,}814 < 1$ do dòng bị cắt xén sinh sóng hài và thành phần cơ bản trễ pha."
      },
      {
        label: "d",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Tìm $\\alpha$ để $U_R = 150\\text{ V}$ (chính xác đến $0{,}5^\\circ$).",
        hint: "Bình phương 2 vế đưa về $1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi} = (150/220)^2 = 0{,}4649$. Chú ý tại $\\alpha = 90^\\circ$ vế trái bằng $0{,}5 > 0{,}4649$ nên thử tăng dần $\\alpha$ trên $90^\\circ$!",
        steps: [
          {
            title: "Giải lặp (thử dần / dùng phím CALC trên máy tính Casio)",
            math: "1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi} = \\left(\\frac{150}{220}\\right)^2 = 0{,}4649\\\\ \\begin{aligned} \\alpha = 92^\\circ &\\to U_R = 152{,}1\\text{ V} \\\\ \\alpha = 93^\\circ &\\to U_R = 150{,}3\\text{ V} \\\\ \\alpha = 94^\\circ &\\to U_R = 148{,}5\\text{ V} \\end{aligned} \\implies \\alpha \\approx 93{,}2^\\circ",
            explain: "Mẹo cực nhanh lúc đi thi: thấy $U_R(\\alpha=90^\\circ) = 220/\\sqrt{2} = 155{,}6\\text{ V}$ hơi lớn hơn $150\\text{ V}$, ta thử ngay $92^\\circ, 93^\\circ, 94^\\circ$ chỉ mất 30 giây là ra chính xác $\\alpha \\approx 93{,}2^\\circ$ (chấp nhận $93^\\circ \\div 93{,}5^\\circ$)!"
          }
        ],
        answer: "$\\alpha \\approx 93{,}2^\\circ$ (chấp nhận trong khoảng $93^\\circ \\div 93{,}5^\\circ$)."
      }
    ],
    pitfalls: [
      "Bấm máy Casio quên chuyển giữa chế độ DEG và RAD trong cùng một biểu thức $1 - \\alpha/\\pi + \\sin(2\\alpha)/(2\\pi)$! An toàn nhất: giữ máy ở chế độ DEG và luôn viết $1 - \\alpha/180 + \\sin(2\\alpha)/(2\\pi)$!"
    ]
  },
  {
    id: "de-cau-3",
    number: 3,
    session: "Đề luyện tập 75 phút",
    clo: "CLO2",
    chapter: "Chương 4 — DC–DC hai chiều",
    points: 2.5,
    title: "Câu 3 — Bộ biến đổi DC–DC hai chiều cho siêu tụ 5 kW",
    duration: "19 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Thiết kế bộ biến đổi 2 góc phần tư nửa cầu (Nạp = Buck, Xả = Boost), tìm điểm xấu nhất U_SC = 200 V để chọn L, chọn IGBT/SiC 650 V và giải thích quy tắc 75% năng lượng siêu tụ.",
    circuitId: "dcdc_bidir",
    waveform: {
      mode: "dcdc_bidir",
      title: "Mô phỏng Bộ DC–DC hai chiều Siêu tụ — kéo U_SC từ 160 V → 320 V xem đỉnh ΔI_L tại 200 V!",
      params: { Udc: 400, Usc: 200, P_W: 5000, f_kHz: 20, L_mH: 1.0 }
    },
    voiceScript: "Câu 3 đề thi thử là bài thiết kế cực hay về bộ biến đổi hai chiều cho siêu tụ 5 ki-lô-oát nối với thanh cái DC 400 vôn, dải áp siêu tụ từ 160 đến 320 vôn, tần số 20 ki-lô-héc. Cấu hình chuẩn ở câu a là bộ biến đổi 2 góc phần tư dạng nửa cầu gồm 2 van có diode ngược nối thanh cái 400 vôn và cuộn cảm L ở điểm giữa đi ra siêu tụ. Khi nạp từ 400 vôn xuống siêu tụ, ta điều khiển van trên hoạt động như bộ giảm áp Buck; khi xả từ siêu tụ lên 400 vôn, ta điều khiển van dưới hoạt động như bộ tăng áp Boost! Sang câu b: hệ số điều chế khi nạp là U siêu tụ chia 400, bằng 0 phẩy 8 ở 320 vôn và 0 phẩy 4 ở 160 vôn; khi xả là 1 trừ U siêu tụ chia 400, bằng 0 phẩy 2 ở 320 vôn và 0 phẩy 6 ở 160 vôn. Sang câu c có một bẫy cực tinh tế khi chọn cuộn cảm L! Dòng trung bình lớn nhất tại biên thấp 160 vôn là 5000 chia 160 bằng 31 phẩy 25 ampe, NHƯNG độ nhấp nhô delta I L bằng U siêu tụ nhân 1 trừ U siêu tụ chia 400 tất cả chia L f lại ĐẠT CỰC ĐẠI tại chính giữa U siêu tụ bằng 200 vôn (tức d bằng 0 phẩy 5), không phải ở hai biên! Thay U bằng 200 vôn vào ta tìm ra L tối thiểu đúng tròn 1 phẩy 0 mi-li-hen-ry! Câu d: van chịu áp bus 400 vôn nên chọn cấp 600 đến 650 vôn; dòng đỉnh tại 160 vôn khoảng 31 phẩy 25 cộng 2 phẩy 5 bằng 33 phẩy 8 ampe nên chọn dòng định mức từ 50 ampe trở lên: IGBT 650 vôn hoặc MOSFET SiC 650 vôn. Cuối cùng câu e: năng lượng siêu tụ tỷ lệ bình phương điện áp nên từ 320 vôn hạ xuống nửa là 160 vôn ta đã khai thác tới 1 trừ 0 phẩy 5 bình phương bằng 75 phần trăm năng lượng! Phần dưới 160 vôn chỉ còn 25 phần trăm năng lượng nhưng dòng điện I bằng P chia U lại vọt lên cực lớn gây tốn kém thiết kế!",
    problemIntro: "Siêu tụ nối với thanh cái DC $400\\text{ V}$ qua bộ biến đổi hai chiều, công suất $P = 5\\text{ kW}, f = 20\\text{ kHz}$; dải điện áp siêu tụ $U_{\\text{SC}} = 160 \\div 320\\text{ V}$.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Chọn cấu hình (vẽ sơ đồ), giải thích chế độ nạp và chế độ xả.",
        hint: "Ghép 1 nhánh nửa cầu (2 van $Q_1, Q_2$ kèm diode ngược $D_1, D_2$) nối giữa bus $400\\text{ V}$ với cuộn cảm $L$ và siêu tụ.",
        steps: [
          {
            title: "Cấu hình bộ biến đổi 2 góc phần tư (nửa cầu hai chiều)",
            math: "\\text{Nạp (400 V }\\to\\text{ Siêu tụ): Buck (điều khiển } Q_1,\\, D_2\\text{ xả)} \\\\ \\text{Xả (Siêu tụ }\\to\\text{ 400 V): Boost (điều khiển } Q_2,\\, D_1\\text{ dẫn)}",
            explain: "Hai van $Q_1, Q_2$ (kèm diode ngược) mắc nối tiếp vào bus $400\\text{ V}$; điểm giữa nối qua cuộn cảm $L$ tới siêu tụ. Vì $U_{\\text{SC}} < 400\\text{ V}$ trong toàn dải, chiều nạp luôn là giảm áp (Buck — điều khiển $Q_1$) và chiều xả luôn là tăng áp (Boost — điều khiển $Q_2$)."
          }
        ],
        answer: "Bộ biến đổi 2 góc phần tư dạng nửa cầu: Nạp = Buck (điều khiển van trên $Q_1$); Xả = Boost (điều khiển van dưới $Q_2$)."
      },
      {
        label: "b",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Xác định hệ số điều chế $d$ ở hai biên điện áp ($160\\text{ V}$ và $320\\text{ V}$), cho cả nạp và xả.",
        hint: "Nạp (Buck): $d_{\\text{nạp}} = U_{\\text{SC}}/400$. Xả (Boost): $d_{\\text{xả}} = 1 - U_{\\text{SC}}/400$.",
        steps: [
          {
            title: "Tính $d$ ở hai biên cho cả 2 chế độ",
            math: "\\begin{aligned} \\text{Chế độ Nạp (Buck): } &d = \\frac{U_{\\text{SC}}}{400} \\implies \\begin{cases} 320\\text{ V}: & d = 0{,}8 \\\\ 160\\text{ V}: & d = 0{,}4 \\end{cases} \\\\ \\text{Chế độ Xả (Boost): } &d = 1 - \\frac{U_{\\text{SC}}}{400} \\implies \\begin{cases} 320\\text{ V}: & d = 0{,}2 \\\\ 160\\text{ V}: & d = 0{,}6 \\end{cases} \\end{aligned}",
            explain: "Chú ý ở cùng một điện áp siêu tụ, $d_{\\text{nạp}} + d_{\\text{xả}} = 1$!"
          }
        ],
        answer: "Nạp: $d = 0{,}8$ ($320\\text{ V}$) và $0{,}4$ ($160\\text{ V}$); Xả: $d = 0{,}2$ ($320\\text{ V}$) và $0{,}6$ ($160\\text{ V}$)."
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Tính dòng cuộn cảm ở $5\\text{ kW}$ tại hai biên. Chọn $L$ để $\\Delta I_L \\le 5\\text{ A}$ trong toàn dải.",
        hint: "CẨN THẬN BẪY! Tìm cực đại của biểu thức $\\Delta I_L = \\frac{U_{\\text{SC}}(1 - U_{\\text{SC}}/400)}{Lf}$ trên đoạn $[160, 320]$ — cực đại nằm tại $U_{\\text{SC}} = 200\\text{ V}$!",
        steps: [
          {
            title: "Bước 1 — Dòng cuộn cảm trung bình tại hai biên",
            math: "I_L(320\\text{ V}) = \\frac{5000}{320} = 15{,}6\\text{ A}, \\quad I_L(160\\text{ V}) = \\frac{5000}{160} = 31{,}25\\text{ A}",
            explain: "Khi điện áp siêu tụ giảm một nửa, dòng cuộn cảm phải tăng gấp đôi để giữ nguyên công suất $5\\text{ kW}$."
          },
          {
            title: "Bước 2 — Chọn $L$ theo điểm nhấp nhô lớn nhất ($U_{\\text{SC}} = 200\\text{ V}$)",
            math: "\\Delta I_L = \\frac{U_{\\text{SC}}(1 - U_{\\text{SC}}/400)}{L f} \\;\\text{ đạt cực đại khi } U_{\\text{SC}} = \\frac{400}{2} = 200\\text{ V}\\;(d=0{,}5)\\\\ L \\ge \\frac{200 \\cdot 0{,}5}{5 \\cdot 20\\cdot 10^3} = 1{,}0\\text{ mH}",
            explain: "Vì $200\\text{ V} \\in [160, 320]\\text{ V}$, nếu bạn chỉ thay hai biên $160\\text{ V}$ hay $320\\text{ V}$ ($d=0{,}4$ hoặc $0{,}8$) sẽ tính thiếu $L$!"
          }
        ],
        answer: "$I_L = 15{,}6\\text{ A}$ ($320\\text{ V}$) và $31{,}25\\text{ A}$ ($160\\text{ V}$); $L \\ge 1{,}0\\text{ mH}$."
      },
      {
        label: "d",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Xác định định mức van, chọn loại van.",
        hint: "Áp khóa trên van bằng $U_{\\text{DC}} = 400\\text{ V}$. Dòng đỉnh lớn nhất ở biên $160\\text{ V}$: $I_{\\text{đỉnh}} \\approx 31{,}25 + \\Delta I_L/2$.",
        steps: [
          {
            title: "Định mức áp – dòng và lựa chọn linh kiện ($f = 20\\text{ kHz}$)",
            math: "U_{\\text{van},\\max} = 400\\text{ V} \\xrightarrow{k_U \\approx 1{,}5\\div 1{,}6} \\text{chọn } 600 \\div 650\\text{ V}\\\\ I_{\\text{đỉnh}} \\approx 31{,}25 + 2{,}5 = 33{,}8\\text{ A} \\xrightarrow{k_I \\ge 1{,}5} \\text{chọn dòng } \\ge 50\\text{ A}",
            explain: "**Chọn van:** **IGBT $650\\text{ V} / \\ge 50\\text{ A}$** hoặc **MOSFET SiC $650\\text{ V} / \\ge 50\\text{ A}$** (có diode ngược nhanh tích hợp) vì tần số $20\\text{ kHz}$, điện áp bus $400\\text{ V}$ và dòng đỉnh $33{,}8\\text{ A}$."
          }
        ],
        answer: "Chọn **IGBT $650\\text{ V} / \\ge 50\\text{ A}$** hoặc **MOSFET SiC $650\\text{ V} / \\ge 50\\text{ A}$**."
      },
      {
        label: "e",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Vì sao thường không xả siêu tụ dưới một nửa điện áp cực đại? Tính tỷ lệ năng lượng khai thác được.",
        hint: "Công thức năng lượng tụ điện: $W = \\frac{1}{2}C U^2$. So sánh $W(160\\text{ V})$ với $W(320\\text{ V})$.",
        steps: [
          {
            title: "Tính tỷ lệ năng lượng khai thác và giải thích",
            math: "\\frac{\\Delta W}{W_{\\max}} = \\frac{\\frac{1}{2}C U_{\\max}^2 - \\frac{1}{2}C U_{\\min}^2}{\\frac{1}{2}C U_{\\max}^2} = 1 - \\left(\\frac{160}{320}\\right)^2 = 1 - 0{,}25 = 0{,}75 = 75\\%",
            explain: "Nửa dải điện áp phía trên ($160 \\div 320\\text{ V}$) đã chứa tới **$75\\%$ tổng năng lượng** của siêu tụ! Phần dưới $160\\text{ V}$ chỉ còn lại $25\\%$ năng lượng nhưng nếu tiếp tục xả ở công suất không đổi $5\\text{ kW}$, dòng $I_L = P/U_{\\text{SC}}$ sẽ tăng vọt cực lớn, khiến kích thước van, cuộn cảm và tổn hao dẫn tăng vọt không kinh tế."
          }
        ],
        answer: "Khai thác được **$75\\%$** năng lượng; phần dưới $U_{\\max}/2$ chỉ còn $25\\%$ nhưng dòng $I = P/U$ tăng quá lớn."
      }
    ],
    pitfalls: [
      "Chọn $L$ bằng cách thay biên $160\\text{ V}$ ($160\\cdot 0{,}6 = 96$) thay vì điểm cực đại $200\\text{ V}$ ($200\\cdot 0{,}5 = 100$) — sẽ thiếu mất giá trị $L$ ở giữa dải hoạt động!"
    ]
  },
  {
    id: "de-cau-4",
    number: 4,
    session: "Đề luyện tập 75 phút",
    clo: "CLO2",
    chapter: "Chương 6 — Nghịch lưu 3 pha SPWM & Bơm mặt trời",
    points: 2.5,
    title: "Câu 4 — Bơm nước năng lượng mặt trời 5,5 kW (SPWM 3 pha)",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Bài tổng hợp đỉnh cao CLO2: sơ đồ khối hệ bơm PV 600 V DC → nghịch lưu 6 IGBT SPWM, bẫy quá điều chế ở 50 Hz (m_a = 1,035 > 1), SVPWM, định mức IGBT 1200 V và quy luật bậc 3 của tải bơm khi áp pin tụt còn 480 V.",
    circuitId: "solar_pump_inv",
    waveform: {
      mode: "solar_spwm_3p",
      title: "Mô phỏng Bơm năng lượng mặt trời — kéo U_DC (480 V ↔ 600 V) và f xem vùng quá điều chế m_a > 1!",
      params: { Udc: 600, f_run: 50, Udm: 380, fdm: 50, Pdm: 5.5 }
    },
    voiceScript: "Câu 4 là câu tổng hợp cuối cùng của đề thi thử, cực kỳ sát thực tế kỹ thuật: hệ bơm nước dùng động cơ không đồng bộ 5 phẩy 5 ki-lô-oát, 380 vôn, 50 héc, hiệu suất 0 phẩy 88, cos phi 0 phẩy 85, cấp từ dàn pin mặt trời 600 vôn DC qua nghịch lưu 3 pha. Câu a đề xuất sơ đồ khối: dàn pin mặt trời, có thể qua bộ DC-DC bám điểm công suất cực đại MPPT, tới tụ DC bus, rồi qua nghịch lưu áp 3 pha 6 IGBT điều khiển SPWM cấp cho động cơ; chọn IGBT cấp 1200 vôn vì điện áp hở mạch dàn pin có thể lên tới 600 đến 750 vôn! Câu b tính dòng định mức động cơ 3 pha: đừng quên hiệu suất ê-ta và hệ số căn 3 ở mẫu số! 5500 chia căn 3 nhân 380 nhân 0 phẩy 88 nhân 0 phẩy 85 ra đúng 11 phẩy 17 ampe. Sang câu c cực hay: với SPWM tuyến tính, áp dây cơ bản bằng 0 phẩy 612 nhân m a nhân U DC. Ở 50 héc cần 380 vôn, ta tính ra m a bằng 1 phẩy 035 lớn hơn 1 — bị quá điều chế, điện áp ra sẽ méo! Muốn đạt đủ 380 vôn không méo trên bus 600 vôn, phải dùng điều chế vector không gian SVPWM hoặc bơm hài bậc 3 cho áp dây cực đại tới 0 phẩy 707 nhân 600 bằng 424 vôn! Còn ở 40 héc theo U chia f bằng hằng số, áp cần là 304 vôn cho m a bằng 0 phẩy 828 rất đẹp, và vì tải là BƠM NƯỚC nên công suất tỷ lệ LẬP PHƯƠNG tốc độ: 5 phẩy 5 nhân 40 chia 50 mũ 3 chỉ còn 2 phẩy 82 ki-lô-oát! Câu d tính định mức IGBT có quá tải 150 phần trăm: dòng đỉnh bằng căn 2 nhân 11 phẩy 17 nhân 1 phẩy 5 bằng 23 phẩy 7 ampe, nhân hệ số an toàn chọn IGBT 1200 vôn từ 40 đến 50 ampe. Cuối cùng câu e khi nắng yếu áp pin tụt còn 480 vôn: với SPWM tuyến tính m a tối đa bằng 1, áp dây tối đa là 0 phẩy 612 nhân 480 bằng 293 phẩy 8 vôn, suy ra tần số tối đa theo U chia f là 38 phẩy 7 héc và công suất bơm đạt 2 phẩy 54 ki-lô-oát (còn nếu dùng SVPWM có thể nâng lên tới 44 phẩy 7 héc)!",
    problemIntro: "Bơm nước dùng động cơ không đồng bộ $P_{\\text{đm}} = 5{,}5\\text{ kW}, U = 380\\text{ V}, f = 50\\text{ Hz}, p = 2, \\eta = 0{,}88, \\cos\\varphi = 0{,}85$, cấp từ dàn pin mặt trời $U_{\\text{DC}} = 600\\text{ V}$ qua nghịch lưu ba pha.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Đề xuất sơ đồ khối, sơ đồ động lực; chọn loại van.",
        hint: "Luồng năng lượng: Dàn PV → (DC–DC MPPT tùy chọn) → Tụ DC bus → Nghịch lưu áp 3 pha 6 IGBT (SPWM) → Động cơ bơm.",
        steps: [
          {
            title: "Cấu hình hệ thống và lý do chọn IGBT 1200 V",
            math: "\\text{Dàn PV (600 V DC)} \\to [\\text{DC–DC MPPT}] \\to C_{\\text{DC}} \\to \\text{Nghịch lưu 6 IGBT (SPWM)} \\to \\text{Động cơ KĐB 3 pha}",
            explain: "**Chọn loại van:** Dùng **IGBT cấp điện áp $1200\\text{ V}$** vì điện áp bus DC là $600\\text{ V}$ (khi hở mạch lúc trời lạnh/nắng mạnh có thể vọt lên $700 \\div 750\\text{ V}$), với hệ số an toàn $k_U \\approx 1{,}6 \\div 2$ và tần số đóng cắt $4 \\div 10\\text{ kHz}$."
          }
        ],
        answer: "Dàn PV → (DC–DC MPPT) → tụ DC → nghịch lưu cầu 3 pha **6 IGBT cấp $1200\\text{ V}$** (SPWM) → động cơ bơm."
      },
      {
        label: "b",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Tính dòng định mức động cơ $I_{\\text{đm}}$.",
        hint: "Công suất trên nhãn động cơ $5{,}5\\text{ kW}$ là **công suất cơ đầu trục**, nên phải chia cho cả $\\eta$ lẫn $\\cos\\varphi$ và $\\sqrt{3}$!",
        steps: [
          {
            title: "Tính dòng điện định mức động cơ 3 pha",
            math: "I_{\\text{đm}} = \\frac{P_{\\text{đm}}}{\\sqrt{3}\\,U\\,\\eta\\,\\cos\\varphi} = \\frac{5500}{\\sqrt{3}\\cdot 380 \\cdot 0{,}88 \\cdot 0{,}85} = 11{,}17\\text{ A}",
            explain: "Công suất điện đầu vào là $P_{\\text{điện}} = P_{\\text{đm}}/\\eta = 6250\\text{ W}$, từ đó chia cho $\\sqrt{3}U\\cos\\varphi$ được $11{,}17\\text{ A}$."
          }
        ],
        answer: "$I_{\\text{đm}} = 11{,}17\\text{ A}$"
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) SPWM: tính $m_a$ ở $50\\text{ Hz}$ và $40\\text{ Hz}$ ($U/f = \\text{const}$). Ở $50\\text{ Hz}$ có vấn đề gì? Tính công suất bơm ở $40\\text{ Hz}$.",
        hint: "SPWM 3 pha: $U_{d1} = 0{,}612\\,m_a U_{\\text{DC}}$. Chú ý tải là **bơm nước**: công suất tỷ lệ **lập phương** tốc độ ($P \\propto (f/f_{\\text{đm}})^3$)!",
        steps: [
          {
            title: "Bước 1 — Tính $m_a$ ở $50\\text{ Hz}$ và $40\\text{ Hz}$",
            math: "m_{a,50} = \\frac{U_{d1}}{0{,}612\\,U_{\\text{DC}}} = \\frac{380}{0{,}612 \\cdot 600} = 1{,}035 > 1\\\\ U_{40} = 380\\cdot\\frac{40}{50} = 304\\text{ V} \\implies m_{a,40} = \\frac{304}{0{,}612 \\cdot 600} = 0{,}828 \\le 1",
            explain: "**Vấn đề ở $50\\text{ Hz}$:** $m_{a,50} = 1{,}035 > 1$ rơi vào vùng **quá điều chế**, điện áp bị méo và phát sinh hài bậc thấp! **Giải pháp:** Dùng **điều chế vector không gian (SVPWM)** hoặc **bơm hài bậc 3** nâng giới hạn tuyến tính lên $U_{d1,\\max} = 0{,}707\\,U_{\\text{DC}} = 424\\text{ V} > 380\\text{ V}$."
          },
          {
            title: "Bước 2 — Công suất bơm ở $40\\text{ Hz}$ (luật lập phương)",
            math: "P_{40} \\approx P_{\\text{đm}}\\left(\\frac{40}{50}\\right)^3 = 5{,}5 \\cdot 0{,}512 = 2{,}82\\text{ kW}",
            explain: "Chỉ giảm tốc độ xuống $80\\%$ nhưng công suất tiêu thụ của bơm ly tâm giảm gần một nửa — đây là lý do biến tần cho bơm/quạt tiết kiệm điện cực lớn!"
          }
        ],
        answer: "$m_{a,50} = 1{,}035 > 1$ (quá điều chế → dùng SVPWM); $m_{a,40} = 0{,}828$; $P_{40} \\approx 2{,}82\\text{ kW}$."
      },
      {
        label: "d",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Xác định định mức IGBT (quá tải $150\\%$).",
        hint: "Tính biên độ dòng đỉnh lúc quá tải $150\\%$: $I_{\\text{đỉnh}} = \\sqrt{2}\\,I_{\\text{đm}}\\cdot 1{,}5$, sau đó nhân thêm hệ số an toàn $k_I \\approx 1{,}7 \\div 2$!",
        steps: [
          {
            title: "Tính dòng đỉnh quá tải và chọn IGBT",
            math: "I_{\\text{đỉnh}} = \\sqrt{2}\\cdot 11{,}17 \\cdot 1{,}5 = 23{,}7\\text{ A} \\xrightarrow{k_I \\approx 1{,}7 \\div 2} \\text{chọn } I_C \\ge 40 \\div 50\\text{ A}\\\\ U_{\\text{DC}} = 600\\text{ V} \\xrightarrow{k_U \\approx 2} \\text{chọn } U_{CES} = 1200\\text{ V}",
            explain: "Kết luận: Chọn mô-đun **6 IGBT cấp $1200\\text{ V} / 40 \\div 50\\text{ A}$**."
          }
        ],
        answer: "$I_{\\text{đỉnh}} = 23{,}7\\text{ A}$ $\\Rightarrow$ chọn **IGBT $1200\\text{ V} / 40 \\div 50\\text{ A}$**."
      },
      {
        label: "e",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Điện áp dàn pin còn $480\\text{ V}$: tần số lớn nhất khi giữ $U/f = \\text{const}$ và $m_a \\le 1$? Công suất bơm khi đó?",
        hint: "Tìm $U_{d1,\\max} = 0{,}612\\cdot 480$, rồi chia cho hằng số $U/f = 380/50 = 7{,}6\\text{ V/Hz}$ để ra $f_{\\max}$, sau đó áp luật lập phương tìm $P$.",
        steps: [
          {
            title: "Tính $f_{\\max}$ và công suất bơm khi $U_{\\text{DC}} = 480\\text{ V}$",
            math: "U_{d1,\\max} = 0{,}612 \\cdot 480 = 293{,}8\\text{ V}\\\\ f_{\\max} = \\frac{U_{d1,\\max}}{380/50} = \\frac{293{,}8}{7{,}6} = 38{,}7\\text{ Hz}\\\\ P \\approx 5{,}5\\left(\\frac{38{,}7}{50}\\right)^3 = 2{,}54\\text{ kW}",
            explain: "**Mở rộng ăn điểm tuyệt đối:** Nếu dùng điều chế vector không gian (SVPWM, $0{,}707\\,U_{\\text{DC}} = 339{,}4\\text{ V}$), tần số lớn nhất có thể nâng lên tới $f_{\\max} = 339{,}4 / 7{,}6 \\approx 44{,}7\\text{ Hz}$!"
          }
        ],
        answer: "$f_{\\max} = 38{,}7\\text{ Hz}$, $P \\approx 2{,}54\\text{ kW}$ (nếu dùng SVPWM: $f_{\\max} \\approx 44{,}7\\text{ Hz}$)."
      }
    ],
    pitfalls: [
      "Quên nhân $\\sqrt{2}$ khi tính dòng đỉnh $I_{\\text{đỉnh}} = \\sqrt{2}\\,I_{\\text{đm}}\\cdot 1{,}5$ (dòng $11{,}17\\text{ A}$ là dòng **hiệu dụng**!).",
      "Quên chia cho hiệu suất $\\eta = 0{,}88$ khi tính dòng định mức động cơ ở câu b.",
      "Dùng tỷ lệ bậc nhất $(40/50)$ thay vì lập phương $(40/50)^3$ cho công suất bơm nước!"
    ]
  }
];
