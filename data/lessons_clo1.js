window.DTCS_LESSONS_CLO1 = [
  {
    id: "bai-1",
    number: 1,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 1",
    title: "Các đại lượng cơ bản & Công suất phi tuyến",
    duration: "25 phút",
    levels: ["CB", "VD"],
    summary: "Tính dòng trung bình, hiệu dụng, hệ số hình dạng, độ méo hài THD của xung vuông và tam giác công suất S–P–Q₁–D khi dòng phi tuyến.",
    circuitId: "basic_waveforms",
    waveform: {
      mode: "pulse_basic",
      title: "Mô phỏng trực quan xung dòng chữ nhật & xung vuông đối xứng",
      params: { D: 0.4, Im: 20, phiDeg: 30 }
    },
    voiceScript: "Chào bạn, chúng ta bắt đầu Bài 1 về các đại lượng cơ bản. Bài này luyện 3 kỹ năng sống còn cho cả môn học. Thứ nhất, với xung chữ nhật đơn cực biên độ 20 ampe và hệ số lấp đầy 0 phẩy 4, trị trung bình nhân thẳng với D ra 8 ampe, nhưng trị hiệu dụng phải nhân với căn bậc hai của D ra 12 phẩy 65 ampe — tuyệt đối đừng quên dấu căn! Thứ hai, với xung vuông đối xứng cộng trừ 100 vôn, trị hiệu dụng đúng bằng biên độ 100 vôn, thành phần cơ bản U 1 bằng 0 phẩy 9 nhân 100 bằng 90 vôn, từ đó tính ra độ méo hài THD là 48 phẩy 4 phần trăm. Thứ ba, cực kỳ quan trọng ở câu c: điện áp nguồn hình sin 220 vôn nhưng dòng là xung chữ nhật cộng trừ 10 ampe. Vì điện áp chỉ có hài bậc 1, chỉ thành phần cơ bản của dòng I 1 bằng 9 ampe mới tạo công suất tác dụng P bằng 1714 phẩy 7 oát và phản kháng Q 1 bằng 990 var. Phần còn lại giữa S bình phương trừ P bình phương trừ Q 1 bình phương chính là công suất méo D bằng 959 VA!",
    problemIntro: "Thực hành tính nhanh các đại lượng trung bình, hiệu dụng, méo hài và công suất trong mạch có dạng sóng không sin.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Một van dẫn dòng dạng xung chữ nhật biên độ $20\\text{ A}$, hệ số lấp đầy $D = 0{,}4$. Tính dòng trung bình $I_{\\text{tb}}$, dòng hiệu dụng $I_{\\text{hd}}$ và hệ số hình dạng $K_{\\text{hd}}$.",
        hint: "Trong một chu kỳ $T$, dòng bằng $I_m$ trong khoảng $DT$ và bằng $0$ trong phần còn lại. Nhớ trị trung bình tỷ lệ với $D$, còn trị hiệu dụng tỷ lệ với $\\sqrt{D}$.",
        steps: [
          {
            title: "Bước 1 — Dòng trung bình và dòng hiệu dụng",
            math: "I_{\\text{tb}} = D\\cdot I_m = 0{,}4 \\cdot 20 = 8\\text{ A}\\\\ I_{\\text{hd}} = I_m\\sqrt{D} = 20\\sqrt{0{,}4} = 12{,}65\\text{ A}",
            explain: "Khi tính trị hiệu dụng, ta bình phương dòng $I_m^2$, lấy trung bình theo $D$ được $D\\cdot I_m^2$, rồi khai căn bậc hai nên còn $I_m\\sqrt{D}$."
          },
          {
            title: "Bước 2 — Hệ số hình dạng",
            math: "K_{\\text{hd}} = \\frac{I_{\\text{hd}}}{I_{\\text{tb}}} = \\frac{12{,}65}{8} = 1{,}58",
            explain: "Hệ số hình dạng luôn $\\ge 1$ (chỉ bằng $1$ với dòng DC phẳng). Xung càng hẹp ($D$ càng nhỏ) thì $K_{\\text{hd}} = 1/\\sqrt{D}$ càng lớn, sinh nhiệt tổn hao $I_{\\text{hd}}^2 R$ càng mạnh."
          }
        ],
        answer: "$I_{\\text{tb}} = 8\\text{ A}$; $I_{\\text{hd}} = 12{,}65\\text{ A}$; $K_{\\text{hd}} = 1{,}58$"
      },
      {
        label: "b",
        level: "CB",
        question: "Điện áp xung vuông đối xứng $\\pm 100\\text{ V}$. Tính điện áp hiệu dụng $U$, điện áp hiệu dụng thành phần cơ bản $U_1$ và tổng méo hài $\\text{THD}$.",
        hint: "Với xung vuông đối xứng biên độ $\\pm U_m$, bình phương của sóng luôn là hằng số $U_m^2$. Thành phần cơ bản Fourier có biên độ $\\frac{4 U_m}{\\pi}$.",
        steps: [
          {
            title: "Bước 1 — Trị hiệu dụng và thành phần cơ bản",
            math: "U = U_m = 100\\text{ V}\\\\ U_1 = \\frac{4U_m}{\\pi\\sqrt{2}} = \\frac{2\\sqrt{2}}{\\pi}U_m \\approx 0{,}9 \\cdot 100 = 90\\text{ V}",
            explain: "Trong công thức Fourier, hệ số hiệu dụng của hài bậc 1 xung vuông đối xứng là $\\frac{2\\sqrt{2}}{\\pi} \\approx 0{,}9003 \\approx 0{,}9$."
          },
          {
            title: "Bước 2 — Độ méo hài tổng THD",
            math: "\\text{THD} = \\frac{\\sqrt{U^2 - U_1^2}}{U_1} = \\frac{\\sqrt{100^2 - 90^2}}{90} = 0{,}484 = 48{,}4\\%",
            explain: "Nếu dùng giá trị chính xác $U_1 = 90{,}03\\text{ V}$ sẽ ra $48{,}3\\%$; cả hai mức $48{,}3\\%$ và $48{,}4\\%$ đều đúng chuẩn theo bảng công thức."
          }
        ],
        answer: "$U = 100\\text{ V}$; $U_1 = 90\\text{ V}$; $\\text{THD} = 48{,}4\\%$"
      },
      {
        label: "c",
        level: "VD",
        question: "Nguồn sin $220\\text{ V}, 50\\text{ Hz}$ cấp dòng chữ nhật $\\pm 10\\text{ A}$, thành phần cơ bản của dòng trễ pha $30^\\circ$ so với điện áp. Tính $P, S, Q_1$, công suất méo $D$ và hệ số công suất $\\lambda$.",
        hint: "Điện áp là sin thuần nên chỉ hài bậc 1 của dòng ($I_1 = 0{,}9 I$) sinh công suất $P$ và $Q_1$. Đừng quên công thức $S^2 = P^2 + Q_1^2 + D^2$!",
        steps: [
          {
            title: "Bước 1 — Trị hiệu dụng và thành phần cơ bản của dòng",
            math: "I = 10\\text{ A}, \\quad I_1 = 0{,}9\\cdot I = 9\\text{ A}",
            explain: "Dòng chữ nhật đối xứng $\\pm 10\\text{ A}$ có dạng giống hệt xung vuông câu b nên $I_{\\text{hd}} = 10\\text{ A}$ và $I_1 = 0{,}9 I = 9\\text{ A}$."
          },
          {
            title: "Bước 2 — Tính $P, S, Q_1$ và công suất méo $D$",
            math: "P = U I_1\\cos\\varphi_1 = 220 \\cdot 9 \\cdot \\cos 30^\\circ = 1714{,}7\\text{ W}\\\\ S = U I = 220 \\cdot 10 = 2200\\text{ VA}\\\\ Q_1 = U I_1\\sin\\varphi_1 = 220 \\cdot 9 \\cdot \\sin 30^\\circ = 990\\text{ var}\\\\ D = \\sqrt{S^2 - P^2 - Q_1^2} = \\sqrt{2200^2 - 1714{,}7^2 - 990^2} = 959\\text{ VA}",
            explain: "Các hài bậc 3, 5, 7... của dòng không tìm thấy tần số tương ứng ở điện áp sin nên tích phân trung bình bằng $0$ — chúng chỉ làm tăng dòng hiệu dụng và tạo công suất méo $D$."
          },
          {
            title: "Bước 3 — Hệ số công suất tổng",
            math: "\\lambda = \\frac{P}{S} = \\frac{1714{,}7}{2200} = 0{,}779 = \\underbrace{\\frac{I_1}{I}}_{0{,}9} \\cdot \\underbrace{\\cos\\varphi_1}_{0{,}866}",
            explain: "Nhìn công thức tích ta thấy rõ: hệ số công suất bị giảm vì CẢ hai lý do — méo dạng ($0{,}9$) và trễ pha ($\\cos 30^\\circ = 0{,}866$)."
          }
        ],
        answer: "$P = 1714{,}7\\text{ W}$; $S = 2200\\text{ VA}$; $Q_1 = 990\\text{ var}$; $D = 959\\text{ VA}$; $\\lambda = 0{,}779$"
      }
    ],
    pitfalls: [
      "Lấy $P = U I\\cos 30^\\circ = 220 \\cdot 10 \\cdot \\cos 30^\\circ$ là SAI hoàn toàn! Phải dùng $I_1 = 9\\text{ A}$ chứ không phải $I = 10\\text{ A}$.",
      "Nhầm lẫn đơn vị: $P$ tính bằng $\\text{W}$, $Q_1$ tính bằng $\\text{var}$, còn $S$ và $D$ tính bằng $\\text{VA}$."
    ]
  },
  {
    id: "bai-2",
    number: 2,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 3",
    title: "Chỉnh lưu tia một pha có điều khiển (Tải R vs R–L + D₀)",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "So sánh sâu hai chế độ kinh điển của chỉnh lưu nửa sóng có điều khiển: tải thuần trở R và tải cảm lớn có/không có diode xả D₀.",
    circuitId: "rect_1p_half",
    waveform: {
      mode: "rect_1p_half",
      title: "Mô phỏng chỉnh lưu tia 1 pha (kéo góc α và bật/tắt tải cảm + D₀)",
      params: { U: 220, R: 15, alphaDeg: 60, loadType: "RL_D0" }
    },
    voiceScript: "Bài 2 là bài mở màn cho chỉnh lưu có điều khiển, cực dễ hiểu bản chất vai trò của cuộn cảm L và diode xả D 0. Nguồn 220 vôn, góc kích an-pha bằng 60 độ. Ở câu a, tải thuần trở R bằng 15 ôm: thyristor chỉ dẫn từ an-pha đến pi rồi tự tắt khi điện áp về 0. Điện áp trung bình U d bằng 74 phẩy 28 vôn, dòng trung bình 4 phẩy 95 ampe, nhưng lưu ý điện áp hiệu dụng U R bằng 139 phẩy 53 vôn cao hơn nhiều so với U d nên công suất tải là 1297 phẩy 9 oát. Ở câu b, khi mắc thêm cuộn cảm L rất lớn và diode xả D 0 song song tải: dòng tải phẳng lỳ bằng I d bằng 4 phẩy 95 ampe. Lúc điện áp nguồn âm từ pi đến 2 pi cộng an-pha, diode D 0 mở ra kẹp u d bằng 0 và xả dòng giúp thyristor khóa ngay! Do đó U d vẫn bằng 74 phẩy 28 vôn, còn thyristor chỉ dẫn 120 độ trong 360 độ nên I T trung bình bằng một phần ba I d, còn D 0 gánh hai phần ba chu kỳ là 240 độ! Ở câu c, nếu bỏ D 0 đi khi L rất lớn thì năng lượng cuộn cảm kéo thyristor dẫn sang tận nửa chu kỳ âm, phần diện tích âm triệt tiêu phần dương làm U d tụt về 0!",
    problemIntro: "Bộ chỉnh lưu một thyristor, nguồn $U = 220\\text{ V}, f = 50\\text{ Hz}, \\alpha = 60^\\circ$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Tải thuần trở $R = 15\\,\\Omega$: vẽ dạng sóng $u_d, i_d$; tính $U_d, I_d$, điện áp hiệu dụng trên tải $U_R$, công suất tải $P$, hệ số công suất $\\lambda$ và điện áp lớn nhất đặt lên thyristor $U_{T,\\max}$.",
        hint: "Tích phân nửa sóng từ $\\alpha$ đến $\\pi$. Chú ý $P = U_R^2/R$ (dùng trị hiệu dụng $U_R$, KHÔNG dùng $U_d^2/R$!).",
        steps: [
          {
            title: "Bước 1 — Phân tích dạng sóng $u_d, i_d$",
            math: "u_d(\\theta) = \\begin{cases} \\sqrt{2}\\,U\\sin\\theta & \\alpha \\le \\theta \\le \\pi \\\\ 0 & \\pi < \\theta < 2\\pi + \\alpha \\end{cases}, \\quad i_d(\\theta) = \\frac{u_d(\\theta)}{R}",
            explain: "Thyristor mở tại $\\theta = \\alpha = 60^\\circ$ và tự khóa tại $\\theta = \\pi = 180^\\circ$ khi điện áp nguồn đổi dấu âm. Vì tải thuần trở, $i_d$ đồng dạng hoàn toàn với $u_d$."
          },
          {
            title: "Bước 2 — Điện áp trung bình $U_d$ và dòng trung bình $I_d$",
            math: "U_d = \\frac{1}{2\\pi}\\int_\\alpha^\\pi \\sqrt{2}\\,U\\sin\\theta\\,d\\theta = \\frac{\\sqrt{2}\\,U}{2\\pi}(1+\\cos\\alpha) = \\frac{311{,}13}{2\\pi}(1+0{,}5) = 74{,}28\\text{ V}\\\\ I_d = \\frac{U_d}{R} = \\frac{74{,}28}{15} = 4{,}95\\text{ A}",
            explain: "Hệ số $\\frac{\\sqrt{2}}{2\\pi} \\approx 0{,}225$, nên có thể nhớ nhanh $U_d = 0{,}225\\,U(1+\\cos\\alpha)$."
          },
          {
            title: "Bước 3 — Điện áp hiệu dụng $U_R$, dòng hiệu dụng $I$ và công suất tải $P$",
            math: "U_R = U\\sqrt{\\frac{\\pi - \\alpha}{2\\pi} + \\frac{\\sin 2\\alpha}{4\\pi}} = 220\\sqrt{\\frac{1}{3} + 0{,}0689} = 139{,}53\\text{ V}\\\\ I = \\frac{U_R}{R} = \\frac{139{,}53}{15} = 9{,}30\\text{ A}, \\quad P = \\frac{U_R^2}{R} = \\frac{139{,}53^2}{15} = 1297{,}9\\text{ W}",
            explain: "Với $\\alpha = 60^\\circ = \\pi/3$, ta có $(\\pi-\\alpha)/(2\\pi) = 120^\\circ/360^\\circ = 0{,}3333$ và $\\sin 120^\\circ / (4\\pi) = 0{,}866/(12{,}566) = 0{,}0689$."
          },
          {
            title: "Bước 4 — Hệ số công suất và điện áp cực đại đặt lên thyristor",
            math: "\\lambda = \\frac{P}{U I} = \\frac{1297{,}9}{220 \\cdot 9{,}30} = 0{,}634, \\quad U_{T,\\max} = \\sqrt{2}\\,U = 311{,}1\\text{ V}",
            explain: "Thyristor chịu điện áp cực đại $311{,}1\\text{ V}$ theo cả chiều thuận (khi chờ kích trong khoảng $0 \\to \\alpha$) và chiều ngược (đỉnh nửa chu kỳ âm tại $3\\pi/2$)."
          }
        ],
        answer: "$U_d = 74{,}28\\text{ V}$; $I_d = 4{,}95\\text{ A}$; $U_R = 139{,}53\\text{ V}$; $P = 1297{,}9\\text{ W}$; $\\lambda = 0{,}634$; $U_{T,\\max} = 311{,}1\\text{ V}$"
      },
      {
        label: "b",
        level: "VD",
        question: "Tải $R = 15\\,\\Omega$ nối tiếp điện cảm rất lớn, có diode xả $D_0$: vẽ dạng sóng; tính $U_d, I_d$, dòng trung bình và hiệu dụng qua thyristor và qua $D_0$.",
        hint: "Diode $D_0$ kẹp $u_d = 0$ ở nửa chu kỳ âm nên dạng sóng $u_d$ giống hệt câu a! Còn dòng tải phẳng $i_d(t) = I_d$, chia luân phiên giữa SCR (rộng $\\pi-\\alpha$) và $D_0$ (rộng $\\pi+\\alpha$).",
        steps: [
          {
            title: "Bước 1 — Dạng sóng & giá trị $U_d, I_d$",
            math: "U_d = 74{,}28\\text{ V}, \\quad I_d = \\frac{U_d}{R} = 4{,}95\\text{ A}",
            explain: "Thyristor dẫn từ $\\alpha$ đến $\\pi$ ($u_d = u$). Ngay khi $u$ đổi dấu tại $\\pi$, $D_0$ dẫn từ $\\pi$ đến $2\\pi + \\alpha$ giữ $u_d = 0$ và nhận toàn bộ dòng tải phẳng $I_d$."
          },
          {
            title: "Bước 2 — Dòng trung bình và hiệu dụng qua SCR và $D_0$",
            math: "I_{T,\\text{tb}} = I_d\\frac{\\pi - \\alpha}{2\\pi} = 4{,}95\\cdot\\frac{120^\\circ}{360^\\circ} = 1{,}65\\text{ A}, \\quad I_{T,\\text{hd}} = I_d\\sqrt{\\frac{\\pi - \\alpha}{2\\pi}} = 4{,}95\\sqrt{\\frac{1}{3}} = 2{,}86\\text{ A}\\\\ I_{D_0,\\text{tb}} = I_d\\frac{\\pi + \\alpha}{2\\pi} = 4{,}95\\cdot\\frac{240^\\circ}{360^\\circ} = 3{,}30\\text{ A}, \\quad I_{D_0,\\text{hd}} = I_d\\sqrt{\\frac{\\pi + \\alpha}{2\\pi}} = 4{,}95\\sqrt{\\frac{2}{3}} = 4{,}04\\text{ A}",
            explain: "Kiểm tra nhanh rất hay: $I_{T,\\text{tb}} + I_{D_0,\\text{tb}} = 1{,}65 + 3{,}30 = 4{,}95\\text{ A} = I_d$, và $I_{T,\\text{hd}}^2 + I_{D_0,\\text{hd}}^2 = 2{,}86^2 + 4{,}04^2 \\approx 4{,}95^2 = I_d^2$!"
          }
        ],
        answer: "$U_d = 74{,}28\\text{ V}$; $I_d = 4{,}95\\text{ A}$; SCR: $1{,}65\\text{ A} / 2{,}86\\text{ A}$; $D_0$: $3{,}30\\text{ A} / 4{,}04\\text{ A}$"
      },
      {
        label: "c",
        level: "NC",
        question: "Nếu bỏ $D_0$ trong trường hợp b), $U_d$ thay đổi thế nào? Giải thích.",
        hint: "Nghĩ về năng lượng $\\frac{1}{2}LI^2$ tích trữ trong cuộn cảm khi điện áp nguồn đổi dấu âm tại $\\theta = \\pi$.",
        steps: [
          {
            title: "Phân tích hiện tượng vật lý",
            math: "L \\to \\infty \\implies u_d \\text{ có diện tích âm} \\approx \\text{diện tích dương} \\implies U_d \\to 0, \\; I_d \\to 0",
            explain: "Không có $D_0$, năng lượng tích trong cuộn cảm $L$ tạo sức điện động tự cảm duy trì dòng qua tải và ép thyristor tiếp tục dẫn sang nửa chu kỳ âm, khiến $u_d$ nhận giá trị âm. Khi $L \\to \\infty$, diện tích phần âm gần bằng phần dương nên trị trung bình $U_d \\to 0$ và $I_d \\to 0$. Vì vậy chỉnh lưu tia 1 pha có tải cảm lớn **bắt buộc phải có diode xả $D_0$**."
          }
        ],
        answer: "$U_d \\to 0$ và $I_d \\to 0$ khi $L \\to \\infty$ do xuất hiện phần điện áp âm triệt tiêu phần dương."
      }
    ],
    pitfalls: [
      "Tính công suất câu a bằng $U_d \\cdot I_d = 368\\text{ W}$ là SAI (chỉ đúng khi dòng phẳng không gợn!). Tải thuần trở bắt buộc dùng $P = U_R^2 / R = 1297{,}9\\text{ W}$.",
      "Quên kiểm tra tổng góc dẫn của SCR ($\\pi-\\alpha$) và $D_0$ ($\\pi+\\alpha$) cộng lại phải đúng bằng $2\\pi = 360^\\circ$."
    ]
  },
  {
    id: "bai-3",
    number: 3,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 3",
    title: "Cầu một pha bán điều khiển cấp cho động cơ DC",
    duration: "25 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Sơ đồ cầu 1 pha bán ĐK (2 SCR + 2 Diode + D₀) cấp tải R–L–E động cơ DC, tính dòng nguồn i₂ và so sánh với cầu đối xứng 4 SCR.",
    circuitId: "rect_1p_halfctrl",
    waveform: {
      mode: "rect_1p_bridge_semi",
      title: "Mô phỏng cầu 1 pha bán ĐK cấp động cơ DC (đổi góc α xem vùng cắt E = 100 V)",
      params: { U2: 220, R: 1.5, E: 100, alphaDeg: 60 }
    },
    voiceScript: "Bài 3 rất hay ra thi vì gắn trực tiếp với tải động cơ một chiều R L E. Chúng ta có cầu 1 pha bán điều khiển gồm 2 thyristor, 2 diode và diode xả D 0, điện áp thứ cấp 220 vôn, phần ứng R bằng 1 phẩy 5 ôm, sức phản điện động E bằng 100 vôn và góc kích 60 độ. Nhờ có diode xả, điện áp ra không bao giờ âm nên U d bằng 0 phẩy 45 nhân 220 nhân 1 cộng cos 60 độ bằng 148 phẩy 5 vôn. Dòng phần ứng bằng U d trừ E chia R bằng 32 phẩy 33 ampe. Điểm ăn tiền ở bài này là góc dẫn: trong cả chu kỳ 360 độ, mỗi thyristor dẫn 120 độ từ an-pha đến pi, còn D 0 dẫn hai lần mỗi lần an-pha bằng 60 độ nên tổng góc dẫn của D 0 cũng là 120 độ! Do đó dòng qua SCR và D 0 tình cờ bằng nhau luôn: trung bình 10 phẩy 78 ampe, hiệu dụng 18 phẩy 67 ampe. Còn dòng thứ cấp nguồn i 2 chỉ khác 0 trong hai khoảng rộng 120 độ nên I 2 hiệu dụng bằng I d nhân căn 2 phần 3 bằng 26 phẩy 40 ampe, suy ra hệ số công suất lam-đa bằng 0 phẩy 827. Ở câu d, nếu đổi sang cầu đối xứng 4 SCR tại an-pha 60 độ, U d chỉ còn 0 phẩy 9 nhân 220 nhân cos 60 bằng 99 vôn, nhỏ hơn E bằng 100 vôn nên động cơ không nhận được dòng!",
    problemIntro: "Cầu bán điều khiển (2 thyristor, 2 diode) có diode xả $D_0$ song song tải, $U_2 = 220\\text{ V}, 50\\text{ Hz}$. Phần ứng động cơ DC có $R = 1{,}5\\,\\Omega, E = 100\\text{ V}, L$ rất lớn, $\\alpha = 60^\\circ$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Vẽ sơ đồ và dạng sóng $u_d, i_{T1}, i_{D0}, i_2$.",
        hint: "Chia chu kỳ $2\\pi$ thành 4 đoạn: $(0,\\alpha)$ là $D_0$ dẫn; $(\\alpha,\\pi)$ là $T_1$ và diode đối diện dẫn; $(\\pi,\\pi+\\alpha)$ là $D_0$ dẫn; $(\\pi+\\alpha,2\\pi)$ là $T_2$ và diode đối diện dẫn.",
        steps: [
          {
            title: "Phân tích từng khoảng dẫn trong chu kỳ $2\\pi$",
            math: "\\begin{aligned} &\\theta \\in [\\alpha,\\,\\pi]:\\; T_1\\text{ và diode đối diện dẫn } \\Rightarrow u_d = u_2,\\; i_{T1}=I_d,\\; i_2=+I_d \\\\ &\\theta \\in [\\pi,\\,\\pi+\\alpha]:\\; D_0\\text{ xả dòng } \\Rightarrow u_d = 0,\\; i_{D0}=I_d,\\; i_2=0 \\\\ &\\theta \\in [\\pi+\\alpha,\\,2\\pi]:\\; T_2\\text{ và diode đối diện dẫn } \\Rightarrow u_d = -u_2,\\; i_2=-I_d \\end{aligned}",
            explain: "Dòng thứ cấp nguồn $i_2$ có dạng xung chữ nhật đối xứng $\\pm I_d$, mỗi xung rộng $\\pi - \\alpha = 120^\\circ$ (có khoảng nghỉ bằng $0$ rộng $\\alpha = 60^\\circ$ giữa hai nửa chu kỳ)."
          }
        ],
        answer: "Xem sơ đồ mạch và bộ mô phỏng dạng sóng tương tác phía trên."
      },
      {
        label: "b",
        level: "VD",
        question: "Tính $U_d, I_d$; dòng trung bình, hiệu dụng qua thyristor và qua $D_0$; điện áp ngược lớn nhất $U_{N,\\max}$.",
        hint: "Dùng $U_d = 0{,}45 U_2(1+\\cos\\alpha)$ và $I_d = (U_d - E)/R$. Kiểm tra kỹ số lần $D_0$ dẫn trong 1 chu kỳ (2 lần, tổng $2\\alpha$).",
        steps: [
          {
            title: "Bước 1 — Điện áp $U_d$ và dòng phần ứng $I_d$",
            math: "U_d = 0{,}45\\,U_2(1 + \\cos\\alpha) = 0{,}45 \\cdot 220 \\cdot (1 + 0{,}5) = 148{,}5\\text{ V}\\\\ I_d = \\frac{U_d - E}{R} = \\frac{148{,}5 - 100}{1{,}5} = 32{,}33\\text{ A}",
            explain: "Vì $U_d = 148{,}5\\text{ V} > E = 100\\text{ V}$ nên động cơ nhận dòng liên tục $32{,}33\\text{ A}$."
          },
          {
            title: "Bước 2 — Dòng trung bình và hiệu dụng qua SCR và $D_0$",
            math: "I_{T,\\text{tb}} = I_d\\frac{\\pi - \\alpha}{2\\pi} = \\frac{32{,}33}{3} = 10{,}78\\text{ A}, \\quad I_{T,\\text{hd}} = I_d\\sqrt{\\frac{\\pi - \\alpha}{2\\pi}} = 32{,}33\\sqrt{\\frac{1}{3}} = 18{,}67\\text{ A}\\\\ I_{D_0,\\text{tb}} = I_d\\frac{2\\alpha}{2\\pi} = I_d\\frac{\\alpha}{\\pi} = 10{,}78\\text{ A}, \\quad I_{D_0,\\text{hd}} = I_d\\sqrt{\\frac{\\alpha}{\\pi}} = 18{,}67\\text{ A}",
            explain: "Với $\\alpha = 60^\\circ$: mỗi SCR dẫn $120^\\circ/360^\\circ = 1/3$ chu kỳ; $D_0$ dẫn $2\\times 60^\\circ = 120^\\circ/360^\\circ = 1/3$ chu kỳ nên thông số dòng của SCR và $D_0$ bằng nhau."
          },
          {
            title: "Bước 3 — Điện áp ngược cực đại trên van",
            math: "U_{N,\\max} = \\sqrt{2}\\,U_2 = \\sqrt{2}\\cdot 220 = 311{,}1\\text{ V}",
            explain: "Trong sơ đồ cầu 1 pha, điện áp ngược cực đại trên van luôn bằng biên độ điện áp thứ cấp $\\sqrt{2}U_2$."
          }
        ],
        answer: "$U_d = 148{,}5\\text{ V}$; $I_d = 32{,}33\\text{ A}$; SCR & $D_0$: $10{,}78\\text{ A} / 18{,}67\\text{ A}$; $U_{N,\\max} = 311{,}1\\text{ V}$"
      },
      {
        label: "c",
        level: "VD",
        question: "Tính công suất tải $P_d$ và hệ số công suất phía nguồn $\\lambda$.",
        hint: "Tải $L$ rất lớn nên dòng phẳng → $P_d = U_d I_d$. Phía nguồn, dòng $i_2$ có trị hiệu dụng $I_2 = I_d\\sqrt{(\\pi-\\alpha)/\\pi}$.",
        steps: [
          {
            title: "Tính $P_d$, $I_2$, $S$ và $\\lambda$",
            math: "P_d = U_d I_d = 148{,}5 \\cdot 32{,}33 = 4801\\text{ W}\\\\ I_2 = I_d\\sqrt{\\frac{\\pi - \\alpha}{\\pi}} = 32{,}33\\sqrt{\\frac{2}{3}} = 26{,}40\\text{ A}\\\\ S = U_2 I_2 = 220 \\cdot 26{,}40 = 5808\\text{ VA} \\implies \\lambda = \\frac{P_d}{S} = \\frac{4801}{5808} = 0{,}827",
            explain: "Chú ý công suất tải $P_d = 4801\\text{ W}$ bao gồm công suất cơ/điện từ $E I_d = 3233\\text{ W}$ và tổn hao đồng phần ứng $I_d^2 R = 1568\\text{ W}$."
          }
        ],
        answer: "$P_d = 4801\\text{ W}$; $I_2 = 26{,}40\\text{ A}$; $\\lambda = 0{,}827$"
      },
      {
        label: "d",
        level: "NC",
        question: "Tìm $\\alpha$ để $I_d = 50\\text{ A}$. Nếu thay bằng cầu điều khiển đối xứng (4 thyristor) và giữ $\\alpha = 60^\\circ$, động cơ có nhận được dòng không?",
        hint: "Tính $U_d$ cần thiết từ $U_d = E + R I_d$, sau đó giải ngược tìm $\\cos\\alpha$. Với cầu đối xứng, dùng $U_d = 0{,}9 U_2\\cos\\alpha$ rồi so với $E$.",
        steps: [
          {
            title: "Bước 1 — Tìm góc kích $\\alpha$ để $I_d = 50\\text{ A}$",
            math: "U_d = E + R I_d = 100 + 1{,}5 \\cdot 50 = 175\\text{ V}\\\\ 1 + \\cos\\alpha = \\frac{175}{0{,}45 \\cdot 220} = 1{,}768 \\implies \\cos\\alpha = 0{,}768 \\implies \\alpha \\approx 39{,}9^\\circ",
            explain: "Muốn tăng dòng từ $32{,}33\\text{ A}$ lên $50\\text{ A}$, ta phải giảm góc kích $\\alpha$ từ $60^\\circ$ xuống $39{,}9^\\circ$ để mở rộng khoảng dẫn."
          },
          {
            title: "Bước 2 — So sánh với cầu điều khiển đối xứng (4 SCR) ở $\\alpha = 60^\\circ$",
            math: "U_{d,\\text{đối xứng}} = 0{,}9\\,U_2\\cos 60^\\circ = 0{,}9 \\cdot 220 \\cdot 0{,}5 = 99\\text{ V} < E = 100\\text{ V}",
            explain: "Vì $U_d = 99\\text{ V} < E = 100\\text{ V}$ nên thyristor bị phân cực ngược, **động cơ không nhận được dòng** ($I_d = 0$). Ở cùng góc $\\alpha$, cầu bán điều khiển luôn cho $U_d$ lớn hơn cầu đối xứng vì đã loại bỏ phần điện áp âm."
          }
        ],
        answer: "$\\alpha \\approx 39{,}9^\\circ$; Cầu đối xứng ở $\\alpha = 60^\\circ$ cho $U_d = 99\\text{ V} < E$ nên động cơ **không nhận dòng**."
      }
    ],
    pitfalls: [
      "Quên hệ số $2\\alpha/(2\\pi) = \\alpha/\\pi$ khi tính dòng qua $D_0$ (nhiều bạn chỉ tính $\\alpha/(2\\pi)$ thiếu một nửa chu kỳ!).",
      "Quên trừ $E$ khi tính dòng tải $I_d = (U_d - E)/R$."
    ]
  },
  {
    id: "bai-4",
    number: 4,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 3",
    title: "Chỉnh lưu diode có tụ lọc & Chỉnh lưu cầu ba pha 6 diode",
    duration: "20 phút",
    levels: ["CB"],
    summary: "Thiết kế nguồn nuôi DC dùng tụ lọc (tính tụ C, điện áp gợn, sụt áp 2 diode) và bài toán chuẩn cầu 3 pha 6 diode.",
    circuitId: "rect_3p_diode",
    waveform: {
      mode: "rect_cap_and_3p",
      title: "Mô phỏng gợn sóng tụ lọc cầu 1 pha & điện áp 6 xung cầu 3 pha",
      params: { U2: 18, Id: 1, C_uF: 6800, U2f: 220 }
    },
    voiceScript: "Bài 4 là bài lấy điểm chắc chắn phần cơ bản gồm hai mạch thực tế hay gặp nhất. Câu a là nguồn nuôi mạch điều khiển dùng biến áp 220 ra 18 vôn, cầu diode 1 pha và tụ lọc cấp tải 1 ampe. Chú ý bẫy nhỏ: đề cho sụt áp 0 phẩy 8 vôn mỗi diode, mà trong cầu 1 pha mỗi nửa chu kỳ luôn có 2 diode dẫn nối tiếp nên phải trừ 1 phẩy 6 vôn! Điện áp đỉnh trên tụ bằng căn 2 nhân 18 trừ 1 phẩy 6 bằng 23 phẩy 86 vôn. Để độ gợn không quá 2 vôn, công thức tụ lọc C lớn hơn hoặc bằng I chia 2 f delta U ra 5000 micro-fara, chọn tụ tiêu chuẩn 6800 micro-fara 35 vôn. Điện áp ra trung bình khoảng 22 phẩy 9 vôn. Câu b là cầu 3 pha 6 diode: thuộc nhanh hệ số 2 phẩy 34 nhân 220 bằng 514 phẩy 8 vôn, dòng tải 20 phẩy 59 ampe, mỗi diode dẫn 120 độ nên I trung bình bằng I d chia 3, I hiệu dụng bằng I d chia căn 3, điện áp ngược căn 6 nhân 220 bằng 538 phẩy 9 vôn và hệ số công suất cực đẹp 3 chia pi bằng 0 phẩy 955!",
    problemIntro: "Hai bài toán ứng dụng nền tảng của chỉnh lưu không điều khiển: bộ nguồn tụ lọc 1 pha và chỉnh lưu cầu 3 pha công nghiệp.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Nguồn nuôi mạch điều khiển: biến áp $220/18\\text{ V}$, cầu diode một pha (sụt áp $0{,}8\\text{ V}$ mỗi diode) và tụ lọc, tải $1\\text{ A}$. Tính điện áp đỉnh trên tụ $U_m$, điện dung tối thiểu để $\\Delta U \\le 2\\text{ V}$, điện áp ra trung bình $U_{d,\\text{tb}}$; chọn điện áp ngược định mức của diode.",
        hint: "Trong cầu 1 pha có **2 diode** dẫn nối tiếp cùng lúc! Tần số gợn sóng chỉnh lưu cầu 1 pha là $2f = 100\\text{ Hz}$.",
        steps: [
          {
            title: "Bước 1 — Điện áp đỉnh trên tụ",
            math: "U_m = \\sqrt{2}\\cdot 18 - 2\\cdot 0{,}8 = 25{,}46 - 1{,}6 = 23{,}86\\text{ V}",
            explain: "Đề bài ghi rõ sụt áp $0{,}8\\text{ V}$ mỗi diode nên phải trừ $2\\Delta U_D = 1{,}6\\text{ V}$ (phá bỏ giả thiết lý tưởng cho riêng câu này)."
          },
          {
            title: "Bước 2 — Tính và chọn tụ lọc $C$",
            math: "\\Delta U \\approx \\frac{I}{2 f C} \\le 2\\text{ V} \\implies C \\ge \\frac{1}{2 \\cdot 50 \\cdot 2} = 5000\\,\\mu\\text{F} \\implies \\text{chọn } 6800\\,\\mu\\text{F} / 35\\text{ V}",
            explain: "Chọn giá trị tụ điện tiêu chuẩn kế tiếp phía trên ($6800\\,\\mu\\text{F}$) với cấp điện áp chịu đựng $\\ge 1{,}4\\,U_m \\approx 35\\text{ V}$."
          },
          {
            title: "Bước 3 — Điện áp ra trung bình và chọn diode",
            math: "U_{d,\\text{tb}} \\approx U_m - \\frac{\\Delta U}{2} = 23{,}86 - 1 = 22{,}9\\text{ V}, \\quad U_{N,\\max} = \\sqrt{2}\\cdot 18 = 25{,}5\\text{ V}",
            explain: "Chọn diode có $U_{RRM} \\ge 100\\text{ V}$ (dư an toàn chống quá áp lưới) và dòng định mức $\\ge 3\\text{ A}$ để chịu tốt xung dòng nạp tụ rất nhọn lúc khởi động."
          }
        ],
        answer: "$U_m = 23{,}86\\text{ V}$; $C \\ge 5000\\,\\mu\\text{F}$ (chọn $6800\\,\\mu\\text{F}/35\\text{ V}$); $U_{d,\\text{tb}} \\approx 22{,}9\\text{ V}$; chọn diode $\\ge 100\\text{ V} / 3\\text{ A}$"
      },
      {
        label: "b",
        level: "CB",
        question: "Cầu ba pha 6 diode, $U_{2f} = 220\\text{ V}$, tải $R = 25\\,\\Omega$ nối tiếp $L$ rất lớn. Tính $U_d, I_d$, dòng qua diode, điện áp ngược lớn nhất, công suất và hệ số công suất.",
        hint: "Chỉnh lưu cầu 3 pha 6 diode tương ứng $\\alpha = 0^\\circ$ của cầu 3 pha điều khiển: $U_d = 2{,}34\\,U_{2f}$, $U_{N,\\max} = \\sqrt{6}\\,U_{2f}$, $\\lambda = 3/\\pi$.",
        steps: [
          {
            title: "Bước 1 — Điện áp và dòng tải",
            math: "U_d = 2{,}34\\,U_{2f} = 2{,}34 \\cdot 220 = 514{,}8\\text{ V}, \\quad I_d = \\frac{U_d}{R} = \\frac{514{,}8}{25} = 20{,}59\\text{ A}",
            explain: "Hệ số $2{,}34 = \\frac{3\\sqrt{6}}{\\pi}$ xuất phát từ 6 đỉnh điện áp dây ($\\sqrt{6}\\,U_{2f} = \\sqrt{2}\\,U_{\\text{dây}}$) trong mỗi chu kỳ."
          },
          {
            title: "Bước 2 — Dòng và áp ngược cực đại trên mỗi diode",
            math: "I_{D,\\text{tb}} = \\frac{I_d}{3} = 6{,}86\\text{ A}, \\quad I_{D,\\text{hd}} = \\frac{I_d}{\\sqrt{3}} = 11{,}89\\text{ A}, \\quad U_{N,\\max} = \\sqrt{6}\\,U_{2f} = 538{,}9\\text{ V}",
            explain: "Mỗi diode dẫn $120^\\circ = 1/3$ chu kỳ và chịu điện áp dây đỉnh $\\sqrt{6}\\,U_{2f}$ khi khóa."
          },
          {
            title: "Bước 3 — Công suất tải và hệ số công suất",
            math: "P = U_d I_d = 514{,}8 \\cdot 20{,}59 = 10{,}6\\text{ kW}, \\quad \\lambda = \\frac{3}{\\pi} = 0{,}955",
            explain: "Cầu 3 pha có 6 xung gợn mỗi chu kỳ nên chất lượng điện áp DC rất tốt và hệ số công suất phía nguồn đạt tới $0{,}955$."
          }
        ],
        answer: "$U_d = 514{,}8\\text{ V}$; $I_d = 20{,}59\\text{ A}$; $I_{D,\\text{tb}} = 6{,}86\\text{ A}$; $I_{D,\\text{hd}} = 11{,}89\\text{ A}$; $U_{N,\\max} = 538{,}9\\text{ V}$; $P = 10{,}6\\text{ kW}$; $\\lambda = 0{,}955$"
      }
    ],
    pitfalls: [
      "Quên trừ sụt áp của **2** diode dẫn nối tiếp trong cầu 1 pha (chỉ trừ $0{,}8\\text{ V}$ thay vì $1{,}6\\text{ V}$).",
      "Nhầm $U_{2f}$ (áp pha 220 V) với $U_{\\text{dây}}$ (380 V) khi nhân hệ số $2{,}34$ — công thức $2{,}34\\,U_{2f}$ dùng điện áp **pha**!"
    ]
  },
  {
    id: "bai-5",
    number: 5,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 3",
    title: "Tia ba pha tải thuần trở: Liên tục hay gián đoạn?",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Bẫy kinh điển của chỉnh lưu tia 3 pha tải thuần trở R: xác định mốc α = 30° và tính sai số khi dùng nhầm công thức liên tục.",
    circuitId: "rect_3p_half",
    waveform: {
      mode: "rect_3p_half",
      title: "Mô phỏng tia 3 pha tải R — thử kéo α qua mốc giới hạn 30°!",
      params: { U2f: 220, R: 10, alphaDeg: 75 }
    },
    voiceScript: "Bài 5 là một trong những bẫy hay nhất của chương 3: chỉnh lưu tia 3 pha tải thuần trở R, không có điện cảm. Hãy nhớ điểm chuyển mạch tự nhiên của 3 pha nằm tại 30 độ, nơi pha A vượt lên cao hơn pha C. Khi kích trễ góc an-pha, van bắt đầu dẫn từ 30 độ cộng an-pha. Để kịp dẫn đủ 120 độ trước khi điện áp pha rơi về 0 tại 180 độ, ta cần 30 cộng an-pha cộng 120 nhỏ hơn hoặc bằng 180 độ, suy ra mốc giới hạn là an-pha bằng 30 độ! Vì vậy với an-pha bằng 20 độ, dòng vẫn liên tục, ta dùng 1 phẩy 17 nhân 220 nhân cos 20 độ bằng 241 phẩy 9 vôn. Nhưng sang an-pha bằng 75 độ lớn hơn 30 độ, điện áp tải chạm 0 tạo khoảng nghỉ gián đoạn, bắt buộc phải dùng công thức 0 phẩy 675 nhân 220 nhân 1 cộng cos của 75 cộng 30 độ, ra 110 phẩy 1 vôn. Nếu dùng nhầm công thức cos an-pha sẽ ra chỉ 66 phẩy 6 vôn, sai tới âm 39 phẩy 5 phần trăm!",
    problemIntro: "Tia ba pha 3 thyristor, $U_{2f} = 220\\text{ V}$, tải thuần trở $R = 10\\,\\Omega$ (không có điện cảm).",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Xác định góc $\\alpha$ giới hạn giữa chế độ liên tục và gián đoạn; vẽ $u_d$ với $\\alpha = 20^\\circ$ và $\\alpha = 75^\\circ$.",
        hint: "Điểm chuyển mạch tự nhiên ở $\\theta = 30^\\circ$, điện áp pha rơi về $0$ tại $\\theta = 180^\\circ$, mỗi van cần dẫn đủ $120^\\circ$ để dòng liên tục.",
        steps: [
          {
            title: "Xác định mốc giới hạn $\\alpha_{\\text{gh}} = 30^\\circ$",
            math: "30^\\circ + \\alpha + 120^\\circ \\le 180^\\circ \\iff \\alpha \\le 30^\\circ",
            explain: "Mỗi thyristor mở tại $30^\\circ + \\alpha$. Nếu $\\alpha \\le 30^\\circ$ (như $20^\\circ$), pha tiếp theo đã mở trước khi pha hiện tại chạm $0$ nên $u_d > 0$ liên tục. Nếu $\\alpha > 30^\\circ$ (như $75^\\circ$), pha hiện tại tắt ở $180^\\circ$ trước khi pha sau được kích tại $150^\\circ + \\alpha = 225^\\circ$, xuất hiện đoạn $u_d = 0$ (gián đoạn)."
          }
        ],
        answer: "Góc giới hạn $\\alpha_{\\text{gh}} = 30^\\circ$ ($20^\\circ$: liên tục; $75^\\circ$: gián đoạn)."
      },
      {
        label: "b",
        level: "VD",
        question: "Tính $U_d, I_d, I_{T,\\text{tb}}$ với $\\alpha = 20^\\circ$ và $\\alpha = 75^\\circ$.",
        hint: "Với $\\alpha = 20^\\circ$ dùng $1{,}17 U_{2f}\\cos\\alpha$; với $\\alpha = 75^\\circ$ dùng $0{,}675 U_{2f}[1+\\cos(\\alpha+30^\\circ)]$. Dù liên tục hay gián đoạn, 3 pha đối xứng nên $I_{T,\\text{tb}} = I_d/3$.",
        steps: [
          {
            title: "Bước 1 — Khi $\\alpha = 20^\\circ$ (chế độ liên tục)",
            math: "U_d = 1{,}17\\,U_{2f}\\cos 20^\\circ = 1{,}17 \\cdot 220 \\cdot 0{,}9397 = 241{,}9\\text{ V}\\\\ I_d = \\frac{U_d}{R} = 24{,}19\\text{ A}, \\quad I_{T,\\text{tb}} = \\frac{I_d}{3} = 8{,}06\\text{ A}",
            explain: "Vì $\\alpha = 20^\\circ \\le 30^\\circ$, không có khoảng $u_d = 0$ nên công thức liên tục đúng chính xác."
          },
          {
            title: "Bước 2 — Khi $\\alpha = 75^\\circ$ (chế độ gián đoạn)",
            math: "U_d = \\frac{3\\sqrt{2}}{2\\pi}U_{2f}\\,[1 + \\cos(\\alpha + 30^\\circ)] = 0{,}675 \\cdot 220 \\cdot (1 + \\cos 105^\\circ) = 0{,}675 \\cdot 220 \\cdot (1 - 0{,}2588) = 110{,}1\\text{ V}\\\\ I_d = \\frac{110{,}1}{10} = 11{,}01\\text{ A}, \\quad I_{T,\\text{tb}} = \\frac{I_d}{3} = 3{,}67\\text{ A}",
            explain: "Chú ý $\\cos(75^\\circ + 30^\\circ) = \\cos 105^\\circ = -0{,}2588$. Vì 3 thyristor chia đều dòng tải trung bình nên $I_{T,\\text{tb}}$ vẫn bằng $I_d/3$."
          }
        ],
        answer: "$\\alpha = 20^\\circ$: $U_d = 241{,}9\\text{ V}, I_d = 24{,}19\\text{ A}, I_{T,\\text{tb}} = 8{,}06\\text{ A}$; $\\alpha = 75^\\circ$: $U_d = 110{,}1\\text{ V}, I_d = 11{,}01\\text{ A}, I_{T,\\text{tb}} = 3{,}67\\text{ A}$"
      },
      {
        label: "c",
        level: "NC",
        question: "Một sinh viên dùng $U_d = 1{,}17\\,U_{2f}\\cos\\alpha$ cho $\\alpha = 75^\\circ$. Kết quả sai bao nhiêu phần trăm? Vì sao?",
        hint: "Tính giá trị sai $U_{d,\\text{sai}}$ rồi lấy $(U_{d,\\text{sai}} - U_{d,\\text{đúng}})/U_{d,\\text{đúng}}$.",
        steps: [
          {
            title: "Đánh giá sai số và giải thích",
            math: "U_{d,\\text{sai}} = 1{,}17 \\cdot 220 \\cdot \\cos 75^\\circ = 66{,}6\\text{ V}\\\\ \\delta = \\frac{66{,}6 - 110{,}1}{110{,}1} = -39{,}5\\%",
            explain: "Công thức $1{,}17\\,U_{2f}\\cos\\alpha$ giả thiết dòng liên tục (van bị kéo sang vùng điện áp pha âm từ $180^\\circ$ đến $225^\\circ$). Thực tế với tải thuần trở $R$, van tự tắt tại $180^\\circ$ nên không có phần diện tích âm trừ bớt đi — do đó giá trị tính nhầm bị thấp hơn thực tế tới $39{,}5\\%$!"
          }
        ],
        answer: "Sai **$-39{,}5\\%$** ($66{,}6\\text{ V}$ thay vì $110{,}1\\text{ V}$) vì công thức $1{,}17 U_{2f}\\cos\\alpha$ chỉ đúng khi dòng liên tục (có đoạn áp âm)."
      }
    ],
    pitfalls: [
      "Nhớ nhầm mốc giới hạn gián đoạn của tia 3 pha là $60^\\circ$ ($60^\\circ$ là mốc của **cầu 3 pha**, còn **tia 3 pha** là $30^\\circ$!).",
      "Quên cộng thêm $30^\\circ$ vào góc $\\alpha$ trong công thức gián đoạn $0{,}675 U_{2f}[1+\\cos(\\alpha+30^\\circ)]$."
    ]
  },
  {
    id: "bai-6",
    number: 6,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 5",
    title: "Điều áp xoay chiều một pha dùng Triac — Tải R–L",
    duration: "15 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Hiểu rõ dải điều khiển φ ≤ α ≤ π, phương trình góc tắt dòng β của tải cảm và hiện tượng lệch DC nguy hiểm khi kích xung hẹp với α < φ.",
    circuitId: "ac_1p_triac",
    waveform: {
      mode: "ac_1p_rl",
      title: "Mô phỏng Triac tải R–L (φ = 45°): quan sát góc tắt dòng β > 180°",
      params: { U: 220, R: 10, XL: 10, alphaDeg: 90 }
    },
    voiceScript: "Bài 6 chuyển sang Chương 5: điều áp xoay chiều dùng Triac cho tải cảm R L. Cho R bằng 10 ôm và cảm kháng omega L bằng 10 ôm. Trước hết tính ngay góc lệch pha tải phi bằng ac-tang của 10 chia 10 bằng 45 độ. Dải điều khiển hiệu quả của góc kích an-pha chỉ nằm từ 45 độ đến 180 độ. Khi đặt an-pha nhỏ hơn hoặc bằng 45 độ, tải coi như nối thẳng với nguồn sin 220 vôn: tổng trở Z bằng 14 phẩy 14 ôm, dòng 15 phẩy 56 ampe, công suất 2420 oát và hệ số công suất bằng cos 45 độ là 0 phẩy 707. Khi an-pha bằng 90 độ, vì có cuộn cảm nên dòng không tắt ở 180 độ mà kéo dài tận góc bê-ta khoảng 221 độ, cho góc dẫn thực tế là 131 độ. Câu c là câu hỏi lý thuyết ăn điểm tuyệt đối: nếu dùng xung kích hẹp mà đặt an-pha bằng 30 độ nhỏ hơn phi, xung kích rơi đúng lúc chiều ngược lại vẫn đang dẫn nên triac không mở được chiều mới, kết quả chỉ dẫn một chiều gây dòng một chiều làm bão hòa lõi từ! Cách khắc phục là dùng xung rộng, chuỗi xung, hoặc khóa cứng giới hạn an-pha lớn hơn hoặc bằng phi.",
    problemIntro: "Triac cấp cho tải $R = 10\\,\\Omega, \\omega L = 10\\,\\Omega$ từ nguồn $220\\text{ V}, 50\\text{ Hz}$.",
    parts: [
      {
        label: "a",
        level: "CB",
        question: "Xác định dải điều khiển hiệu quả của $\\alpha$. Với $\\alpha \\le \\varphi$, tính dòng $I$, công suất $P$ và hệ số công suất $\\lambda$.",
        hint: "Tính góc pha tải $\\varphi = \\arctan(\\omega L/R)$. Khi $\\alpha \\le \\varphi$, Triac dẫn liên tục cả chu kỳ như một công tắc đóng kín!",
        steps: [
          {
            title: "Bước 1 — Góc tải $\\varphi$ và dải điều khiển",
            math: "\\varphi = \\arctan\\!\\left(\\frac{\\omega L}{R}\\right) = \\arctan 1 = 45^\\circ \\implies \\text{Dải điều khiển: } 45^\\circ \\le \\alpha \\le 180^\\circ",
            explain: "Chỉ khi $\\alpha > \\varphi$, dòng tải mới gián đoạn và ta mới điều chỉnh giảm được điện áp hiệu dụng trên tải."
          },
          {
            title: "Bước 2 — Chế độ $\\alpha \\le \\varphi$ (dẫn trọn chu kỳ sin)",
            math: "Z = \\sqrt{R^2 + (\\omega L)^2} = \\sqrt{10^2 + 10^2} = 14{,}14\\,\\Omega\\\\ I = \\frac{U}{Z} = \\frac{220}{14{,}14} = 15{,}56\\text{ A}, \\quad P = I^2 R = 15{,}56^2 \\cdot 10 = 2420\\text{ W}, \\quad \\lambda = \\cos\\varphi = 0{,}707",
            explain: "Khi $\\alpha \\le \\varphi$ (và kích bằng xung rộng/chuỗi xung), tải nhận trọn vẹn điện áp hình sin của lưới."
          }
        ],
        answer: "Dải $45^\\circ \\le \\alpha \\le 180^\\circ$; khi $\\alpha \\le \\varphi$: $I = 15{,}56\\text{ A}$; $P = 2420\\text{ W}$; $\\lambda = 0{,}707$"
      },
      {
        label: "b",
        level: "VD",
        question: "Với $\\alpha = 90^\\circ$, góc tắt dòng $\\beta$ thỏa $\\sin(\\beta - \\varphi) = \\sin(\\alpha - \\varphi)\\,e^{-(\\beta - \\alpha)/\\tan\\varphi}$. Kiểm tra $\\beta \\approx 221^\\circ$ và tính góc dẫn $\\gamma$.",
        hint: "Chú ý số mũ $-(\\beta - \\alpha)/\\tan\\varphi$ bắt buộc đổi $(\\beta - \\alpha)$ sang **radian**!",
        steps: [
          {
            title: "Thay $\\alpha = 90^\\circ, \\varphi = 45^\\circ, \\tan\\varphi = 1, \\beta = 220{,}9^\\circ$ kiểm tra hai vế",
            math: "\\text{Vế trái: } \\sin(220{,}9^\\circ - 45^\\circ) = \\sin(175{,}9^\\circ) = 0{,}072\\\\ \\text{Vế phải: } \\sin(45^\\circ)\\cdot e^{-(130{,}9^\\circ\\cdot\\pi/180^\\circ)} = 0{,}7071\\cdot e^{-2{,}284} = 0{,}072\\\\ \\implies \\beta \\approx 221^\\circ, \\quad \\gamma = \\beta - \\alpha \\approx 221^\\circ - 90^\\circ = 131^\\circ < 180^\\circ",
            explain: "Vì góc dẫn mỗi chiều $\\gamma = 131^\\circ < 180^\\circ$, dòng tải là gián đoạn và đối xứng hai chiều."
          }
        ],
        answer: "Hai vế cùng bằng $0{,}072 \\Rightarrow \\beta \\approx 221^\\circ$, góc dẫn $\\gamma \\approx 131^\\circ$."
      },
      {
        label: "c",
        level: "NC",
        question: "Nếu dùng xung kích hẹp và đặt $\\alpha = 30^\\circ (< \\varphi)$, hiện tượng gì xảy ra? Nêu biện pháp khắc phục.",
        hint: "Tại thời điểm $30^\\circ$, dòng của nửa chu kỳ âm trước đó đã tắt chưa?",
        steps: [
          {
            title: "Hiện tượng mất đối xứng và biện pháp",
            math: "\\alpha = 30^\\circ < \\varphi = 45^\\circ \\implies \\text{chiều ngược vẫn còn dẫn tại } 30^\\circ \\implies \\text{chỉnh lưu nửa sóng (sinh dòng DC!)}",
            explain: "Khi $\\alpha < \\varphi$, xung hẹp tới đúng lúc chiều ngược lại vẫn đang dẫn dòng do cuộn cảm, nên chiều thuận không thể mở. Hệ quả là mạch chỉ dẫn một chiều, tạo thành phần dòng DC rất lớn làm **bão hòa lõi từ** và phát nóng hỏng tải cảm (máy biến áp, động cơ). **Biện pháp khắc phục:** dùng xung kích rộng (kéo dài tới $\\pi$), dùng chuỗi xung tần số cao, hoặc mạch điều khiển giới hạn cứng $\\alpha \\ge \\varphi$."
          }
        ],
        answer: "Chỉ dẫn một chiều tạo thành phần DC gây bão hòa lõi từ & quá nhiệt; khắc phục bằng xung rộng, chuỗi xung hoặc giới hạn $\\alpha \\ge \\varphi$."
      }
    ],
    pitfalls: [
      "Quên đổi hiệu $(\\beta - \\alpha)$ sang radian trong số mũ $e^{-(\\beta-\\alpha)/\\tan\\varphi}$ (nếu để độ $e^{-131} \\approx 0$ là sai ngay!)."
    ]
  },
  {
    id: "bai-7",
    number: 7,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 5",
    title: "Điều áp xoay chiều ba pha cho lò điện trở (Pha vs Chu kỳ)",
    duration: "20 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Tính toán bộ điều áp AC 3 pha đấu sao không trung tính (α = 45°) và so sánh sâu với phương pháp điều khiển đóng cắt theo chu kỳ.",
    circuitId: "ac_3p_y",
    waveform: {
      mode: "ac_3p_vs_cycle",
      title: "So sánh Điều khiển pha (α = 45°) vs Điều khiển theo chu kỳ (N = 17/20)",
      params: { Uf: 220, R: 10, alphaDeg: 45, N: 17, M: 20 }
    },
    voiceScript: "Bài 7 là bài cực hay cho ứng dụng lò nhiệt công nghiệp 3 pha, lưới 380 trên 220 vôn, tải đấu sao không trung tính 10 ôm mỗi pha. Vì góc kích an-pha bằng 45 độ nằm trong vùng 0 đến 60 độ, ta áp dụng đúng công thức điện áp pha 3 pha không trung tính: U R bằng 220 nhân căn của 1 trừ 3 an-pha chia 2 pi cộng 3 sin 2 an-pha chia 4 pi, ra 204 phẩy 5 vôn. Lưu ý lưới 380 trên 220 vôn thì điện áp pha U f là 220 vôn! Từ đó suy ra dòng pha 20 phẩy 45 ampe, công suất cả 3 pha bằng 3 lần U R bình phương chia R ra 12 phẩy 54 ki-lô-oát, và dòng hiệu dụng qua mỗi SCR bằng dòng pha chia căn 2 bằng 14 phẩy 46 ampe. Sang câu b, nếu đổi sang điều khiển theo chu kỳ với M bằng 20 chu kỳ lưới, ta lấy tỷ số công suất P chia P max bằng 0 phẩy 864, chọn N bằng 17 hoặc 18 chu kỳ đóng. Với N bằng 17, hệ số công suất bằng căn của 17 chia 20 bằng 0 phẩy 922 — ưu điểm lớn là đóng cắt tại điểm 0 nên rất ít sóng hài và nhiễu, cực hợp cho lò điện trở có quán tính nhiệt lớn!",
    problemIntro: "Ba cặp thyristor song song ngược cấp cho lò điện trở đấu Y không trung tính, $R = 10\\,\\Omega/\\text{pha}$, lưới $380/220\\text{ V}, \\alpha = 45^\\circ$.",
    parts: [
      {
        label: "a",
        level: "VD",
        question: "Vẽ sơ đồ. Tính điện áp hiệu dụng pha tải $U_R$, dòng pha $I$, công suất lò $P$, dòng hiệu dụng qua thyristor $I_{T,\\text{hd}}$.",
        hint: "Lưới $380/220\\text{ V}$ đấu Y $\\Rightarrow U_f = 220\\text{ V}$. Vì $\\alpha = 45^\\circ \\in [0^\\circ, 60^\\circ]$, dùng công thức 3 pha không trung tính. Đừng quên nhân 3 khi tính tổng công suất lò!",
        steps: [
          {
            title: "Bước 1 — Điện áp hiệu dụng pha tải ($\\alpha = 45^\\circ = \\pi/4$)",
            math: "U_R = U_f\\sqrt{1 - \\frac{3\\alpha}{2\\pi} + \\frac{3\\sin 2\\alpha}{4\\pi}} = 220\\sqrt{1 - 0{,}375 + 0{,}2387} = 220\\sqrt{0{,}8637} = 204{,}5\\text{ V}",
            explain: "Thay $\\alpha/\\pi = 1/4$ vào: $\\frac{3\\alpha}{2\\pi} = \\frac{3}{8} = 0{,}375$ và $\\frac{3\\sin 90^\\circ}{4\\pi} = \\frac{3}{12{,}566} = 0{,}2387$."
          },
          {
            title: "Bước 2 — Dòng pha, công suất 3 pha và dòng qua mỗi SCR",
            math: "I = \\frac{U_R}{R} = \\frac{204{,}5}{10} = 20{,}45\\text{ A}\\\\ P = \\frac{3 U_R^2}{R} = \\frac{3\\cdot 204{,}5^2}{10} = 12{,}54\\text{ kW} \\quad \\left(P_{\\max} = \\frac{3\\cdot 220^2}{10} = 14{,}52\\text{ kW}\\right)\\\\ I_{T,\\text{hd}} = \\frac{I}{\\sqrt{2}} = \\frac{20{,}45}{\\sqrt{2}} = 14{,}46\\text{ A}",
            explain: "Mỗi pha dùng 2 SCR mắc song song ngược chia đều hai nửa chu kỳ nên $I_{T,\\text{hd}} = I/\\sqrt{2}$."
          }
        ],
        answer: "$U_R = 204{,}5\\text{ V}$; $I = 20{,}45\\text{ A}$; $P = 12{,}54\\text{ kW}$; $I_{T,\\text{hd}} = 14{,}46\\text{ A}$"
      },
      {
        label: "b",
        level: "NC",
        question: "Đạt cùng công suất bằng điều khiển theo chu kỳ, chu kỳ điều khiển $M = 20$ chu kỳ lưới: chọn $N$, tính công suất, hệ số công suất; so sánh hai phương pháp.",
        hint: "$N/M = P/P_{\\max}$ (chọn $N$ nguyên) và $\\lambda = \\sqrt{N/M}$.",
        steps: [
          {
            title: "Bước 1 — Chọn số chu kỳ đóng $N$",
            math: "\\frac{N}{M} = \\frac{P}{P_{\\max}} = \\frac{12{,}54}{14{,}52} = 0{,}864 \\implies N = 20 \\cdot 0{,}864 = 17{,}28",
            explain: "Chọn số nguyên: **$N = 17$** cho $P = 14{,}52\\cdot 17/20 = 12{,}34\\text{ kW}$ (gần nhất) hoặc **$N = 18$** cho $P = 13{,}07\\text{ kW}$."
          },
          {
            title: "Bước 2 — Hệ số công suất (với $N = 17$)",
            math: "\\lambda = \\sqrt{\\frac{N}{M}} = \\sqrt{\\frac{17}{20}} = \\sqrt{0{,}85} = 0{,}922",
            explain: "So sánh với điều khiển pha: $\\lambda_{\\text{pha}} = U_R/U_f = 204{,}5/220 = 0{,}930$."
          },
          {
            title: "Bước 3 — So sánh hai phương pháp",
            math: "\\text{Điều khiển chu kỳ: ít hài, đóng cắt tại điểm } 0 \\quad \\text{vs} \\quad \\text{Điều khiển pha: mịn, đáp ứng nhanh}",
            explain: "**Điều khiển theo chu kỳ** đóng cắt đúng điểm $0$ nên gần như không sinh sóng hài bậc cao và nhiễu EMI, nhưng công suất bật/tắt gián đoạn theo chu kỳ $M$, chỉ thích hợp cho tải có **quán tính nhiệt lớn** (như lò điện trở). **Điều khiển pha** chỉnh công suất liên tục, mịn, đáp ứng nhanh nhưng sinh nhiều sóng hài và $\\lambda$ giảm mạnh khi $\\alpha$ lớn."
          }
        ],
        answer: "Chọn $N = 17$ ($P = 12{,}34\\text{ kW}$, $\\lambda = 0{,}922$) hoặc $N = 18$ ($P = 13{,}07\\text{ kW}$)."
      }
    ],
    pitfalls: [
      "Quên nhân 3 khi tính công suất lò 3 pha $P = 3 U_R^2 / R$.",
      "Quên dấu căn trong $\\lambda = \\sqrt{N/M}$ (rất nhiều bạn ghi nhầm $\\lambda = N/M$!)."
    ]
  },
  {
    id: "bai-8",
    number: 8,
    session: "Buổi 1",
    clo: "CLO1",
    chapter: "Chương 3 & 5",
    title: "Luyện câu CLO1 tính giờ (18 phút): Cầu 1 pha đối xứng tải R",
    duration: "18 phút",
    levels: ["CB", "VD", "NC"],
    summary: "Bài luyện chuẩn khung đề thi 2,5 điểm: bẫy công thức cầu 1 pha 4 SCR cấp tải thuần trở R và mối liên hệ bất ngờ với bộ điều áp AC!",
    circuitId: "rect_1p_fullctrl",
    waveform: {
      mode: "rect_1p_bridge_r",
      title: "Mô phỏng Cầu 1 pha 4 SCR tải thuần trở R (so sánh dạng sóng với Điều áp AC)",
      params: { U2: 220, R: 20, alphaDeg: 90 }
    },
    voiceScript: "Bài 8 là bài luyện đúng chuẩn một câu thi CLO1 2 phẩy 5 điểm trong 18 phút, và có một cái bẫy cực lớn ở ngay câu b! Đề cho cầu một pha điều khiển đối xứng 4 SCR, nhưng đọc thật kỹ loại tải: tải thuần trở R bằng 20 ôm, không có cuộn cảm! Vì tải thuần trở nên khi điện áp nguồn về 0 tại pi, dòng cũng tự về 0 và van tự khóa, tuyệt đối không có đoạn điện áp âm! Do đó bạn KHÔNG được dùng 0 phẩy 9 U 2 cos 90 độ bằng 0, mà phải dùng công thức tải thuần trở 0 phẩy 45 nhân 220 nhân 1 cộng cos 90 độ ra đúng 99 vôn! Còn điện áp hiệu dụng U R bằng 220 nhân căn 0 phẩy 5 bằng 155 phẩy 6 vôn, dòng hiệu dụng 7 phẩy 78 ampe, công suất 1210 oát. Sang câu c, nhìn thật tinh ý: dạng sóng chỉnh lưu cầu 1 pha tải R chỉ là dạng sóng bộ điều áp xoay chiều lật nửa chu kỳ âm lên thành dương, nên bình phương lên hoàn toàn giống hệt nhau! Vì vậy trị hiệu dụng, công suất tải và hệ số công suất lam-đa bằng 0 phẩy 707 của hai mạch bằng nhau tuyệt đối!",
    problemIntro: "Cầu một pha điều khiển đối xứng (4 thyristor) cấp cho **tải thuần trở** $R = 20\\,\\Omega$, $U_2 = 220\\text{ V}, 50\\text{ Hz}, \\alpha = 90^\\circ$.",
    parts: [
      {
        label: "a",
        level: "CB",
        points: 0.5,
        question: "(0,5 điểm) Vẽ sơ đồ và dạng sóng $u_d, i_{T1}$.",
        hint: "Tải thuần trở $R$: cặp $T_1, T_2$ dẫn từ $\\alpha$ đến $\\pi$; cặp $T_3, T_4$ dẫn từ $\\pi+\\alpha$ đến $2\\pi$. Không có đoạn điện áp âm!",
        steps: [
          {
            title: "Mô tả dạng sóng $u_d$ và $i_{T1}$",
            math: "u_d(\\theta) = \\begin{cases} \\sqrt{2}U_2\\sin\\theta & \\alpha \\le \\theta \\le \\pi \\\\ -\\sqrt{2}U_2\\sin\\theta & \\pi+\\alpha \\le \\theta \\le 2\\pi \\\\ 0 & \\text{các khoảng còn lại} \\end{cases}, \\quad i_{T1} = \\frac{u_d}{R}\\text{ trong } [\\alpha, \\pi]",
            explain: "Tại $\\theta = \\pi$, điện áp về $0$ làm dòng tải thuần trở về $0$ nên $T_1, T_2$ tự khóa. Đến $\\pi + \\alpha$, $T_3, T_4$ mở tạo bán sóng dương thứ hai giống hệt."
          }
        ],
        answer: "Dạng sóng $u_d$ gồm các bán sóng sin cắt từ $90^\\circ \\to 180^\\circ$ và $270^\\circ \\to 360^\\circ$, hoàn toàn dương."
      },
      {
        label: "b",
        level: "VD",
        points: 1.0,
        question: "(1,0 điểm) Tính $U_d, I_d$, điện áp hiệu dụng trên tải $U_R$, công suất $P$, dòng trung bình và hiệu dụng qua thyristor, điện áp ngược lớn nhất $U_{N,\\max}$.",
        hint: "CẨN THẬN BẪY! Tải thuần trở R $\\Rightarrow$ dùng $U_d = 0{,}45 U_2(1+\\cos\\alpha)$, **CẤM** dùng $0{,}9 U_2\\cos\\alpha$!",
        steps: [
          {
            title: "Bước 1 — Trị trung bình $U_d, I_d$ (tải thuần trở R)",
            math: "U_d = 0{,}45\\,U_2(1 + \\cos 90^\\circ) = 0{,}45 \\cdot 220 \\cdot (1 + 0) = 99\\text{ V}\\\\ I_d = \\frac{U_d}{R} = \\frac{99}{20} = 4{,}95\\text{ A}",
            explain: "Nếu dùng nhầm $0{,}9 U_2\\cos 90^\\circ = 0$ sẽ mất trọn điểm phần này!"
          },
          {
            title: "Bước 2 — Trị hiệu dụng $U_R, I$ và công suất tải $P$",
            math: "U_R = U_2\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}} = 220\\sqrt{1 - 0{,}5 + 0} = 220\\sqrt{0{,}5} = 155{,}6\\text{ V}\\\\ I = \\frac{U_R}{R} = \\frac{155{,}6}{20} = 7{,}78\\text{ A}, \\quad P = \\frac{U_R^2}{R} = \\frac{155{,}6^2}{20} = 1210\\text{ W}",
            explain: "Khi $\\alpha = 90^\\circ$, $\\sin 180^\\circ = 0$ nên $U_R = U_2/\\sqrt{2}$ rất đẹp và $P = P_{\\max}/2 = (220^2/20)/2 = 1210\\text{ W}$."
          },
          {
            title: "Bước 3 — Dòng và điện áp ngược trên mỗi thyristor",
            math: "I_{T,\\text{tb}} = \\frac{I_d}{2} = 2{,}48\\text{ A}, \\quad I_{T,\\text{hd}} = \\frac{I}{\\sqrt{2}} = \\frac{7{,}78}{\\sqrt{2}} = 5{,}50\\text{ A}, \\quad U_{N,\\max} = \\sqrt{2}\\,U_2 = 311{,}1\\text{ V}",
            explain: "Mỗi nhánh van gánh đúng một nửa chu kỳ dòng tải nên dòng trung bình chia $2$, còn dòng hiệu dụng chia $\\sqrt{2}$."
          }
        ],
        answer: "$U_d = 99\\text{ V}$; $I_d = 4{,}95\\text{ A}$; $U_R = 155{,}6\\text{ V}$; $P = 1210\\text{ W}$; $I_{T,\\text{tb}} = 2{,}48\\text{ A}$; $I_{T,\\text{hd}} = 5{,}50\\text{ A}$; $U_{N,\\max} = 311{,}1\\text{ V}$"
      },
      {
        label: "c",
        level: "VD",
        points: 0.5,
        question: "(0,5 điểm) Tính hệ số công suất $\\lambda$. So sánh công suất với bộ điều áp xoay chiều cùng $R$, cùng $\\alpha$.",
        hint: "So sánh $u_d^2(t)$ của chỉnh lưu cầu 1 pha tải R với $u_R^2(t)$ của bộ điều áp AC 1 pha tải R.",
        steps: [
          {
            title: "Hệ số công suất và so sánh",
            math: "\\lambda = \\frac{P}{U_2 I} = \\frac{U_R}{U_2} = \\frac{155{,}6}{220} = 0{,}707",
            explain: "**Công suất bằng đúng bộ điều áp xoay chiều** cùng $R$ và cùng $\\alpha$: vì mạch chỉnh lưu cầu chỉ lật dấu nửa chu kỳ âm thành dương ($|u_{\\text{AC}}(t)| = u_d(t)$), nên giá trị bình phương tức thời và trị hiệu dụng $U_R$ hoàn toàn không đổi!"
          }
        ],
        answer: "$\\lambda = 0{,}707$; Công suất **bằng đúng** bộ điều áp xoay chiều cùng $R, \\alpha$."
      },
      {
        label: "d",
        level: "NC",
        points: 0.5,
        question: "(0,5 điểm) Tìm $\\alpha$ để $U_d = 150\\text{ V}$.",
        hint: "Giải phương trình $0{,}45\\,U_2(1 + \\cos\\alpha) = 150$.",
        steps: [
          {
            title: "Giải ngược tìm góc $\\alpha$",
            math: "1 + \\cos\\alpha = \\frac{150}{0{,}45 \\cdot 220} = 1{,}515 \\implies \\cos\\alpha = 0{,}515 \\implies \\alpha \\approx 59{,}0^\\circ",
            explain: "Kiểm tra hợp lý: khi $\\alpha = 90^\\circ$ thì $U_d = 99\\text{ V}$; muốn tăng lên $150\\text{ V}$ thì góc kích phải giảm xuống $59{,}0^\\circ$."
          }
        ],
        answer: "$\\alpha \\approx 59{,}0^\\circ$"
      }
    ],
    pitfalls: [
      "Bẫy chí mạng nhất đề: thấy chữ “Cầu 1 pha điều khiển đối xứng” liền cắm đầu bấm $0{,}9 U_2\\cos 90^\\circ = 0$ mà quên nhìn tải là **thuần trở R**!",
      "Lấy $I_{T,\\text{hd}} = I_d / \\sqrt{2}$ (dùng dòng trung bình $I_d$) thay vì $I / \\sqrt{2}$ (dùng dòng hiệu dụng $I = 7{,}78\\text{ A}$)!"
    ]
  }
];
