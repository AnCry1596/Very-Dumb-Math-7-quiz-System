import { DIAGRAMS } from "./diagrams.mjs";

/**
 * Verified Grade 7 Math questions extracted from:
 * - "de-kiem-tra-hoc-ki-1-toan-7-de-so-11-ket-noi-tri-thuc-1734744675.pdf" (Loigiaihay.com - Đề 11 KNTT)
 * - "BỘ 10 ĐỀ THI HK1 TOÁN 7 KẾT NỐI.pdf" (GV Nguyễn Thế Bình - Đề 01 đến Đề 10 KNTT)
 */
export const QUESTIONS_KNTT_PDFS = [
  // =========================================================================
  // ĐỀ SỐ 11 KẾT NỐI TRI THỨC (Loigiaihay.com)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Khẳng định nào sau đây là **sai**?",
    options: [
      "$\\sqrt{8} \\in \\mathbb{Q}$",
      "$0,(001) \\in \\mathbb{Q}$",
      "$\\frac{7}{33} \\in \\mathbb{Q}$",
      "$-2\\frac{3}{5} \\in \\mathbb{Q}$"
    ],
    correct_option: 0,
    explanation: "Vì $8$ không phải số chính phương nên $\\sqrt{8}$ là số vô tỉ, do đó $\\sqrt{8} \\notin \\mathbb{Q}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Giá trị của $\\sqrt{196}$ là:",
    options: ["$14$", "$-14$", "$\\pm 14$", "$98$"],
    correct_option: 0,
    explanation: "Vì $14 > 0$ và $14^2 = 196$ nên căn bậc hai số học $\\sqrt{196} = 14$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Trong các số sau, số nào là số vô tỉ?",
    options: ["$\\sqrt{12}$", "$\\frac{5}{11}$", "$\\sqrt{\\frac{1}{9}}$", "$0$"],
    correct_option: 0,
    explanation: "$\\sqrt{\\frac{1}{9}} = \\frac{1}{3}$, $\\frac{5}{11}$ và $0$ đều là số hữu tỉ; còn $\\sqrt{12}$ là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ và $\\triangle MPN$ có $\\widehat{B} = \\widehat{P}$ và $BC = PN$. Cần thêm điều kiện nào sau đây để $\\triangle ABC = \\triangle MPN$ theo trường hợp góc – cạnh – góc (g.c.g)?",
    options: [
      "$\\widehat{C} = \\widehat{N}$",
      "$\\widehat{A} = \\widehat{M}$",
      "$AB = MP$",
      "$AC = MN$"
    ],
    correct_option: 0,
    explanation: "Để hai tam giác bằng nhau theo trường hợp g.c.g với cạnh xen giữa $BC = PN$, cần thêm cặp góc kề còn lại là $\\widehat{C} = \\widehat{N}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ với hai điểm $D, E$ thuộc cạnh $BC$ ($D$ nằm giữa $B$ và $E$) sao cho $AD = AE$. Biết $\\widehat{B} = 48^\\circ$ và $\\widehat{AED} = 65^\\circ$. Số đo góc $\\widehat{BAD}$ là:",
    diagram_svg: DIAGRAMS.tri_ade_isosceles_48_65,
    options: ["$17^\\circ$", "$23^\\circ$", "$27^\\circ$", "$15^\\circ$"],
    correct_option: 0,
    explanation: "$\\triangle ADE$ cân tại $A$ nên $\\widehat{ADE} = \\widehat{AED} = 65^\\circ$. Vì $\\widehat{ADE}$ là góc ngoài của $\\triangle ABD$ nên $\\widehat{BAD} = \\widehat{ADE} - \\widehat{B} = 65^\\circ - 48^\\circ = 17^\\circ$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $A = \\left(\\frac{2}{3} - 1\\right)^2 - \\frac{3}{5} : \\frac{9}{10} + 1^{2022}$ là:",
    options: ["$\\frac{4}{9}$", "$\\frac{10}{9}$", "$-\\frac{4}{9}$", "$\\frac{7}{9}$"],
    correct_option: 0,
    explanation: "$A = \\left(-\\frac{1}{3}\\right)^2 - \\frac{3}{5} \\cdot \\frac{10}{9} + 1 = \\frac{1}{9} - \\frac{2}{3} + 1 = \\frac{4}{9}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Tính hợp lí $B = \\frac{8}{7} \\cdot \\left|\\frac{-3}{5}\\right| + \\frac{8}{7} \\cdot \\sqrt{\\frac{4}{25}} - \\frac{\\sqrt{9}}{4}$ ta được:",
    options: ["$\\frac{11}{28}$", "$\\frac{53}{28}$", "$\\frac{17}{28}$", "$-\\frac{11}{28}$"],
    correct_option: 0,
    explanation: "$B = \\frac{8}{7}\\left(\\frac{3}{5} + \\frac{2}{5}\\right) - \\frac{3}{4} = \\frac{8}{7} - \\frac{3}{4} = \\frac{32 - 21}{28} = \\frac{11}{28}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\left|\\frac{1}{2} - x\\right| = \\frac{4}{5}$:",
    options: [
      "$x = -\\frac{3}{10}$ hoặc $x = \\frac{13}{10}$",
      "$x = \\frac{3}{10}$ hoặc $x = -\\frac{13}{10}$",
      "$x = -\\frac{3}{10}$",
      "$x = \\frac{13}{10}$"
    ],
    correct_option: 0,
    explanation: "TH1: $\\frac{1}{2} - x = \\frac{4}{5} \\Rightarrow x = -\\frac{3}{10}$. TH2: $\\frac{1}{2} - x = -\\frac{4}{5} \\Rightarrow x = \\frac{13}{10}$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Làm tròn số $331\\,698$ đến hàng nghìn ta được kết quả là:",
    correct_answers: ["332000", "332.000"],
    answer_unit: "",
    explanation: "Chữ số đứng ngay sau hàng nghìn (hàng trăm) là $6 \\ge 5$ nên cộng thêm $1$ vào hàng nghìn, được $332\\,000$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề kiểm tra HK1 Toán 7 KNTT - Đề số 11",
    year: "2024-2025",
    prompt: "Cho hình vẽ biết $m \\perp a$, $m \\perp b$ và $\\widehat{CDb} = 110^\\circ$. Tính số đo góc $\\widehat{ACD}$ (đơn vị độ):",
    diagram_svg: DIAGRAMS.angle_cd_par_110,
    correct_answers: ["70"],
    answer_unit: "°",
    explanation: "Vì $m \\perp a$ và $m \\perp b$ nên $a \\parallel b$. Hai góc $\\widehat{ACD}$ và $\\widehat{CDb}$ trong cùng phía bù nhau nên $\\widehat{ACD} = 180^\\circ - 110^\\circ = 70^\\circ$."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 01
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 01",
    year: "2024-2025",
    prompt: "Làm tròn số $25,51561\\dots$ đến chữ số thập phân thứ ba ta được:",
    options: ["$25,516$", "$25,515$", "$25,52$", "$25,51$"],
    correct_option: 0,
    explanation: "Chữ số thập phân thứ tư là $6 \\ge 5$ nên chữ số thập phân thứ ba tăng từ $5$ lên $6$, được $25,516$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 01",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $C = \\frac{2^4 \\cdot \\sqrt{0,04} \\cdot 8}{\\sqrt{0,01} \\cdot 4}$:",
    correct_answers: ["64"],
    answer_unit: "",
    explanation: "$C = \\frac{16 \\cdot 0,2 \\cdot 8}{0,1 \\cdot 4} = 4 \\cdot 2 \\cdot 8 = 64$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 01",
    year: "2024-2025",
    prompt: "Tìm số tự nhiên $x$ biết $2^{x - 1} = 19 - \\frac{1}{2}\\sqrt{36}$:",
    correct_answers: ["5"],
    answer_unit: "",
    explanation: "$2^{x - 1} = 19 - \\frac{1}{2} \\cdot 6 = 16 = 2^4 \\Rightarrow x - 1 = 4 \\Rightarrow x = 5$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 01",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $(x^2 + 1)(3x - 4) = 0$:",
    options: [
      "$x = \\frac{4}{3}$",
      "$x = \\frac{4}{3}$ hoặc $x = -1$",
      "$x = \\frac{4}{3}$ hoặc $x = \\pm 1$",
      "$x = \\frac{3}{4}$"
    ],
    correct_option: 0,
    explanation: "Vì $x^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$, phương trình chỉ còn $3x - 4 = 0 \\Rightarrow x = \\frac{4}{3}$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 01",
    year: "2024-2025",
    prompt: "Một cửa hàng bán Pizza cỡ lớn giá $11,5$ USD, cỡ vừa $9,5$ USD và cỡ nhỏ $6,75$ USD. An mua $2$ chiếc cỡ lớn, $3$ chiếc cỡ vừa và $2$ chiếc cỡ nhỏ, được giảm $10\\%$ trên tổng hóa đơn. Nếu An thanh toán bằng tờ $100$ USD thì được trả lại bao nhiêu USD?",
    correct_answers: ["41,5", "41.5", "83/2"],
    answer_unit: "USD",
    explanation: "Tổng chưa giảm là $2 \\cdot 11,5 + 3 \\cdot 9,5 + 2 \\cdot 6,75 = 65$ USD. Sau giảm $10\\%$ cần trả $65 \\cdot 0,9 = 58,5$ USD. Tiền trả lại là $100 - 58,5 = 41,5$ USD."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 02
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Làm tròn số $\\sqrt{5} = 2,2360679\\dots$ với độ chính xác $d = 0,005$ ta được:",
    options: ["$2,24$", "$2,236$", "$2,23$", "$2,2$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,005$ tương ứng làm tròn đến hàng phần trăm: $2,236\\dots \\approx 2,24$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Cho $\\triangle MNP$ có $\\widehat{M} = x$, $\\widehat{N} = 2x$ và $\\widehat{P} = x + 20^\\circ$. Tính số đo góc $M$ (đơn vị độ):",
    correct_answers: ["40"],
    answer_unit: "°",
    explanation: "Tổng ba góc tam giác: $x + 2x + (x + 20^\\circ) = 180^\\circ \\Rightarrow 4x = 160^\\circ \\Rightarrow x = 40^\\circ$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = \\frac{3}{4} : \\left(\\frac{\\sqrt{25}}{8} \\cdot 4 + \\frac{3}{2}\\right) - \\left|-\\frac{5}{4}\\right|$ là:",
    options: ["$-\\frac{17}{16}$", "$\\frac{23}{16}$", "$-\\frac{13}{16}$", "$-\\frac{1}{2}$"],
    correct_option: 0,
    explanation: "$\\frac{5}{8} \\cdot 4 + \\frac{3}{2} = \\frac{5}{2} + \\frac{3}{2} = 4$. Do đó $C = \\frac{3}{4} : 4 - \\frac{5}{4} = \\frac{3}{16} - \\frac{20}{16} = -\\frac{17}{16}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\frac{2}{5}x + \\left(\\frac{3}{4}\\right)^2 = x - \\frac{1}{5}$:",
    options: ["$x = \\frac{61}{48}$", "$x = \\frac{61}{80}$", "$x = \\frac{29}{48}$", "$x = -\\frac{61}{48}$"],
    correct_option: 0,
    explanation: "$x - \\frac{2}{5}x = \\frac{9}{16} + \\frac{1}{5} \\Rightarrow \\frac{3}{5}x = \\frac{61}{80} \\Rightarrow x = \\frac{61}{80} \\cdot \\frac{5}{3} = \\frac{61}{48}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $3\\left(x - \\frac{1}{8}\\right)^2 - \\sqrt{\\frac{81}{4}} = -\\frac{45}{64}$:",
    options: [
      "$x = \\frac{5}{4}$ hoặc $x = -1$",
      "$x = \\frac{5}{4}$",
      "$x = \\frac{9}{8}$ hoặc $x = -\\frac{9}{8}$",
      "$x = 1$ hoặc $x = -\\frac{5}{4}$"
    ],
    correct_option: 0,
    explanation: "$3\\left(x - \\frac{1}{8}\\right)^2 = \\frac{9}{2} - \\frac{45}{64} = \\frac{243}{64} \\Rightarrow \\left(x - \\frac{1}{8}\\right)^2 = \\frac{81}{64} \\Rightarrow x - \\frac{1}{8} = \\pm\\frac{9}{8} \\Rightarrow x = \\frac{5}{4}$ hoặc $x = -1$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 02",
    year: "2024-2025",
    prompt: "Một chiếc tủ lạnh niêm yết $15\\,000\\,000$ đồng được giảm giá $8\\%$. Nếu thanh toán chuyển khoản thì khách chỉ phải trả $13\\,500\\,000$ đồng. Hỏi khi chuyển khoản, khách được giảm thêm bao nhiêu phần trăm so với giá niêm yết?",
    options: ["$2\\%$", "$10\\%$", "$3\\%$", "$1,5\\%$"],
    correct_option: 0,
    explanation: "Giá sau khi giảm $8\\%$ là $15\\,000\\,000 \\cdot 0,92 = 13\\,800\\,000$ đồng. Chuyển khoản giảm thêm $300\\,000$ đồng, chiếm $\\frac{300\\,000}{15\\,000\\,000} = 2\\%$ giá niêm yết."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 03
  // =========================================================================
  {
    type: "fill",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 03",
    year: "2024-2025",
    prompt: "Làm tròn số $12\\,394,421$ với độ chính xác $d = 50$ ta được kết quả là:",
    correct_answers: ["12400", "12.400"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 50$ tương ứng làm tròn đến hàng trăm: chữ số hàng chục là $9 \\ge 5$ nên làm tròn thành $12\\,400$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 03",
    year: "2024-2025",
    prompt: "Cho tứ giác $ABCD$ có $AB = CD$, $AD = BC$ và $\\widehat{BAC} = 50^\\circ$. Số đo góc $\\widehat{ACD}$ bằng:",
    options: ["$50^\\circ$", "$130^\\circ$", "$40^\\circ$", "$100^\\circ$"],
    correct_option: 0,
    explanation: "Xét $\\triangle ABC$ và $\\triangle CDA$ có $AB = CD, BC = DA, AC$ chung nên $\\triangle ABC = \\triangle CDA$ (c.c.c), suy ra $\\widehat{ACD} = \\widehat{CAB} = 50^\\circ$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 03",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = \\left(\\frac{-5}{4}\\right)^2 \\cdot \\frac{3}{5} + \\sqrt{\\frac{9}{16}} : \\frac{2}{9} - 2,25$ là:",
    options: ["$\\frac{33}{16}$", "$\\frac{15}{16}$", "$\\frac{45}{16}$", "$\\frac{17}{16}$"],
    correct_option: 0,
    explanation: "$C = \\frac{25}{16} \\cdot \\frac{3}{5} + \\frac{3}{4} \\cdot \\frac{9}{2} - \\frac{9}{4} = \\frac{15}{16} + \\frac{54}{16} - \\frac{36}{16} = \\frac{33}{16}$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 03",
    year: "2024-2025",
    prompt: "Tìm số tự nhiên $x$ biết $2 \\cdot 5^{x + 1} + 4 \\cdot 5^{x + 2} = 22 \\cdot 5^3$:",
    correct_answers: ["2"],
    answer_unit: "",
    explanation: "Đặt nhân tử chung $5^{x + 1}$: $5^{x + 1}(2 + 4 \\cdot 5) = 22 \\cdot 5^3 \\Rightarrow 22 \\cdot 5^{x + 1} = 22 \\cdot 5^3 \\Rightarrow x + 1 = 3 \\Rightarrow x = 2$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 03",
    year: "2024-2025",
    prompt: "Một cửa hàng nhập $50$ chiếc điện thoại với giá $8$ triệu đồng/chiếc. Đợt 1 bán $30$ chiếc giá $9,8$ triệu/chiếc; đợt 2 bán $10$ chiếc giá $9,5$ triệu/chiếc. Để tổng tiền lãi đạt đúng $20\\%$ tiền vốn, $10$ chiếc cuối cần bán với giá bao nhiêu triệu đồng mỗi chiếc?",
    correct_answers: ["9,1", "9.1", "91/10"],
    answer_unit: "triệu đồng",
    explanation: "Vốn là $50 \\cdot 8 = 400$ triệu; doanh thu cần đạt $400 \\cdot 1,2 = 480$ triệu. Hai đợt đầu thu $30 \\cdot 9,8 + 10 \\cdot 9,5 = 389$ triệu. Còn cần thu $480 - 389 = 91$ triệu, tức $9,1$ triệu đồng/chiếc."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 04
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 04",
    year: "2024-2025",
    prompt: "Chữ số thập phân thứ $9$ của số thập phân vô hạn tuần hoàn $3,1(45)$ là:",
    options: ["$5$", "$4$", "$1$", "$3$"],
    correct_option: 0,
    explanation: "$3,1(45) = 3,145454545\\dots$ có vị trí $1$ là chữ số $1$, vị trí chẵn là chữ số $4$, vị trí lẻ từ $3$ trở đi là chữ số $5$. Do đó vị trí thứ $9$ là $5$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 04",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = \\left(\\frac{-4}{7}\\right)^2 : \\left(\\frac{-2}{7}\\right)^2 + 6 \\cdot \\left(\\frac{-1}{6}\\right) - \\sqrt{\\frac{4}{25}}$ là:",
    options: ["$\\frac{13}{5}$", "$\\frac{17}{5}$", "$\\frac{3}{5}$", "$\\frac{23}{5}$"],
    correct_option: 0,
    explanation: "$C = 2^2 - 1 - \\frac{2}{5} = 4 - 1 - \\frac{2}{5} = \\frac{13}{5}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 04",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $D = \\sqrt{\\frac{1}{25}} \\cdot (-2)^2 - \\sqrt{\\frac{1}{81}} : \\left(\\frac{-2}{3}\\right)^3$ là:",
    options: ["$\\frac{47}{40}$", "$\\frac{17}{40}$", "$-\\frac{47}{40}$", "$\\frac{37}{40}$"],
    correct_option: 0,
    explanation: "$D = \\frac{1}{5} \\cdot 4 - \\frac{1}{9} : \\left(-\\frac{8}{27}\\right) = \\frac{4}{5} + \\frac{3}{8} = \\frac{32 + 15}{40} = \\frac{47}{40}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 04",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = 2x^2 + 5|x| - \\sqrt{y}$ tại $x = -\\frac{1}{2}$ và $y = \\frac{36}{25}$ là:",
    options: ["$\\frac{9}{5}$", "$\\frac{21}{5}$", "$-\\frac{16}{5}$", "$\\frac{7}{5}$"],
    correct_option: 0,
    explanation: "$B = 2 \\cdot \\frac{1}{4} + 5 \\cdot \\frac{1}{2} - \\frac{6}{5} = 3 - \\frac{6}{5} = \\frac{9}{5}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 04",
    year: "2024-2025",
    prompt: "Cô Liên gửi tiết kiệm $50\\,000\\,000$ đồng kì hạn $3$ tháng với lãi suất $1,5\\%$/kì (tiền lãi mỗi kì nhập vào vốn). Sau $2$ năm ($8$ kì), số tiền cả gốc lẫn lãi cô Liên nhận được (làm tròn đến hàng nghìn đồng) là:",
    options: [
      "$56\\,325\\,000$ đồng",
      "$56\\,000\\,000$ đồng",
      "$56\\,324\\,000$ đồng",
      "$57\\,500\\,000$ đồng"
    ],
    correct_option: 0,
    explanation: "Sau $8$ kì lãi kép: $50\\,000\\,000 \\cdot (1 + 0,015)^8 \\approx 56\\,324\\,629$ đồng, làm tròn đến hàng nghìn được $56\\,325\\,000$ đồng."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 05
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 05",
    year: "2024-2025",
    prompt: "Trong các số $0,25;\\; -16;\\; 8;\\; 0;\\; \\frac{4}{25};\\; \\pi$, có bao nhiêu số có căn bậc hai số học?",
    options: ["$5$ số", "$3$ số", "$4$ số", "$6$ số"],
    correct_option: 0,
    explanation: "Mọi số thực không âm đều có căn bậc hai số học. Trừ $-16 < 0$, cả $5$ số còn lại đều không âm nên có $5$ số."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 05",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $2\\left[\\left(\\frac{2}{5} - x\\right) + 3x\\right] = -\\frac{16}{5}$:",
    correct_answers: ["-1"],
    answer_unit: "",
    explanation: "$\\frac{2}{5} + 2x = -\\frac{8}{5} \\Rightarrow 2x = -2 \\Rightarrow x = -1$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 05",
    year: "2024-2025",
    prompt: "Sau khi chuyển đi $\\frac{1}{5}$ số thóc ở kho I, $\\frac{1}{6}$ số thóc ở kho II và $\\frac{1}{11}$ số thóc ở kho III thì số thóc còn lại ở cả ba kho bằng nhau và có tổng bằng $600$ tấn. Hỏi ban đầu cả ba kho có tất cả bao nhiêu tấn thóc?",
    correct_answers: ["710"],
    answer_unit: "tấn",
    explanation: "Mỗi kho còn lại $600 : 3 = 200$ tấn. Ban đầu: kho I có $200 : \\frac{4}{5} = 250$ tấn, kho II có $200 : \\frac{5}{6} = 240$ tấn, kho III có $200 : \\frac{10}{11} = 220$ tấn. Tổng $250 + 240 + 220 = 710$ tấn."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 05",
    year: "2024-2025",
    prompt: "Cho hình vẽ biết $Ax \\parallel By$, $\\widehat{xAM} = 50^\\circ$ và $\\widehat{yBM} = 30^\\circ$. Tính số đo góc $\\widehat{AMB}$ (đơn vị độ):",
    diagram_svg: DIAGRAMS.angle_amb_50_30,
    correct_answers: ["80"],
    answer_unit: "°",
    explanation: "Kẻ tia $Mz \\parallel Ax \\parallel By$ nằm giữa $MA, MB$: ta có $\\widehat{AMz} = \\widehat{xAM} = 50^\\circ$ và $\\widehat{BMz} = \\widehat{yBM} = 30^\\circ$ (so le trong), nên $\\widehat{AMB} = 50^\\circ + 30^\\circ = 80^\\circ$."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 06
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 06",
    year: "2024-2025",
    prompt: "Có bao nhiêu số nguyên $n$ thỏa mãn $\\frac{-5}{9} < \\frac{n}{9} < \\frac{-3}{9}$?",
    options: ["$1$ số", "$2$ số", "$3$ số", "$0$ số"],
    correct_option: 0,
    explanation: "Vì $-5 < n < -3$ và $n \\in \\mathbb{Z}$ nên chỉ có duy nhất $n = -4$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 06",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = 0,4\\sqrt{0,25} - \\left(\\sqrt{0,5}\\right)^2$ là:",
    options: ["$-0,3$", "$0,3$", "$-0,2$", "$0,7$"],
    correct_option: 0,
    explanation: "$C = 0,4 \\cdot 0,5 - 0,5 = 0,2 - 0,5 = -0,3$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 06",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\left(5x + \\frac{1}{5}\\right)^2 = \\frac{4}{25}$:",
    options: [
      "$x = \\frac{1}{25}$ hoặc $x = -\\frac{3}{25}$",
      "$x = \\frac{1}{5}$ hoặc $x = -\\frac{3}{5}$",
      "$x = \\frac{1}{25}$",
      "$x = -\\frac{1}{25}$ hoặc $x = \\frac{3}{25}$"
    ],
    correct_option: 0,
    explanation: "$5x + \\frac{1}{5} = \\frac{2}{5} \\Rightarrow x = \\frac{1}{25}$, hoặc $5x + \\frac{1}{5} = -\\frac{2}{5} \\Rightarrow x = -\\frac{3}{25}$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 06",
    year: "2024-2025",
    prompt: "Mỗi ngày bạn Nam chạy bộ $1,5\\text{ km}$. Biết $1\\text{ m} \\approx 3,28\\text{ feet}$ và mỗi bước chạy của Nam dài $2,2\\text{ feet}$. Hỏi bạn Nam cần chạy ít nhất bao nhiêu bước để hoàn thành quãng đường $1,5\\text{ km}$?",
    correct_answers: ["2237", "2.237"],
    answer_unit: "bước",
    explanation: "$1,5\\text{ km} = 1\\,500\\text{ m} = 1\\,500 \\cdot 3,28 = 4\\,920\\text{ feet}$. Số bước là $4\\,920 : 2,2 \\approx 2\\,236,36$, nên cần ít nhất $2\\,237$ bước."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 06",
    year: "2024-2025",
    prompt: "Tìm giá trị nhỏ nhất của biểu thức $A = |x + 1011| + |x + 1012|$:",
    correct_answers: ["1"],
    answer_unit: "",
    explanation: "$A = |x + 1011| + |-x - 1012| \\ge |(x + 1011) + (-x - 1012)| = |-1| = 1$. Dấu bằng xảy ra khi $-1012 \\le x \\le -1011$."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 07
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Chữ số thập phân thứ năm của số $1,12(34)$ là:",
    options: ["$3$", "$4$", "$2$", "$1$"],
    correct_option: 0,
    explanation: "$1,12(34) = 1,123434\\dots$ có các chữ số thập phân thứ $1, 2, 3, 4, 5$ lần lượt là $1, 2, 3, 4, 3$. Vậy chữ số thứ năm là $3$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Xét hai phát biểu: (I) Nếu hai đường thẳng $AB$ và $AC$ cùng vuông góc với đường thẳng $d$ thì $AB$ và $AC$ trùng nhau; (II) Nếu hai đường thẳng $AB$ và $AC$ cùng song song với đường thẳng $d$ thì $AB$ và $AC$ song song với nhau. Khẳng định đúng là:",
    options: [
      "Chỉ (I) đúng",
      "Chỉ (II) đúng",
      "Cả (I) và (II) đều đúng",
      "Cả (I) và (II) đều sai"
    ],
    correct_option: 0,
    explanation: "Ở (I), qua $A$ chỉ có duy nhất một đường thẳng vuông góc với $d$ nên $AB$ và $AC$ trùng nhau (đúng). Ở (II), do có chung điểm $A$ nên theo tiên đề Euclid $AB$ và $AC$ cũng phải trùng nhau chứ không song song (sai)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = \\frac{-3}{11} : \\frac{5}{3} + \\frac{8}{33} \\cdot \\sqrt{\\frac{9}{25}}$ là:",
    options: ["$-\\frac{1}{55}$", "$\\frac{1}{55}$", "$-\\frac{17}{55}$", "$-\\frac{1}{11}$"],
    correct_option: 0,
    explanation: "$B = \\frac{-9}{55} + \\frac{8}{33} \\cdot \\frac{3}{5} = \\frac{-9}{55} + \\frac{8}{55} = -\\frac{1}{55}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $|2x - 1| + 2 = 5$:",
    options: [
      "$x = 2$ hoặc $x = -1$",
      "$x = 2$",
      "$x = 1$ hoặc $x = -2$",
      "$x = 3$ hoặc $x = -3$"
    ],
    correct_option: 0,
    explanation: "$|2x - 1| = 3 \\Rightarrow 2x - 1 = 3 \\Rightarrow x = 2$, hoặc $2x - 1 = -3 \\Rightarrow x = -1$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Chỉ số khối cơ thể tính theo công thức $\\text{BMI} = \\frac{m}{h^2}$ ($m$ là cân nặng theo kg, $h$ là chiều cao theo m). Bạn Phương nặng $46,5\\text{ kg}$ và cao $1,51\\text{ m}$. Tính chỉ số BMI của bạn Phương (làm tròn với độ chính xác $d = 0,005$):",
    correct_answers: ["20,39", "20.39"],
    answer_unit: "",
    explanation: "$\\text{BMI} = \\frac{46,5}{1,51^2} = \\frac{46,5}{2,2801} \\approx 20,3938\\dots$. Độ chính xác $d = 0,005$ là làm tròn đến hàng phần trăm, được $20,39$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Một biểu đồ hình quạt tròn thống kê tỉ lệ thức uống yêu thích của khối 7 gồm: Trà sữa $40\\%$, Nước cam $15\\%$, Nước chanh $13\\%$, phần còn lại là Nước suối. Tỉ lệ học sinh yêu thích Nước suối là:",
    options: ["$32\\%$", "$28\\%$", "$34\\%$", "$22\\%$"],
    correct_option: 0,
    explanation: "Tỉ lệ Nước suối là $100\\% - 40\\% - 15\\% - 13\\% = 32\\%$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 07",
    year: "2024-2025",
    prompt: "Tìm giá trị nhỏ nhất của biểu thức $A = 2022\\sqrt{x^2 + 1} + 2023$:",
    correct_answers: ["4045", "4.045"],
    answer_unit: "",
    explanation: "Vì $x^2 \\ge 0$ nên $\\sqrt{x^2 + 1} \\ge 1$, suy ra $A \\ge 2022 \\cdot 1 + 2023 = 4\\,045$. Dấu bằng đạt được khi $x = 0$."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 08
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Biểu diễn bốn số $0,3;\\; \\frac{-15}{50};\\; \\frac{9}{27};\\; -\\frac{3}{-10}$ trên cùng một trục số thì thu được bao nhiêu điểm phân biệt?",
    options: ["$3$ điểm", "$4$ điểm", "$2$ điểm", "$1$ điểm"],
    correct_option: 0,
    explanation: "Ta có $0,3 = -\\frac{3}{-10} = \\frac{3}{10}$ (cùng $1$ điểm), $\\frac{-15}{50} = -\\frac{3}{10}$ và $\\frac{9}{27} = \\frac{1}{3}$ là $2$ điểm khác nữa. Tổng cộng $3$ điểm phân biệt."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Phân số nào sau đây viết được dưới dạng số thập phân vô hạn tuần hoàn?",
    options: ["$\\frac{1}{22}$", "$\\frac{18}{36}$", "$\\frac{1}{10}$", "$\\frac{1}{25}$"],
    correct_option: 0,
    explanation: "Phân số tối giản $\\frac{1}{22}$ có mẫu $22 = 2 \\cdot 11$ chứa ước nguyên tố $11$ khác $2$ và $5$, nên viết được dưới dạng số thập phân vô hạn tuần hoàn $0,0(45)$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Cho ba điểm $M, I, K$ thỏa mãn $IK = KM$. Khẳng định nào sau đây đúng?",
    options: [
      "Điểm $K$ nằm trên đường trung trực của đoạn thẳng $MI$.",
      "Điểm $I$ nằm trên đường trung trực của đoạn thẳng $KM$.",
      "Điểm $M$ nằm trên đường trung trực của đoạn thẳng $KI$.",
      "Điểm $K$ chắc chắn là trung điểm của đoạn thẳng $MI$."
    ],
    correct_option: 0,
    explanation: "Điểm cách đều hai đầu mút $M$ và $I$ ($KM = KI$) thì nằm trên đường trung trực của đoạn thẳng $MI$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Tính hợp lí $B = \\frac{3}{4} \\cdot 37\\frac{1}{2} - \\frac{3}{4} \\cdot 13\\frac{1}{2}$:",
    correct_answers: ["18"],
    answer_unit: "",
    explanation: "$B = \\frac{3}{4}\\left(37\\frac{1}{2} - 13\\frac{1}{2}\\right) = \\frac{3}{4} \\cdot 24 = 18$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\frac{8}{5} - \\frac{3}{5} : x = 0,4$:",
    options: ["$x = \\frac{1}{2}$", "$x = 2$", "$x = \\frac{3}{10}$", "$x = -\\frac{1}{2}$"],
    correct_option: 0,
    explanation: "$\\frac{3}{5} : x = \\frac{8}{5} - \\frac{2}{5} = \\frac{6}{5} \\Rightarrow x = \\frac{3}{5} : \\frac{6}{5} = \\frac{1}{2}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\frac{4}{5} - \\left|x - \\frac{1}{2}\\right| = \\frac{3}{4}$:",
    options: [
      "$x = \\frac{11}{20}$ hoặc $x = \\frac{9}{20}$",
      "$x = \\frac{11}{20}$",
      "$x = \\frac{3}{5}$ hoặc $x = \\frac{2}{5}$",
      "$x = -\\frac{11}{20}$ hoặc $x = -\\frac{9}{20}$"
    ],
    correct_option: 0,
    explanation: "$\\left|x - \\frac{1}{2}\\right| = \\frac{4}{5} - \\frac{3}{4} = \\frac{1}{20} \\Rightarrow x = \\frac{1}{2} + \\frac{1}{20} = \\frac{11}{20}$ hoặc $x = \\frac{1}{2} - \\frac{1}{20} = \\frac{9}{20}$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Một người mua một món hàng phải trả tổng cộng $825\\,000$ đồng, đã gồm thuế VAT $10\\%$. Nếu thuế VAT được giảm còn $8\\%$ thì người đó chỉ phải trả bao nhiêu đồng?",
    correct_answers: ["810000", "810.000"],
    answer_unit: "đồng",
    explanation: "Giá chưa thuế là $825\\,000 : 1,1 = 750\\,000$ đồng. Khi VAT còn $8\\%$, số tiền phải trả là $750\\,000 \\cdot 1,08 = 810\\,000$ đồng."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 08",
    year: "2024-2025",
    prompt: "Tìm giá trị lớn nhất của biểu thức $M = \\frac{2023 - x}{2022 - x}$ với $x \\in \\mathbb{Z}$ ($x \\neq 2022$):",
    correct_answers: ["2"],
    answer_unit: "",
    explanation: "$M = 1 + \\frac{1}{2022 - x}$. Để $M$ lớn nhất thì $\\frac{1}{2022 - x}$ lớn nhất, tức mẫu nguyên dương $2022 - x = 1 \\Leftrightarrow x = 2021$. Khi đó $M_{\\max} = 1 + 1 = 2$."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 09
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Chữ số thập phân thứ sáu của số $12,8(45)$ là:",
    options: ["$4$", "$5$", "$8$", "$2$"],
    correct_option: 0,
    explanation: "$12,8(45) = 12,845454\\dots$ có chữ số thập phân thứ $6$ là $4$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Hai đường thẳng phân biệt cắt nhau tại $O$ nhưng không vuông góc với nhau tạo thành bao nhiêu cặp góc đối đỉnh có số đo nhỏ hơn góc vuông?",
    options: ["$1$ cặp", "$2$ cặp", "$3$ cặp", "$4$ cặp"],
    correct_option: 0,
    explanation: "Hai đường thẳng cắt nhau không vuông góc tạo thành $2$ góc nhọn đối đỉnh và $2$ góc tù đối đỉnh, nên có đúng $1$ cặp góc đối đỉnh nhỏ hơn $90^\\circ$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $C = 5 : \\left(-\\frac{5}{2}\\right)^2 + \\frac{2}{15} \\cdot \\sqrt{\\frac{9}{4}}$:",
    correct_answers: ["1"],
    answer_unit: "",
    explanation: "$C = 5 \\cdot \\frac{4}{25} + \\frac{2}{15} \\cdot \\frac{3}{2} = \\frac{4}{5} + \\frac{1}{5} = 1$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\left|3x - \\frac{1}{2}\\right| + \\frac{21}{25} = 1$:",
    options: [
      "$x = \\frac{11}{50}$ hoặc $x = \\frac{17}{150}$",
      "$x = \\frac{33}{50}$ hoặc $x = \\frac{17}{50}$",
      "$x = \\frac{11}{50}$",
      "$x = \\frac{11}{50}$ hoặc $x = -\\frac{17}{150}$"
    ],
    correct_option: 0,
    explanation: "$\\left|3x - \\frac{1}{2}\\right| = \\frac{4}{25}$. TH1: $3x = \\frac{33}{50} \\Rightarrow x = \\frac{11}{50}$. TH2: $3x = \\frac{17}{50} \\Rightarrow x = \\frac{17}{150}$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Biết $1\\text{ pound} = 0,45359237\\text{ kg}$. Một người cân nặng $45\\text{ kg}$ tương đương bao nhiêu pound (làm tròn với độ chính xác $d = 0,05$)?",
    correct_answers: ["99,2", "99.2"],
    answer_unit: "pound",
    explanation: "$45 : 0,45359237 \\approx 99,208\\dots$. Độ chính xác $d = 0,05$ là làm tròn đến hàng phần mười, thu được $99,2$ pound."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 09",
    year: "2024-2025",
    prompt: "Một nhóm kĩ thuật viên làm dự án trong $17$ ngày được chọn một trong hai cách trả công: Phương án 1 nhận trọn gói $170$ triệu đồng; Phương án 2 ngày đầu nhận $3$ đồng, mỗi ngày sau nhận gấp $3$ lần ngày trước đó. Tổng tiền công của Phương án 2 là bao nhiêu và nên chọn phương án nào?",
    options: [
      "$193\\,710\\,243$ đồng; nên chọn Phương án 2",
      "$129\\,140\\,163$ đồng; nên chọn Phương án 1",
      "$387\\,420\\,486$ đồng; nên chọn Phương án 2",
      "$169\\,500\\,000$ đồng; nên chọn Phương án 1"
    ],
    correct_option: 0,
    explanation: "Tổng tiền Phương án 2: $S = 3 + 3^2 + \\dots + 3^{17} = \\frac{3^{18} - 3}{2} = 193\\,710\\,243$ đồng $> 170\\,000\\,000$ đồng, nên chọn Phương án 2."
  },

  // =========================================================================
  // BỘ 10 ĐỀ KNTT - ĐỀ 10
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Kết quả làm tròn số $0,7125$ với độ chính xác $d = 0,0005$ là:",
    options: ["$0,713$", "$0,712$", "$0,710$", "$0,700$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,0005$ là làm tròn đến hàng phần nghìn: chữ số tiếp theo là $5$ nên tăng hàng phần nghìn lên $1$, được $0,713$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Nếu đường thẳng $MN \\parallel AB$ và $NP \\parallel AB$ thì khẳng định nào sau đây đúng?",
    options: [
      "Ba điểm $M, N, P$ thẳng hàng.",
      "$MN \\parallel NP$.",
      "$MN \\perp NP$.",
      "$N$ chắc chắn nằm giữa $M$ và $P$."
    ],
    correct_option: 0,
    explanation: "Theo tiên đề Euclid, qua điểm $N$ chỉ có duy nhất một đường thẳng song song với $AB$, nên hai đường thẳng $MN$ và $NP$ trùng nhau, suy ra $M, N, P$ thẳng hàng."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{A} = 108^\\circ$ và $\\widehat{C} = 36^\\circ$. Hỏi $\\triangle ABC$ là tam giác gì?",
    options: ["Tam giác cân", "Tam giác nhọn", "Tam giác đều", "Tam giác vuông"],
    correct_option: 0,
    explanation: "$\\widehat{B} = 180^\\circ - 108^\\circ - 36^\\circ = 36^\\circ = \\widehat{C}$, nên $\\triangle ABC$ là tam giác cân tại $A$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Tính hợp lí $B = 5\\frac{6}{7} \\cdot \\left(-\\frac{5}{6} + \\frac{1}{7}\\right) + \\frac{41}{7} \\cdot \\left(-\\frac{1}{6} + \\frac{6}{7}\\right)$:",
    correct_answers: ["0"],
    answer_unit: "",
    explanation: "Vì $5\\frac{6}{7} = \\frac{41}{7}$ nên $B = \\frac{41}{7}\\left(-\\frac{5}{6} - \\frac{1}{6} + \\frac{1}{7} + \\frac{6}{7}\\right) = \\frac{41}{7}(-1 + 1) = 0$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $(x + 0,2)^2 - 0,09 = 0$:",
    options: [
      "$x = 0,1$ hoặc $x = -0,5$",
      "$x = 0,1$",
      "$x = -0,1$ hoặc $x = 0,5$",
      "$x = 0,1$ hoặc $x = -0,1$"
    ],
    correct_option: 0,
    explanation: "$(x + 0,2)^2 = 0,09 = (\\pm 0,3)^2 \\Rightarrow x = 0,3 - 0,2 = 0,1$ hoặc $x = -0,3 - 0,2 = -0,5$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Bộ 10 Đề thi HK1 Toán 7 KNTT - Đề 10",
    year: "2024-2025",
    prompt: "Một nền nhà hình chữ nhật dài $12\\text{ m}$ và rộng $5\\text{ m}$ được lát bằng các viên gạch vuông cạnh $30\\text{ cm}$ (coi mạch ghép không đáng kể, cửa hàng chỉ bán nguyên viên). Cần mua ít nhất bao nhiêu viên gạch?",
    correct_answers: ["667"],
    answer_unit: "viên",
    explanation: "Diện tích nền là $1\\,200 \\cdot 500 = 600\\,000\\text{ cm}^2$; diện tích một viên gạch là $30 \\cdot 30 = 900\\text{ cm}^2$. Cần $600\\,000 : 900 = 666,66\\dots$, vậy cần mua ít nhất $667$ viên gạch."
  }
];
