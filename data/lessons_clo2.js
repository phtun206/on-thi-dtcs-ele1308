window.DTCS_LESSONS_CLO2 = [
  {
    id: "bai-9",
    number: 9,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 2",
    title: "Chọn linh kiện bán dẫn công suất & Tính tản nhiệt",
    duration: "25 phút",
    levels: ["CB", "VD"],
    summary: "Tư duy chọn van chuẩn CLO2 (TRIAC, MOSFET, IGBT, SCR), tính tổn hao dẫn ở 110°C + tổn hao đóng cắt và xác định nhiệt trở tản nhiệt R_th,sa.",
    circuitId: "thermal_mosfet",
    waveform: {
      mode: "thermal_loss",
      title: "Mô phỏng trực quan tổn hao dẫn/đóng cắt & nhiệt độ mối nối T_j theo tần số f",
      params: { Ihd: 25, Rds25_mOhm: 8, kTemp: 1.8, Esw_mJ: 0.15, f_kHz: 20, Rth_sa: 4.0 }
    },
    voiceScript: "Chào mừng sang Buổi 2 trọng tâm CLO2! Bài 9 là nền tảng giúp bạn không bao giờ mất điểm phần chọn van và tính nhiệt. Ở câu a, hãy nhớ 4 vùng vàng chọn linh kiện: đèn sợi đốt 220 vôn 50 héc dùng TRIAC vì 1 con dẫn cả hai chiều và rất rẻ; nguồn xung 48 vôn 100 ki-lô-héc dùng MOSFET vì áp thấp tần số cực cao; biến tần 15 ki-lô-oát 400 vôn 8 ki-lô-héc dùng IGBT là vua tầm trung áp và công suất lớn; chỉnh lưu 1 mê-ga-oát tần số lưới dùng SCR vì chỉ SCR chịu nổi dòng áp khổng lồ; còn bếp từ 2 ki-lô-oát 25 ki-lô-héc dùng IGBT hoặc MOSFET 600 vôn. Sang câu b, bẫy hay quên nhất là R DS on bằng 8 mi-li-ôm mới chỉ ở 25 độ C! Ở 110 độ C phải nhân 1 phẩy 8 lên thành 14 phẩy 4 mi-li-ôm, suy ra tổn hao dẫn 9 oát, tổn hao chuyển mạch 3 oát, tổng tổn hao 12 oát. Từ đó tổng nhiệt trở cho phép là 110 trừ 45 chia 12 bằng 5 phẩy 42 K trên oát, trừ đi R j c 0 phẩy 4 và R c s 0 phẩy 5 còn lại nhiệt trở tản nhiệt tối đa 4 phẩy 52 K trên oát. Câu c chọn SCR cho bộ điều áp 220 vôn dòng tải 15 ampe: điện áp đỉnh 311 vôn nhân hệ số an toàn 2 ra 622 vôn nên chọn cấp 800 vôn; mỗi SCR gánh 15 chia căn 2 bằng 10 phẩy 6 ampe hiệu dụng, nhân hệ số an toàn 2 chọn từ 20 ampe trở lên!",
    problemIntro: "Nắm chắc quy trình chọn linh kiện theo áp – dòng – tần số và tính toán nhiệt cho bài thi thiết kế CLO2.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Ghép mỗi ứng dụng với van phù hợp (SCR, TRIAC, MOSFET, IGBT) và nêu lý do: (1) điều chỉnh độ sáng đèn sợi đốt $220\\text{ V}, 500\\text{ W}$; (2) nguồn xung $48\\text{ V}, 300\\text{ W}, 100\\text{ kHz}$; (3) biến tần $15\\text{ kW}, 400\\text{ V}, 8\\text{ kHz}$; (4) chỉnh lưu có điều khiển $1\\text{ MW}$ cho động cơ DC cán thép; (5) bếp từ $2\\text{ kW}, 25\\text{ kHz}$.",
        hint: "Xét 3 tiêu chí theo thứ tự: **Tần số đóng cắt** (50 Hz vs vài kHz vs ≥ 50 kHz) → **Điện áp & Công suất** → **Dẫn 1 chiều hay 2 chiều**.",
        steps: [
          {
            title: "Phân loại chuẩn 5 ứng dụng (nhớ viết rõ “Chọn ... vì ...”)",
            math: "\\begin{aligned} (1)\\;&\\text{Đèn sợi đốt } 220\\text{ V}, 500\\text{ W} \\to \\mathbf{TRIAC} \\\\ (2)\\;&\\text{Nguồn xung } 48\\text{ V}, 300\\text{ W}, 100\\text{ kHz} \\to \\mathbf{MOSFET} \\\\ (3)\\;&\\text{Biến tần } 15\\text{ kW}, 400\\text{ V}, 8\\text{ kHz} \\to \\mathbf{IGBT} \\\\ (4)\\;&\\text{Chỉnh lưu } 1\\text{ MW động cơ DC cán thép} \\to \\mathbf{SCR} \\\\ (5)\\;&\\text{Bếp từ } 2\\text{ kW}, 25\\text{ kHz} \\to \\mathbf{IGBT}\\text{ (hoặc MOSFET 600 V)} \\end{aligned}",
            explain: "(1) **TRIAC**: điện áp AC 50 Hz, chuyển mạch tự nhiên, một linh kiện dẫn cả hai chiều, rẻ. (2) **MOSFET**: áp thấp (48 V), tần số rất cao (100 kHz), tổn hao đóng cắt rất nhỏ. (3) **IGBT**: dải $400 \\div 1200\\text{ V}$, dòng lớn, tần số $2 \\div 20\\text{ kHz}$. (4) **SCR**: công suất cực lớn (MW), tần số lưới 50 Hz, chuyển mạch tự nhiên. (5) **IGBT (hoặc MOSFET 600 V)**: tần số $25\\text{ kHz}$, bus DC sau chỉnh lưu khoảng $311\\text{ V}$."
          }
        ],
        answer: "(1) TRIAC; (2) MOSFET; (3) IGBT; (4) SCR; (5) IGBT (hoặc MOSFET 600 V)"
      },
      {
        label: "b",
        level: "VD",
        question: "MOSFET có dòng hiệu dụng $25\\text{ A}$, $R_{DS(\\text{on})} = 8\\text{ m}\\Omega$ ở $25^\\circ\\text{C}$, tăng $1{,}8$ lần ở $110^\\circ\\text{C}$; $E_{\\text{sw}} = 0{,}15\\text{ mJ/chu kỳ}$, $f = 20\\text{ kHz}$; $R_{\\text{th},jc} = 0{,}4\\text{ K/W}$, $R_{\\text{th},cs} = 0{,}5\\text{ K/W}$, $T_a = 45^\\circ\\text{C}$. Tính tổn hao và nhiệt trở tối đa của tản nhiệt để $T_j \\le 110^\\circ\\text{C}$.",
        hint: "Tính $R_{DS(\\text{on})}$ ở $110^\\circ\\text{C}$ trước! Sau đó $P = P_{\\text{dẫn}} + P_{\\text{sw}}$, rồi dùng mạch nhiệt $T_j = T_a + P(R_{\\text{th},jc} + R_{\\text{th},cs} + R_{\\text{th},sa})$.",
        steps: [
          {
            title: "Bước 1 — Tính tổn hao dẫn và tổn hao chuyển mạch",
            math: "R_{DS(\\text{on})}(110^\\circ\\text{C}) = 1{,}8 \\cdot 8 = 14{,}4\\text{ m}\\Omega = 0{,}0144\\,\\Omega\\\\ P_{\\text{dẫn}} = I_{\\text{hd}}^2\\,R_{DS(\\text{on})} = 25^2 \\cdot 0{,}0144 = 9{,}0\\text{ W}\\\\ P_{\\text{sw}} = E_{\\text{sw}}\\cdot f = (0{,}15\\cdot 10^{-3}) \\cdot (20\\cdot 10^3) = 3{,}0\\text{ W}\\\\ P = P_{\\text{dẫn}} + P_{\\text{sw}} = 9{,}0 + 3{,}0 = 12{,}0\\text{ W}",
            explain: "Khi đổi đơn vị, $1\\text{ mJ} = 10^{-3}\\text{ J}$ và $1\\text{ kHz} = 10^3\\text{ Hz}$ triệt tiêu $10^{-3}\\cdot 10^3 = 1$, rất gọn!"
          },
          {
            title: "Bước 2 — Tính nhiệt trở tối đa của bộ tản nhiệt $R_{\\text{th},sa}$",
            math: "R_{\\text{th},ja} \\le \\frac{T_{j,\\max} - T_a}{P} = \\frac{110 - 45}{12} = 5{,}42\\text{ K/W}\\\\ R_{\\text{th},sa} \\le R_{\\text{th},ja} - (R_{\\text{th},jc} + R_{\\text{th},cs}) = 5{,}42 - (0{,}4 + 0{,}5) = 4{,}52\\text{ K/W}",
            explain: "Nhiệt trở tản nhiệt $R_{\\text{th},sa}$ càng **nhỏ** thì tản nhiệt càng to/tốt, giúp giữ $T_j \\le 110^\\circ\\text{C}$."
          }
        ],
        answer: "$P_{\\text{dẫn}} = 9{,}0\\text{ W}$; $P_{\\text{sw}} = 3{,}0\\text{ W}$; $P = 12\\text{ W}$; $R_{\\text{th},sa} \\le 4{,}52\\text{ K/W}$"
      },
      {
        label: "c",
        level: "VD",
        question: "Chọn thyristor cho bộ điều áp xoay chiều $220\\text{ V}$, dòng tải hiệu dụng $15\\text{ A}$ (hai SCR song song ngược).",
        hint: "Điện áp đỉnh lưới $\\sqrt{2}\\cdot 220 = 311\\text{ V}$. Mỗi SCR gánh nửa chu kỳ nên $I_{T,\\text{hd}} = I / \\sqrt{2}$. Nhân thêm hệ số an toàn $k_U = 2, k_I = 2$!",
        steps: [
          {
            title: "Tính định mức áp – dòng và chọn cấp tiêu chuẩn",
            math: "U_{DRM}, U_{RRM} \\ge k_U\\sqrt{2}\\,U = 2 \\cdot 311 = 622\\text{ V} \\implies \\text{chọn cấp } 800\\text{ V}\\\\ I_{T,\\text{hd}} = \\frac{15}{\\sqrt{2}} = 10{,}6\\text{ A} \\implies k_I = 2:\\; I_{\\text{đm}} \\ge 21{,}2\\text{ A} \\;(\\text{hoặc } \\ge 20\\text{ A})",
            explain: "**Kết luận chọn van:** Chọn 2 SCR định mức **$800\\text{ V} / 20\\text{ A}$ hiệu dụng** (hoặc $25\\text{ A}$), hoặc thay bằng **1 TRIAC $800\\text{ V} / 25\\text{ A}$** vì hệ số an toàn $k_U \\approx 2{,}5$ và $k_I \\approx 1{,}9 \\div 2$."
          }
        ],
        answer: "Chọn 2 SCR $800\\text{ V} / 20\\text{ A}$ hiệu dụng (hoặc 1 TRIAC $25\\text{ A} / 800\\text{ V}$)."
      }
    ],
    pitfalls: [
      "Quên nhân hệ số tăng nhiệt độ $1{,}8$ cho $R_{DS(\\text{on})}$ ở $110^\\circ\\text{C}$ (tính nhầm $P_{\\text{dẫn}} = 5\\text{ W}$ thay vì $9\\text{ W}$!).",
      "Ghi nhầm dấu bất đẳng thức $R_{\\text{th},sa} \\ge 4{,}52\\text{ K/W}$ — phải là **$\\le$** vì nhiệt trở càng nhỏ thì truyền nhiệt càng tốt!"
    ]
  },
  {
    id: "bai-10",
    number: 10,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 4",
    title: "Băm nối tiếp (Buck) tải R–L: Chọn L hay tăng tần số f?",
    duration: "25 phút",
    levels: ["CB", "VD", "NC"],
    summary: "So sánh công thức dòng chính xác (hàm mũ e^{-t/τ}) với công thức nhấp nhô gần đúng tuyến tính và phân tích bài toán kỹ thuật tăng L vs tăng f.",
    circuitId: "dcdc_buck",
    waveform: {
      mode: "dcdc_buck",
      title: "Mô phỏng Băm nối tiếp (Buck) — so sánh đường mũ chính xác & chỉnh L, f, d!",
      params: { U: 100, R: 5, L_mH: 5, f_kHz: 1, d: 0.5 }
    },
    voiceScript: "Bài 10 là bài kinh điển về bộ băm nối tiếp giảm áp Buck cấp cho tải R L. Với nguồn 100 vôn, R bằng 5 ôm, L bằng 5 mi-li-hen-ry, tần số 1 ki-lô-héc và hệ số điều chế d bằng 0 phẩy 5: điện áp trung bình U d bằng d nhân U bằng 50 vôn và dòng trung bình I d bằng 10 ampe. Ở câu b, hãy để ý hằng số thời gian tô bằng L chia R bằng 1 mi-li-giây, bằng đúng chu kỳ T luôn! Khi thay vào công thức hàm mũ chính xác, dòng đỉnh I max bằng 12 phẩy 45 ampe, dòng đáy I min bằng 7 phẩy 55 ampe, cho độ nhấp nhô thực delta I bằng 4 phẩy 90 ampe. Còn công thức gần đúng U nhân d nhân 1 trừ d chia L f cho ra 5 phẩy 0 ampe — chỉ sai có 2 phần trăm vì ở d bằng 0 phẩy 5 sai số hai nhánh tăng giảm bù trừ nhau! Sang câu c, muốn giảm độ nhấp nhô xuống tối đa 1 ampe, ta cần tăng tích L nhân f lên 5 lần: hoặc giữ f bằng 1 ki-lô-héc rồi tăng L lên 25 mi-li-hen-ry — cuộn cảm sẽ rất to, nặng, tốn đồng nhưng van rẻ; hoặc giữ L bằng 5 mi-li-hen-ry rồi tăng tần số f lên 5 ki-lô-héc — cuộn cảm giữ nhỏ gọn nhưng tổn hao chuyển mạch tăng gấp 5 lần, đòi hỏi van nhanh và tản nhiệt tốt hơn!",
    problemIntro: "Bộ băm nối tiếp (Buck), tải $R = 5\\,\\Omega, L = 5\\text{ mH}, U = 100\\text{ V}, f = 1\\text{ kHz}, d = 0{,}5$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Vẽ sơ đồ, dạng sóng; tính $I_d$.",
        hint: "Trong khoảng $t_{\\text{on}} = dT$, van dẫn ($u_d = U$); trong khoảng $t_{\\text{off}}$, van khóa và diode xả $D_0$ dẫn ($u_d = 0$).",
        steps: [
          {
            title: "Điện áp và dòng tải trung bình",
            math: "U_d = d\\,U = 0{,}5 \\cdot 100 = 50\\text{ V}, \\quad I_d = \\frac{U_d}{R} = \\frac{50}{5} = 10\\text{ A}",
            explain: "Vì trị trung bình điện áp trên cuộn cảm trong chế độ xác lập bằng $0$, toàn bộ $U_d$ đặt lên $R$ tạo dòng trung bình $I_d = U_d / R$."
          }
        ],
        answer: "$U_d = 50\\text{ V}$; $I_d = 10\\text{ A}$"
      },
      {
        label: "b",
        level: "VD",
        question: "Tính $I_{\\max}, I_{\\min}$ bằng công thức chính xác; so sánh $\\Delta I$ với công thức gần đúng.",
        hint: "Tính $\\tau = L/R$, $T = 1/f$, $t_{\\text{on}} = dT$, sau đó thay vào công thức hàm mũ ($E = 0$).",
        steps: [
          {
            title: "Bước 1 — Tính hằng số thời gian và chu kỳ",
            math: "\\tau = \\frac{L}{R} = \\frac{5\\cdot 10^{-3}}{5} = 1\\text{ ms}, \\quad T = \\frac{1}{f} = 1\\text{ ms} = \\tau, \\quad t_{\\text{on}} = dT = 0{,}5\\text{ ms}",
            explain: "Tỷ số $t_{\\text{on}}/\\tau = 0{,}5$ và $T/\\tau = 1$."
          },
          {
            title: "Bước 2 — Công thức chính xác (hàm mũ)",
            math: "I_{\\max} = \\frac{U}{R}\\cdot\\frac{1 - e^{-0{,}5}}{1 - e^{-1}} = 20\\cdot\\frac{0{,}3935}{0{,}6321} = 12{,}45\\text{ A}\\\\ I_{\\min} = \\frac{U}{R}\\cdot\\frac{e^{0{,}5} - 1}{e^{1} - 1} = 20\\cdot\\frac{0{,}6487}{1{,}7183} = 7{,}55\\text{ A}",
            explain: "Kiểm tra đối xứng cực đẹp với $d = 0{,}5$: $(12{,}45 + 7{,}55)/2 = 10{,}0\\text{ A} = I_d$!"
          },
          {
            title: "Bước 3 — So sánh $\\Delta I$ chính xác và gần đúng",
            math: "\\Delta I_{\\text{chính xác}} = I_{\\max} - I_{\\min} = 12{,}45 - 7{,}55 = 4{,}90\\text{ A}\\\\ \\Delta I_{\\text{gần đúng}} = \\frac{U d(1-d)}{Lf} = \\frac{100 \\cdot 0{,}5 \\cdot 0{,}5}{5\\cdot 10^{-3}\\cdot 10^3} = 5{,}0\\text{ A} \\quad (\\text{sai số } +2\\%)",
            explain: "Tại $d = 0{,}5$, độ cong hàm mũ của nhánh tăng và nhánh giảm đối xứng nên sai số bù nhau (chỉ lệch $2\\%$); nếu $d \\ne 0{,}5$ hoặc $T > \\tau$ thì sai số công thức gần đúng sẽ tăng lên."
          }
        ],
        answer: "$I_{\\max} = 12{,}45\\text{ A}$; $I_{\\min} = 7{,}55\\text{ A}$; $\\Delta I = 4{,}90\\text{ A}$ (gần đúng $5{,}0\\text{ A}$, sai $2\\%$)"
      },
      {
        label: "c",
        level: "NC",
        question: "Yêu cầu $\\Delta I \\le 1\\text{ A}$. Phương án 1: giữ $f$, tăng $L$; phương án 2: giữ $L$, tăng $f$. Tính và so sánh.",
        hint: "Từ $\\Delta I = \\frac{Ud(1-d)}{Lf} \\le 1\\text{ A}$, rút ra $L$ (PA1) và $f$ (PA2) rồi so sánh ưu/nhược điểm kích thước, tổn hao đồng vs tổn hao chuyển mạch.",
        steps: [
          {
            title: "Bước 1 — Tính thông số hai phương án",
            math: "\\text{PA1 (giữ } f=1\\text{ kHz): } L \\ge \\frac{U d(1-d)}{f\\Delta I} = \\frac{100\\cdot 0{,}25}{1000\\cdot 1} = 25\\text{ mH}\\\\ \\text{PA2 (giữ } L=5\\text{ mH): } f \\ge \\frac{U d(1-d)}{L\\Delta I} = \\frac{25}{5\\cdot 10^{-3}\\cdot 1} = 5\\text{ kHz}",
            explain: "Kiểm tra lại bằng công thức chính xác ở $f = 5\\text{ kHz}$ ($T/\\tau = 0{,}2$): $I_{\\max} = 10{,}50\\text{ A}, I_{\\min} = 9{,}50\\text{ A} \\Rightarrow \\Delta I = 1{,}00\\text{ A}$, khớp hoàn toàn!"
          },
          {
            title: "Bước 2 — So sánh kỹ thuật (đánh đổi thiết kế)",
            math: "\\text{PA1: tăng } L\\text{ gấp 5} \\quad \\text{vs} \\quad \\text{PA2: tăng } f\\text{ gấp 5}",
            explain: "**Phương án 1 ($L = 25\\text{ mH}$):** Cuộn cảm rất to, nặng, đắt tiền, tổn hao đồng lớn và đáp ứng động chậm; bù lại van đóng cắt tần số thấp nên tổn hao chuyển mạch nhỏ và rẻ. **Phương án 2 ($f = 5\\text{ kHz}$):** Giữ cuộn cảm gọn nhẹ, đáp ứng nhanh, nhưng tổn hao đóng cắt $P_{\\text{sw}} = E_{\\text{sw}} f$ tăng gấp **5 lần**, đòi hỏi van đóng cắt nhanh (MOSFET/IGBT) và tản nhiệt tốt hơn."
          }
        ],
        answer: "PA1: $L \\ge 25\\text{ mH}$ (to, nặng, ít tổn hao đóng cắt); PA2: $f \\ge 5\\text{ kHz}$ (nhỏ gọn, tổn hao đóng cắt tăng 5 lần)."
      }
    ],
    pitfalls: [
      "Nhầm dấu mũ trong $I_{\\max}$ (mũ âm $1 - e^{-t_{\\text{on}}/\\tau}$ chia $1 - e^{-T/\\tau}$) và $I_{\\min}$ (mũ dương $e^{t_{\\text{on}}/\\tau} - 1$ chia $e^{T/\\tau} - 1$)."
    ]
  },
  {
    id: "bai-11",
    number: 11,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 4",
    title: "Bộ tăng áp (Boost): Biên dòng liên tục (CCM/DCM) & Thiết kế tụ",
    duration: "20 phút",
    levels: ["CB", "VD"],
    summary: "Tính d, ΔI_L, công suất tải tối thiểu để giữ dòng cuộn cảm liên tục (CCM), hậu quả khi non tải và chọn van + tụ lọc ở 600 W.",
    circuitId: "dcdc_boost",
    waveform: {
      mode: "dcdc_boost",
      title: "Mô phỏng Băm tăng áp (Boost) — thử giảm công suất P xuống dưới 138 W để thấy dòng chạm 0!",
      params: { Un: 48, Ur: 120, f_kHz: 50, L_uH: 100, P_W: 600 }
    },
    voiceScript: "Bài 11 là bộ tăng áp Boost từ 48 vôn lên 120 vôn ở tần số cao 50 ki-lô-héc với cuộn cảm 100 micro-hen-ry. Bước một rất nhanh: d bằng 1 trừ U nguồn chia U ra bằng 1 trừ 48 chia 120 bằng 0 phẩy 6. Độ nhấp nhô dòng cuộn cảm delta I L bằng U nguồn nhân d chia L f, thay số ra đúng 5 phẩy 76 ampe — lưu ý delta I L không phụ thuộc vào công suất tải! Câu b cực kỳ trọng tâm: khi giảm tải, đường trung bình I L hạ dần xuống cho tới lúc đáy sóng chạm 0, đó chính là biên dòng liên tục I L biên bằng delta I L chia 2 bằng 2 phẩy 88 ampe! Từ đó tính dòng tải tối thiểu bằng 1 trừ d nhân I L bằng 1 phẩy 152 ampe, tương ứng công suất tối thiểu 138 oát. Nếu tải nhỏ hơn 138 oát mà mạch giữ nguyên d bằng 0 phẩy 6, dòng sẽ gián đoạn và điện áp ra vọt lên vượt quá 120 vôn, thậm chí hỏng tụ nếu hở tải — nên bộ Boost luôn phải có vòng hồi tiếp giảm d! Ở câu c tại 600 oát: nhớ kỹ dòng cuộn cảm I L lấy theo công suất chia áp đầu vào 48 vôn bằng 12 phẩy 5 ampe, dòng đỉnh cộng thêm nửa nhấp nhô ra 15 phẩy 38 ampe; van và diode đều chịu áp đầu ra 120 vôn nên chọn cấp 200 vôn; tụ lọc C lớn hơn hoặc bằng I R nhân d chia f delta U ra 50 micro-fara, chọn 68 đến 100 micro-fara 200 vôn.",
    problemIntro: "Bộ tăng áp (Boost) nâng điện áp từ $U_N = 48\\text{ V}$ lên $U_R = 120\\text{ V}$, tần số $f = 50\\text{ kHz}$, điện cảm $L = 100\\,\\mu\\text{H}$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Tính hệ số điều chế $d$ và độ nhấp nhô dòng cuộn cảm $\\Delta I_L$.",
        hint: "Từ $U_R = \\frac{U_N}{1-d}$ rút ra $d$, rồi dùng $\\Delta I_L = \\frac{U_N d}{L f}$.",
        steps: [
          {
            title: "Tính $d$ và $\\Delta I_L$",
            math: "d = 1 - \\frac{U_N}{U_R} = 1 - \\frac{48}{120} = 0{,}6\\\\ \\Delta I_L = \\frac{U_N\\,d}{L\\,f} = \\frac{48 \\cdot 0{,}6}{(100\\cdot 10^{-6})\\cdot (50\\cdot 10^3)} = \\frac{28{,}8}{5} = 5{,}76\\text{ A}",
            explain: "Trong $t_{\\text{on}}$, van đóng ngắn mạch đầu sau cuộn cảm xuống mass nên toàn bộ $U_N$ đặt lên $L$ làm dòng tăng tuyến tính một lượng $\\Delta I_L = U_N d / (Lf)$."
          }
        ],
        answer: "$d = 0{,}6$; $\\Delta I_L = 5{,}76\\text{ A}$"
      },
      {
        label: "b",
        level: "VD",
        question: "Xác định công suất tải nhỏ nhất $P_{\\min}$ để dòng cuộn cảm còn liên tục. Tải nhỏ hơn mà giữ nguyên $d$ thì sao?",
        hint: "Tại biên liên tục (BCM): $I_L = \\Delta I_L / 2$. Bảo toàn công suất $U_N I_L = U_R I_R \\Rightarrow I_R = (1-d) I_L$.",
        steps: [
          {
            title: "Bước 1 — Tìm $I_{L,\\text{biên}}$, $I_{R,\\min}$, $P_{\\min}$ và $R_{\\max}$",
            math: "I_{L,\\text{biên}} = \\frac{\\Delta I_L}{2} = \\frac{5{,}76}{2} = 2{,}88\\text{ A}\\\\ I_{R,\\min} = (1-d)I_{L,\\text{biên}} = 0{,}4 \\cdot 2{,}88 = 1{,}152\\text{ A}\\\\ P_{\\min} = U_R\\,I_{R,\\min} = 120 \\cdot 1{,}152 = 138\\text{ W} \\quad \\left(R_{\\max} = \\frac{120}{1{,}152} = 104\\,\\Omega\\right)",
            explain: "Kiểm tra chéo siêu nhanh: $P_{\\min} = U_N \\cdot I_{L,\\text{biên}} = 48 \\cdot 2{,}88 = 138{,}24\\text{ W}$ — khớp tuyệt đối!"
          },
          {
            title: "Bước 2 — Điều gì xảy ra khi $P < P_{\\min}$ mà giữ nguyên $d$?",
            math: "P < 138\\text{ W} \\implies \\text{dòng gián đoạn (DCM)} \\implies U_R > 120\\text{ V}\\text{ (vọt rất cao khi gần không tải!)}",
            explain: "Khi dòng cuộn cảm bị gián đoạn, công thức $U_R = U_N/(1-d)$ không còn đúng nữa; năng lượng cuộn cảm nạp vào tụ mỗi chu kỳ lớn hơn năng lượng tải tiêu thụ nên $U_R$ tăng vọt. Vì vậy bắt buộc phải có **mạch vòng phản hồi điện áp** để giảm $d$ khi tải nhẹ."
          }
        ],
        answer: "$P_{\\min} = 138\\text{ W}$ ($R_{\\max} = 104\\,\\Omega$); tải nhẹ hơn mà giữ $d$ sẽ vào DCM làm $U_R$ tăng vọt vượt $120\\text{ V}$."
      },
      {
        label: "c",
        level: "VD",
        question: "Ở $600\\text{ W}$: tính dòng cuộn cảm trung bình $I_L$, dòng đỉnh $I_{\\text{đỉnh}}$, dòng qua van và diode; chọn điện áp van; tính tụ để $\\Delta U \\le 1\\% U_R$.",
        hint: "Bộ Boost lý tưởng: $I_L = P/U_N$, $I_R = P/U_R$, $I_{Q,\\text{tb}} = d I_L$, $I_{D,\\text{tb}} = (1-d)I_L = I_R$. Áp trên van & diode khi khóa bằng $U_R = 120\\text{ V}$!",
        steps: [
          {
            title: "Bước 1 — Các giá trị dòng điện ở $P = 600\\text{ W}$",
            math: "I_L = \\frac{P}{U_N} = \\frac{600}{48} = 12{,}5\\text{ A}, \\quad I_{\\text{đỉnh}} = I_L + \\frac{\\Delta I_L}{2} = 12{,}5 + 2{,}88 = 15{,}38\\text{ A}\\\\ I_{Q,\\text{tb}} = d\\,I_L = 0{,}6 \\cdot 12{,}5 = 7{,}5\\text{ A}, \\quad I_{D,\\text{tb}} = I_R = \\frac{600}{120} = 5{,}0\\text{ A}",
            explain: "Kiểm tra nhanh: $I_{Q,\\text{tb}} + I_{D,\\text{tb}} = 7{,}5 + 5{,}0 = 12{,}5\\text{ A} = I_L$!"
          },
          {
            title: "Bước 2 — Chọn điện áp van và tính tụ lọc ra $C$",
            math: "U_{\\text{van},\\max} = U_R = 120\\text{ V} \\xrightarrow{k_U \\approx 1{,}7} \\text{chọn MOSFET & Diode cấp } 200\\text{ V}\\\\ \\Delta U \\le 1\\%\\,U_R = 1{,}2\\text{ V} \\implies C \\ge \\frac{I_R\\,d}{f\\,\\Delta U} = \\frac{5 \\cdot 0{,}6}{50\\cdot 10^3 \\cdot 1{,}2} = 50\\,\\mu\\text{F} \\implies \\text{chọn } 68 \\div 100\\,\\mu\\text{F}/200\\text{ V}",
            explain: "Với $f = 50\\text{ kHz}$ và cấp $200\\text{ V}$, chọn MOSFET $200\\text{ V}$ và diode phục hồi nhanh/Schottky $200\\text{ V}$."
          }
        ],
        answer: "$I_L = 12{,}5\\text{ A}$; $I_{\\text{đỉnh}} = 15{,}38\\text{ A}$; $I_{Q,\\text{tb}} = 7{,}5\\text{ A}$; $I_{D,\\text{tb}} = 5\\text{ A}$; van $200\\text{ V}$; $C \\ge 50\\,\\mu\\text{F}$ (chọn $68 \\div 100\\,\\mu\\text{F}/200\\text{ V}$)"
      }
    ],
    pitfalls: [
      "Lấy nhầm $I_L = P/U_R = 5\\text{ A}$ thay vì $P/U_N = 12{,}5\\text{ A}$! Cuộn cảm nằm ở phía **đầu vào** $U_N = 48\\text{ V}$!",
      "Chọn điện áp van theo $U_N = 48\\text{ V}$ thay vì $U_R = 120\\text{ V}$ — khi van mở khóa, diode dẫn nối cực D của van trực tiếp vào đầu ra $U_R = 120\\text{ V}$!"
    ]
  },
  {
    id: "bai-12",
    number: 12,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 4",
    title: "Băm áp đảo chiều (Cầu H) 4 góc phần tư cho xe điện",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Làm chủ 4 góc phần tư (quay thuận/ngược, động cơ/hãm tái sinh), công suất trả về nguồn và so sánh nhấp nhô dòng giữa PWM lưỡng cực với đơn cực.",
    circuitId: "dcdc_hbridge",
    waveform: {
      mode: "dcdc_hbridge",
      title: "Mô phỏng Cầu H — chuyển đổi 4 góc phần tư & so sánh PWM Lưỡng cực vs Đơn cực!",
      params: { U: 300, R: 0.8, L_mH: 8, f_kHz: 5, quad: "I", pwmMode: "bipolar" }
    },
    voiceScript: "Bài 12 cực kỳ thực tế: cầu H điều khiển động cơ một chiều xe điện ở cả 4 góc phần tư! Với điều chế PWM lưỡng cực, điện áp trên phần ứng nhảy giữa cộng 300 vôn và trừ 300 vôn, nên công thức vàng cần thuộc là U d bằng 2 d trừ 1 nhân U, rút ngược lại d bằng 0 phẩy 5 nhân 1 cộng U d chia U. Mẹo lập bảng 4 góc phần tư không bao giờ nhầm dấu: quay thuận thì E dương 200 vôn, quay ngược thì E âm 200 vôn; chế độ động cơ thì dòng I d cùng dấu với E nên độ lớn U d bằng 220 vôn; chế độ hãm tái sinh thì dòng I d ngược dấu với E nên độ lớn U d chỉ còn 180 vôn! Thay vào ta có ngay 4 giá trị d cực đẹp đối xứng nhau: góc phần tư 1 là 0 phẩy 867, góc phần tư 2 là 0 phẩy 800, góc phần tư 3 là 0 phẩy 133 và góc phần tư 4 là 0 phẩy 200. Ở câu b, khi hãm tái sinh, công suất trả về nguồn là trị tuyệt đối U d nhân I d bằng 180 nhân 25 bằng 4500 oát — bằng đúng công suất cơ 5000 oát trừ đi tổn hao đồng 500 oát! Sang câu c, ở chế độ quay thuận động cơ, PWM lưỡng cực cho nhấp nhô 1 phẩy 73 ampe, còn PWM đơn cực vì điện áp chỉ nhảy giữa 0 và 300 vôn với tần số gấp đôi 2 f nên nhấp nhô giảm còn chỉ 0 phẩy 73 ampe — mịn hơn tới 2 phẩy 4 lần!",
    problemIntro: "Cầu H dùng PWM lưỡng cực, nguồn $U = 300\\text{ V}, f = 5\\text{ kHz}$; động cơ DC có $R_{\\text{ư}} = 0{,}8\\,\\Omega, L_{\\text{ư}} = 8\\text{ mH}, |E| = 200\\text{ V}, |I_d| = 25\\text{ A}$.",
    parts: [
      {
        label: "a",
        level: "VD",
        question: "Vẽ sơ đồ. Xác định $d$ và góc phần tư cho 4 chế độ: quay thuận động cơ, quay thuận hãm tái sinh, quay ngược động cơ, quay ngược hãm tái sinh.",
        hint: "Quy ước dấu: Quay thuận $E > 0$, quay ngược $E < 0$; Động cơ: $I_d$ cùng dấu $E$; Hãm tái sinh: $I_d$ ngược dấu $E$. Dùng $U_d = E + R_{\\text{ư}}I_d$ và $d = \\frac{1}{2}(1 + U_d/U)$.",
        steps: [
          {
            title: "Bước 1 — Quan hệ điều khiển PWM lưỡng cực",
            math: "U_d = (2d - 1)U \\implies d = \\frac{1}{2}\\left(1 + \\frac{U_d}{U}\\right), \\quad U_d = E + R_{\\text{ư}}I_d",
            explain: "Khi $d > 0{,}5$ thì $U_d > 0$; khi $d = 0{,}5$ thì $U_d = 0$; khi $d < 0{,}5$ thì $U_d < 0$."
          },
          {
            title: "Bước 2 — Bảng tổng hợp 4 góc phần tư",
            math: "\\begin{array}{|l|c|c|c|c|}\\hline \\text{Chế độ (Góc phần tư)} & E\\text{ (V)} & I_d\\text{ (A)} & U_d\\text{ (V)} & d \\\\\\hline \\text{Quay thuận, động cơ (I)} & +200 & +25 & +220 & 0{,}867 \\\\ \\text{Quay thuận, hãm tái sinh (II)} & +200 & -25 & +180 & 0{,}800 \\\\ \\text{Quay ngược, động cơ (III)} & -200 & -25 & -220 & 0{,}133 \\\\ \\text{Quay ngược, hãm tái sinh (IV)} & -200 & +25 & -180 & 0{,}200 \\\\\\hline \\end{array}",
            explain: "Để ý quy luật đối xứng tuyệt đẹp: $d_{\\text{I}} + d_{\\text{III}} = 1$ và $d_{\\text{II}} + d_{\\text{IV}} = 1$!"
          }
        ],
        answer: "I: $d=0{,}867$; II: $d=0{,}800$; III: $d=0{,}133$; IV: $d=0{,}200$"
      },
      {
        label: "b",
        level: "VD",
        question: "Ở chế độ hãm tái sinh, công suất trả về nguồn bằng bao nhiêu?",
        hint: "Công suất trao đổi với nguồn (bỏ qua tổn hao van) bằng $|U_d I_d|$. Kiểm tra lại bằng cân bằng năng lượng $E I - I^2 R_{\\text{ư}}$.",
        steps: [
          {
            title: "Tính công suất hãm tái sinh trả về nguồn DC",
            math: "P_{\\text{trả về}} = |U_d\\,I_d| = 180 \\cdot 25 = 4500\\text{ W} = 4{,}5\\text{ kW}\\\\ \\text{Kiểm tra: } |E I_d| - I_d^2 R_{\\text{ư}} = 200\\cdot 25 - 25^2\\cdot 0{,}8 = 5000 - 500 = 4500\\text{ W}",
            explain: "Động cơ phát ra $5000\\text{ W}$ điện năng từ động năng xe, mất $500\\text{ W}$ tỏa nhiệt trên điện trở phần ứng và trả $4500\\text{ W}$ sạc lại ắc quy/nguồn DC!"
          }
        ],
        answer: "$P = 4500\\text{ W}$ ($4{,}5\\text{ kW}$)"
      },
      {
        label: "c",
        level: "NC",
        question: "Ở quay thuận động cơ, so sánh nhấp nhô dòng $\\Delta I$ giữa PWM lưỡng cực và PWM đơn cực.",
        hint: "Lưỡng cực: $\\Delta I = \\frac{(U - U_d)d}{Lf}$. Đơn cực: điện áp đổi giữa $0$ và $+U$ với tần số hiệu dụng **$2f$** và hệ số lấp đầy $d_{\\text{đc}} = U_d/U$.",
        steps: [
          {
            title: "Bước 1 — Nhấp nhô dòng với PWM lưỡng cực",
            math: "\\Delta I_{\\text{lưỡng cực}} = \\frac{(U - U_d)d}{L f} = \\frac{(300 - 220)\\cdot 0{,}867}{(8\\cdot 10^{-3})\\cdot (5\\cdot 10^3)} = \\frac{69{,}36}{40} = 1{,}73\\text{ A}",
            explain: "Trong $dT$, áp đặt lên cuộn cảm $L$ xấp xỉ $U - U_d = 80\\text{ V}$."
          },
          {
            title: "Bước 2 — Nhấp nhô dòng với PWM đơn cực",
            math: "d_{\\text{đc}} = \\frac{U_d}{U} = \\frac{220}{300} = 0{,}733, \\quad f_{\\text{hd}} = 2f = 10\\text{ kHz}\\\\ \\Delta I_{\\text{đơn cực}} = \\frac{(U - U_d)\\cdot (U_d/U)}{L\\cdot 2f} = \\frac{80 \\cdot 0{,}733}{(8\\cdot 10^{-3})\\cdot 10^4} = 0{,}73\\text{ A}",
            explain: "**Kết luận:** PWM đơn cực giảm nhấp nhô dòng tới **$1{,}73 / 0{,}73 \\approx 2{,}4$ lần**, giúp động cơ chạy êm hơn, ít tổn hao sắt/đồng và giảm nhiễu EMI!"
          }
        ],
        answer: "Lưỡng cực: $\\Delta I = 1{,}73\\text{ A}$; Đơn cực: $\\Delta I = 0{,}73\\text{ A}$ (nhỏ hơn $\\approx 2{,}4$ lần)."
      }
    ],
    pitfalls: [
      "Quên hệ số $2f$ khi tính nhấp nhô PWM đơn cực (hoặc vẫn thay $d = 0{,}867$ của lưỡng cực vào công thức đơn cực thay vì $U_d/U = 0{,}733$!)."
    ]
  },
  {
    id: "bai-13",
    number: 13,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 6",
    title: "Nghịch lưu nửa cầu một pha: Xung vuông vs SPWM",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "So sánh trực diện xung vuông ±U_DC/2 và điều chế độ rộng xung sin SPWM, giải thích vì sao SPWM dễ lọc và giới hạn quá điều chế m_a > 1.",
    circuitId: "inv_1p_half",
    waveform: {
      mode: "inv_1p_spwm",
      title: "Mô phỏng Nghịch lưu 1 pha — bật/tắt Xung vuông vs SPWM và chỉnh m_a, m_f!",
      params: { Udc: 400, ma: 0.8, mf: 21, topology: "half" }
    },
    voiceScript: "Bài 13 mở đầu Chương 6 về Nghịch lưu một pha! Với nghịch lưu nửa cầu, nguồn 400 vôn được chia đôi bằng hai tụ nên điện áp ra xung vuông chỉ đạt cộng trừ 200 vôn. Do đó trị hiệu dụng U bằng 200 vôn, thành phần cơ bản U 1 bằng 0 phẩy 45 nhân 400 bằng 180 phẩy 1 vôn, công suất toàn phần 4000 oát, công suất cơ bản 3242 oát và THD vẫn là con số quen thuộc 48 phẩy 3 phần trăm. Sang câu b, khi chuyển sang điều chế SPWM với m a bằng 0 phẩy 8 và m f bằng 21: U 1 bằng m a nhân U DC chia 2 căn 2 ra 113 phẩy 1 vôn. Điểm tuyệt vời của SPWM là nó đẩy toàn bộ sóng hài bậc thấp ra xa tận quanh tần số sóng mang m f nhân f bằng 1050 héc — cụ thể là 950, 1050 và 1150 héc — xa hẳn 50 héc nên chỉ cần bộ lọc LC rất nhỏ gọn, trong khi xung vuông có hài bậc 3 ngay tại 150 héc cực khó lọc! Sang câu c, muốn tạo U 1 bằng 150 vôn bằng SPWM tuyến tính, ta kiểm tra nửa cầu ra m a bằng 1 phẩy 06 lớn hơn 1 nên bị quá điều chế, không đáp ứng được! Giải pháp: chuyển sang nghịch lưu cầu một pha 4 van, khi đó m a giảm một nửa chỉ còn 0 phẩy 53 rất đẹp, mỗi van chịu 400 vôn nên chọn cấp 600 vôn với hệ số an toàn 1 phẩy 5.",
    problemIntro: "Nghịch lưu nửa cầu 1 pha, $U_{\\text{DC}} = 400\\text{ V}$ chia đôi bằng hai tụ, tải $R = 10\\,\\Omega, f = 50\\text{ Hz}$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Vẽ sơ đồ. Điều khiển xung vuông: tính điện áp hiệu dụng $U$, thành phần cơ bản $U_1$, công suất $P$, công suất cơ bản $P_1$, $\\text{THD}$.",
        hint: "Nửa cầu tạo xung vuông $\\pm U_{\\text{DC}}/2 = \\pm 200\\text{ V}$. Nhớ $U_1 = 0{,}45 U_{\\text{DC}}$ và $\\text{THD} \\approx 48{,}3\\%$.",
        steps: [
          {
            title: "Bước 1 — Điện áp hiệu dụng và thành phần cơ bản",
            math: "U = \\frac{U_{\\text{DC}}}{2} = 200\\text{ V}, \\quad U_1 = \\frac{4\\cdot 200}{\\pi\\sqrt{2}} = 0{,}45\\,U_{\\text{DC}} = 180{,}1\\text{ V}",
            explain: "Biên độ xung vuông nửa cầu bằng một nửa $U_{\\text{DC}}$ nên $U_1$ chỉ bằng nửa cầu 1 pha ($0{,}45 U_{\\text{DC}}$ thay vì $0{,}9 U_{\\text{DC}}$)."
          },
          {
            title: "Bước 2 — Công suất và độ méo hài THD",
            math: "P = \\frac{U^2}{R} = \\frac{200^2}{10} = 4000\\text{ W}, \\quad P_1 = \\frac{U_1^2}{R} = \\frac{180{,}1^2}{10} = 3242\\text{ W}\\\\ \\text{THD} = \\frac{\\sqrt{200^2 - 180{,}1^2}}{180{,}1} = 48{,}3\\%",
            explain: "Có tới $4000 - 3242 = 758\\text{ W}$ là công suất của các sóng hài bậc cao $3, 5, 7...$ gây tổn hao vô ích trên động cơ!"
          }
        ],
        answer: "$U = 200\\text{ V}$; $U_1 = 180{,}1\\text{ V}$; $P = 4000\\text{ W}$; $P_1 = 3242\\text{ W}$; $\\text{THD} = 48{,}3\\%$"
      },
      {
        label: "b",
        level: "VD",
        question: "SPWM với $m_a = 0{,}8, m_f = 21$: tính $U_1$ và tần số nhóm hài chính. Vì sao lọc dễ hơn?",
        hint: "Nửa cầu SPWM: $U_1 = m_a\\frac{U_{\\text{DC}}}{2\\sqrt{2}}$. Nhóm hài chính tập trung quanh $m_f f$ (và dải biên $m_f f \\pm 2f$).",
        steps: [
          {
            title: "Tính $U_1$ và phổ hài SPWM",
            math: "U_1 = m_a\\frac{U_{\\text{DC}}}{2\\sqrt{2}} = 0{,}8\\cdot\\frac{400}{2\\sqrt{2}} = 113{,}1\\text{ V}\\\\ f_{\\text{hài}} \\approx m_f\\,f = 21 \\cdot 50 = 1050\\text{ Hz} \\quad (\\text{dải biên } 950\\text{ Hz},\\, 1150\\text{ Hz})",
            explain: "**Vì sao lọc dễ hơn?** SPWM triệt tiêu các hài bậc thấp ($3, 5, 7...$) và đẩy nhóm hài chính lên rất cao ($1050\\text{ Hz}$, gấp 21 lần tần số cơ bản $50\\text{ Hz}$), nên chỉ cần bộ lọc thông thấp $LC$ rất nhỏ gọn. Trái lại, xung vuông có hài bậc 3 ($150\\text{ Hz}$) sát $50\\text{ Hz}$ nên bộ lọc sẽ cồng kềnh và đắt đỏ."
          }
        ],
        answer: "$U_1 = 113{,}1\\text{ V}$; nhóm hài chính ở $1050\\text{ Hz}$ ($950, 1150\\text{ Hz}$), xa $50\\text{ Hz}$ nên bộ lọc $LC$ rất nhỏ."
      },
      {
        label: "c",
        level: "NC",
        question: "Cần $U_1 = 150\\text{ V}$ bằng SPWM tuyến tính. Nửa cầu có đáp ứng không? Đề xuất cấu hình, tính $m_a$, chọn điện áp van.",
        hint: "SPWM tuyến tính yêu cầu $m_a \\le 1$. Kiểm tra $m_a$ của nửa cầu trước; nếu $> 1$ thì đổi sang **cầu 1 pha (4 van)**!",
        steps: [
          {
            title: "Bước 1 — Kiểm tra khả năng của nghịch lưu nửa cầu",
            math: "m_a = \\frac{2\\sqrt{2}\\,U_1}{U_{\\text{DC}}} = \\frac{2\\sqrt{2}\\cdot 150}{400} = 1{,}06 > 1 \\implies \\text{quá điều chế, KHÔNG đáp ứng!}",
            explain: "Áp cơ bản tuyến tính tối đa của nửa cầu ($m_a = 1$) chỉ là $400/(2\\sqrt{2}) = 141{,}4\\text{ V} < 150\\text{ V}$."
          },
          {
            title: "Bước 2 — Đề xuất cầu một pha (4 van) & chọn van",
            math: "m_a = \\frac{\\sqrt{2}\\,U_1}{U_{\\text{DC}}} = \\frac{\\sqrt{2}\\cdot 150}{400} = 0{,}53 \\le 1 \\quad (\\text{đáp ứng tốt!})\\\\ U_{\\text{van},\\max} = U_{\\text{DC}} = 400\\text{ V} \\xrightarrow{k_U = 1{,}5} \\text{chọn van cấp } 600\\text{ V}",
            explain: "Chọn **nghịch lưu cầu một pha 4 van** (IGBT hoặc MOSFET $600\\text{ V}$) vì điện áp ra tăng gấp đôi so với nửa cầu ở cùng $U_{\\text{DC}}$, giúp chạy hoàn toàn trong vùng SPWM tuyến tính ($m_a = 0{,}53$)."
          }
        ],
        answer: "Nửa cầu không đáp ứng ($m_a = 1{,}06 > 1$). Đề xuất **cầu 1 pha 4 van**: $m_a = 0{,}53$, chọn van cấp $600\\text{ V}$ ($k_U = 1{,}5$)."
      }
    ],
    pitfalls: [
      "Nhầm công thức SPWM nửa cầu ($U_{\\text{DC}}/(2\\sqrt{2})$) với cầu 1 pha ($U_{\\text{DC}}/\\sqrt{2}$) — lệch đúng hệ số 2!"
    ]
  },
  {
    id: "bai-14",
    number: 14,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 6",
    title: "Nghịch lưu áp ba pha (6 van): Dẫn 180° hay dẫn 120°?",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Hiểu bản chất dạng sóng bậc thang 6 bước (180°) vs xung 120°, tính dòng đỉnh/hiệu dụng/trung bình qua từng van và so sánh công suất 12 kW vs 9 kW.",
    circuitId: "inv_3p_6switch",
    waveform: {
      mode: "inv_3p_6step",
      title: "Mô phỏng Nghịch lưu 3 pha — chuyển đổi chế độ dẫn 180° (6 bước) và dẫn 120°!",
      params: { Udc: 600, R: 20, conductionDeg: 180 }
    },
    voiceScript: "Bài 14 giúp bạn thuộc nằm lòng nghịch lưu áp ba pha cầu 6 van với U DC bằng 600 vôn và tải thuần trở 20 ôm mỗi pha đấu sao. Ở chế độ dẫn 180 độ, tại mọi thời điểm luôn có 3 van dẫn nên tải gồm một pha nối tiếp hai pha kia mắc song song, tạo ra điện áp pha dạng bậc thang 6 bước cộng trừ 200 vôn và cộng trừ 400 vôn; còn điện áp dây là xung chữ nhật cộng trừ 600 vôn rộng 120 độ. Áp dụng bộ 4 hệ số chuẩn: áp pha hiệu dụng 282 phẩy 8 vôn, áp pha cơ bản 270 phẩy 1 vôn, áp dây hiệu dụng 489 phẩy 9 vôn, áp dây cơ bản 467 phẩy 8 vôn, tổng công suất 3 pha đúng tròn 12 ki-lô-oát! Ở câu b tính dòng qua mỗi van: dòng pha có các bậc 10, 20 và 10 ampe, mỗi bậc rộng 60 độ, nên dòng đỉnh 20 ampe, dòng hiệu dụng pha 14 phẩy 14 ampe, suy ra mỗi van gánh nửa chu kỳ nên I van hiệu dụng bằng 14 phẩy 14 chia căn 2 bằng 10 ampe, và I van trung bình bằng mở ngoặc 10 cộng 20 cộng 10 đóng ngoặc nhân 60 chia 360 bằng 6 phẩy 67 ampe. Sang câu c, ở chế độ dẫn 120 độ chỉ có 2 van dẫn mỗi lúc, áp pha bằng cộng trừ 300 vôn rộng 120 độ nên áp pha hiệu dụng còn 244 phẩy 9 vôn và tổng công suất chỉ còn 9 ki-lô-oát! Kết luận: dẫn 180 độ tận dụng nguồn DC tốt hơn, cho công suất lớn hơn tới 33 phẩy 3 phần trăm!",
    problemIntro: "Nghịch lưu áp ba pha cầu 6 van, $U_{\\text{DC}} = 600\\text{ V}$, tải thuần trở $R = 20\\,\\Omega/\\text{pha}$ đấu Y.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Vẽ dạng sóng áp pha, áp dây khi dẫn $180^\\circ$. Tính áp pha, áp dây hiệu dụng, thành phần cơ bản và tổng công suất.",
        hint: "Thuộc bộ 4 hệ số dẫn $180^\\circ$: $U_f = 0{,}471 U_{\\text{DC}}$, $U_{f1} = 0{,}45 U_{\\text{DC}}$, $U_d = 0{,}816 U_{\\text{DC}}$, $U_{d1} = 0{,}78 U_{\\text{DC}}$. Tổng công suất $P = 3 U_f^2 / R$.",
        steps: [
          {
            title: "Bước 1 — Dạng sóng dẫn $180^\\circ$",
            math: "u_f \\in \\left\\{\\pm\\frac{U_{\\text{DC}}}{3},\\; \\pm\\frac{2U_{\\text{DC}}}{3}\\right\\} = \\{\\pm 200\\text{ V},\\; \\pm 400\\text{ V}\\}, \\quad u_{\\text{dây}} \\in \\{0,\\; \\pm 600\\text{ V}\\}",
            explain: "Luôn có 3 van dẫn cùng lúc (1 pha nối tiếp 2 pha song song có trở tương đương $R/2$, chia áp thành $2/3$ và $1/3\\,U_{\\text{DC}}$). Áp pha dạng bậc thang 6 bước; áp dây là xung chữ nhật $\\pm 600\\text{ V}$ rộng $120^\\circ$."
          },
          {
            title: "Bước 2 — Tính các trị hiệu dụng, thành phần cơ bản và công suất",
            math: "U_f = \\frac{\\sqrt{2}}{3}U_{\\text{DC}} = 282{,}8\\text{ V}, \\quad U_{f1} = \\frac{\\sqrt{2}}{\\pi}U_{\\text{DC}} = 270{,}1\\text{ V}\\\\ U_d = \\sqrt{\\frac{2}{3}}U_{\\text{DC}} = 489{,}9\\text{ V}, \\quad U_{d1} = \\frac{\\sqrt{6}}{\\pi}U_{\\text{DC}} = 467{,}8\\text{ V}\\\\ P = \\frac{3 U_f^2}{R} = \\frac{3\\cdot 282{,}8^2}{20} = 12{,}0\\text{ kW}",
            explain: "Kiểm tra nhanh quan hệ sao: $U_d = \\sqrt{3}\\,U_f = 1{,}732\\cdot 282{,}8 = 489{,}9\\text{ V}$ và $U_{d1} = \\sqrt{3}\\,U_{f1} = 467{,}8\\text{ V}$."
          }
        ],
        answer: "$U_f = 282{,}8\\text{ V}$; $U_d = 489{,}9\\text{ V}$; $U_{f1} = 270{,}1\\text{ V}$; $U_{d1} = 467{,}8\\text{ V}$; $P = 12{,}0\\text{ kW}$"
      },
      {
        label: "b",
        level: "VD",
        question: "Tính dòng đỉnh $I_{\\text{đỉnh}}$, dòng hiệu dụng $I_{V,\\text{hd}}$ và trung bình $I_{V,\\text{tb}}$ qua mỗi van khi dẫn $180^\\circ$.",
        hint: "Tải thuần trở nên dòng pha đồng dạng áp pha: các bậc nửa chu kỳ dương là $200/20 = 10\\text{ A}$, $400/20 = 20\\text{ A}$, $200/20 = 10\\text{ A}$, mỗi bậc rộng $60^\\circ$.",
        steps: [
          {
            title: "Tính $I_{\\text{đỉnh}}, I_{V,\\text{hd}}, I_{V,\\text{tb}}$",
            math: "I_{\\text{đỉnh}} = \\frac{400}{20} = 20\\text{ A}, \\quad I_f = \\frac{U_f}{R} = \\frac{282{,}8}{20} = 14{,}14\\text{ A}\\\\ I_{V,\\text{hd}} = \\frac{I_f}{\\sqrt{2}} = \\frac{14{,}14}{\\sqrt{2}} = 10{,}0\\text{ A}\\\\ I_{V,\\text{tb}} = \\frac{(10 + 20 + 10)\\cdot 60^\\circ}{360^\\circ} = \\frac{40}{6} = 6{,}67\\text{ A}",
            explain: "Mỗi van dẫn trọn nửa chu kỳ dương (hoặc âm) gồm 3 bậc $60^\\circ$ là $10\\text{ A} - 20\\text{ A} - 10\\text{ A}$ rồi khóa $180^\\circ$ còn lại."
          }
        ],
        answer: "$I_{\\text{đỉnh}} = 20\\text{ A}$; $I_{V,\\text{hd}} = 10{,}0\\text{ A}$; $I_{V,\\text{tb}} = 6{,}67\\text{ A}$"
      },
      {
        label: "c",
        level: "NC",
        question: "Tính áp pha hiệu dụng $U_f$, thành phần cơ bản $U_{f1}$ và công suất $P$ khi dẫn $120^\\circ$; rút ra kết luận.",
        hint: "Dẫn $120^\\circ$: mỗi thời điểm chỉ có 2 van dẫn (2 pha nối tiếp chia đôi $U_{\\text{DC}}$) nên $u_f = \\pm U_{\\text{DC}}/2 = \\pm 300\\text{ V}$ trong $120^\\circ$ và $0$ trong $60^\\circ$.",
        steps: [
          {
            title: "Bước 1 — Tính $U_f, U_{f1}, P$ khi dẫn $120^\\circ$",
            math: "U_f = \\frac{U_{\\text{DC}}}{2}\\sqrt{\\frac{2}{3}} = 300\\sqrt{\\frac{2}{3}} = 244{,}9\\text{ V}\\\\ U_{f1} = \\frac{4}{\\pi\\sqrt{2}}\\cdot\\frac{U_{\\text{DC}}}{2}\\cdot\\sin 60^\\circ = 233{,}9\\text{ V}\\\\ P = \\frac{3 U_f^2}{R} = \\frac{3\\cdot 244{,}9^2}{20} = 9{,}0\\text{ kW}",
            explain: "Vì mỗi pha chỉ nối nguồn $2/3$ chu kỳ với biên độ $U_{\\text{DC}}/2$, công suất giảm từ $12{,}0\\text{ kW}$ xuống còn $9{,}0\\text{ kW}$."
          },
          {
            title: "Bước 2 — Kết luận so sánh $180^\\circ$ và $120^\\circ$",
            math: "\\frac{P_{180^\\circ}}{P_{120^\\circ}} = \\frac{12{,}0}{9{,}0} = 1{,}333 \\implies \\text{dẫn } 180^\\circ\\text{ cho công suất lớn hơn } 33{,}3\\%",
            explain: "**Kết luận:** Dẫn $180^\\circ$ tận dụng điện áp DC tốt hơn hẳn (công suất lớn hơn $33{,}3\\%$), nhưng cần chèn khoảng thời gian chết (dead-time) để tránh trùng dẫn ngắn mạch giữa 2 van cùng nhánh. Dẫn $120^\\circ$ có khoảng nghỉ tự nhiên $60^\\circ$ an toàn chống trùng dẫn nhưng sử dụng van kém hiệu quả hơn."
          }
        ],
        answer: "$U_f = 244{,}9\\text{ V}$; $U_{f1} = 233{,}9\\text{ V}$; $P = 9{,}0\\text{ kW}$. Dẫn $180^\\circ$ tận dụng DC tốt hơn, công suất lớn hơn $33{,}3\\%$."
      }
    ],
    pitfalls: [
      "Nhầm công thức áp dây ($0{,}816 U_{\\text{DC}}$) với áp pha ($0{,}471 U_{\\text{DC}}$) khi thay vào $P = 3 U_f^2 / R$."
    ]
  },
  {
    id: "bai-15",
    number: 15,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 6",
    title: "Biến tần điều khiển động cơ không đồng bộ cho băng tải",
    duration: "15 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Luật điều khiển U/f = const ở 20 Hz, bản chất bù áp (bù IR) ở tần số thấp 5 Hz và vùng giảm từ thông trên định mức 60 Hz.",
    circuitId: "vfd_drive",
    waveform: {
      mode: "vfd_uf_curve",
      title: "Mô phỏng đặc tính U/f, Từ thông Φ và Mômen cực đại của Biến tần (5 Hz → 80 Hz)",
      params: { Udm: 380, fdm: 50, Pdm: 7.5, ndm: 1455, p: 2, f_run: 20 }
    },
    voiceScript: "Bài 15 là bài biến tần cực hay và rất dễ hiểu trực giác! Động cơ không đồng bộ 7 phẩy 5 ki-lô-oát, 380 vôn, 50 héc, 1455 vòng trên phút, số đôi cực p bằng 2, kéo băng tải mômen không đổi. Ở câu a chạy 20 héc: giữ nguyên tỷ số U chia f bằng hằng số nên điện áp giảm theo tỷ lệ 20 chia 50 ra 152 vôn; tốc độ đồng bộ 60 nhân 20 chia 2 bằng 600 vòng trên phút. Chú ý mẹo tốc độ quay: vì mômen không đổi nên độ trượt tuyệt đối delta n bằng 1500 trừ 1455 bằng 45 vòng trên phút giữ nguyên, suy ra tốc độ thực là 600 trừ 45 bằng 555 vòng trên phút, công suất cơ tỷ lệ tốc độ ra 2 phẩy 86 ki-lô-oát! Ở câu b, tại 5 héc điện áp theo tuyến tính chỉ còn 38 vôn, lúc này sụt áp I nhân R trên điện trở dây quấn stator chiếm tỷ lệ rất lớn làm sức điện động và từ thông bị sụt mạnh, động cơ mất lực kéo — nên biến tần phải tăng điện áp thêm gọi là bù I R! Ở câu c khi chạy 60 héc vượt định mức: điện áp bị chặn trần ở 380 vôn nên từ thông giảm còn 50 chia 60 bằng 83 phần trăm, mômen tối đa giảm theo 1 trên f; trong khi băng tải mômen không đổi chạy nhanh hơn 20 phần trăm lại đòi tới 120 phần trăm công suất định mức nên động cơ không thể kéo nổi!",
    problemIntro: "Động cơ không đồng bộ $7{,}5\\text{ kW}, 380\\text{ V}, 50\\text{ Hz}, 1455\\text{ vg/ph}$ ($p = 2$) kéo băng tải mômen không đổi ($M = \\text{const}$).",
    parts: [
      {
        label: "a",
        level: "VD",
        question: "Chạy ở $20\\text{ Hz}$: tính điện áp theo $U/f = \\text{const}$, tốc độ đồng bộ $n_0$, tốc độ quay gần đúng $n$ (giữ tốc độ trượt) và công suất cơ $P$.",
        hint: "Tốc độ đồng bộ định mức $n_{0,\\text{đm}} = 60\\cdot 50 / 2 = 1500\\text{ vg/ph} \\Rightarrow \\Delta n = 1500 - 1455 = 45\\text{ vg/ph}$ giữ không đổi khi $M = \\text{const}$.",
        steps: [
          {
            title: "Bước 1 — Điện áp và tốc độ đồng bộ ở $20\\text{ Hz}$",
            math: "U = U_{\\text{đm}}\\frac{f}{f_{\\text{đm}}} = 380\\cdot\\frac{20}{50} = 152\\text{ V}, \\quad n_0 = \\frac{60 f}{p} = \\frac{60\\cdot 20}{2} = 600\\text{ vg/ph}",
            explain: "Giữ tỷ số $U/f = 380/50 = 7{,}6\\text{ V/Hz}$ giúp từ thông khe hở không đổi."
          },
          {
            title: "Bước 2 — Tốc độ quay gần đúng và công suất cơ",
            math: "\\Delta n = 1500 - 1455 = 45\\text{ vg/ph} \\implies n \\approx 600 - 45 = 555\\text{ vg/ph}\\\\ P = M\\omega \\propto n \\implies P \\approx P_{\\text{đm}}\\frac{n}{n_{\\text{đm}}} = 7{,}5\\cdot\\frac{555}{1455} = 2{,}86\\text{ kW}",
            explain: "Với tải mômen không đổi (băng tải, cầu trục), công suất cơ tỷ lệ **bậc nhất** với tốc độ quay $n$ (khác với bơm/quạt tỷ lệ **bậc ba**!)."
          }
        ],
        answer: "$U = 152\\text{ V}$; $n_0 = 600\\text{ vg/ph}$; $n \\approx 555\\text{ vg/ph}$; $P \\approx 2{,}86\\text{ kW}$"
      },
      {
        label: "b",
        level: "VD",
        question: "Ở $5\\text{ Hz}$, vì sao phải bù điện áp?",
        hint: "Tính điện áp theo $U/f$ ở $5\\text{ Hz}$ ($38\\text{ V}$) rồi xét ảnh hưởng của điện trở stator $R_1$ (không giảm theo tần số!).",
        steps: [
          {
            title: "Giải thích bản chất bù $IR$ ở tần số thấp",
            math: "U(5\\text{ Hz}) = 380\\cdot\\frac{5}{50} = 38\\text{ V}, \\quad \\vec{E}_1 = \\vec{U}_1 - I_1 R_1 - j I_1 X_1",
            explain: "Ở tần số thấp ($5\\text{ Hz}$), điện áp đặt vào rất nhỏ ($38\\text{ V}$) trong khi điện trở dây quấn stator $R_1$ không đổi. Do đó sụt áp $I_1 R_1$ chiếm tỷ lệ lớn làm sức điện động $E_1$ và từ thông $\\Phi \\propto E_1/f$ sụt giảm mạnh, khiến động cơ sinh mômen khởi động rất yếu. Biến tần phải nâng điện áp cao hơn đường thẳng $U/f$ gọi là **bù điện áp (bù $IR$)**."
          }
        ],
        answer: "Vì ở $5\\text{ Hz}$ ($U = 38\\text{ V}$), sụt áp $I R_1$ trên điện trở stator chiếm tỷ lệ lớn làm giảm từ thông và yếu mômen nên phải bù $IR$."
      },
      {
        label: "c",
        level: "NC",
        question: "Chạy ở $60\\text{ Hz}$: điện áp, từ thông thay đổi thế nào? Còn kéo được mômen định mức không? Giải pháp?",
        hint: "Trên $50\\text{ Hz}$, điện áp bị chặn trần ở $U_{\\text{đm}} = 380\\text{ V}$ (vùng suy giảm từ thông / công suất không đổi).",
        steps: [
          {
            title: "Phân tích vùng trên tần số định mức ($60\\text{ Hz}$)",
            math: "U = U_{\\text{đm}} = 380\\text{ V} \\implies \\frac{U}{f} = \\frac{380}{60} = 6{,}33\\text{ V/Hz} \\implies \\frac{\\Phi}{\\Phi_{\\text{đm}}} = \\frac{50}{60} = 83{,}3\\%",
            explain: "Vì điện áp không thể vượt quá $380\\text{ V}$, từ thông giảm còn $83\\%$ nên mômen cho phép ở dòng định mức giảm theo $1/f$ (chỉ còn $83\\%\\,M_{\\text{đm}}$). Trong khi đó tải băng tải mômen không đổi ở $60\\text{ Hz}$ đòi hỏi tới $120\\%$ công suất định mức ($P = M\\omega$). Do đó **động cơ KHÔNG kéo được mômen định mức** (sẽ quá dòng/quá nhiệt). **Giải pháp:** giảm mômen tải trên băng tải, chọn động cơ công suất lớn hơn, hoặc dùng kỹ thuật đấu tam giác $87\\text{ Hz}$ (với động cơ $230/400\\text{ V}$ và biến tần đủ dòng)."
          }
        ],
        answer: "$U = 380\\text{ V}$ (không đổi), từ thông giảm còn $83\\%$ $\\Rightarrow$ **không kéo được mômen định mức** (tải cần $120\\%$ công suất định mức)."
      }
    ],
    pitfalls: [
      "Nhầm công thức tải mômen không đổi (băng tải: $P \\propto n$) với tải bơm/quạt ($P \\propto n^3$).",
      "Lấy $P = 7{,}5 \\cdot (20/50) = 3{,}0\\text{ kW}$ mà quên tính tốc độ quay thực có trừ độ trượt ($n = 555\\text{ vg/ph} \\Rightarrow 2{,}86\\text{ kW}$)."
    ]
  },
  {
    id: "bai-16",
    number: 16,
    session: "Buổi 2",
    clo: "CLO2",
    chapter: "Chương 4 & 2",
    title: "Luyện câu CLO2 tính giờ (18 phút): Sạc ắc quy 48 V từ pin mặt trời 72 V",
    duration: "18 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Bài thiết kế trọn gói chuẩn khung đề 2,5 điểm: chọn cấu hình Buck, tính d, L tiêu chuẩn, định mức MOSFET + Schottky theo điện áp hở mạch 88 V và xử lý khi áp pin tụt xuống 45 V.",
    circuitId: "dcdc_buck_battery",
    waveform: {
      mode: "dcdc_buck",
      title: "Mô phỏng mạch sạc Buck 72 V → 51,5 V (L = 470 µH, f = 25 kHz, I = 15 A)",
      params: { U: 72, R: 0.1, E: 50, L_mH: 0.47, f_kHz: 25, d: 0.715, isBattery: true }
    },
    voiceScript: "Bài 16 là mẫu chuẩn mực cho một câu thiết kế CLO2 2 phẩy 5 điểm trong 18 phút! Đề yêu cầu nạp ắc quy 48 vôn — mô hình sức điện động E bằng 50 vôn, nội trở 0 phẩy 1 ôm — với dòng 15 ampe từ dàn pin mặt trời 72 vôn, hở mạch 88 vôn, tần số 25 ki-lô-héc. Câu a: điện áp cần thiết để nạp là 50 cộng 0 phẩy 1 nhân 15 bằng 51 phẩy 5 vôn, nhỏ hơn 72 vôn, nên chọn cấu hình băm nối tiếp giảm áp Buck gồm MOSFET, diode xả và cuộn cảm L bắt buộc phải có vì ắc quy là nguồn áp cần L hạn chế dòng. Câu b: d bằng 51 phẩy 5 chia 72 bằng 0 phẩy 715, chu kỳ T bằng 40 micro-giây nên t on là 28 phẩy 6 và t off là 11 phẩy 4 micro-giây. Câu c: độ nhấp nhô yêu cầu nhỏ hơn 10 phần trăm của 15 ampe tức 1 phẩy 5 ampe, tính ra L tối thiểu 391 micro-hen-ry nên chọn cuộn cảm tiêu chuẩn 470 micro-hen-ry, lúc đó nhấp nhô thực giảm còn 1 phẩy 25 ampe và dòng đỉnh 15 phẩy 6 ampe. Câu d cực kỳ tinh tế — đừng bỏ qua bẫy điện áp hở mạch! Van và diode phải chịu điện áp hở mạch 88 vôn chứ không chỉ 72 vôn, nhân hệ số an toàn 1 phẩy 7 chọn cấp từ 150 vôn trở lên; chọn MOSFET 150 vôn từ 30 ampe trở lên và diode Schottky 150 đến 200 vôn từ 20 ampe trở lên. Cuối cùng câu e: khi trời râm áp pin tụt xuống 45 vôn nhỏ hơn 51 phẩy 5 vôn, bộ Buck bó tay kể cả khi d bằng 1; giải pháp là thay bằng bộ Buck-Boost không đảo cực 4 van hoặc ghép nối tiếp thêm tấm pin!",
    problemIntro: "Thiết kế bộ nạp ắc quy $48\\text{ V}$ (mô hình $E = 50\\text{ V}$, điện trở trong $R_b = 0{,}1\\,\\Omega$) với dòng $I = 15\\text{ A}$ từ dàn pin mặt trời $U = 72\\text{ V}$ (điện áp hở mạch $U_{\\text{oc}} = 88\\text{ V}$), $f = 25\\text{ kHz}$.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Chọn cấu hình, vẽ sơ đồ, giải thích.",
        hint: "Tính điện áp cần thiết đặt lên ắc quy $U_d = E + R_b I$ rồi so sánh với $U = 72\\text{ V}$. Nhớ giải thích tại sao bắt buộc phải có cuộn cảm $L$!",
        steps: [
          {
            title: "Chọn bộ băm nối tiếp (Buck) & giải thích",
            math: "U_d = E + R_b I = 50 + 0{,}1\\cdot 15 = 51{,}5\\text{ V} < U = 72\\text{ V} \\implies \\text{Chọn bộ băm nối tiếp (Buck)}",
            explain: "**Cấu hình:** MOSFET nối tiếp từ dàn pin, diode xả $D_0$, cuộn cảm $L$ nối tiếp với ắc quy. **Lý do chọn:** (1) Điện áp nguồn $72\\text{ V}$ lớn hơn điện áp nạp cần thiết $51{,}5\\text{ V}$ nên cần giảm áp; (2) Ắc quy có tính chất là nguồn áp (nội trở rất nhỏ $0{,}1\\,\\Omega$) nên **bắt buộc có cuộn cảm $L$** để san phẳng và hạn chế dòng nạp."
          }
        ],
        answer: "Chọn **bộ băm nối tiếp (giảm áp Buck)** vì $72\\text{ V} > 51{,}5\\text{ V}$ và cần cuộn cảm $L$ nối tiếp hạn dòng cho nguồn áp ắc quy."
      },
      {
        label: "b",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Xác định $d, t_{\\text{on}}, t_{\\text{off}}$.",
        hint: "$d = U_d / U$, $T = 1/f = 40\\,\\mu\\text{s}$, $t_{\\text{on}} = dT$, $t_{\\text{off}} = T - t_{\\text{on}}$.",
        steps: [
          {
            title: "Tính $d, T, t_{\\text{on}}, t_{\\text{off}}$",
            math: "U_d = 50 + 0{,}1\\cdot 15 = 51{,}5\\text{ V} \\implies d = \\frac{U_d}{U} = \\frac{51{,}5}{72} = 0{,}715\\\\ T = \\frac{1}{25\\cdot 10^3} = 40\\,\\mu\\text{s}, \\quad t_{\\text{on}} = dT = 28{,}6\\,\\mu\\text{s}, \\quad t_{\\text{off}} = T - t_{\\text{on}} = 11{,}4\\,\\mu\\text{s}",
            explain: "Tổng $t_{\\text{on}} + t_{\\text{off}} = 28{,}6 + 11{,}4 = 40\\,\\mu\\text{s} = T$."
          }
        ],
        answer: "$d = 0{,}715$; $t_{\\text{on}} = 28{,}6\\,\\mu\\text{s}$; $t_{\\text{off}} = 11{,}4\\,\\mu\\text{s}$"
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Xác định $L$ để $\\Delta I \\le 10\\%$ dòng nạp; chọn $L$ tiêu chuẩn, tính dòng đỉnh.",
        hint: "$\\Delta I_{\\max} = 10\\% \\cdot 15 = 1{,}5\\text{ A}$. Sau khi chọn $L$ tiêu chuẩn (ví dụ $470\\,\\mu\\text{H}$), phải tính lại $\\Delta I$ thực rồi mới cộng nửa $\\Delta I$ vào $15\\text{ A}$ để ra dòng đỉnh!",
        steps: [
          {
            title: "Tính $L_{\\min}$, chọn $L$ tiêu chuẩn và tính dòng đỉnh",
            math: "L \\ge \\frac{U d(1-d)}{f\\,\\Delta I} = \\frac{72 \\cdot 0{,}715 \\cdot 0{,}285}{(25\\cdot 10^3)\\cdot 1{,}5} = 391\\,\\mu\\text{H} \\implies \\text{chọn } L = 470\\,\\mu\\text{H}\\\\ \\Delta I_{\\text{thực}} = \\frac{72 \\cdot 0{,}715 \\cdot 0{,}285}{(470\\cdot 10^{-6})\\cdot (25\\cdot 10^3)} = 1{,}25\\text{ A}\\\\ I_{\\text{đỉnh}} = I + \\frac{\\Delta I_{\\text{thực}}}{2} = 15 + \\frac{1{,}25}{2} = 15{,}6\\text{ A}",
            explain: "Chọn cuộn cảm tiêu chuẩn $470\\,\\mu\\text{H}$ (dòng bão hòa $\\ge 20\\text{ A}$) vừa thỏa $\\Delta I = 1{,}25\\text{ A} < 1{,}5\\text{ A}$ vừa dễ mua thực tế."
          }
        ],
        answer: "$L \\ge 391\\,\\mu\\text{H}$ (chọn $470\\,\\mu\\text{H}$); $\\Delta I = 1{,}25\\text{ A}$; $I_{\\text{đỉnh}} = 15{,}6\\text{ A}$"
      },
      {
        label: "d",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Xác định định mức van và diode, đề xuất loại van.",
        hint: "BẪY QUAN TRỌNG: Tính điện áp chịu đựng theo **điện áp hở mạch $88\\text{ V}$** (chứ không phải $72\\text{ V}$!).",
        steps: [
          {
            title: "Định mức áp, dòng và đề xuất linh kiện",
            math: "U_{\\text{van},\\max} = U_{\\text{oc}} = 88\\text{ V} \\xrightarrow{k_U \\approx 1{,}7} \\text{chọn cấp } \\ge 150\\text{ V}\\\\ I_{Q,\\text{tb}} = d I = 10{,}7\\text{ A}, \\quad I_{Q,\\text{hd}} = \\sqrt{d}\\,I = 12{,}7\\text{ A}, \\quad I_{D,\\text{tb}} = (1-d)I = 4{,}3\\text{ A}, \\quad I_{\\text{đỉnh}} = 15{,}6\\text{ A}",
            explain: "**Đề xuất chọn linh kiện ($k_U \\approx 1{,}7, k_I \\approx 2$):** Chọn **MOSFET $150\\text{ V} / \\ge 30\\text{ A}$** vì áp thấp, tần số $25\\text{ kHz}$ tổn hao đóng cắt nhỏ; và **Diode Schottky $150 \\div 200\\text{ V} / \\ge 20\\text{ A}$** vì sụt áp thuận nhỏ và gần như không có tổn hao phục hồi ngược."
          }
        ],
        answer: "MOSFET $150\\text{ V} / \\ge 30\\text{ A}$ và Diode Schottky $150 \\div 200\\text{ V} / \\ge 20\\text{ A}$."
      },
      {
        label: "e",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Điện áp dàn pin giảm còn $45\\text{ V}$. Bộ biến đổi còn nạp được không? Đề xuất cấu hình thay thế.",
        hint: "So sánh $45\\text{ V}$ với $U_d = 51{,}5\\text{ V}$. Khi nguồn dao động cả trên và dưới điện áp ắc quy thì dùng bộ DC–DC gì?",
        steps: [
          {
            title: "Đánh giá và đề xuất cấu hình thay thế",
            math: "U = 45\\text{ V} < U_d = 51{,}5\\text{ V} \\implies \\text{Bộ Buck KHÔNG nạp được (kể cả khi } d = 1\\text{)!}",
            explain: "**Giải pháp thay thế:** Dùng bộ **Buck–Boost không đảo cực (4 van)** để có thể tự động chuyển giữa giảm áp (khi pin $72\\text{ V}$) và tăng áp (khi pin $45\\text{ V}$); hoặc ghép thêm tấm pin mặt trời nối tiếp để điện áp dàn luôn lớn hơn $51{,}5\\text{ V}$."
          }
        ],
        answer: "**Không nạp được** ($45\\text{ V} < 51{,}5\\text{ V}$). Thay bằng **Buck–Boost không đảo cực (4 van)** hoặc ghép thêm tấm pin nối tiếp."
      }
    ],
    pitfalls: [
      "Quên dùng điện áp hở mạch $U_{\\text{oc}} = 88\\text{ V}$ khi chọn điện áp van — trong thực tế lúc ắc quy đầy (không tải) dàn pin sẽ vọt lên đúng $88\\text{ V}$!",
      "Quên cộng $R_b I = 1{,}5\\text{ V}$ vào $E = 50\\text{ V}$ để ra $U_d = 51{,}5\\text{ V}$."
    ]
  }
];
