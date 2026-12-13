import { DIAGRAMS } from "./diagrams.mjs";

/**
 * Verified Grade 7 Math questions extracted from:
 * - De_on_tap_So_06.docx (Đề ôn tập CK1 2026-2027 - Đề số 06)
 * - De_on_tap_So_07.docx (Đề ôn tập CK1 2026-2027 - Đề số 07)
 * - De_on_tap_So_08.docx (Đề ôn tập CK1 2026-2027 - Đề số 08)
 * - De_on_tap_So_09.docx (Đề ôn tập CK1 2026-2027 - Đề số 09)
 * - De_on_tap_So_10.docx (Đề ôn tập CK1 2026-2027 - Đề số 10)
 */
export const QUESTIONS_DE_ON_TAP_06_10 = [
  // =========================================================================
  // ĐỀ SỐ 06 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Số hữu tỉ $\\frac{-6}{8}$ bằng phân số nào sau đây?",
    options: ["$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$-\\frac{4}{3}$", "$-\\frac{6}{4}$"],
    correct_option: 0,
    explanation: "Chia cả tử và mẫu cho $2$: $\\frac{-6}{8} = -\\frac{3}{4}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Số thập phân vô hạn tuần hoàn $1,(23)$ có chu kì là:",
    options: ["$23$", "$1$", "$123$", "$3$"],
    correct_option: 0,
    explanation: "Nhóm chữ số nằm trong dấu ngoặc đơn ở phần thập phân là chu kì lặp lại, nên chu kì của $1,(23)$ là $23$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Giá trị của $\\sqrt{1,21}$ là:",
    options: ["$1,1$", "$0,11$", "$11$", "$0,605$"],
    correct_option: 0,
    explanation: "Vì $1,1 > 0$ và $1,1^2 = 1,21$ nên $\\sqrt{1,21} = 1,1$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Với số thực $a$, ta có $|a| = a$ khi:",
    options: ["$a \\ge 0$", "$a < 0$", "$a \\le 0$", "$a \\neq 0$"],
    correct_option: 0,
    explanation: "Giá trị tuyệt đối của số không âm bằng chính nó: $|a| = a$ khi và chỉ khi $a \\ge 0$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Tập hợp các số thực $\\mathbb{R}$ gồm:",
    options: [
      "Các số hữu tỉ và các số vô tỉ.",
      "Các số nguyên và các phân số.",
      "Các số tự nhiên và các số nguyên.",
      "Các số hữu tỉ và các số nguyên."
    ],
    correct_option: 0,
    explanation: "Số hữu tỉ và số vô tỉ được gọi chung là số thực."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Cho $\\widehat{AOB} = 40^\\circ$ và góc $BOC$ kề bù với góc $AOB$. Số đo $\\widehat{BOC}$ là:",
    options: ["$140^\\circ$", "$40^\\circ$", "$50^\\circ$", "$320^\\circ$"],
    correct_option: 0,
    explanation: "Hai góc kề bù có tổng bằng $180^\\circ$: $\\widehat{BOC} = 180^\\circ - 40^\\circ = 140^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Nếu tia $OM$ là tia phân giác của góc $xOy$ thì:",
    options: [
      "$\\widehat{xOM} = \\widehat{MOy} = \\frac{1}{2}\\widehat{xOy}$",
      "$\\widehat{xOM} = \\widehat{xOy}$",
      "$\\widehat{xOM} = 2\\widehat{MOy}$",
      "$\\widehat{xOM} + \\widehat{xOy} = 180^\\circ$"
    ],
    correct_option: 0,
    explanation: "Theo tính chất tia phân giác của một góc, $\\widehat{xOM} = \\widehat{MOy} = \\frac{1}{2}\\widehat{xOy}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Cho định lí: \"Nếu hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau\". Kết luận của định lí là:",
    options: [
      "Chúng song song với nhau.",
      "Hai đường thẳng phân biệt.",
      "Cùng song song với một đường thẳng thứ ba.",
      "Chúng vuông góc với nhau."
    ],
    correct_option: 0,
    explanation: "Phần sau từ \"thì\" là kết luận của định lí: \"chúng song song với nhau\"."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Cho $\\triangle PQR = \\triangle XYZ$ có $PQ = 4\\text{ cm}$, $QR = 6\\text{ cm}$, $PR = 5\\text{ cm}$. Độ dài cạnh $YZ$ là:",
    options: ["$6\\text{ cm}$", "$4\\text{ cm}$", "$5\\text{ cm}$", "$15\\text{ cm}$"],
    correct_option: 0,
    explanation: "Hai cạnh tương ứng $QR$ và $YZ$ bằng nhau nên $YZ = QR = 6\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $-1,2;\\ \\frac{-5}{4};\\ 0;\\ \\frac{3}{7}$ theo thứ tự giảm dần ta được:",
    options: [
      "$\\frac{3}{7};\\ 0;\\ -1,2;\\ \\frac{-5}{4}$",
      "$\\frac{3}{7};\\ 0;\\ \\frac{-5}{4};\\ -1,2$",
      "$0;\\ \\frac{3}{7};\\ -1,2;\\ \\frac{-5}{4}$",
      "$\\frac{-5}{4};\\ -1,2;\\ 0;\\ \\frac{3}{7}$"
    ],
    correct_option: 0,
    explanation: "Ta có $\\frac{-5}{4} = -1,25 < -1,2 < 0 < \\frac{3}{7}$. Vậy thứ tự giảm dần là $\\frac{3}{7};\\ 0;\\ -1,2;\\ \\frac{-5}{4}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Tính hợp lí: $\\frac{13}{15} + \\frac{-4}{9} + \\frac{2}{15} + \\frac{-14}{9}$:",
    options: ["$-1$", "$1$", "$-2$", "$3$"],
    correct_option: 0,
    explanation: "Ghép cùng mẫu: $\\left(\\frac{13}{15} + \\frac{2}{15}\\right) + \\left(\\frac{-4}{9} + \\frac{-14}{9}\\right) = 1 + (-2) = -1$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{7} \\approx 2,645751\\dots$. Làm tròn $\\sqrt{7}$ với độ chính xác $d = 0,005$ ta được:",
    options: ["$2,65$", "$2,64$", "$2,6$", "$2,646$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $5 \\ge 5$ nên làm tròn lên thành $2,65$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Một trường THCS có $400$ học sinh, trong đó $45\\%$ đi xe đạp đến trường. Nhà trường làm các khu để xe đạp, mỗi khu chứa tối đa $50$ xe. Cần làm ít nhất bao nhiêu khu để đủ chỗ cho tất cả học sinh đi xe đạp?",
    options: ["$4$ khu", "$3$ khu", "$5$ khu", "$6$ khu"],
    correct_option: 0,
    explanation: "Số học sinh đi xe đạp là $400 \\cdot 45\\% = 180$ học sinh. Vì $180 : 50 = 3,6$ ($3$ khu chỉ chứa $150$ xe) nên cần ít nhất $4$ khu."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Cho $\\triangle MNP$ vuông tại $M$ có $\\widehat{N} = 58^\\circ$. Kẻ $MH \\perp NP$ ($H \\in NP$) như hình vẽ. Số đo góc $\\widehat{NMH}$ là:",
    diagram_svg: DIAGRAMS.tri_right_alt_58,
    options: ["$32^\\circ$", "$58^\\circ$", "$42^\\circ$", "$62^\\circ$"],
    correct_option: 0,
    explanation: "Trong tam giác vuông $\\triangle MNH$ vuông tại $H$: $\\widehat{NMH} = 90^\\circ - \\widehat{N} = 90^\\circ - 58^\\circ = 32^\\circ$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức: $\\left(\\frac{2}{5}\\right)^2 \\cdot \\frac{25}{8} - \\frac{1}{2} : \\left(-\\frac{1}{4}\\right)$",
    correct_answers: ["5/2", "2,5", "2.5"],
    answer_unit: "",
    explanation: "$\\frac{4}{25} \\cdot \\frac{25}{8} - \\frac{1}{2} \\cdot (-4) = \\frac{1}{2} + 2 = \\frac{5}{2} = 2,5$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "advanced",
    source: "Đề ôn tập CK1 - Đề số 06",
    year: "2026-2027",
    prompt: "Một cửa hàng nhập $120\\text{ kg}$ cam với giá $25\\,000$ đồng/kg. Cửa hàng bán $\\frac{3}{4}$ số cam với giá $32\\,000$ đồng/kg, số cam còn lại bán giảm giá $20\\%$ so với giá bán $32\\,000$ đồng/kg đó. Hỏi cửa hàng lãi bao nhiêu đồng?",
    correct_answers: ["648000", "648.000"],
    answer_unit: "đồng",
    explanation: "Tiền nhập: $120 \\cdot 25\\,000 = 3\\,000\\,000$ đồng. Doanh thu $90\\text{ kg}$ đầu: $90 \\cdot 32\\,000 = 2\\,880\\,000$ đồng. Doanh thu $30\\text{ kg}$ sau: $30 \\cdot 32\\,000 \\cdot 0,8 = 768\\,000$ đồng. Tiền lãi: $2\\,880\\,000 + 768\\,000 - 3\\,000\\,000 = 648\\,000$ đồng."
  },

  // =========================================================================
  // ĐỀ SỐ 07 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Số nào sau đây là số hữu tỉ âm?",
    options: ["$-\\frac{2}{7}$", "$\\frac{-3}{-5}$", "$0$", "$\\frac{1}{9}$"],
    correct_option: 0,
    explanation: "$\\frac{-3}{-5} = \\frac{3}{5} > 0$, $0$ không âm không dương, $\\frac{1}{9} > 0$. Chỉ có $-\\frac{2}{7} < 0$ là số hữu tỉ âm."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Số thập phân vô hạn tuần hoàn $-0,2(7)$ có chu kì là:",
    options: ["$7$", "$2$", "$27$", "$0$"],
    correct_option: 0,
    explanation: "Chữ số trong dấu ngoặc đơn là $7$, nên chu kì của $-0,2(7)$ là $7$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Khẳng định nào sau đây đúng?",
    options: [
      "$\\sqrt{3} \\in \\mathbb{I}$",
      "$\\sqrt{3} \\in \\mathbb{Q}$",
      "$\\sqrt{3} \\in \\mathbb{Z}$",
      "$\\sqrt{3} \\notin \\mathbb{R}$"
    ],
    correct_option: 0,
    explanation: "$\\sqrt{3}$ là số vô tỉ nên thuộc tập hợp số vô tỉ $\\mathbb{I}$ (và cũng thuộc $\\mathbb{R}$)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Giá trị của $\\sqrt{16} + \\sqrt{9}$ là:",
    options: ["$7$", "$5$", "$25$", "$1$"],
    correct_option: 0,
    explanation: "$\\sqrt{16} + \\sqrt{9} = 4 + 3 = 7$ (chú ý $\\sqrt{16} + \\sqrt{9} \\neq \\sqrt{16 + 9}$)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Trong các số thực $-3;\\ -\\sqrt{7};\\ -2,5;\\ -\\sqrt{5}$, số lớn nhất là:",
    options: ["$-\\sqrt{5}$", "$-3$", "$-\\sqrt{7}$", "$-2,5$"],
    correct_option: 0,
    explanation: "Ta có $5 < 6,25 < 7 < 9 \\Rightarrow \\sqrt{5} < 2,5 < \\sqrt{7} < 3 \\Rightarrow -\\sqrt{5} > -2,5 > -\\sqrt{7} > -3$. Vậy số lớn nhất là $-\\sqrt{5}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Hai góc đối đỉnh có tổng số đo bằng $100^\\circ$. Số đo mỗi góc là:",
    options: ["$50^\\circ$", "$100^\\circ$", "$80^\\circ$", "$130^\\circ$"],
    correct_option: 0,
    explanation: "Vì hai góc đối đỉnh bằng nhau nên mỗi góc có số đo là $100^\\circ : 2 = 50^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Tia $Ot$ là tia phân giác của góc bẹt $xOy$. Số đo $\\widehat{xOt}$ là:",
    options: ["$90^\\circ$", "$180^\\circ$", "$45^\\circ$", "$60^\\circ$"],
    correct_option: 0,
    explanation: "Góc bẹt có số đo $180^\\circ$, nên tia phân giác tạo thành góc $\\widehat{xOt} = 180^\\circ : 2 = 90^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Chứng minh một định lí là:",
    options: [
      "Dùng lập luận để từ giả thiết suy ra kết luận.",
      "Vẽ hình minh hoạ cho định lí.",
      "Đo đạc trên hình vẽ để kiểm tra kết luận.",
      "Thử kết luận với một vài trường hợp cụ thể."
    ],
    correct_option: 0,
    explanation: "Chứng minh định lí là dùng các lập luận suy diễn logic từ giả thiết và các kiến thức đã biết để suy ra kết luận."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC = \\triangle MNP$, biết $\\widehat{A} = 50^\\circ$ và $\\widehat{B} = 60^\\circ$. Số đo $\\widehat{N}$ là:",
    options: ["$60^\\circ$", "$50^\\circ$", "$70^\\circ$", "$110^\\circ$"],
    correct_option: 0,
    explanation: "Vì $\\triangle ABC = \\triangle MNP$ nên $\\widehat{N} = \\widehat{B} = 60^\\circ$ (hai góc tương ứng)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Tính hợp lí: $\\frac{4}{11} \\cdot \\frac{7}{9} - \\frac{4}{11} \\cdot \\frac{16}{9} + \\frac{15}{11}$:",
    options: ["$1$", "$-1$", "$\\frac{19}{11}$", "$\\frac{11}{9}$"],
    correct_option: 0,
    explanation: "Đặt $\\frac{4}{11}$ chung: $\\frac{4}{11}\\left(\\frac{7}{9} - \\frac{16}{9}\\right) + \\frac{15}{11} = -\\frac{4}{11} + \\frac{15}{11} = 1$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức: $\\left(-\\frac{1}{2}\\right)^3 \\cdot 16 + \\frac{5}{6} - \\frac{1}{3}$",
    correct_answers: ["-3/2", "-1,5", "-1.5"],
    answer_unit: "",
    explanation: "$-\\frac{1}{8} \\cdot 16 + \\frac{5}{6} - \\frac{2}{6} = -2 + \\frac{1}{2} = -\\frac{3}{2} = -1,5$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{45} \\approx 6,708203\\dots$. Làm tròn $\\sqrt{45}$ với độ chính xác $d = 0,05$:",
    correct_answers: ["6,7", "6.7"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,05$ ứng với làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $0 < 5$ nên giữ nguyên, được $6,7$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Cho hình vẽ biết $DE \\parallel BC$ ($D \\in AB$, $E \\in AC$), $\\widehat{ADE} = 65^\\circ$ và $\\widehat{BAC} = 55^\\circ$. Tính số đo góc $\\widehat{ACB}$ (đơn vị: độ):",
    diagram_svg: DIAGRAMS.tri_de_par_bc,
    correct_answers: ["60"],
    answer_unit: "°",
    explanation: "Vì $DE \\parallel BC$ nên $\\widehat{ABC} = \\widehat{ADE} = 65^\\circ$ (đồng vị). Trong $\\triangle ABC$: $\\widehat{ACB} = 180^\\circ - 55^\\circ - 65^\\circ = 60^\\circ$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 07",
    year: "2026-2027",
    prompt: "Lớp 7A có $40$ học sinh. Cuối học kì I, số học sinh mức Tốt bằng $\\frac{3}{8}$ số học sinh cả lớp; số học sinh mức Khá bằng $60\\%$ số học sinh còn lại; các bạn còn lại đạt mức Đạt. Tính số học sinh mức Đạt của lớp 7A:",
    correct_answers: ["10"],
    answer_unit: "học sinh",
    explanation: "Mức Tốt: $40 \\cdot \\frac{3}{8} = 15$ HS; còn lại $40 - 15 = 25$ HS. Mức Khá: $25 \\cdot 60\\% = 15$ HS. Vậy mức Đạt có $25 - 15 = 10$ học sinh."
  },

  // =========================================================================
  // ĐỀ SỐ 08 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Khẳng định nào sau đây đúng?",
    options: [
      "$\\frac{-2}{5} > \\frac{-3}{5}$",
      "$\\frac{-2}{5} < \\frac{-3}{5}$",
      "$\\frac{-2}{5} = \\frac{-3}{5}$",
      "$\\frac{-2}{5} < -1$"
    ],
    correct_option: 0,
    explanation: "Hai phân số cùng mẫu dương $5$, vì $-2 > -3$ nên $\\frac{-2}{5} > \\frac{-3}{5}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Phân số $\\frac{5}{11}$ viết dưới dạng số thập phân là:",
    options: ["$0,(45)$", "$0,45$", "$0,4(5)$", "$0,(54)$"],
    correct_option: 0,
    explanation: "Chia $5$ cho $11$ được $0,454545\\dots = 0,(45)$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Số nào sau đây là số vô tỉ?",
    options: [
      "$-\\sqrt{11}$",
      "$-\\sqrt{121}$",
      "$\\frac{\\sqrt{4}}{3}$",
      "$0,1(2)$"
    ],
    correct_option: 0,
    explanation: "$-\\sqrt{121} = -11$, $\\frac{\\sqrt{4}}{3} = \\frac{2}{3}$ và $0,1(2)$ là số hữu tỉ. Chỉ có $-\\sqrt{11}$ là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Căn bậc hai số học của $0,04$ là:",
    options: ["$0,2$", "$0,02$", "$-0,2$", "$0,4$"],
    correct_option: 0,
    explanation: "Vì $0,2 > 0$ và $0,2^2 = 0,04$ nên $\\sqrt{0,04} = 0,2$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Ta có $|x| = 0$ khi:",
    options: [
      "$x = 0$",
      "$x = 1$",
      "$x = -1$",
      "Không có giá trị nào của $x$"
    ],
    correct_option: 0,
    explanation: "Chỉ có duy nhất số $0$ có giá trị tuyệt đối bằng $0$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Trong các số $\\sqrt{3};\\ 1,8;\\ \\frac{7}{4};\\ \\sqrt{2}$, số lớn nhất là:",
    options: ["$1,8$", "$\\sqrt{3}$", "$\\frac{7}{4}$", "$\\sqrt{2}$"],
    correct_option: 0,
    explanation: "So sánh bình phương: $(\\sqrt{2})^2 = 2$; $(\\sqrt{3})^2 = 3$; $\\left(\\frac{7}{4}\\right)^2 = 1,75^2 = 3,0625$; $1,8^2 = 3,24$. Vậy số lớn nhất là $1,8$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Tia $Oz$ là tia phân giác của góc $xOy$ và $\\widehat{xOz} = 35^\\circ$. Số đo $\\widehat{xOy}$ là:",
    options: ["$70^\\circ$", "$35^\\circ$", "$17,5^\\circ$", "$145^\\circ$"],
    correct_option: 0,
    explanation: "$\\widehat{xOy} = 2\\widehat{xOz} = 2 \\cdot 35^\\circ = 70^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC = \\triangle DEF$. Khẳng định nào sau đây đúng?",
    options: ["$AC = DF$", "$AB = EF$", "$BC = DE$", "$AC = DE$"],
    correct_option: 0,
    explanation: "Theo thứ tự đỉnh tương ứng $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$, cặp cạnh tương ứng đúng là $AC = DF$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $0,3;\\ -\\frac{1}{4};\\ \\frac{1}{3};\\ -0,3$ theo thứ tự tăng dần ta được:",
    options: [
      "$-0,3;\\ -\\frac{1}{4};\\ 0,3;\\ \\frac{1}{3}$",
      "$-\\frac{1}{4};\\ -0,3;\\ 0,3;\\ \\frac{1}{3}$",
      "$-0,3;\\ -\\frac{1}{4};\\ \\frac{1}{3};\\ 0,3$",
      "$\\frac{1}{3};\\ 0,3;\\ -\\frac{1}{4};\\ -0,3$"
    ],
    correct_option: 0,
    explanation: "Ta có $-0,3 < -0,25 = -\\frac{1}{4} < 0 < 0,3 < 0,(3) = \\frac{1}{3}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $\\frac{2^{10}}{2^7} \\cdot \\left(\\frac{1}{4}\\right)^2 - \\frac{3}{8}$ là:",
    options: ["$\\frac{1}{8}$", "$\\frac{7}{8}$", "$-\\frac{1}{8}$", "$\\frac{3}{8}$"],
    correct_option: 0,
    explanation: "$2^3 \\cdot \\frac{1}{16} - \\frac{3}{8} = \\frac{8}{16} - \\frac{3}{8} = \\frac{1}{2} - \\frac{3}{8} = \\frac{1}{8}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{17} \\approx 4,123105\\dots$. Làm tròn $\\sqrt{17}$ với độ chính xác $d = 0,005$ ta được:",
    options: ["$4,12$", "$4,13$", "$4,1$", "$4,123$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $3 < 5$ nên giữ nguyên, được $4,12$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Khảo sát $250$ người dân về món ăn sáng yêu thích: phở chiếm $32\\%$, bánh mì chiếm $28\\%$, xôi chiếm $20\\%$. Số người chọn phở nhiều hơn số người chọn xôi bao nhiêu người?",
    options: ["$30$ người", "$20$ người", "$12$ người", "$50$ người"],
    correct_option: 0,
    explanation: "Số người chọn phở: $250 \\cdot 32\\% = 80$ người; chọn xôi: $250 \\cdot 20\\% = 50$ người. Nhiều hơn $80 - 50 = 30$ người."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{A} = 60^\\circ$ và $\\widehat{B} = \\widehat{C} + 20^\\circ$. Số đo hai góc $\\widehat{B}$ và $\\widehat{C}$ lần lượt là:",
    options: [
      "$70^\\circ$ và $50^\\circ$",
      "$80^\\circ$ và $60^\\circ$",
      "$65^\\circ$ và $45^\\circ$",
      "$50^\\circ$ và $70^\\circ$"
    ],
    correct_option: 0,
    explanation: "$\\widehat{B} + \\widehat{C} = 180^\\circ - 60^\\circ = 120^\\circ$ và $\\widehat{B} - \\widehat{C} = 20^\\circ$. Suy ra $\\widehat{C} = (120^\\circ - 20^\\circ) : 2 = 50^\\circ$ và $\\widehat{B} = 70^\\circ$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Tính một cách hợp lí: $(-0,25) \\cdot 7,9 \\cdot 40$",
    correct_answers: ["-79"],
    answer_unit: "",
    explanation: "Ghép $[(-0,25) \\cdot 40] \\cdot 7,9 = (-10) \\cdot 7,9 = -79$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Đề ôn tập CK1 - Đề số 08",
    year: "2026-2027",
    prompt: "Một ô tô dự định đi quãng đường dài $180\\text{ km}$ trong $3$ giờ. Sau khi đi được $\\frac{2}{3}$ quãng đường với vận tốc dự định, ô tô giảm vận tốc đi $10\\text{ km/h}$ trên quãng đường còn lại. Hỏi ô tô đến nơi muộn hơn dự định bao nhiêu phút?",
    correct_answers: ["12"],
    answer_unit: "phút",
    explanation: "Vận tốc dự định: $180 : 3 = 60\\text{ km/h}$. Quãng đường đầu $120\\text{ km}$ đi hết $2$ giờ. Quãng đường sau $60\\text{ km}$ đi với $50\\text{ km/h}$ hết $1,2$ giờ. Tổng thời gian $3,2$ giờ, muộn hơn $0,2$ giờ $= 12$ phút."
  },

  // =========================================================================
  // ĐỀ SỐ 09 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Số nào sau đây là số hữu tỉ dương?",
    options: ["$\\frac{-3}{-4}$", "$\\frac{-3}{4}$", "$-0,5$", "$0$"],
    correct_option: 0,
    explanation: "Phân số có tử và mẫu cùng dấu là số hữu tỉ dương: $\\frac{-3}{-4} = \\frac{3}{4} > 0$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Trong các số $\\sqrt{0,49};\\ \\sqrt{0,5};\\ \\frac{\\sqrt{9}}{2};\\ -1,(2)$, số vô tỉ là:",
    options: [
      "$\\sqrt{0,5}$",
      "$\\sqrt{0,49}$",
      "$\\frac{\\sqrt{9}}{2}$",
      "$-1,(2)$"
    ],
    correct_option: 0,
    explanation: "$\\sqrt{0,49} = 0,7$, $\\frac{\\sqrt{9}}{2} = 1,5$ và $-1,(2)$ là số hữu tỉ; còn $\\sqrt{0,5} = \\frac{1}{\\sqrt{2}}$ là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Nếu $\\sqrt{x} = 3$ thì $x$ bằng:",
    options: ["$9$", "$3$", "$6$", "$\\sqrt{3}$"],
    correct_option: 0,
    explanation: "Bình phương hai vế không âm ta có $x = 3^2 = 9$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Với $a > 0$, giá trị tuyệt đối của $-a$ là:",
    options: ["$a$", "$-a$", "$0$", "$2a$"],
    correct_option: 0,
    explanation: "Vì $a > 0$ nên $-a < 0$, do đó $|-a| = -(-a) = a$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Trên trục số, điểm biểu diễn số $\\sqrt{2}$ nằm giữa hai điểm biểu diễn hai số nguyên nào?",
    options: ["$1$ và $2$", "$0$ và $1$", "$2$ và $3$", "$-2$ và $-1$"],
    correct_option: 0,
    explanation: "Vì $1 < 2 < 4$ nên $\\sqrt{1} < \\sqrt{2} < \\sqrt{4}$, tức là $1 < \\sqrt{2} < 2$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Cho định lí: \"Nếu $a \\parallel b$ và $b \\parallel c$ thì $a \\parallel c$\" ($a, b, c$ phân biệt). Kết luận của định lí là:",
    options: ["$a \\parallel c$", "$a \\parallel b$", "$b \\parallel c$", "$a \\parallel b$ và $b \\parallel c$"],
    correct_option: 0,
    explanation: "Kết luận nằm sau từ \"thì\", đó là $a \\parallel c$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Cho $\\triangle HIK = \\triangle DEF$, biết $IK = 7\\text{ cm}$. Cạnh nào của $\\triangle DEF$ có độ dài $7\\text{ cm}$?",
    options: ["$EF$", "$DE$", "$DF$", "Không xác định được"],
    correct_option: 0,
    explanation: "Cạnh tương ứng với $IK$ là $EF$, do đó $EF = IK = 7\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức $\\left(\\frac{-1}{3}\\right)^2 \\cdot \\frac{27}{4} - \\frac{1}{2}$:",
    options: ["$\\frac{1}{4}$", "$\\frac{5}{4}$", "$-\\frac{1}{4}$", "$\\frac{3}{4}$"],
    correct_option: 0,
    explanation: "$\\frac{1}{9} \\cdot \\frac{27}{4} - \\frac{1}{2} = \\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{11} \\approx 3,316624\\dots$. Làm tròn $\\sqrt{11}$ với độ chính xác $d = 0,05$ ta được:",
    options: ["$3,3$", "$3,32$", "$3,4$", "$3,31$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,05$ ứng với làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $1 < 5$ nên giữ nguyên, được $3,3$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Số lượt khách đến một điểm du lịch năm 2024 là $96$ nghìn lượt, năm 2025 là $120$ nghìn lượt. Nếu năm 2026 tiếp tục tăng với tỉ lệ phần trăm như từ 2024 sang 2025 thì năm 2026 có bao nhiêu nghìn lượt khách?",
    options: ["$150$ nghìn lượt", "$144$ nghìn lượt", "$145$ nghìn lượt", "$160$ nghìn lượt"],
    correct_option: 0,
    explanation: "Tỉ lệ tăng từ 2024 sang 2025 là $\\frac{120 - 96}{96} \\cdot 100\\% = 25\\%$. Năm 2026 đạt $120 \\cdot 1,25 = 150$ nghìn lượt."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Cho hình vẽ biết đường thẳng $xy$ đi qua $A$ và song song với $BC$, $\\widehat{xAB} = 48^\\circ$ và $\\widehat{yAC} = 62^\\circ$. Số đo góc $\\widehat{BAC}$ là:",
    diagram_svg: DIAGRAMS.tri_xy_par_bc,
    options: ["$70^\\circ$", "$62^\\circ$", "$48^\\circ$", "$80^\\circ$"],
    correct_option: 0,
    explanation: "Vì $xy \\parallel BC$ nên $\\widehat{ABC} = 48^\\circ$ và $\\widehat{ACB} = 62^\\circ$ (so le trong). Hoặc trực tiếp tại đỉnh $A$: $\\widehat{BAC} = 180^\\circ - 48^\\circ - 62^\\circ = 70^\\circ$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Một chiếc áo được giảm giá $10\\%$ ở đợt 1, sau đó giảm tiếp $10\\%$ trên giá đã giảm ở đợt 2. Thực chất chiếc áo đã được giảm tất cả bao nhiêu phần trăm so với giá niêm yết ban đầu?",
    options: ["$19\\%$", "$20\\%$", "$18\\%$", "$21\\%$"],
    correct_option: 0,
    explanation: "Giá sau hai đợt còn $0,9 \\cdot 0,9 = 0,81 = 81\\%$ giá ban đầu, tức là giảm $100\\% - 81\\% = 19\\%$ (không phải $20\\%$)."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Tính một cách hợp lí: $\\frac{19}{25} \\cdot \\frac{8}{3} - \\frac{19}{25} \\cdot \\frac{2}{3} + \\frac{6}{25} \\cdot 2$",
    correct_answers: ["2"],
    answer_unit: "",
    explanation: "Đặt $\\frac{19}{25}$ chung: $\\frac{19}{25}\\left(\\frac{8}{3} - \\frac{2}{3}\\right) + \\frac{12}{25} = \\frac{19}{25} \\cdot 2 + \\frac{12}{25} = \\frac{38 + 12}{25} = 2$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 09",
    year: "2026-2027",
    prompt: "Một chiếc áo niêm yết $250\\,000$ đồng. Đợt khuyến mãi thứ nhất giảm $10\\%$, đợt thứ hai giảm tiếp $10\\%$ trên giá đã giảm. Tính giá chiếc áo sau hai đợt giảm (đơn vị: đồng):",
    correct_answers: ["202500", "202.500"],
    answer_unit: "đồng",
    explanation: "Giá sau hai đợt giảm là $250\\,000 \\cdot 0,9 \\cdot 0,9 = 202\\,500$ đồng."
  },

  // =========================================================================
  // ĐỀ SỐ 10 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Số hữu tỉ $-1,5$ viết dưới dạng phân số tối giản là:",
    options: ["$\\frac{-3}{2}$", "$\\frac{-15}{10}$", "$\\frac{3}{2}$", "$\\frac{-2}{3}$"],
    correct_option: 0,
    explanation: "$-1,5 = -\\frac{15}{10} = \\frac{-3}{2}$ (tối giản)."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Phân số nào sau đây viết được dưới dạng số thập phân vô hạn tuần hoàn?",
    options: ["$\\frac{4}{15}$", "$\\frac{3}{16}$", "$\\frac{9}{50}$", "$\\frac{7}{125}$"],
    correct_option: 0,
    explanation: "Phân số tối giản $\\frac{4}{15}$ có mẫu $15 = 3 \\cdot 5$ chứa ước nguyên tố $3$ nên là số thập phân vô hạn tuần hoàn $0,2(6)$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Giá trị của $\\sqrt{100} - \\sqrt{36}$ là:",
    options: ["$4$", "$8$", "$64$", "$16$"],
    correct_option: 0,
    explanation: "$\\sqrt{100} - \\sqrt{36} = 10 - 6 = 4$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Sắp xếp các số $\\sqrt{3};\\ 2;\\ 1,7$ theo thứ tự tăng dần ta được:",
    options: [
      "$1,7;\\ \\sqrt{3};\\ 2$",
      "$\\sqrt{3};\\ 1,7;\\ 2$",
      "$2;\\ \\sqrt{3};\\ 1,7$",
      "$1,7;\\ 2;\\ \\sqrt{3}$"
    ],
    correct_option: 0,
    explanation: "So sánh bình phương: $1,7^2 = 2,89 < (\\sqrt{3})^2 = 3 < 2^2 = 4$, nên $1,7 < \\sqrt{3} < 2$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Câu nào sau đây là một định lí đúng?",
    options: [
      "Nếu hai đường thẳng cắt một đường thẳng thứ ba tạo thành một cặp góc so le trong bằng nhau thì chúng song song với nhau.",
      "Hai góc bằng nhau thì đối đỉnh.",
      "Hai góc có tổng số đo bằng $180^\\circ$ thì kề bù.",
      "Hai đường thẳng không cắt nhau thì vuông góc."
    ],
    correct_option: 0,
    explanation: "Đây là dấu hiệu nhận biết hai đường thẳng song song; ba câu còn lại đều sai."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC = \\triangle A'B'C'$, biết $\\widehat{C} = 45^\\circ$. Số đo $\\widehat{C'}$ là:",
    options: ["$45^\\circ$", "$90^\\circ$", "$135^\\circ$", "$55^\\circ$"],
    correct_option: 0,
    explanation: "Hai góc tương ứng của hai tam giác bằng nhau thì bằng nhau: $\\widehat{C'} = \\widehat{C} = 45^\\circ$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $\\frac{-1}{2};\\ 0,75;\\ -\\frac{5}{6};\\ \\frac{4}{5}$ theo thứ tự giảm dần ta được:",
    options: [
      "$\\frac{4}{5};\\ 0,75;\\ \\frac{-1}{2};\\ -\\frac{5}{6}$",
      "$0,75;\\ \\frac{4}{5};\\ \\frac{-1}{2};\\ -\\frac{5}{6}$",
      "$\\frac{4}{5};\\ 0,75;\\ -\\frac{5}{6};\\ \\frac{-1}{2}$",
      "$-\\frac{5}{6};\\ \\frac{-1}{2};\\ 0,75;\\ \\frac{4}{5}$"
    ],
    correct_option: 0,
    explanation: "$\\frac{4}{5} = 0,8 > 0,75 > 0$ và $-\\frac{1}{2} = -\\frac{3}{6} > -\\frac{5}{6}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $\\left(1 - \\frac{1}{4}\\right)^2 : \\frac{9}{8} + \\frac{1}{2}$ là:",
    options: ["$1$", "$\\frac{1}{2}$", "$\\frac{3}{2}$", "$\\frac{9}{8}$"],
    correct_option: 0,
    explanation: "$\\left(\\frac{3}{4}\\right)^2 \\cdot \\frac{8}{9} + \\frac{1}{2} = \\frac{9}{16} \\cdot \\frac{8}{9} + \\frac{1}{2} = \\frac{1}{2} + \\frac{1}{2} = 1$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Một hợp tác xã có tổng diện tích canh tác $80\\text{ ha}$, trong đó cây ăn quả chiếm $15\\%$. Hợp tác xã chuyển thêm $5\\text{ ha}$ đất trồng lúa sang trồng cây ăn quả. Khi đó diện tích cây ăn quả chiếm bao nhiêu phần trăm tổng diện tích canh tác?",
    options: ["$21,25\\%$", "$20\\%$", "$17\\%$", "$22,5\\%$"],
    correct_option: 0,
    explanation: "Diện tích cây ăn quả ban đầu: $80 \\cdot 15\\% = 12\\text{ ha}$. Sau khi chuyển thêm $5\\text{ ha}$ thành $17\\text{ ha}$, chiếm $\\frac{17}{80} \\cdot 100\\% = 21,25\\%$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{55} \\approx 7,416198\\dots$. Làm tròn $\\sqrt{55}$ với độ chính xác $d = 0,005$:",
    correct_answers: ["7,42", "7.42"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $6 \\ge 5$ nên làm tròn lên thành $7,42$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ vuông tại $A$ có $\\widehat{C} = 36^\\circ$. Tia phân giác của góc $B$ cắt $AC$ tại $D$ (hình vẽ). Tính số đo góc $\\widehat{ADB}$ (đơn vị: độ):",
    diagram_svg: DIAGRAMS.tri_right_bisector_36,
    correct_answers: ["63"],
    answer_unit: "°",
    explanation: "Trong $\\triangle ABC$ vuông tại $A$: $\\widehat{ABC} = 90^\\circ - 36^\\circ = 54^\\circ$, suy ra $\\widehat{ABD} = 54^\\circ : 2 = 27^\\circ$. Trong $\\triangle ABD$ vuông tại $A$: $\\widehat{ADB} = 90^\\circ - 27^\\circ = 63^\\circ$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 10",
    year: "2026-2027",
    prompt: "Bạn Hoa có $400\\,000$ đồng. Hoa dùng $35\\%$ số tiền để mua sách, rồi dùng $\\frac{1}{4}$ số tiền còn lại để mua đồ dùng học tập, phần cuối cùng Hoa để dành. Hỏi Hoa để dành được bao nhiêu đồng?",
    correct_answers: ["195000", "195.000"],
    answer_unit: "đồng",
    explanation: "Mua sách hết $400\\,000 \\cdot 35\\% = 140\\,000$ đồng, còn lại $260\\,000$ đồng. Mua đồ dùng hết $260\\,000 \\cdot \\frac{1}{4} = 65\\,000$ đồng. Hoa để dành được $260\\,000 - 65\\,000 = 195\\,000$ đồng."
  }
];
