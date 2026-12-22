window.DTCS_META = {
  courseCode: "ELE1308",
  courseTitle: "Điện Tử Công Suất",
  institution: "Học viện Công nghệ Bưu chính Viễn thông — Khoa Kỹ thuật Điện tử 2",
  semester: "Học kỳ 1, năm học 2026–2027",
  lecturer: "ThS. Võ Minh Tài",
  notebookTitle: "Các Khái Niệm Cơ Bản Trong Kỹ Thuật Điều Khiển Công Suất",
  examStructure: {
    durationMin: 75,
    totalPoints: 10,
    format: "Tự luận 75 phút (được dùng 01 tờ A4 công thức viết tay và máy tính cầm tay khi tự luyện)",
    assumptions: "Giả thiết chung: van bán dẫn lý tưởng, bỏ qua sụt áp trên van và hiện tượng trùng dẫn (trừ khi đề bài cho khác).",
    questions: [
      { id: "Câu 1", clo: "CLO1", topic: "Chỉnh lưu (1 pha / 3 pha, tải R / R-L / R-L-E)", points: 2.5 },
      { id: "Câu 2", clo: "CLO1", topic: "Điều áp xoay chiều (Triac / 2 SCR song song ngược)", points: 2.5 },
      { id: "Câu 3", clo: "CLO2", topic: "Bộ biến đổi một chiều DC–DC (Buck, Boost, Cầu H, 2 chiều)", points: 2.5 },
      { id: "Câu 4", clo: "CLO2", topic: "Nghịch lưu, biến tần & chọn linh kiện bán dẫn", points: 2.5 }
    ]
  },
  goldenRules: [
    {
      title: "1. Viết công thức tổng quát trước khi thay số",
      detail: "Luôn ghi rõ công thức chữ trước rồi mới thay số. Nếu lỡ bấm nhầm máy tính, bạn vẫn giữ được phần lớn điểm phương pháp."
    },
    {
      title: "2. Ghi đầy đủ đơn vị ở mọi kết quả cuối",
      detail: "Mọi kết quả tính ra đều phải ghi rõ đơn vị: V, A, W, kW, VA, var, Ω, mH, µH, µF, Hz, kHz, °, K/W..."
    },
    {
      title: "3. Vẽ dạng sóng có trục thời gian và đánh dấu rõ góc α",
      detail: "Phải vẽ trục ngang (θ hoặc t), đánh dấu các mốc 0, α, π, π+α, 2π, nét đứt sóng nguồn u₂ để đối chiếu và ghi rõ khoảng dẫn của từng van."
    },
    {
      title: "4. Câu CLO2: Luôn viết mẫu câu “Chọn ... vì ...” kèm hệ số an toàn",
      detail: "Không bao giờ chỉ ghi mỗi tên van. Phải nêu rõ hệ số an toàn điện áp $k_U \\approx 1{,}5 \\div 2{,}5$ và dòng điện $k_I \\approx 1{,}5 \\div 2$, rồi suy ra cấp điện áp/dòng tiêu chuẩn (ví dụ 200 V, 600–650 V, 800 V, 1200 V)."
    },
    {
      title: "5. Kiểm tra kỹ chế độ liên tục hay gián đoạn & đơn vị radian",
      detail: "Tải thuần trở R KHÔNG có phần điện áp âm — cấm dùng 0,9 U₂ cosα hay 1,17 U₂f cosα khi dòng gián đoạn! Khi bấm công thức có (α/π) hoặc (1 - α/π + sin(2α)/(2π)), nhớ đổi α sang radian hoặc chia α(độ)/180°."
    }
  ],
  schedule: [
    { time: "0:00 – 0:40", buoi1: "Cấu trúc đề, bảng công thức; Bài 1 (Đại lượng cơ bản)", buoi2: "Bài 9: Chọn linh kiện bán dẫn & tính tản nhiệt" },
    { time: "0:40 – 1:30", buoi1: "Bài 2, Bài 3: Chỉnh lưu một pha (tia & cầu bán ĐK)", buoi2: "Bài 10, Bài 11: Băm nối tiếp (Buck) & Băm tăng áp (Boost)" },
    { time: "1:30 – 1:40", buoi1: "Nghỉ giải lao (10 phút)", buoi2: "Nghỉ giải lao (10 phút)" },
    { time: "1:40 – 2:20", buoi1: "Bài 4, Bài 5: Tụ lọc, cầu 3 pha & tia 3 pha tải R", buoi2: "Bài 12, Bài 13: Cầu H 4 góc phần tư & Nghịch lưu nửa cầu" },
    { time: "2:20 – 2:42", buoi1: "Bài 6, Bài 7: Điều áp xoay chiều 1 pha R-L & 3 pha", buoi2: "Bài 14, Bài 15: Nghịch lưu áp 3 pha (180°/120°) & Biến tần" },
    { time: "2:42 – 3:00", buoi1: "Bài 8: Luyện câu CLO1 tính giờ (18 phút)", buoi2: "Bài 16: Luyện câu CLO2 tính giờ (18 phút)" }
  ],
  podcast: {
    title: "Nguyên lý đóng ngắt bán dẫn công suất",
    subtitle: "Audio Overview giảng giải từ NotebookLM (18 phút 32 giây)",
    file: "audio/dtcs_audio_overview.m4a",
    highlights: [
      "Bản chất đóng cắt của Diode, SCR, TRIAC, MOSFET và IGBT",
      "Vì sao tổn hao chuyển mạch lớn nhất ở sườn lên/xuống & cách chọn tần số",
      "Vùng làm việc an toàn SOA, hiện tượng phục hồi ngược và mạch snubber",
      "Tư duy chọn van theo điện áp, dòng điện và tần số cho bài thi CLO2"
    ]
  }
};

window.DTCS_FORMULAS = [
  {
    id: "ch1",
    chapter: "Chương 1",
    title: "Các đại lượng cơ bản & Sóng hài",
    tag: "CLO1",
    summary: "Nền tảng tính trị trung bình, hiệu dụng, công suất phi tuyến, hệ số công suất và độ méo hài THD.",
    voiceScript: "Chương 1 là nền tảng để tính mọi đại lượng trong mạch điện tử công suất. Bạn cần phân biệt thật chắc: trị trung bình là giá trị một chiều dùng để tính điện áp và dòng chỉnh lưu, còn trị hiệu dụng đặc trưng cho hiệu ứng sinh nhiệt dùng để tính công suất tải và tổn hao trên linh kiện. Với điện áp lưới hình sin cấp dòng phi tuyến không sin, chỉ thành phần cơ bản I 1 mới tạo ra công suất tác dụng P bằng U nhân I 1 nhân cos phi 1. Hệ số công suất lam-đa bằng P chia S, luôn bằng tích hệ số méo I 1 chia I với hệ số dịch pha cos phi 1. Nhớ thuộc lòng thông số xung vuông đối xứng biên độ U: thành phần cơ bản U 1 bằng 0 phẩy 9 U và độ méo hài THD xấp xỉ 48 phẩy 3 phần trăm.",
    items: [
      { name: "Trị trung bình (DC)", latex: "X_{\\text{tb}} = \\frac{1}{T}\\int_0^T x(t)\\,dt", note: "Xung chữ nhật đơn cực biên độ $I_m$, hệ số lấp đầy $D$: $I_{\\text{tb}} = D\\cdot I_m$" },
      { name: "Trị hiệu dụng (RMS)", latex: "X_{\\text{hd}} = \\sqrt{\\frac{1}{T}\\int_0^T x^2(t)\\,dt}", note: "Xung chữ nhật đơn cực: $I_{\\text{hd}} = I_m\\sqrt{D}$; Hệ số hình dạng $K_{\\text{hd}} = I_{\\text{hd}}/I_{\\text{tb}}$" },
      { name: "Hệ số công suất & Công suất méo", latex: "\\lambda = \\frac{P}{S} = \\frac{I_1}{I}\\cos\\varphi_1, \\quad S^2 = P^2 + Q_1^2 + D^2", note: "Nguồn sin: $P = U I_1\\cos\\varphi_1$, $Q_1 = U I_1\\sin\\varphi_1$, $S = U I$, $D = \\sqrt{S^2 - P^2 - Q_1^2}$" },
      { name: "Tổng méo hài (THD)", latex: "\\text{THD} = \\frac{\\sqrt{X^2 - X_1^2}}{X_1}", note: "Đo tỷ lệ tổng các sóng hài bậc cao so với thành phần cơ bản" },
      { name: "Xung vuông đối xứng biên độ ±U", latex: "U_{\\text{hd}} = U, \\quad U_1 = \\frac{2\\sqrt{2}}{\\pi}U \\approx 0{,}9U, \\quad U_n = \\frac{U_1}{n}\\;(n\\text{ lẻ})", note: "$\\text{THD} \\approx 48{,}3\\%$ (tính tròn $0{,}9U$ cho $48{,}4\\%$)" }
    ]
  },
  {
    id: "ch2",
    chapter: "Chương 2",
    title: "Linh kiện bán dẫn & Tản nhiệt",
    tag: "CLO2",
    summary: "Quy tắc chọn điện áp, dòng điện định mức có hệ số an toàn và tính tổn hao dẫn, chuyển mạch, nhiệt trở tản nhiệt.",
    voiceScript: "Chương 2 cực kỳ quan trọng cho câu hỏi thiết kế và chọn van ở phần CLO2. Khi chọn linh kiện, luôn nhân hệ số an toàn điện áp k U từ 1 phẩy 5 đến 2 phẩy 5 và hệ số dòng k I từ 1 phẩy 5 đến 2. Nhớ rằng điện trở mở R DS on của MOSFET tăng mạnh theo nhiệt độ mối nối T j, nên phải nhân hệ số nhiệt độ trước khi tính tổn hao dẫn bằng I hiệu dụng bình phương nhân R DS on. Tổng tổn hao P bằng tổn hao dẫn cộng tổn hao đóng cắt E s w nhân tần số f. Để giữ T j không vượt giới hạn, tổng nhiệt trở từ mối nối ra môi trường phải nhỏ hơn hoặc bằng hiệu nhiệt độ T j trừ T a chia P.",
    items: [
      { name: "Chọn định mức điện áp & dòng", latex: "U_{\\text{đm}} \\ge k_U\\,U_{\\max}, \\quad I_{\\text{đm}} \\ge k_I\\,I", note: "Hệ số an toàn chuẩn đề thi: $k_U \\approx 1{,}5 \\div 2{,}5$; $k_I \\approx 1{,}5 \\div 2$" },
      { name: "Tổn hao dẫn MOSFET", latex: "P_{\\text{dẫn}} = I_{\\text{hd}}^2\\,R_{DS(\\text{on})}(T_j)", note: "Chú ý $R_{DS(\\text{on})}$ tăng khi $T_j$ tăng (thường cho hệ số tăng ở $110^\\circ\\text{C}$)" },
      { name: "Tổn hao chuyển mạch", latex: "P_{\\text{sw}} = E_{\\text{sw}}\\cdot f", note: "Tỷ lệ thuận với tần số đóng cắt $f$ ($E_{\\text{sw}}$ đổi từ mJ sang J: $\\times 10^{-3}$)" },
      { name: "Mạch nhiệt & Nhiệt trở tản nhiệt", latex: "T_j = T_a + P\\,(R_{\\text{th},jc} + R_{\\text{th},cs} + R_{\\text{th},sa})", note: "Suy ra $R_{\\text{th},sa} \\le \\frac{T_{j,\\max} - T_a}{P} - (R_{\\text{th},jc} + R_{\\text{th},cs})$" }
    ],
    componentTable: [
      { device: "TRIAC", voltage: "≤ 800 V", freq: "50 / 60 Hz", strength: "Dẫn 2 chiều, 1 linh kiện gọn rẻ, chuyển mạch tự nhiên", useCase: "Điều chỉnh đèn sợi đốt, lò sưởi, quạt 1 pha công suất nhỏ–vừa" },
      { device: "SCR (Thyristor)", voltage: "600 V – vài kV", freq: "50 / 60 Hz (≤ 400 Hz)", strength: "Chịu dòng áp cực lớn, quá tải tốt, chuyển mạch tự nhiên", useCase: "Chỉnh lưu công suất lớn (động cơ DC cán thép 1 MW), điều áp AC 3 pha" },
      { device: "MOSFET (Si / SiC)", voltage: "Si: ≤ 600 V; SiC: 650–1200 V", freq: "20 kHz – hàng trăm kHz", strength: "Đóng cắt cực nhanh, tổn hao chuyển mạch rất nhỏ, điều khiển bằng áp", useCase: "Nguồn xung 48 V / 100 kHz, Buck/Boost tần số cao, sạc ắc quy" },
      { device: "IGBT", voltage: "600 V – 1700 V+", freq: "2 kHz – 25 kHz", strength: "Kết hợp áp cao + dòng lớn + điều khiển cổng bằng áp như MOSFET", useCase: "Biến tần 3 pha, nghịch lưu năng lượng mặt trời, bếp từ 25 kHz, xe điện" }
    ]
  },
  {
    id: "ch3",
    chapter: "Chương 3",
    title: "Chỉnh lưu (1 pha & 3 pha)",
    tag: "CLO1",
    summary: "Bảng so sánh đầy đủ 7 sơ đồ chỉnh lưu (tải L rất lớn dòng liên tục) và các trường hợp tải thuần trở R / tụ lọc / tải R-L-E.",
    voiceScript: "Chương 3 chiếm trọn Câu 1 của đề thi 2 phẩy 5 điểm. Mẹo nhớ cực nhanh bảng chỉnh lưu tải L rất lớn: với sơ đồ điều khiển đối xứng không có diode xả, công thức luôn có cos an-pha như 0 phẩy 9 U 2 cos an-pha cho cầu 1 pha, 1 phẩy 17 U 2 pha cos an-pha cho tia 3 pha, và 2 phẩy 34 U 2 pha cos an-pha cho cầu 3 pha. Ngược lại, khi là sơ đồ bán điều khiển, có diode xả D 0, hoặc tải thuần trở R không có phần điện áp âm, hệ số giảm một nửa và nhân với 1 cộng cos an-pha! Ví dụ cầu 1 pha bán điều khiển hay cầu 1 pha tải R đều là 0 phẩy 45 U 2 nhân 1 cộng cos an-pha; cầu 3 pha bán điều khiển là 1 phẩy 17 U 2 pha nhân 1 cộng cos an-pha. Cực kỳ lưu ý tia 3 pha tải thuần trở: mốc giới hạn liên tục là an-pha bằng 30 độ, lớn hơn 30 độ phải dùng công thức gián đoạn 0 phẩy 675 U 2 pha nhân 1 cộng cos của an-pha cộng 30 độ!",
    rectifierTable: [
      { topology: "Tia 1 pha + $D_0$", ud: "$0{,}225\\,U_2(1+\\cos\\alpha)$", itb: "$I_d\\frac{\\pi-\\alpha}{2\\pi}$", ihd: "$I_d\\sqrt{\\frac{\\pi-\\alpha}{2\\pi}}$", unmax: "$\\sqrt{2}\\,U_2$", pf: "—" },
      { topology: "Cầu 1 pha điều khiển (4 SCR)", ud: "$0{,}9\\,U_2\\cos\\alpha$", itb: "$I_d/2$", ihd: "$I_d/\\sqrt{2}$", unmax: "$\\sqrt{2}\\,U_2$", pf: "$0{,}9\\cos\\alpha$" },
      { topology: "Biến áp điểm giữa (2 SCR)", ud: "$0{,}9\\,U_2\\cos\\alpha$", itb: "$I_d/2$", ihd: "$I_d/\\sqrt{2}$", unmax: "$2\\sqrt{2}\\,U_2$", pf: "$0{,}636\\cos\\alpha$" },
      { topology: "Cầu 1 pha bán ĐK + $D_0$", ud: "$0{,}45\\,U_2(1+\\cos\\alpha)$", itb: "$I_d\\frac{\\pi-\\alpha}{2\\pi}$", ihd: "$I_d\\sqrt{\\frac{\\pi-\\alpha}{2\\pi}}$", unmax: "$\\sqrt{2}\\,U_2$", pf: "$\\frac{0{,}45(1+\\cos\\alpha)}{\\sqrt{(\\pi-\\alpha)/\\pi}}$" },
      { topology: "Tia 3 pha (3 SCR)", ud: "$1{,}17\\,U_{2f}\\cos\\alpha$", itb: "$I_d/3$", ihd: "$I_d/\\sqrt{3}$", unmax: "$\\sqrt{6}\\,U_{2f}$", pf: "$0{,}675\\cos\\alpha$" },
      { topology: "Cầu 3 pha điều khiển (6 SCR)", ud: "$2{,}34\\,U_{2f}\\cos\\alpha$", itb: "$I_d/3$", ihd: "$I_d/\\sqrt{3}$", unmax: "$\\sqrt{6}\\,U_{2f}$", pf: "$0{,}955\\cos\\alpha$" },
      { topology: "Cầu 3 pha bán ĐK (3 SCR + 3 D)", ud: "$1{,}17\\,U_{2f}(1+\\cos\\alpha)$", itb: "$I_d/3$", ihd: "$I_d/\\sqrt{3}$", unmax: "$\\sqrt{6}\\,U_{2f}$", pf: "—" }
    ],
    items: [
      { name: "Tia 3 pha tải R (hoặc có $D_0$) khi $\\alpha > 30^\\circ$", latex: "U_d = \\frac{3\\sqrt{2}}{2\\pi}U_{2f}\\,[1 + \\cos(\\alpha + 30^\\circ)] = 0{,}675\\,U_{2f}\\,[1 + \\cos(\\alpha + 30^\\circ)]", note: "Chế độ gián đoạn! Khi $\\alpha \\le 30^\\circ$ dòng liên tục dùng $1{,}17\\,U_{2f}\\cos\\alpha$" },
      { name: "Cầu 1 pha điều khiển, tải thuần trở R", latex: "U_d = 0{,}45\\,U_2(1+\\cos\\alpha), \\quad U_R = U_2\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}}", note: "Không có phần áp âm nên $U_d$ khác công thức tải $L$ lớn!" },
      { name: "Tải $R$–$L$–$E$ (động cơ DC / ắc quy)", latex: "I_d = \\frac{U_d - E}{R} \\implies U_d = E + R I_d", note: "Nếu $U_d < E$, van bị phân cực ngược và $I_d = 0$" },
      { name: "Chỉnh lưu cầu 1 pha có tụ lọc $C$", latex: "U_m = \\sqrt{2}\\,U_2 - 2\\Delta U_D, \\quad \\Delta U \\approx \\frac{I_d}{2 f C}, \\quad U_{d,\\text{tb}} \\approx U_m - \\frac{\\Delta U}{2}", note: "Chú ý sụt áp trên 2 diode dẫn nối tiếp nếu đề cho $\\Delta U_D$" }
    ]
  },
  {
    id: "ch5",
    chapter: "Chương 5",
    title: "Điều áp xoay chiều (AC Voltage Controller)",
    tag: "CLO1",
    summary: "Triac / 2 SCR song song ngược 1 pha tải R, tải R-L, 3 pha đấu Y không trung tính và điều khiển theo chu kỳ.",
    voiceScript: "Chương 5 tương ứng với Câu 2 của đề thi 2 phẩy 5 điểm. Trọng tâm nhất là công thức điện áp hiệu dụng trên tải thuần trở một pha: U R bằng U căn bậc hai của 1 trừ an-pha chia pi cộng sin 2 an-pha chia 2 pi. Lưu ý đặc biệt: hệ số công suất của bộ điều áp xoay chiều tải R luôn bằng chính tỷ số U R chia U, và dù tải thuần trở, hệ số công suất vẫn nhỏ hơn 1 vì dòng bị cắt xén sinh sóng hài và trễ pha. Với tải R L, góc kích chỉ điều khiển được khi an-pha lớn hơn hoặc bằng phi bằng ac-tang omega L chia R. Nếu đặt an-pha nhỏ hơn phi bằng xung kích hẹp, chỉ một chiều dẫn gây dòng một chiều làm bão hòa lõi từ!",
    items: [
      { name: "1 pha tải thuần trở R", latex: "U_R = U\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}}, \\quad \\lambda = \\frac{U_R}{U}", note: "Đổi $\\alpha$ sang radian (hoặc $\\alpha^\\circ/180^\\circ$) trước khi bấm máy!" },
      { name: "Dòng qua mỗi SCR / mỗi nửa chu kỳ Triac", latex: "I_{T,\\text{tb}} = \\frac{\\sqrt{2}\\,U(1+\\cos\\alpha)}{2\\pi R}, \\quad I_{T,\\text{hd}} = \\frac{I}{\\sqrt{2}}", note: "Dòng tải hiệu dụng $I = U_R / R$, công suất tải $P = U_R^2/R = I^2 R$" },
      { name: "1 pha tải R–L", latex: "\\varphi = \\arctan\\!\\left(\\frac{\\omega L}{R}\\right), \\quad \\text{dải điều khiển: } \\varphi \\le \\alpha \\le \\pi", note: "Góc tắt dòng $\\beta$ thỏa $\\sin(\\beta-\\varphi) = \\sin(\\alpha-\\varphi)\\,e^{-(\\beta-\\alpha)/\\tan\\varphi}$, góc dẫn $\\gamma = \\beta - \\alpha$" },
      { name: "3 pha tải R đấu Y không trung tính ($0 \\le \\alpha \\le 60^\\circ$)", latex: "U_R = U_f\\sqrt{1 - \\frac{3\\alpha}{2\\pi} + \\frac{3\\sin 2\\alpha}{4\\pi}}, \\quad P = \\frac{3 U_R^2}{R}", note: "Mỗi SCR dẫn 1 nửa chu kỳ của dòng pha: $I_{T,\\text{hd}} = I / \\sqrt{2}$" },
      { name: "Điều khiển theo chu kỳ (đóng $N$ trong $M$ chu kỳ)", latex: "P = P_{\\max}\\frac{N}{M}, \\quad \\lambda = \\sqrt{\\frac{N}{M}}", note: "Đóng cắt tại điểm 0 nên hầu như không có sóng hài, chỉ dùng cho tải quán tính nhiệt lớn (lò điện trở)" }
    ]
  },
  {
    id: "ch4",
    chapter: "Chương 4",
    title: "Bộ biến đổi một chiều DC–DC",
    tag: "CLO2",
    summary: "Băm nối tiếp (Buck), băm tăng áp (Boost), đảo cực (Buck-Boost), Cầu H 4 góc phần tư và bộ 2 chiều nửa cầu.",
    voiceScript: "Chương 4 chiếm trọn Câu 3 của đề thi 2 phẩy 5 điểm. Có 4 sơ đồ chủ lực bạn phải nắm chắc: băm nối tiếp giảm áp Buck có U d bằng d nhân U và nhấp nhô delta I xấp xỉ U nhân d nhân 1 trừ d chia L f; băm tăng áp Boost có U R bằng U nguồn chia 1 trừ d và nhấp nhô delta I L bằng U nguồn nhân d chia L f; cầu H dùng PWM lưỡng cực có U d bằng 2 d trừ 1 nhân U giúp đảo chiều và hãm tái sinh cả 4 góc phần tư; và bộ biến đổi 2 chiều nửa cầu ghép Buck khi nạp với Boost khi xả. Nhớ kiểm tra biên dòng liên tục của bộ Boost tại I L bằng delta I L chia 2!",
    dcdcTable: [
      { type: "Băm nối tiếp (Buck — giảm áp)", vRatio: "$U_d = d\\,U$", ripple: "$\\Delta I \\approx \\frac{U_d(1-d)}{Lf} = \\frac{U d(1-d)}{Lf}$", vSwitch: "$U$" },
      { type: "Băm tăng áp (Boost)", vRatio: "$U_R = \\frac{U_N}{1-d}$", ripple: "$\\Delta I_L = \\frac{U_N d}{Lf}$", vSwitch: "$U_R$" },
      { type: "Tích lũy điện cảm (Buck-Boost)", vRatio: "$U_R = U_N\\frac{d}{1-d}$", ripple: "$\\Delta I_L = \\frac{U_N d}{Lf}$", vSwitch: "$U_N + U_R$" },
      { type: "Cầu H — PWM lưỡng cực", vRatio: "$U_d = (2d-1)U$", ripple: "$\\Delta I = \\frac{(U-U_d)d}{Lf}$", vSwitch: "$U$" }
    ],
    items: [
      { name: "Băm nối tiếp tải $R$–$L$–$E$ (công thức chính xác)", latex: "I_{\\max} = \\frac{U}{R}\\cdot\\frac{1-e^{-t_{\\text{on}}/\\tau}}{1-e^{-T/\\tau}} - \\frac{E}{R}, \\quad I_{\\min} = \\frac{U}{R}\\cdot\\frac{e^{t_{\\text{on}}/\\tau}-1}{e^{T/\\tau}-1} - \\frac{E}{R}", note: "Với $\\tau = L/R$, $t_{\\text{on}} = dT$, $T = 1/f$" },
      { name: "Biên dòng liên tục & Tụ lọc bộ Boost", latex: "I_{L,\\text{biên}} = \\frac{\\Delta I_L}{2}, \\quad I_{R,\\min} = (1-d)I_{L,\\text{biên}}, \\quad \\Delta U = \\frac{I_R d}{f C}", note: "Nếu tải nhẹ hơn $P_{\\min}$ mà giữ nguyên $d$, bộ Boost vào chế độ gián đoạn và áp ra tăng vọt!" },
      { name: "Bộ 2 chiều nửa cầu (Nạp = Buck, Xả = Boost)", latex: "d_{\\text{nạp}} = \\frac{U_{\\text{SC}}}{U_{\\text{DC}}}, \\quad d_{\\text{xả}} = 1 - \\frac{U_{\\text{SC}}}{U_{\\text{DC}}}, \\quad \\Delta I_L = \\frac{U_{\\text{SC}}(1 - U_{\\text{SC}}/U_{\\text{DC}})}{Lf}", note: "Nhấp nhô lớn nhất khi $U_{\\text{SC}} = U_{\\text{DC}}/2$ ($d = 0{,}5$)" }
    ]
  },
  {
    id: "ch6",
    chapter: "Chương 6",
    title: "Nghịch lưu & Biến tần",
    tag: "CLO2",
    summary: "Nghịch lưu 1 pha nửa cầu / cầu H, 3 pha dẫn 180° & 120°, điều chế SPWM và điều khiển động cơ U/f = const.",
    voiceScript: "Chương 6 tương ứng Câu 4 của đề thi 2 phẩy 5 điểm. Với nghịch lưu 1 pha xung vuông, nửa cầu có thành phần cơ bản U 1 bằng 0 phẩy 45 U DC, còn cầu 1 pha gấp đôi là 0 phẩy 9 U DC. Với nghịch lưu áp 3 pha dẫn 180 độ tải đấu sao, thuộc lòng bộ 4 hệ số: áp pha hiệu dụng 0 phẩy 471 U DC, áp dây hiệu dụng 0 phẩy 816 U DC, áp pha cơ bản 0 phẩy 45 U DC và áp dây cơ bản 0 phẩy 78 U DC. Khi điều chế SPWM tuyến tính m a nhỏ hơn hoặc bằng 1: nửa cầu là m a U DC chia 2 căn 2, cầu 1 pha là m a U DC chia căn 2, còn 3 pha áp dây cơ bản là 0 phẩy 612 nhân m a nhân U DC. Trong biến tần kéo động cơ không đồng bộ: dưới tần số định mức giữ U chia f không đổi và bù áp ở tần số rất thấp; trên tần số định mức giữ U không đổi làm giảm từ thông; với tải bơm quạt thì công suất tỷ lệ lập phương với tốc độ!",
    items: [
      { name: "Nghịch lưu 1 pha xung vuông & lệch pha", latex: "\\text{Nửa cầu: } U_1 = 0{,}45U_{\\text{DC}}; \\quad \\text{Cầu 1 pha: } U_1 = 0{,}9U_{\\text{DC}}; \\quad U_n = \\frac{4U_{\\text{DC}}}{n\\pi\\sqrt{2}}\\sin\\frac{n\\beta}{2}", note: "Điều khiển lệch pha có xung rộng $\\beta$ mỗi nửa chu kỳ" },
      { name: "Nghịch lưu áp 3 pha dẫn 180° (tải Y)", latex: "U_f = \\frac{\\sqrt{2}}{3}U_{\\text{DC}} = 0{,}471U_{\\text{DC}}, \\quad U_d = \\sqrt{\\frac{2}{3}}U_{\\text{DC}} = 0{,}816U_{\\text{DC}}", note: "Thành phần cơ bản: $U_{f1} = \\frac{\\sqrt{2}}{\\pi}U_{\\text{DC}} = 0{,}45U_{\\text{DC}}$, $U_{d1} = \\frac{\\sqrt{6}}{\\pi}U_{\\text{DC}} = 0{,}78U_{\\text{DC}}$" },
      { name: "Nghịch lưu áp 3 pha dẫn 120° (tải Y)", latex: "U_f = \\frac{U_{\\text{DC}}}{2}\\sqrt{\\frac{2}{3}} = 0{,}408U_{\\text{DC}}, \\quad U_{f1} = \\frac{4}{\\pi\\sqrt{2}}\\frac{U_{\\text{DC}}}{2}\\sin 60^\\circ = 0{,}39U_{\\text{DC}}", note: "Công suất ra bằng $75\\%$ so với dẫn $180^\\circ$ (hay dẫn $180^\\circ$ lớn hơn $33{,}3\\%$)" },
      { name: "Điều chế SPWM tuyến tính ($0 \\le m_a \\le 1$)", latex: "\\text{Nửa cầu: } U_1 = m_a\\frac{U_{\\text{DC}}}{2\\sqrt{2}}, \\quad \\text{Cầu 1 pha: } U_1 = m_a\\frac{U_{\\text{DC}}}{\\sqrt{2}}, \\quad \\text{3 pha: } U_{d1} = \\frac{\\sqrt{3}}{2\\sqrt{2}}m_a U_{\\text{DC}} = 0{,}612\\,m_a U_{\\text{DC}}", note: "Nhóm hài chính nằm quanh $f_{\\text{hài}} = m_f\\,f$ và $m_f f \\pm 2f$. SVPWM / bơm hài bậc 3 mở rộng tới $U_{d1,\\max} = 0{,}707\\,U_{\\text{DC}}$" },
      { name: "Biến tần & Động cơ không đồng bộ", latex: "n_0 = \\frac{60 f}{p}, \\quad I_{\\text{đm}} = \\frac{P_{\\text{đm}}}{\\sqrt{3}\\,U\\,\\eta\\,\\cos\\varphi}", note: "Dưới $f_{\\text{đm}}$: $U/f = \\text{const}$ (bù IR ở tần số thấp); trên $f_{\\text{đm}}$: $U = U_{\\text{đm}}$. Tải bơm quạt: $P \\propto (f/f_{\\text{đm}})^3$" }
    ]
  }
];

window.DTCS_FLASHCARDS = [
  { tag: "Chương 1", q: "Xung vuông đối xứng biên độ ±U có U_hd, U₁ và THD bằng bao nhiêu?", a: "$U_{\\text{hd}} = U$, $U_1 = \\frac{2\\sqrt{2}}{\\pi}U \\approx 0{,}9U$, $\\text{THD} \\approx 48{,}3\\%$" },
  { tag: "Chương 1", q: "Nguồn sin cấp dòng phi tuyến không sin: thành phần nào của dòng tạo ra công suất tác dụng P?", a: "Chỉ thành phần cơ bản $I_1$: $P = U I_1\\cos\\varphi_1$, còn các sóng hài bậc cao tạo công suất méo $D = \\sqrt{S^2 - P^2 - Q_1^2}$." },
  { tag: "Chương 3", q: "Chỉnh lưu cầu 1 pha 4 SCR cấp tải thuần trở R dùng công thức Ud nào? Có được dùng 0,9·U₂·cosα không?", a: "**KHÔNG** được dùng $0{,}9U_2\\cos\\alpha$! Tải $R$ không có phần áp âm nên phải dùng $U_d = 0{,}45\\,U_2(1 + \\cos\\alpha)$." },
  { tag: "Chương 3", q: "Tia 3 pha tải thuần trở R: mốc góc α giới hạn giữa liên tục và gián đoạn là bao nhiêu?", a: "$\\alpha_{\\text{gh}} = 30^\\circ$. Khi $\\alpha \\le 30^\\circ$: $U_d = 1{,}17U_{2f}\\cos\\alpha$. Khi $\\alpha > 30^\\circ$: $U_d = 0{,}675U_{2f}[1+\\cos(\\alpha+30^\\circ)]$." },
  { tag: "Chương 3", q: "Chỉnh lưu tia 1 pha tải R–L rất lớn, nếu bỏ diode xả D₀ thì điều gì xảy ra?", a: "Năng lượng trong $L$ giữ SCR dẫn sang nửa chu kỳ âm → $u_d$ có phần âm gần bằng phần dương → $U_d \\to 0, I_d \\to 0$. Tải cảm lớn bắt buộc phải có $D_0$." },
  { tag: "Chương 3", q: "Điện áp ngược lớn nhất $U_{N,\\max}$ trên van trong chỉnh lưu 3 pha (tia & cầu) và 1 pha (cầu vs điểm giữa)?", a: "Cầu 1 pha: $\\sqrt{2}U_2$; Biến áp điểm giữa: $2\\sqrt{2}U_2$; Tia 3 pha & Cầu 3 pha: $\\sqrt{6}U_{2f}$." },
  { tag: "Chương 5", q: "Bộ điều áp xoay chiều 1 pha tải thuần trở R có hệ số công suất λ bằng gì? Tại sao λ < 1?", a: "$\\lambda = U_R/U < 1$. Dù tải thuần trở nhưng dòng bị cắt xén không còn hình sin (chứa sóng hài) và thành phần cơ bản bị trễ pha nên $S > P$." },
  { tag: "Chương 5", q: "Điều áp AC 1 pha tải R–L: điều gì xảy ra nếu dùng xung kích hẹp và đặt α < φ?", a: "Xung hẹp tới khi chiều ngược lại vẫn còn dẫn nên van chiều này không mở được → chỉ 1 chiều dẫn → sinh dòng DC gây bão hòa lõi từ & phát nóng! Khắc phục: dùng xung rộng, chuỗi xung hoặc giới hạn $\\alpha \\ge \\varphi$." },
  { tag: "Chương 2", q: "Hệ số an toàn điện áp k_U và dòng điện k_I tiêu chuẩn cần nêu trong câu CLO2 là bao nhiêu?", a: "$k_U \\approx 1{,}5 \\div 2{,}5$ và $k_I \\approx 1{,}5 \\div 2$. Luôn viết rõ câu “Chọn ... vì ...” và chọn cấp điện áp/dòng thương mại gần nhất phía trên." },
  { tag: "Chương 2", q: "Chọn van nhanh cho 4 vùng ứng dụng: 220V/50Hz đèn sợi đốt, 48V/100kHz, 400V/8kHz/15kW, 1MW chỉnh lưu lưới?", a: "Đèn 220V/50Hz → **TRIAC**; 48V/100kHz → **MOSFET**; 400V/8kHz/15kW → **IGBT**; 1MW chỉnh lưu lưới → **SCR**." },
  { tag: "Chương 4", q: "Băm tăng áp (Boost): điều kiện biên dòng liên tục là gì? Nếu tải nhẹ hơn mức này mà giữ d thì sao?", a: "Biên liên tục khi $I_L = \\Delta I_L/2$ ($I_{R,\\min} = (1-d)\\Delta I_L/2$). Nếu tải nhỏ hơn mà giữ nguyên $d$, dòng gián đoạn làm điện áp ra vọt cao vượt quá $U_N/(1-d)$!" },
  { tag: "Chương 4", q: "Cầu H dùng PWM lưỡng cực vs PWM đơn cực: công thức Ud và ưu điểm của đơn cực?", a: "Lưỡng cực: $U_d = (2d-1)U$, $\\Delta I = (U-U_d)d/(Lf)$. Đơn cực có tần số nhấp nhô hiệu dụng $2f$ và áp chỉ đổi giữa $0$ và $U$ nên $\\Delta I$ nhỏ hơn khoảng 2–2,4 lần!" },
  { tag: "Chương 4", q: "Vì sao thường không xả siêu tụ xuống dưới một nửa điện áp cực đại ($U < U_{\\max}/2$)?", a: "Vì năng lượng $W = \\frac{1}{2}CU^2$ nên nửa trên ($U_{\\max}/2 \\to U_{\\max}$) đã chứa tới **$75\\%$ năng lượng**. Nửa dưới chỉ còn $25\\%$ nhưng dòng $I = P/U$ tăng vọt rất lớn." },
  { tag: "Chương 6", q: "Công thức điện áp dây cơ bản $U_{d1}$ của nghịch lưu 3 pha SPWM tuyến tính và giới hạn SVPWM?", a: "SPWM tuyến tính ($m_a \\le 1$): $U_{d1} = 0{,}612\\,m_a U_{\\text{DC}}$. Dùng SVPWM hoặc bơm hài bậc 3 tăng tối đa thêm $15{,}5\\%$ lên $U_{d1,\\max} = 0{,}707\\,U_{\\text{DC}}$." },
  { tag: "Chương 6", q: "So sánh nghịch lưu áp 3 pha dẫn 180° và dẫn 120°?", a: "Dẫn $180^\\circ$ tận dụng $U_{\\text{DC}}$ tốt hơn (công suất lớn hơn $33{,}3\\%$), nhưng cần thời gian chết (dead-time) chống trùng dẫn. Dẫn $120^\\circ$ có khoảng nghỉ $60^\\circ$ an toàn nhưng công suất nhỏ hơn." },
  { tag: "Chương 6", q: "Biến tần chạy động cơ ở 5 Hz (rất thấp) và ở 60 Hz (trên định mức) khác nhau ra sao?", a: "Ở $5\\text{ Hz}$ phải **bù điện áp (bù IR)** vì sụt áp điện trở stator làm giảm từ thông. Ở $60\\text{ Hz}$ áp chạm trần $U_{\\text{đm}}$ nên từ thông giảm tỷ lệ $f_{\\text{đm}}/f$ → không kéo được mômen định mức." }
];

window.DTCS_MINDMAPS = [
  {
    id: "mm-basics",
    title: "Sơ đồ tư duy 1: Các Khái Niệm Cơ Bản Điện Tử Công Suất",
    source: "Xuất trực tiếp từ NotebookLM Studio",
    tree: {
      name: "Các Khái Niệm Cơ Bản Điện Tử Công Suất",
      children: [
        { name: "Trị Trung Bình (DC)", children: [
          { name: "Công thức: X_tb = (1/T) ∫ x(t) dt — xác định mức một chiều DC" },
          { name: "Sin toàn chu kỳ = 0 | Sin nửa chu kỳ = Vm/π ≈ 0,318 Vm | PWM đơn cực = D·Vm" },
          { name: "Ứng dụng: Điều khiển tốc độ động cơ DC, chỉnh điện áp bằng hệ số lấp đầy D" }
        ]},
        { name: "Trị Hiệu Dụng (RMS)", children: [
          { name: "Công thức: X_hd = √((1/T) ∫ x²(t) dt) — giá trị DC sinh nhiệt tương đương" },
          { name: "Sin: Vp/√2 | Vuông ±Vp: Vp | PWM đơn cực: Vp·√D | Tam giác: Vp/√3" },
          { name: "Ứng dụng: Tính công suất tiêu tán, tổn hao dẫn và bảo vệ quá dòng" }
        ]},
        { name: "Công Suất & Hệ Số Công Suất (PF)", children: [
          { name: "P = (1/T) ∫ v(t)i(t) dt — lưu ý chung: P ≠ V_tb · I_tb" },
          { name: "Tải thuần trở R: p(t) ≥ 0 | Tải R–L: dòng trễ pha, có khoảng trả năng lượng về nguồn" },
          { name: "PF (λ) = P / S; tải phi tuyến có PF < 1 do cả lệch pha lẫn méo dòng" }
        ]},
        { name: "Sóng Hài (THD) & Nhiễu (EMI)", children: [
          { name: "THD = √(V₂² + V₃² + ...) / V₁ — khắc phục bằng lọc LC/LCL và SPWM" },
          { name: "Nhiễu dẫn & nhiễu bức xạ do dv/dt, di/dt cao khi đóng cắt van" },
          { name: "Khắc phục EMI: Lọc EMI đầu vào, cách ly opto/biến áp, nối đất & PCB chuẩn" }
        ]},
        { name: "Hệ Thống ĐTCS 5 Khối", children: [
          { name: "Nguồn (AC/DC) → Driver công suất (IGBT/MOSFET/SCR) → Động cơ/Tải → Cảm biến → Bộ điều khiển khép kín" }
        ]}
      ]
    }
  },
  {
    id: "mm-devices",
    title: "Sơ đồ tư duy 2: Các Linh Kiện Bán Dẫn Công Suất",
    source: "Xuất trực tiếp từ NotebookLM Studio",
    tree: {
      name: "Các Linh Kiện Bán Dẫn Công Suất",
      children: [
        { name: "Đặc tính chung & Vùng an toàn SOA", children: [
          { name: "ON: sụt áp nhỏ, tổn hao dẫn nhỏ | OFF: dòng rò ≈ 0 | Tổn hao lớn nhất lúc chuyển mạch" },
          { name: "FBSOA (khi dẫn): giới hạn I_C(max), P_max, phá hủy thứ cấp, V_CE(max)" },
          { name: "RBSOA (khi tắt): giới hạn dòng tắt, áp đỉnh và tốc độ dV/dt, dI/dt" },
          { name: "Nhiệt độ: P_cho_phép = (T_j(max) - T_C) / R_θJC" }
        ]},
        { name: "Diode công suất", children: [
          { name: "Cấu trúc p-n, không điều khiển; tổn hao dẫn P_F = U_TO·I_AV + r_F·I_RMS²" },
          { name: "Loại: Diode thường (50/60 Hz), FRD (t_rr chục–trăm ns), Schottky (áp thấp, tần số rất cao), Freewheeling (xả tải cảm)" },
          { name: "Phục hồi ngược: E_rr ≈ 0,5·I_rr·t_rr·V_R → dùng mạch snubber RC dập quá áp" }
        ]},
        { name: "Transistor BJT & MOSFET", children: [
          { name: "BJT: điều khiển dòng I_C = β·I_B, 3 vùng cắt/khuếch đại/bão hòa, V_CE(sat) ≈ 1–1,5 V" },
          { name: "MOSFET: điều khiển áp cổng G, công suất lái cực nhỏ, đóng cắt rất nhanh (hàng chục–trăm kHz)" },
          { name: "Lưu ý thi: R_DS(on) của MOSFET tăng theo nhiệt độ T_j" }
        ]},
        { name: "Thyristor (SCR) & TRIAC", children: [
          { name: "SCR (P1-N1-P2-N2): khóa bán điều khiển — chỉ mở bằng xung G, tự khóa khi dòng < I_TG" },
          { name: "Bảo vệ SCR: giới hạn du/dt, di/dt; chọn điện áp ngược an toàn k_U ≈ 1,5–2,5" },
          { name: "TRIAC: tương đương 2 SCR song song ngược, dẫn 2 chiều (MT1, MT2, G), điều khiển đối xứng tránh sinh thành phần DC" }
        ]},
        { name: "IGBT, GTO, IGCT & MCT", children: [
          { name: "IGBT: cổng MOS (áp) + thân BJT (dòng/áp lớn), vua của dải 400–1200 V và 2–25 kHz" },
          { name: "GTO/IGCT: thyristor tắt được bằng cực G cho công suất cực lớn 6–10 kV" }
        ]}
      ]
    }
  }
];
