import { DIAGRAMS } from "./diagrams.mjs";

/**
 * 45 verified Grade 7 Math questions extracted from the 3 user-supplied Google Drive PDFs:
 * - Đề số 1: [Free] Đề thi Cuối kì 1 - Toán 7 (Đề số 1).pdf (VietJack)
 * - Đề số 2: [Free] Đề thi Cuối kì 1 - Toán 7 (Đề số 2).pdf (VietJack)
 * - Đề số 3: [Free] Đề thi Cuối kì 1 - Toán 7 (Đề số 3).pdf (VietJack)
 */
export const QUESTIONS_VIETJACK_CK1 = [
  // =========================================================================
  // ĐỀ SỐ 1 — Đề thi Cuối kì 1 Toán 7 (VietJack)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Trên trục số, khoảng cách giữa điểm biểu diễn số hữu tỉ $-\\frac{5}{4}$ và điểm biểu diễn số đối của nó bằng:",
    options: ["$\\frac{5}{2}$", "$\\frac{5}{4}$", "$0$", "$\\frac{5}{8}$"],
    correct_option: 0,
    explanation:
      "Số đối của $-\\frac{5}{4}$ là $\\frac{5}{4}$. Hai điểm nằm về hai phía của điểm $0$ và cùng cách điểm $0$ một khoảng $\\frac{5}{4}$, nên khoảng cách giữa chúng là $\\frac{5}{4} + \\frac{5}{4} = \\frac{10}{4} = \\frac{5}{2}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Giá niêm yết của một chiếc máy tính là $12$ triệu đồng. Nhân dịp Tết Nguyên đán, cửa hàng giảm giá $10\\%$ so với giá niêm yết. Cửa hàng đã bán chiếc máy tính đó với giá mới là:",
    options: [
      "$10,8$ triệu đồng",
      "$12,1$ triệu đồng",
      "$1,2$ triệu đồng",
      "$13,2$ triệu đồng"
    ],
    correct_option: 0,
    explanation:
      "Giá mới sau khi giảm $10\\%$ là: $12 \\cdot (100\\% - 10\\%) = 12 \\cdot 0,9 = 10,8$ (triệu đồng)."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một hình vuông có diện tích $10\\text{ m}^2$. Độ dài cạnh của hình vuông đó (tính bằng mét) làm tròn đến hàng phần mười là:",
    options: ["$3,2$", "$3,1$", "$5$", "$2,5$"],
    correct_option: 0,
    explanation:
      "Độ dài cạnh hình vuông là $\\sqrt{10}\\text{ m}$. Vì $3,15^2 = 9,9225 < 10 < 10,24 = 3,2^2$ nên $3,15 < \\sqrt{10} < 3,2$. Làm tròn $\\sqrt{10} \\approx 3,162\\dots$ đến hàng phần mười được $3,2$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt: "Trong các số thập phân sau, số nào lớn nhất?",
    options: ["$0,(4)$", "$0,44$", "$0,4(3)$", "$0,444$"],
    correct_option: 0,
    explanation:
      "Khai triển các số thập phân vô hạn tuần hoàn: $0,(4) = 0,4444\\dots$ và $0,4(3) = 0,4333\\dots$. So sánh từng hàng chữ số có $0,4(3) < 0,44 < 0,444 < 0,(4)$. Vậy số lớn nhất là $0,(4)$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Căn bậc hai số học của bình phương số $-5$, tức $\\sqrt{(-5)^2}$, có giá trị bằng:",
    options: ["$5$", "$\\pm 5$", "$25$", "$-5$"],
    correct_option: 0,
    explanation:
      "Căn bậc hai số học của một số không âm luôn không âm: $\\sqrt{(-5)^2} = \\sqrt{25} = 5$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Chứng minh định lí: \"Hai tia phân giác của hai góc kề bù thì vuông góc với nhau\" với $\\widehat{xOy}$ và $\\widehat{yOz}$ kề bù, $Om$ và $On$ là hai tia phân giác. Cho các bước:\n(1) $\\widehat{mOy} = \\frac{1}{2}\\widehat{xOy}$ và $\\widehat{yOn} = \\frac{1}{2}\\widehat{yOz}$.\n(2) Vậy $Om \\perp On$.\n(3) $\\widehat{xOy} + \\widehat{yOz} = 180^\\circ$ (hai góc kề bù).\n(4) $\\widehat{mOn} = \\widehat{mOy} + \\widehat{yOn} = \\frac{1}{2}(\\widehat{xOy} + \\widehat{yOz}) = 90^\\circ$.\nThứ tự sắp xếp đúng là:",
    options: [
      "(3), (1), (4), (2)",
      "(3), (4), (1), (2)",
      "(1), (4), (3), (2)",
      "(2), (3), (1), (4)"
    ],
    correct_option: 0,
    explanation:
      "Bước (4) dùng kết quả từ cả (3) và (1) nên đứng sau hai bước đó, và bước (2) là kết luận cuối cùng. Thứ tự hợp lí là (3), (1), (4), (2)."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho ba đường thẳng phân biệt $a, b, c$ cùng vuông góc với đường thẳng $d$. Trong ba đường thẳng $a, b, c$ có bao nhiêu cặp đường thẳng song song với nhau?",
    options: ["$3$", "$1$", "$2$", "$6$"],
    correct_option: 0,
    explanation:
      "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau. Do đó $a, b, c$ đôi một song song, tạo thành $3$ cặp: $(a, b)$, $(b, c)$ và $(a, c)$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Để đo khoảng cách giữa hai cây $A$ và $B$ ở hai bên bờ ao, bạn Minh chọn điểm $O$ trên bờ ao, lấy $C$ trên tia đối của tia $OA$ sao cho $OC = OA$, lấy $D$ trên tia đối của tia $OB$ sao cho $OD = OB$, rồi đo được $CD = 48\\text{ m}$. Khoảng cách giữa hai cây $A$ và $B$ là:",
    diagram_svg: DIAGRAMS.pond_ab_cd,
    options: ["$48\\text{ m}$", "$24\\text{ m}$", "$96\\text{ m}$", "$72\\text{ m}$"],
    correct_option: 0,
    explanation:
      "Xét $\\triangle OAB$ và $\\triangle OCD$ có $OA = OC$, $\\widehat{AOB} = \\widehat{COD}$ (đối đỉnh), $OB = OD$, nên $\\triangle OAB = \\triangle OCD$ (c.g.c). Suy ra $AB = CD = 48\\text{ m}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho $\\triangle ABC$ và $\\triangle MNP$ có $AB = MP$, $AC = MN$, $BC = PN$. Cách viết kí hiệu hai tam giác bằng nhau nào sau đây đúng?",
    options: [
      "$\\triangle ABC = \\triangle MPN$",
      "$\\triangle ABC = \\triangle MNP$",
      "$\\triangle ABC = \\triangle NMP$",
      "$\\triangle ABC = \\triangle PMN$"
    ],
    correct_option: 0,
    explanation:
      "Từ $AB = MP$, $AC = MN$, $BC = PN$ suy ra các đỉnh tương ứng là $A \\leftrightarrow M$, $B \\leftrightarrow P$, $C \\leftrightarrow N$. Vậy $\\triangle ABC = \\triangle MPN$ (c.c.c)."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt: "Điểm $M$ thuộc đường trung trực của đoạn thẳng $AB$. Khi đó:",
    options: [
      "$MA = MB$",
      "$MA > MB$",
      "$MA < MB$",
      "$M$ luôn là trung điểm của $AB$"
    ],
    correct_option: 0,
    explanation:
      "Theo tính chất đường trung trực của đoạn thẳng, mọi điểm nằm trên đường trung trực của đoạn thẳng $AB$ đều cách đều hai đầu mút $A$ và $B$, tức là $MA = MB$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Trường của bạn Hà có $1\\,200$ học sinh. Để biết thói quen tập thể dục buổi sáng, Hà hỏi $30$ bạn trong câu lạc bộ bóng đá thì thấy $28$ bạn tập thể dục hằng ngày, từ đó kết luận: \"Khoảng $93\\%$ học sinh của trường tập thể dục hằng ngày\". Nhận xét nào đúng?",
    options: [
      "Kết luận không đáng tin cậy vì mẫu chỉ gồm các bạn trong câu lạc bộ bóng đá, không đại diện cho toàn trường.",
      "Kết luận đáng tin cậy vì $\\frac{28}{30} \\approx 93\\%$.",
      "Kết luận đáng tin cậy vì Hà đã hỏi tới $30$ bạn.",
      "Kết luận không đáng tin cậy vì $\\frac{28}{30}$ không bằng chính xác $93\\%$."
    ],
    correct_option: 0,
    explanation:
      "Các bạn trong câu lạc bộ bóng đá thường xuyên tập thể thao hơn mặt bằng chung nên mẫu khảo sát bị thiên lệch, không mang tính đại diện cho toàn bộ $1\\,200$ học sinh."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Đường thẳng $xy$ cắt hai đường thẳng $mn$ và $pq$ lần lượt tại $A$ và $B$ ($x, A, B, y$ theo thứ tự đó; $Am, Bp$ cùng phía với $xy$). Biết $\\widehat{xAn} = 55^\\circ$ và $\\widehat{pBy} = 125^\\circ$. Khẳng định nào sau đây SAI?",
    diagram_svg: DIAGRAMS.parallel_transversal,
    options: [
      "$\\widehat{mAy}$ và $\\widehat{pBy}$ là cặp góc đồng vị bằng nhau",
      "$\\widehat{mAy} = 55^\\circ$",
      "$\\widehat{xBp} = 55^\\circ$",
      "Giữ nguyên $mn$ và quay $pq$ quanh $B$ để $\\widehat{pBy}$ giảm $70^\\circ$ thì $mn \\parallel pq$"
    ],
    correct_option: 0,
    explanation:
      "Ta có $\\widehat{mAy} = \\widehat{xAn} = 55^\\circ$ (đối đỉnh) và $\\widehat{xBp} = 180^\\circ - 125^\\circ = 55^\\circ$ (kề bù). Hai góc $\\widehat{mAy}$ và $\\widehat{pBy}$ ở vị trí đồng vị nhưng $55^\\circ \\neq 125^\\circ$ nên chúng KHÔNG bằng nhau."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính giá trị của biểu thức $A = \\left(\\frac{3}{2}\\right)^2 \\cdot \\frac{8}{9} - \\frac{5}{7} : \\frac{10}{21}$:",
    options: ["$\\frac{1}{2}$", "$\\frac{3}{2}$", "$-\\frac{1}{2}$", "$\\frac{7}{2}$"],
    correct_option: 0,
    explanation:
      "$A = \\frac{9}{4} \\cdot \\frac{8}{9} - \\frac{5}{7} \\cdot \\frac{21}{10} = 2 - \\frac{3}{2} = \\frac{1}{2}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một biển quảng cáo điện tử có $2\\,026$ ô sáng xếp thành hàng. Ô thứ $1, 2, 3, \\dots$ hiển thị lần lượt từng chữ số thập phân sau dấu phẩy của phân số $\\frac{5}{7} = 0,714285714285\\dots$. Hỏi ô sáng thứ $2\\,026$ hiển thị chữ số nào?",
    options: ["$2$", "$7$", "$4$", "$8$"],
    correct_option: 0,
    explanation:
      "Ta có $\\frac{5}{7} = 0,(714285)$ tuần hoàn với chu kì gồm $6$ chữ số là $7; 1; 4; 2; 8; 5$. Vì $2\\,026 = 6 \\cdot 337 + 4$ nên ô sáng thứ $2\\,026$ hiển thị chữ số thứ $4$ của chu kì, đó là chữ số $2$."
  },
  // Đề số 1 — Fill-in-the-blank (6)
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Mực nước của một hồ chứa so với mực nước quy định đo trong $5$ ngày liên tiếp (đơn vị: mét) lần lượt là: $-0,35$; $\\frac{-2}{5}$; $-\\frac{1}{4}$; $-0,3$; $-\\frac{3}{8}$. Hỏi có bao nhiêu ngày mực nước thấp hơn $-\\frac{1}{3}\\text{ m}$ so với mực nước quy định?",
    correct_answers: ["3"],
    answer_unit: "ngày",
    explanation:
      "Quy đồng mẫu $120$: $-\\frac{1}{3} = -\\frac{40}{120}$; $-0,35 = -\\frac{42}{120}$; $-\\frac{2}{5} = -\\frac{48}{120}$; $-\\frac{1}{4} = -\\frac{30}{120}$; $-0,3 = -\\frac{36}{120}$; $-\\frac{3}{8} = -\\frac{45}{120}$. Có $3$ ngày nhỏ hơn $-\\frac{40}{120}$ là $-0,35$, $-\\frac{2}{5}$ và $-\\frac{3}{8}$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt: "Tìm giá trị của $x$ thỏa mãn $\\frac{3}{4}x + \\frac{1}{2} = -\\frac{1}{4}$:",
    correct_answers: ["-1"],
    answer_unit: "",
    explanation:
      "$\\frac{3}{4}x = -\\frac{1}{4} - \\frac{1}{2} = -\\frac{3}{4} \\Rightarrow x = -\\frac{3}{4} : \\frac{3}{4} = -1$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho $\\triangle ABC$ vuông tại $A$ có $AB = 9\\text{ cm}$, $AC = 12\\text{ cm}$, $BC = 15\\text{ cm}$. Tia phân giác của góc $B$ cắt $AC$ tại $D$, kẻ $DE \\perp BC$ tại $E$. Tính chu vi $\\triangle DEC$ (đơn vị: cm):",
    diagram_svg: DIAGRAMS.tri_bisector_dec,
    correct_answers: ["18"],
    answer_unit: "cm",
    explanation:
      "Xét $\\triangle ABD$ và $\\triangle EBD$ vuông tại $A$ và $E$ có $BD$ chung và $\\widehat{ABD} = \\widehat{EBD}$ nên $\\triangle ABD = \\triangle EBD$ (cạnh huyền – góc nhọn). Suy ra $BE = BA = 9\\text{ cm}$ và $DE = DA$. Do đó $EC = 15 - 9 = 6\\text{ cm}$ và $DE + DC = DA + DC = AC = 12\\text{ cm}$. Chu vi $\\triangle DEC = 12 + 6 = 18\\text{ cm}$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Biểu đồ hình quạt tròn chi tiêu hằng tháng của một gia đình cho thấy: ăn uống chiếm $35\\%$ thu nhập, tiết kiệm chiếm $15\\%$ thu nhập. Biết mỗi tháng gia đình chi $5,6$ triệu đồng cho ăn uống. Hỏi mỗi tháng gia đình tiết kiệm được bao nhiêu triệu đồng?",
    correct_answers: ["2,4", "2.4", "12/5"],
    answer_unit: "triệu đồng",
    explanation:
      "Tổng thu nhập mỗi tháng là $5,6 : 35\\% = 16$ (triệu đồng). Số tiền tiết kiệm mỗi tháng là $16 \\cdot 15\\% = 2,4$ (triệu đồng)."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính hợp lý giá trị biểu thức: $B = \\sqrt{\\frac{9}{16}} \\cdot \\frac{5}{7} + \\left|-\\frac{3}{4}\\right| \\cdot \\frac{9}{7} - \\left(\\frac{1}{2}\\right)^2 \\cdot 3$",
    correct_answers: ["3/4", "0,75", "0.75"],
    answer_unit: "",
    explanation:
      "$B = \\frac{3}{4}\\cdot\\frac{5}{7} + \\frac{3}{4}\\cdot\\frac{9}{7} - \\frac{3}{4}\\cdot 1 = \\frac{3}{4}\\left(\\frac{5}{7} + \\frac{9}{7} - 1\\right) = \\frac{3}{4}\\cdot(2 - 1) = \\frac{3}{4}$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 1 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một biển quảng cáo điện tử có $2\\,026$ ô sáng hiển thị lần lượt $2\\,026$ chữ số thập phân đầu tiên sau dấu phẩy của phân số $\\frac{5}{7} = 0,(714285)$. Tính tổng các chữ số hiển thị trên cả $2\\,026$ ô sáng đó:",
    correct_answers: ["9113", "9.113"],
    answer_unit: "",
    explanation:
      "Chu kì gồm $6$ chữ số $7; 1; 4; 2; 8; 5$ có tổng là $7 + 1 + 4 + 2 + 8 + 5 = 27$. Vì $2\\,026 = 6 \\cdot 337 + 4$ nên tổng các chữ số là $337 \\cdot 27 + (7 + 1 + 4 + 2) = 9\\,099 + 14 = 9\\,113$."
  },

  // =========================================================================
  // ĐỀ SỐ 2 — Đề thi Cuối kì 1 Toán 7 (VietJack)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt: "Kết quả của phép tính $(-5)^7 : (-5)^2$ là:",
    options: ["$(-5)^5$", "$(-5)^9$", "$5^5$", "$1^5$"],
    correct_option: 0,
    explanation:
      "Chia hai lũy thừa cùng cơ số khác $0$, ta giữ nguyên cơ số và trừ số mũ: $(-5)^7 : (-5)^2 = (-5)^{7 - 2} = (-5)^5$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt: "Trong các số sau, số nào là số vô tỉ?",
    options: ["$\\sqrt{2}$", "$\\sqrt{1}$", "$(\\sqrt{3})^2$", "$2,(09)$"],
    correct_option: 0,
    explanation:
      "Ta có $\\sqrt{1} = 1$, $(\\sqrt{3})^2 = 3$ và $2,(09)$ đều là các số hữu tỉ. Chỉ có $\\sqrt{2} = 1,41421356\\dots$ là số thập phân vô hạn không tuần hoàn (số vô tỉ)."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Diện tích của đất nước Việt Nam là $331\\,690\\text{ km}^2$. Làm tròn số này với độ chính xác $d = 500$ ta được số:",
    options: ["$332\\,000$", "$331\\,600$", "$331\\,700$", "$331\\,000$"],
    correct_option: 0,
    explanation:
      "Độ chính xác $d = 500$ tương ứng với làm tròn đến hàng nghìn. Chữ số hàng trăm là $6 \\ge 5$ nên làm tròn lên thành $332\\,000$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho điểm $A$ nằm ngoài đường thẳng $d$. Có bao nhiêu đường thẳng đi qua điểm $A$ và song song với đường thẳng $d$?",
    options: ["$1$", "Vô số", "$3$", "$2$"],
    correct_option: 0,
    explanation:
      "Theo Tiên đề Euclid về đường thẳng song song, qua một điểm nằm ngoài một đường thẳng chỉ có duy nhất $1$ đường thẳng song song với đường thẳng đó."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho hai góc kề bù $\\widehat{xOy}$ và $\\widehat{yOx'}$, biết $\\widehat{xOy} = 3\\widehat{yOx'}$. Số đo $\\widehat{xOy}$ là:",
    options: ["$135^\\circ$", "$45^\\circ$", "$60^\\circ$", "$120^\\circ$"],
    correct_option: 0,
    explanation:
      "Vì hai góc kề bù nên $\\widehat{xOy} + \\widehat{yOx'} = 180^\\circ \\Rightarrow 4\\widehat{yOx'} = 180^\\circ \\Rightarrow \\widehat{yOx'} = 45^\\circ$. Vậy $\\widehat{xOy} = 3 \\cdot 45^\\circ = 135^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho $a \\parallel b$ và đường thẳng $c$ cắt $a, b$ lần lượt tại $A, B$. Biết một cặp góc đồng vị có một góc bằng $65^\\circ$. Góc còn lại của cặp góc đó bằng:",
    options: ["$65^\\circ$", "$25^\\circ$", "$115^\\circ$", "$135^\\circ$"],
    correct_option: 0,
    explanation:
      "Khi một đường thẳng cắt hai đường thẳng song song $a \\parallel b$ thì hai góc đồng vị bằng nhau, nên góc còn lại cũng bằng $65^\\circ$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính hợp lý giá trị biểu thức $\\frac{\\sqrt{64}}{5} : \\frac{4}{3} + \\frac{7}{5} : \\frac{4}{3}$:",
    options: ["$\\frac{9}{4}$", "$\\frac{15}{4}$", "$4$", "$\\frac{3}{4}$"],
    correct_option: 0,
    explanation:
      "Đổi chia thành nhân nghịch đảo rồi đặt $\\frac{3}{4}$ chung: $\\frac{3}{4}\\left(\\frac{8}{5} + \\frac{7}{5}\\right) = \\frac{3}{4} \\cdot 3 = \\frac{9}{4}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Giá trị của biểu thức $\\frac{3}{4} - 9 \\cdot \\left(\\frac{-1}{3} + \\frac{7}{6}\\right)^2$ là:",
    options: ["$-\\frac{11}{2}$", "$\\frac{11}{2}$", "$-\\frac{25}{4}$", "$-\\frac{7}{2}$"],
    correct_option: 0,
    explanation:
      "$\\frac{-1}{3} + \\frac{7}{6} = \\frac{5}{6}$, bình phương được $\\frac{25}{36}$. Nhân $9$ được $\\frac{25}{4}$. Vậy $\\frac{3}{4} - \\frac{25}{4} = -\\frac{22}{4} = -\\frac{11}{2}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính hợp lý $\\frac{-8}{15} \\cdot \\frac{1}{7} + \\frac{-8}{15} \\cdot \\frac{2}{7} + \\frac{-8}{15} \\cdot \\frac{4}{7}$:",
    options: ["$-\\frac{8}{15}$", "$\\frac{8}{15}$", "$-\\frac{8}{7}$", "$-1$"],
    correct_option: 0,
    explanation:
      "Đặt $\\frac{-8}{15}$ làm thừa số chung: $\\frac{-8}{15}\\left(\\frac{1}{7} + \\frac{2}{7} + \\frac{4}{7}\\right) = \\frac{-8}{15} \\cdot 1 = -\\frac{8}{15}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tập hợp các giá trị của $x$ thỏa mãn $\\left|x + \\frac{1}{3}\\right| = \\frac{3}{2}$ là:",
    options: [
      "$x \\in \\left\\{-\\frac{11}{6};\\ \\frac{7}{6}\\right\\}$",
      "$x = \\frac{7}{6}$",
      "$x \\in \\left\\{-\\frac{7}{6};\\ \\frac{11}{6}\\right\\}$",
      "$x \\in \\left\\{-\\frac{5}{6};\\ \\frac{7}{6}\\right\\}$"
    ],
    correct_option: 0,
    explanation:
      "Trường hợp 1: $x + \\frac{1}{3} = \\frac{3}{2} \\Rightarrow x = \\frac{9 - 2}{6} = \\frac{7}{6}$. Trường hợp 2: $x + \\frac{1}{3} = -\\frac{3}{2} \\Rightarrow x = \\frac{-9 - 2}{6} = -\\frac{11}{6}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một quả bóng được thả rơi từ độ cao $16\\text{ m}$ xuống mặt đất. Mỗi lần chạm đất, bóng nảy lên tới độ cao bằng $\\frac{1}{2}$ độ cao lần rơi ngay trước đó rồi lại rơi xuống. Tổng quãng đường quả bóng đi được từ lúc thả đến khi chạm đất lần thứ $10$ là:",
    options: [
      "$\\frac{767}{16}\\text{ m}$ (hay $47,9375\\text{ m}$)",
      "$48\\text{ m}$",
      "$\\frac{765}{16}\\text{ m}$",
      "$32\\text{ m}$"
    ],
    correct_option: 0,
    explanation:
      "Tổng quãng đường $S = 16 + 16\\left(1 + \\frac{1}{2} + \\frac{1}{2^2} + \\dots + \\frac{1}{2^8}\\right)$. Đặt $A = 1 + \\frac{1}{2} + \\dots + \\frac{1}{2^8}$, lấy $2A - A = 2 - \\frac{1}{256} = \\frac{511}{256}$. Do đó $S = 16 + 16 \\cdot \\frac{511}{256} = 16 + \\frac{511}{16} = \\frac{767}{16} = 47,9375\\text{ m}$."
  },
  // Đề số 2 — Fill-in-the-blank (2)
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính giá trị biểu thức: $\\sqrt{\\frac{4}{9}} \\cdot 1,5 - \\left|\\frac{-2}{5}\\right| : (0,5 - 0,25)$",
    correct_answers: ["-3/5", "-0,6", "-0.6"],
    answer_unit: "",
    explanation:
      "$\\sqrt{\\frac{4}{9}} \\cdot 1,5 = \\frac{2}{3} \\cdot \\frac{3}{2} = 1$; $\\left|\\frac{-2}{5}\\right| : 0,25 = \\frac{2}{5} \\cdot 4 = \\frac{8}{5}$. Vậy kết quả là $1 - \\frac{8}{5} = -\\frac{3}{5} = -0,6$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 2 (VietJack)",
    year: "2025-2026",
    prompt: "Tìm $x$ (với $x \\ge 0$) biết: $3\\sqrt{x} + 2 = 8$",
    correct_answers: ["4"],
    answer_unit: "",
    explanation:
      "$3\\sqrt{x} = 8 - 2 = 6 \\Rightarrow \\sqrt{x} = 2 \\Rightarrow x = 2^2 = 4$ (thỏa mãn $x \\ge 0$)."
  },

  // =========================================================================
  // ĐỀ SỐ 3 — Đề thi Cuối kì 1 Toán 7 (VietJack)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt: "Tính hợp lý giá trị biểu thức $\\frac{(-5)^3 \\cdot 2^3}{10^2 \\cdot 5}$:",
    options: ["$-2$", "$2$", "$-10$", "$-\\frac{1}{2}$"],
    correct_option: 0,
    explanation:
      "Gộp cùng số mũ $3$: $\\frac{(-5 \\cdot 2)^3}{10^2 \\cdot 5} = \\frac{(-10)^3}{10^2 \\cdot 5} = \\frac{-10^3}{10^2 \\cdot 5} = \\frac{-10}{5} = -2$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Giá trị của biểu thức $7 \\cdot \\left(\\frac{1}{3}\\right)^2 + \\frac{1}{9} \\cdot \\sqrt{81} - 2026^0$ là:",
    options: ["$\\frac{7}{9}$", "$\\frac{16}{9}$", "$\\frac{1}{9}$", "$1$"],
    correct_option: 0,
    explanation:
      "Ta có $7 \\cdot \\frac{1}{9} + \\frac{1}{9} \\cdot 9 - 1 = \\frac{7}{9} + 1 - 1 = \\frac{7}{9}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính nhanh biểu thức $\\frac{3}{7} \\cdot \\frac{5}{11} + \\frac{3}{7} \\cdot \\frac{6}{11} + \\frac{4}{7}$:",
    options: ["$1$", "$\\frac{7}{11}$", "$\\frac{3}{7}$", "$2$"],
    correct_option: 0,
    explanation:
      "Đặt $\\frac{3}{7}$ làm thừa số chung: $\\frac{3}{7}\\left(\\frac{5}{11} + \\frac{6}{11}\\right) + \\frac{4}{7} = \\frac{3}{7} \\cdot 1 + \\frac{4}{7} = 1$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt: "Tìm $x$, biết $\\frac{5}{6} - \\left(x - \\frac{1}{3}\\right) = \\frac{1}{4}$:",
    options: [
      "$x = \\frac{11}{12}$",
      "$x = \\frac{7}{12}$",
      "$x = \\frac{1}{4}$",
      "$x = \\frac{5}{12}$"
    ],
    correct_option: 0,
    explanation:
      "$x - \\frac{1}{3} = \\frac{5}{6} - \\frac{1}{4} = \\frac{10 - 3}{12} = \\frac{7}{12} \\Rightarrow x = \\frac{7}{12} + \\frac{4}{12} = \\frac{11}{12}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt: "Tìm $x$, biết $(2x - 1)^3 = -\\frac{8}{27}$:",
    options: [
      "$x = \\frac{1}{6}$",
      "$x = \\frac{5}{6}$",
      "$x = -\\frac{1}{6}$",
      "$x = \\frac{1}{3}$"
    ],
    correct_option: 0,
    explanation:
      "Vì $-\\frac{8}{27} = \\left(-\\frac{2}{3}\\right)^3$ nên $2x - 1 = -\\frac{2}{3} \\Rightarrow 2x = \\frac{1}{3} \\Rightarrow x = \\frac{1}{6}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt: "Tập hợp các giá trị $x$ thỏa mãn $|x + 0,5| - 1 = \\frac{1}{4}$ là:",
    options: [
      "$x \\in \\left\\{-\\frac{7}{4};\\ \\frac{3}{4}\\right\\}$",
      "$x = \\frac{3}{4}$",
      "$x \\in \\left\\{-\\frac{3}{4};\\ \\frac{7}{4}\\right\\}$",
      "$x \\in \\left\\{-\\frac{5}{4};\\ \\frac{5}{4}\\right\\}$"
    ],
    correct_option: 0,
    explanation:
      "Chuyển vế: $|x + 0,5| = \\frac{5}{4}$. Trường hợp 1: $x + \\frac{1}{2} = \\frac{5}{4} \\Rightarrow x = \\frac{3}{4}$. Trường hợp 2: $x + \\frac{1}{2} = -\\frac{5}{4} \\Rightarrow x = -\\frac{7}{4}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Biểu đồ hình quạt tròn biểu diễn thể loại sách yêu thích của $160$ học sinh (số ghi trong hình quạt là số đo góc ở tâm). Số học sinh thích thể loại Truyện tranh ($144^\\circ$) là:",
    diagram_svg: DIAGRAMS.pie_books_160,
    options: [
      "$64$ học sinh",
      "$40$ học sinh",
      "$32$ học sinh",
      "$56$ học sinh"
    ],
    correct_option: 0,
    explanation:
      "Tỉ lệ học sinh thích Truyện tranh là $\\frac{144^\\circ}{360^\\circ} \\cdot 100\\% = 40\\%$. Số học sinh thích Truyện tranh là $160 \\cdot 40\\% = 64$ học sinh."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một chiếc bánh kem được ăn dần như sau: ngày thứ nhất ăn $\\frac{1}{2}$ chiếc bánh; ngày thứ hai ăn $\\frac{1}{3}$ phần còn lại; ngày thứ ba ăn $\\frac{1}{4}$ phần còn lại; …; ngày thứ $k$ ăn $\\frac{1}{k+1}$ phần bánh còn lại của ngày hôm trước. Hỏi sau $99$ ngày còn lại bao nhiêu phần chiếc bánh?",
    options: [
      "$\\frac{1}{100}$ chiếc bánh",
      "$\\frac{1}{99}$ chiếc bánh",
      "$\\frac{99}{100}$ chiếc bánh",
      "$\\frac{1}{9900}$ chiếc bánh"
    ],
    correct_option: 0,
    explanation:
      "Sau mỗi ngày thứ $k$, phần bánh còn lại bằng $1 - \\frac{1}{k+1} = \\frac{k}{k+1}$ của ngày hôm trước. Vậy sau $99$ ngày còn lại $\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot\\frac{3}{4}\\cdots\\frac{99}{100} = \\frac{1}{100}$ chiếc bánh."
  },
  // Đề số 3 — Fill-in-the-blank (5)
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Tính hợp lý biểu thức: $\\left(\\frac{-1}{2}\\right)^3 - \\left|\\frac{-5}{13}\\right| \\cdot \\frac{13}{7} + \\sqrt{\\frac{9}{64}} + 2\\frac{5}{7}$",
    correct_answers: ["9/4", "2,25", "2.25"],
    answer_unit: "",
    explanation:
      "Biểu thức $= -\\frac{1}{8} - \\frac{5}{7} + \\frac{3}{8} + \\frac{19}{7} = \\left(-\\frac{1}{8} + \\frac{3}{8}\\right) + \\left(\\frac{19}{7} - \\frac{5}{7}\\right) = \\frac{1}{4} + 2 = \\frac{9}{4} = 2,25$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt: "Tìm $x$ thỏa mãn $\\sqrt{2x + 1} = 3$ (với $2x + 1 \\ge 0$):",
    correct_answers: ["4"],
    answer_unit: "",
    explanation:
      "Bình phương hai vế không âm: $2x + 1 = 3^2 = 9 \\Rightarrow 2x = 8 \\Rightarrow x = 4$ (thỏa mãn điều kiện)."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Biểu đồ hình quạt tròn biểu diễn thể loại sách yêu thích của $160$ học sinh (Truyện tranh $144^\\circ$, Khoa học $90^\\circ$, Văn học $72^\\circ$, Lịch sử $54^\\circ$). Nếu khảo sát bổ sung thêm một số học sinh chỉ thích Lịch sử (các thể loại khác giữ nguyên) sao cho tỉ lệ học sinh thích Truyện tranh giảm xuống còn $32\\%$ thì cần bổ sung thêm bao nhiêu học sinh?",
    diagram_svg: DIAGRAMS.pie_books_160,
    correct_answers: ["40"],
    answer_unit: "học sinh",
    explanation:
      "Số học sinh thích Truyện tranh không đổi là $160 \\cdot \\frac{144}{360} = 64$ (học sinh). Khi $64$ học sinh chiếm $32\\%$ tổng mới thì tổng số học sinh mới là $64 : 32\\% = 200$ (học sinh). Số học sinh cần bổ sung là $200 - 160 = 40$ (học sinh)."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Cho $\\triangle ABC$ vuông tại $A$ có cạnh huyền $BC = 10\\text{ cm}$, $M$ là trung điểm $BC$. Qua $C$ kẻ tia $Cx \\parallel AB$ ($Cx$ và $A$ nằm khác phía đối với $BC$), tia $AM$ cắt $Cx$ tại $D$. Tính độ dài đoạn thẳng $AM$ (đơn vị: cm):",
    diagram_svg: DIAGRAMS.tri_median_right,
    correct_answers: ["5"],
    answer_unit: "cm",
    explanation:
      "Chứng minh $\\triangle ABM = \\triangle DCM$ (g.c.g) suy ra $M$ là trung điểm $AD$; rồi $\\triangle AMC = \\triangle DMB$ (c.g.c) suy ra $AC \\parallel BD$ và $AB \\perp BD$. Từ $\\triangle ABC = \\triangle BAD$ (hai cạnh góc vuông) suy ra $AD = BC = 10\\text{ cm}$, nên $AM = \\frac{AD}{2} = 5\\text{ cm}$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề CK1 Toán 7 - Đề số 3 (VietJack)",
    year: "2025-2026",
    prompt:
      "Một chiếc bánh kem được ăn dần: ngày thứ nhất ăn $\\frac{1}{2}$ chiếc bánh; ngày thứ hai ăn $\\frac{1}{3}$ phần còn lại; …; ngày thứ $k$ ăn $\\frac{1}{k+1}$ phần còn lại của ngày hôm trước. Hỏi riêng ngày thứ $99$ ăn bao nhiêu phần chiếc bánh (viết dưới dạng phân số tối giản)?",
    correct_answers: ["1/9900"],
    answer_unit: "",
    explanation:
      "Sau $98$ ngày, phần bánh còn lại là $\\frac{1}{2}\\cdot\\frac{2}{3}\\cdots\\frac{98}{99} = \\frac{1}{99}$ chiếc bánh. Ngày thứ $99$ ăn $\\frac{1}{100}$ của phần bánh còn lại đó, tức là $\\frac{1}{99}\\cdot\\frac{1}{100} = \\frac{1}{9900}$ chiếc bánh."
  }
];
