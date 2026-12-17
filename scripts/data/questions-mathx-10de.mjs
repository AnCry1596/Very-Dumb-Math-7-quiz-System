import { DIAGRAMS } from "./diagrams.mjs";

/**
 * Verified Grade 7 Math questions extracted from:
 * "10 ĐỀ THI HỌC KÌ 1 TOÁN 7.pdf" (MathX.vn - Thầy Trần Hữu Hiếu, Đề 01 - Đề 10)
 */
export const QUESTIONS_MATHX_10DE = [
  // =========================================================================
  // ĐỀ SỐ 01 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $A = -0,25 : \\frac{1}{4} + \\left|\\frac{3}{4} + \\frac{5}{3}\\right| - 9\\sqrt{\\frac{25}{81}} + \\sqrt{(-5)^2}$ là:",
    options: ["$\\frac{17}{12}$", "$\\frac{29}{12}$", "$-\\frac{7}{12}$", "$\\frac{41}{12}$"],
    correct_option: 0,
    explanation: "$A = -1 + \\frac{29}{12} - 9 \\cdot \\frac{5}{9} + 5 = -1 + \\frac{29}{12} - 5 + 5 = \\frac{17}{12}$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $B = \\left(\\frac{13}{5} - \\frac{11}{4}\\right) : \\frac{2018}{2019} - \\left(\\frac{-7}{4} + \\frac{8}{5}\\right) : \\frac{2018}{2019}$:",
    correct_answers: ["0"],
    answer_unit: "",
    explanation: "Đặt phép chia chung $\\frac{2018}{2019}$: $B = \\left[\\left(\\frac{13}{5} - \\frac{8}{5}\\right) + \\left(-\\frac{11}{4} + \\frac{7}{4}\\right)\\right] : \\frac{2018}{2019} = (1 - 1) : \\frac{2018}{2019} = 0$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = \\frac{(-10)^6 \\cdot 81}{15^5 \\cdot (-2)^5} - \\frac{-2}{3}$ là:",
    options: ["$-\\frac{8}{3}$", "$\\frac{8}{3}$", "$-4$", "$-\\frac{10}{3}$"],
    correct_option: 0,
    explanation: "$\\frac{2^6 \\cdot 5^6 \\cdot 3^4}{-3^5 \\cdot 5^5 \\cdot 2^5} + \\frac{2}{3} = -\\frac{10}{3} + \\frac{2}{3} = -\\frac{8}{3}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\frac{4}{7} - \\left|2x - \\frac{2}{5}\\right| = -3$:",
    options: [
      "$x = \\frac{139}{70}$ hoặc $x = -\\frac{111}{70}$",
      "$x = \\frac{139}{35}$ hoặc $x = -\\frac{111}{35}$",
      "$x = \\frac{111}{70}$ hoặc $x = -\\frac{139}{70}$",
      "$x = \\frac{139}{70}$"
    ],
    correct_option: 0,
    explanation: "$\\left|2x - \\frac{2}{5}\\right| = \\frac{4}{7} + 3 = \\frac{25}{7}$. Suy ra $2x = \\frac{25}{7} + \\frac{2}{5} = \\frac{139}{35} \\Rightarrow x = \\frac{139}{70}$, hoặc $2x = -\\frac{25}{7} + \\frac{2}{5} = -\\frac{111}{35} \\Rightarrow x = -\\frac{111}{70}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Các giá trị của $x$ thỏa mãn $(x + 3)^4 - \\frac{16}{81} = 0$ là:",
    options: [
      "$x = -\\frac{7}{3}$ hoặc $x = -\\frac{11}{3}$",
      "$x = \\frac{7}{3}$ hoặc $x = \\frac{11}{3}$",
      "$x = -\\frac{7}{3}$",
      "$x = -\\frac{5}{3}$ hoặc $x = -\\frac{13}{3}$"
    ],
    correct_option: 0,
    explanation: "$(x + 3)^4 = \\frac{16}{81} = \\left(\\pm\\frac{2}{3}\\right)^4$. Suy ra $x + 3 = \\frac{2}{3} \\Rightarrow x = -\\frac{7}{3}$ hoặc $x + 3 = -\\frac{2}{3} \\Rightarrow x = -\\frac{11}{3}$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Một mảnh vườn hình chữ nhật có tỉ số giữa chiều rộng và chiều dài bằng $0,4$ và chu vi bằng $280\\text{ m}$. Tính diện tích mảnh vườn đó (đơn vị $\\text{m}^2$):",
    correct_answers: ["4000", "4.000"],
    answer_unit: "m²",
    explanation: "Nửa chu vi là $140\\text{ m}$, tỉ số hai cạnh là $0,4 = \\frac{2}{5}$. Chiều rộng $140 \\cdot \\frac{2}{7} = 40\\text{ m}$, chiều dài $100\\text{ m}$. Diện tích $40 \\cdot 100 = 4\\,000\\text{ m}^2$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 01",
    year: "2024-2025",
    prompt: "Một loài vi khuẩn cứ sau mỗi giây lại nhân đôi số lượng. Nếu ban đầu có $1$ con vi khuẩn thì sau $15$ giây có bao nhiêu con vi khuẩn?",
    options: ["$32\\,768$ con", "$16\\,384$ con", "$65\\,536$ con", "$30$ con"],
    correct_option: 0,
    explanation: "Sau $15$ giây, số vi khuẩn là $2^{15} = 32\\,768$ con."
  },

  // =========================================================================
  // ĐỀ SỐ 02 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $A = \\frac{1}{2} + 1\\frac{1}{3} \\cdot 0,4 - \\left|-\\frac{1}{5}\\right| \\cdot \\frac{2}{3}$ là:",
    options: ["$\\frac{9}{10}$", "$\\frac{7}{10}$", "$\\frac{11}{10}$", "$\\frac{17}{15}$"],
    correct_option: 0,
    explanation: "$A = \\frac{1}{2} + \\frac{4}{3} \\cdot \\frac{2}{5} - \\frac{1}{5} \\cdot \\frac{2}{3} = \\frac{1}{2} + \\frac{8}{15} - \\frac{2}{15} = \\frac{1}{2} + \\frac{2}{5} = \\frac{9}{10}$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $B = -\\left[(-3)^3 \\cdot \\sqrt{\\left(\\frac{2}{9}\\right)^2} + \\frac{1}{2} : 2\\right] + \\left|0,5^2\\right|$:",
    correct_answers: ["6"],
    answer_unit: "",
    explanation: "$B = -\\left[-27 \\cdot \\frac{2}{9} + \\frac{1}{4}\\right] + \\frac{1}{4} = -\\left[-6 + \\frac{1}{4}\\right] + \\frac{1}{4} = 6 - \\frac{1}{4} + \\frac{1}{4} = 6$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Rút gọn biểu thức $C = \\frac{(-6)^{12} \\cdot 49^7}{14^{13} \\cdot 9^6}$ ta được:",
    options: ["$\\frac{7}{2}$", "$-\\frac{7}{2}$", "$\\frac{2}{7}$", "$\\frac{7}{6}$"],
    correct_option: 0,
    explanation: "$C = \\frac{2^{12} \\cdot 3^{12} \\cdot 7^{14}}{2^{13} \\cdot 7^{13} \\cdot 3^{12}} = \\frac{7}{2}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $0,5 + \\left|x + \\frac{1}{2}\\right| = \\sqrt{\\frac{9}{16}}$:",
    options: [
      "$x = -\\frac{1}{4}$ hoặc $x = -\\frac{3}{4}$",
      "$x = \\frac{1}{4}$ hoặc $x = \\frac{3}{4}$",
      "$x = -\\frac{1}{4}$",
      "$x = \\frac{1}{4}$ hoặc $x = -\\frac{5}{4}$"
    ],
    correct_option: 0,
    explanation: "$\\left|x + \\frac{1}{2}\\right| = \\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$. Suy ra $x + \\frac{1}{2} = \\frac{1}{4} \\Rightarrow x = -\\frac{1}{4}$ hoặc $x + \\frac{1}{2} = -\\frac{1}{4} \\Rightarrow x = -\\frac{3}{4}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Cho $\\frac{a - b}{d - c} = \\frac{3}{8}$ (với $d \\neq c, d \\neq 0$) và $8b = 3c$. Khi đó tỉ số $\\frac{a}{d}$ bằng:",
    options: ["$\\frac{3}{8}$", "$\\frac{8}{3}$", "$\\frac{5}{8}$", "$1$"],
    correct_option: 0,
    explanation: "Từ $\\frac{a - b}{d - c} = \\frac{3}{8} \\Rightarrow 8a - 8b = 3d - 3c$. Do $8b = 3c$ nên $8a = 3d$, suy ra $\\frac{a}{d} = \\frac{3}{8}$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Một bức tranh hình vuông có diện tích $0,81\\text{ m}^2$ được đặt vừa khít vào một khung tranh hình vuông có diện tích phần viền khung là $0,4\\text{ m}^2$. Tính độ dài cạnh ngoài của khung tranh (đơn vị $\\text{m}$):",
    correct_answers: ["1,1", "1.1", "11/10"],
    answer_unit: "m",
    explanation: "Tổng diện tích hình vuông ngoài là $0,81 + 0,4 = 1,21\\text{ m}^2$, nên cạnh ngoài khung tranh bằng $\\sqrt{1,21} = 1,1\\text{ m}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 02",
    year: "2024-2025",
    prompt: "Ba lớp 7A, 7B, 7C quyên góp được tất cả $150$ bộ sách giáo khoa theo tỉ lệ $3 : 5 : 7$. Số bộ sách lớp 7C quyên góp được là:",
    options: ["$70$ bộ", "$50$ bộ", "$30$ bộ", "$75$ bộ"],
    correct_option: 0,
    explanation: "Tổng số phần bằng nhau là $3 + 5 + 7 = 15$ phần. Lớp 7C quyên góp $150 : 15 \\cdot 7 = 70$ bộ."
  },

  // =========================================================================
  // ĐỀ SỐ 03 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Tính hợp lí $A = \\frac{2}{3} - \\frac{5}{8} - \\left|-\\frac{4}{15}\\right| + \\frac{1}{23} - \\frac{5}{24} - \\left(-\\frac{3}{5}\\right) + \\left(-\\frac{1}{6}\\right)$ ta được:",
    options: ["$\\frac{1}{23}$", "$1 + \\frac{1}{23}$", "$-\\frac{1}{23}$", "$0$"],
    correct_option: 0,
    explanation: "Nhóm hợp lí: $\\left(\\frac{2}{3} - \\frac{1}{6}\\right) + \\left(-\\frac{5}{8} - \\frac{5}{24}\\right) + \\left(-\\frac{4}{15} + \\frac{3}{5}\\right) + \\frac{1}{23} = \\frac{1}{2} - \\frac{5}{6} + \\frac{1}{3} + \\frac{1}{23} = \\frac{1}{23}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = \\sqrt{\\left(-\\frac{5}{6}\\right)^2} - \\left|-\\frac{2}{3}\\right| - 0,875 - (-2018)^0$ là:",
    options: ["$-\\frac{41}{24}$", "$-\\frac{17}{24}$", "$\\frac{7}{24}$", "$-\\frac{25}{24}$"],
    correct_option: 0,
    explanation: "$B = \\frac{5}{6} - \\frac{2}{3} - \\frac{7}{8} - 1 = \\frac{4 - 21 - 24}{24} = -\\frac{41}{24}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Tìm $x$ ($x \\neq 1$) biết $\\frac{(x - 1)^3}{-3} = \\frac{-27}{x - 1}$:",
    options: [
      "$x = 4$ hoặc $x = -2$",
      "$x = 4$",
      "$x = 3$ hoặc $x = -3$",
      "$x = 2$ hoặc $x = -4$"
    ],
    correct_option: 0,
    explanation: "Nhân chéo được $(x - 1)^4 = (-3) \\cdot (-27) = 81 = (\\pm 3)^4$. Suy ra $x - 1 = 3 \\Rightarrow x = 4$ hoặc $x - 1 = -3 \\Rightarrow x = -2$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Cho tam giác $ABC$ có số đo ba góc $\\widehat{A}, \\widehat{B}, \\widehat{C}$ tỉ lệ với $3; 4; 5$. Số đo góc lớn nhất của tam giác $ABC$ là:",
    options: ["$75^\\circ$", "$60^\\circ$", "$90^\\circ$", "$45^\\circ$"],
    correct_option: 0,
    explanation: "Tổng số phần bằng nhau là $3 + 4 + 5 = 12$. Mỗi phần ứng với $180^\\circ : 12 = 15^\\circ$, nên góc lớn nhất là $5 \\cdot 15^\\circ = 75^\\circ$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Một cổ phiếu ban đầu có giá $250\\,000$ đồng. Trong ba ngày liên tiếp, giá cổ phiếu lần lượt giảm $20\\%$, giảm tiếp $10\\%$, rồi tăng $30\\%$ so với ngày liền trước. Hỏi sau ba ngày giá cổ phiếu là bao nhiêu đồng?",
    correct_answers: ["234000", "234.000"],
    answer_unit: "đồng",
    explanation: "Giá cổ phiếu sau ba ngày là $250\\,000 \\cdot 0,8 \\cdot 0,9 \\cdot 1,3 = 234\\,000$ đồng."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 03",
    year: "2024-2025",
    prompt: "Một khu vườn hình chữ nhật có diện tích $750\\text{ m}^2$ và tỉ số hai cạnh là $\\frac{3}{10}$. Tính chu vi của khu vườn đó (đơn vị $\\text{m}$):",
    correct_answers: ["130"],
    answer_unit: "m",
    explanation: "Gọi hai cạnh là $3k$ và $10k$ ($k > 0$). Ta có $3k \\cdot 10k = 750 \\Rightarrow k^2 = 25 \\Rightarrow k = 5$. Hai cạnh là $15\\text{ m}$ và $50\\text{ m}$, chu vi $2(15 + 50) = 130\\text{ m}$."
  },

  // =========================================================================
  // ĐỀ SỐ 04 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $A = \\left|\\frac{-5}{8}\\right| \\cdot \\sqrt{(-64)^2} - 2016^0 \\cdot \\sqrt{\\frac{16}{25}}$ là:",
    options: ["$\\frac{196}{5}$", "$\\frac{204}{5}$", "$\\frac{16}{5}$", "$39$"],
    correct_option: 0,
    explanation: "$A = \\frac{5}{8} \\cdot 64 - 1 \\cdot \\frac{4}{5} = 40 - \\frac{4}{5} = \\frac{196}{5}$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $B = \\frac{2^{16} \\cdot (-9)^3}{(-6)^5 \\cdot 16^2}$:",
    correct_answers: ["24"],
    answer_unit: "",
    explanation: "$B = \\frac{2^{16} \\cdot (-3^6)}{-2^5 \\cdot 3^5 \\cdot 2^8} = \\frac{2^{16} \\cdot 3^6}{2^{13} \\cdot 3^5} = 2^3 \\cdot 3 = 24$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\frac{5}{7} - \\left(2x - \\frac{3}{5}\\right) = \\sqrt{\\frac{1}{49}}$:",
    options: ["$x = \\frac{41}{70}$", "$x = \\frac{41}{35}$", "$x = -\\frac{1}{70}$", "$x = \\frac{51}{70}$"],
    correct_option: 0,
    explanation: "$2x - \\frac{3}{5} = \\frac{5}{7} - \\frac{1}{7} = \\frac{4}{7} \\Rightarrow 2x = \\frac{4}{7} + \\frac{3}{5} = \\frac{41}{35} \\Rightarrow x = \\frac{41}{70}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Tìm $x$ ($x \\neq \\frac{1}{2}$) biết $\\left(x - \\frac{1}{2}\\right) : 3 = 3 : \\left(x - \\frac{1}{2}\\right)$:",
    options: [
      "$x = \\frac{7}{2}$ hoặc $x = -\\frac{5}{2}$",
      "$x = \\frac{7}{2}$",
      "$x = \\frac{5}{2}$ hoặc $x = -\\frac{7}{2}$",
      "$x = \\frac{19}{2}$ hoặc $x = -\\frac{17}{2}$"
    ],
    correct_option: 0,
    explanation: "$\\left(x - \\frac{1}{2}\\right)^2 = 9 = (\\pm 3)^2 \\Rightarrow x = 3 + \\frac{1}{2} = \\frac{7}{2}$ hoặc $x = -3 + \\frac{1}{2} = -\\frac{5}{2}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Lớp 7A có số học sinh Giỏi, Khá, Trung bình tỉ lệ với $2; 4; 7$. Biết số học sinh Khá nhiều hơn số học sinh Giỏi là $6$ học sinh. Tổng số học sinh lớp 7A là:",
    options: ["$39$ học sinh", "$36$ học sinh", "$42$ học sinh", "$26$ học sinh"],
    correct_option: 0,
    explanation: "Hiệu số phần giữa Khá và Giỏi là $4 - 2 = 2$ phần ứng với $6$ em, nên $1$ phần là $3$ em. Tổng số học sinh là $(2 + 4 + 7) \\cdot 3 = 39$ em."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Hai bánh răng khớp nhau: bánh răng thứ nhất có $40$ răng và quay $10$ vòng mỗi phút. Bánh răng thứ hai có $20$ răng thì quay được bao nhiêu vòng mỗi phút?",
    options: ["$20$ vòng/phút", "$5$ vòng/phút", "$40$ vòng/phút", "$15$ vòng/phút"],
    correct_option: 0,
    explanation: "Số răng và số vòng quay trong một phút tỉ lệ nghịch: $v_2 = \\frac{40 \\cdot 10}{20} = 20$ vòng/phút."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 04",
    year: "2024-2025",
    prompt: "Trong tháng 12 (gồm $31$ ngày) có ngày mùng $1$ là thứ Bảy. Một quán phở bán $200$ tô mỗi ngày thường và $400$ tô mỗi ngày cuối tuần (thứ Bảy, Chủ nhật). Tổng số tô phở bán được trong cả tháng 12 đó là bao nhiêu tô?",
    correct_answers: ["8200", "8.200"],
    answer_unit: "tô",
    explanation: "Tháng 12 có $5$ ngày thứ Bảy ($1, 8, 15, 22, 29$) và $5$ ngày Chủ nhật ($2, 9, 16, 23, 30$), gồm $10$ ngày cuối tuần và $21$ ngày thường. Tổng số tô là $21 \\cdot 200 + 10 \\cdot 400 = 8\\,200$ tô."
  },

  // =========================================================================
  // ĐỀ SỐ 05 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Biết $\\sqrt{x} = 3$. Giá trị của $x^2$ bằng:",
    options: ["$81$", "$9$", "$27$", "$3$"],
    correct_option: 0,
    explanation: "Từ $\\sqrt{x} = 3 \\Rightarrow x = 3^2 = 9 \\Rightarrow x^2 = 9^2 = 81$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Cho tam giác $ABC$ có $\\widehat{A} = 60^\\circ$ và $\\widehat{B} = 2\\widehat{C}$. Số đo góc $\\widehat{B}$ là:",
    options: ["$80^\\circ$", "$40^\\circ$", "$60^\\circ$", "$100^\\circ$"],
    correct_option: 0,
    explanation: "Ta có $\\widehat{B} + \\widehat{C} = 180^\\circ - 60^\\circ = 120^\\circ$. Thay $\\widehat{B} = 2\\widehat{C}$ được $3\\widehat{C} = 120^\\circ \\Rightarrow \\widehat{C} = 40^\\circ \\Rightarrow \\widehat{B} = 80^\\circ$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $C = 25 \\cdot \\left(-\\frac{1}{5}\\right)^3 + \\frac{1}{5} - 2 \\cdot \\left(-\\frac{1}{2}\\right)^2 - \\frac{1}{2}$ là:",
    options: ["$-1$", "$0$", "$1$", "$-\\frac{3}{5}$"],
    correct_option: 0,
    explanation: "$C = 25 \\cdot \\left(-\\frac{1}{125}\\right) + \\frac{1}{5} - 2 \\cdot \\frac{1}{4} - \\frac{1}{2} = -\\frac{1}{5} + \\frac{1}{5} - \\frac{1}{2} - \\frac{1}{2} = -1$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $1\\frac{2}{3}x - \\frac{1}{4} = \\frac{5}{6}$ (viết kết quả dưới dạng phân số tối giản):",
    correct_answers: ["13/20", "0,65", "0.65"],
    answer_unit: "",
    explanation: "$\\frac{5}{3}x = \\frac{5}{6} + \\frac{1}{4} = \\frac{13}{12} \\Rightarrow x = \\frac{13}{12} \\cdot \\frac{3}{5} = \\frac{13}{20}$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Tìm $x$ trong tỉ lệ thức $\\frac{x}{-2,5} = \\frac{4}{5}$:",
    correct_answers: ["-2"],
    answer_unit: "",
    explanation: "$x = \\frac{-2,5 \\cdot 4}{5} = \\frac{-10}{5} = -2$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 05",
    year: "2024-2025",
    prompt: "Các giá trị của $x$ thỏa mãn $\\left|x - \\frac{1}{2}\\right| - \\sqrt{\\frac{1}{9}} = \\sqrt{\\frac{1}{4}}$ là:",
    options: [
      "$x = \\frac{4}{3}$ hoặc $x = -\\frac{1}{3}$",
      "$x = \\frac{2}{3}$ hoặc $x = \\frac{1}{3}$",
      "$x = \\frac{4}{3}$",
      "$x = -\\frac{4}{3}$ hoặc $x = \\frac{1}{3}$"
    ],
    correct_option: 0,
    explanation: "$\\left|x - \\frac{1}{2}\\right| = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6} \\Rightarrow x = \\frac{1}{2} + \\frac{5}{6} = \\frac{4}{3}$ hoặc $x = \\frac{1}{2} - \\frac{5}{6} = -\\frac{1}{3}$."
  },

  // =========================================================================
  // ĐỀ SỐ 06 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = \\left(-\\frac{1}{3}\\right)^2 \\cdot |-18| - \\left(-\\frac{1}{3}\\right)^3 : \\left|\\frac{1}{27}\\right|$ là:",
    options: ["$3$", "$1$", "$-3$", "$5$"],
    correct_option: 0,
    explanation: "$B = \\frac{1}{9} \\cdot 18 - \\left(-\\frac{1}{27}\\right) : \\frac{1}{27} = 2 - (-1) = 3$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "advanced",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Rút gọn biểu thức $C = \\frac{3^{2014} \\cdot 8^{19}}{6^{60} \\cdot 3^{1955}}$ ta được:",
    options: ["$\\frac{1}{24}$", "$\\frac{1}{12}$", "$\\frac{1}{8}$", "$\\frac{1}{6}$"],
    correct_option: 0,
    explanation: "$C = \\frac{3^{2014} \\cdot 2^{57}}{2^{60} \\cdot 3^{60} \\cdot 3^{1955}} = \\frac{3^{2014} \\cdot 2^{57}}{2^{60} \\cdot 3^{2015}} = \\frac{1}{2^3 \\cdot 3} = \\frac{1}{24}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Tính hợp lí $D = \\left(\\frac{15}{11} - \\frac{4}{13}\\right) : \\frac{12}{17} + \\left(\\frac{7}{11} - \\frac{9}{13}\\right) : \\frac{12}{17}$ ta được:",
    options: ["$\\frac{17}{12}$", "$\\frac{12}{17}$", "$\\frac{17}{4}$", "$1$"],
    correct_option: 0,
    explanation: "$D = \\left[\\left(\\frac{15}{11} + \\frac{7}{11}\\right) - \\left(\\frac{4}{13} + \\frac{9}{13}\\right)\\right] : \\frac{12}{17} = (2 - 1) \\cdot \\frac{17}{12} = \\frac{17}{12}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\left(\\frac{2}{3}x + \\frac{1}{3}\\right)^2 = \\frac{4}{9}$:",
    options: [
      "$x = \\frac{1}{2}$ hoặc $x = -\\frac{3}{2}$",
      "$x = \\frac{1}{2}$",
      "$x = -\\frac{1}{2}$ hoặc $x = \\frac{3}{2}$",
      "$x = 1$ hoặc $x = -3$"
    ],
    correct_option: 0,
    explanation: "$\\frac{2}{3}x + \\frac{1}{3} = \\frac{2}{3} \\Rightarrow x = \\frac{1}{2}$, hoặc $\\frac{2}{3}x + \\frac{1}{3} = -\\frac{2}{3} \\Rightarrow x = -\\frac{3}{2}$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Tìm số tự nhiên $x$ biết $55^{2x} : 11^{2x} = 625$:",
    correct_answers: ["2"],
    answer_unit: "",
    explanation: "$(55 : 11)^{2x} = 5^{2x} = 5^4 \\Rightarrow 2x = 4 \\Rightarrow x = 2$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Giá cà phê giảm $20\\%$. Với cùng một số tiền trước đây mua được $60\\text{ kg}$ cà phê thì nay mua thêm được bao nhiêu ki-lô-gam cà phê?",
    correct_answers: ["15"],
    answer_unit: "kg",
    explanation: "Giá mới bằng $80\\% = 0,8$ giá cũ nên số lượng mới mua được là $60 : 0,8 = 75\\text{ kg}$. Vậy mua thêm được $75 - 60 = 15\\text{ kg}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 06",
    year: "2024-2025",
    prompt: "Cho hình vẽ biết $AB \\parallel EF$, $CD \\perp DE$, $DE \\perp EF$ và $\\widehat{BCD} = 124^\\circ$. Số đo góc $\\widehat{ABC}$ bằng:",
    diagram_svg: DIAGRAMS.angle_abc_124_par,
    options: ["$124^\\circ$", "$56^\\circ$", "$62^\\circ$", "$114^\\circ$"],
    correct_option: 0,
    explanation: "Vì $CD \\perp DE$ và $EF \\perp DE$ nên $CD \\parallel EF$. Mà $AB \\parallel EF$ nên $AB \\parallel CD$, suy ra $\\widehat{ABC} = \\widehat{BCD} = 124^\\circ$ (hai góc so le trong)."
  },

  // =========================================================================
  // ĐỀ SỐ 07 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 07",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $B = (-1,5)^2 - \\left[\\frac{1}{2} : 2 - \\sqrt{(-9)^2} \\cdot \\left(\\frac{1}{3}\\right)^2\\right]$:",
    correct_answers: ["3"],
    answer_unit: "",
    explanation: "$B = \\frac{9}{4} - \\left(\\frac{1}{4} - 9 \\cdot \\frac{1}{9}\\right) = \\frac{9}{4} - \\frac{1}{4} + 1 = 2 + 1 = 3$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 07",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\frac{7}{5} - \\frac{2}{3}x = \\frac{1}{2}$ (viết dưới dạng phân số tối giản hoặc số thập phân):",
    correct_answers: ["27/20", "1,35", "1.35"],
    answer_unit: "",
    explanation: "$\\frac{2}{3}x = \\frac{7}{5} - \\frac{1}{2} = \\frac{9}{10} \\Rightarrow x = \\frac{9}{10} \\cdot \\frac{3}{2} = \\frac{27}{20}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 07",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $\\left(14^{x - 1}\\right)^2 = 196$:",
    options: ["$x = 2$", "$x = 1$", "$x = 3$", "$x = 0$"],
    correct_option: 0,
    explanation: "$14^{2(x - 1)} = 14^2 \\Rightarrow 2(x - 1) = 2 \\Rightarrow x = 2$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 07",
    year: "2024-2025",
    prompt: "Dân số Việt Nam năm 2019 ước tính là $95,8$ triệu người, trong đó nhóm người từ $75$ tuổi trở lên chiếm $3,06\\%$. Số người từ $75$ tuổi trở lên (làm tròn đến chữ số thập phân thứ ba, đơn vị triệu người) là:",
    options: ["$2,931$ triệu người", "$2,932$ triệu người", "$2,930$ triệu người", "$2,940$ triệu người"],
    correct_option: 0,
    explanation: "$95,8 \\cdot \\frac{3,06}{100} = 2,93148$. Chữ số thập phân thứ tư là $4 < 5$, nên làm tròn đến chữ số thập phân thứ ba được $2,931$ triệu người."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 07",
    year: "2024-2025",
    prompt: "Tháp nghiêng Capital Gate (Abu Dhabi) nghiêng một góc $18^\\circ$ so với phương thẳng đứng. Hỏi tháp tạo với phương nằm ngang một góc bao nhiêu độ?",
    options: ["$72^\\circ$", "$162^\\circ$", "$82^\\circ$", "$62^\\circ$"],
    correct_option: 0,
    explanation: "Phương thẳng đứng vuông góc với phương nằm ngang ($90^\\circ$), nên góc giữa tháp và phương nằm ngang là $90^\\circ - 18^\\circ = 72^\\circ$."
  },

  // =========================================================================
  // ĐỀ SỐ 08 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Tính hợp lí $A = \\frac{113}{234} - \\frac{115}{117} + \\frac{121}{234} - \\frac{2}{117} + 1\\frac{1}{4}$ ta được:",
    options: ["$\\frac{5}{4}$", "$\\frac{1}{4}$", "$\\frac{9}{4}$", "$2$"],
    correct_option: 0,
    explanation: "$A = \\left(\\frac{113}{234} + \\frac{121}{234}\\right) - \\left(\\frac{115}{117} + \\frac{2}{117}\\right) + \\frac{5}{4} = 1 - 1 + \\frac{5}{4} = \\frac{5}{4}$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $B = \\left(-\\frac{3}{2}\\right)^2 - \\left[\\frac{1}{2} : 2 - \\sqrt{144} \\cdot \\left(-\\frac{1}{2}\\right)^2\\right]$:",
    correct_answers: ["5"],
    answer_unit: "",
    explanation: "$B = \\frac{9}{4} - \\left(\\frac{1}{4} - 12 \\cdot \\frac{1}{4}\\right) = \\frac{9}{4} - \\frac{1}{4} + 3 = 2 + 3 = 5$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "advanced",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Rút gọn biểu thức $C = \\frac{16^2 \\cdot 25^3 \\cdot 27^4}{8^3 \\cdot 125^2 \\cdot 81^2}$ ta được:",
    options: ["$\\frac{81}{2}$", "$\\frac{27}{2}$", "$81$", "$\\frac{81}{4}$"],
    correct_option: 0,
    explanation: "$C = \\frac{2^8 \\cdot 5^6 \\cdot 3^{12}}{2^9 \\cdot 5^6 \\cdot 3^8} = \\frac{3^4}{2} = \\frac{81}{2}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $-\\frac{3}{4}x + \\frac{3}{2} = \\frac{1}{12}$:",
    options: ["$x = \\frac{17}{9}$", "$x = -\\frac{17}{9}$", "$x = \\frac{19}{9}$", "$x = \\frac{17}{12}$"],
    correct_option: 0,
    explanation: "$-\\frac{3}{4}x = \\frac{1}{12} - \\frac{18}{12} = -\\frac{17}{12} \\Rightarrow x = \\frac{17}{12} \\cdot \\frac{4}{3} = \\frac{17}{9}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Các giá trị của $x$ thỏa mãn $\\left|x - \\frac{1}{2}\\right| + \\frac{1}{3} = 2\\frac{1}{3}$ là:",
    options: [
      "$x = \\frac{5}{2}$ hoặc $x = -\\frac{3}{2}$",
      "$x = \\frac{5}{2}$",
      "$x = -\\frac{5}{2}$ hoặc $x = \\frac{3}{2}$",
      "$x = 2$ hoặc $x = -2$"
    ],
    correct_option: 0,
    explanation: "$\\left|x - \\frac{1}{2}\\right| = 2 \\Rightarrow x = 2 + \\frac{1}{2} = \\frac{5}{2}$ hoặc $x = -2 + \\frac{1}{2} = -\\frac{3}{2}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Để xây xong một ngôi nhà trong $90$ ngày cần $30$ công nhân có cùng năng suất. Nếu chỉ còn $15$ công nhân làm việc thì thời gian hoàn thành ngôi nhà chậm hơn dự định bao nhiêu ngày?",
    options: ["$90$ ngày", "$180$ ngày", "$45$ ngày", "$60$ ngày"],
    correct_option: 0,
    explanation: "Số công nhân giảm một nửa nên thời gian tăng gấp đôi thành $180$ ngày, tức chậm hơn dự định $180 - 90 = 90$ ngày."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 08",
    year: "2024-2025",
    prompt: "Lực cản $F$ (N) của gió lên cánh buồm tỉ lệ thuận với bình phương vận tốc gió $v$ (m/s) theo công thức $F = a \\cdot v^2$. Khi vận tốc gió là $2\\text{ m/s}$ thì lực cản là $120\\text{ N}$. Tính lực cản khi vận tốc gió là $10\\text{ m/s}$ (đơn vị N):",
    correct_answers: ["3000", "3.000"],
    answer_unit: "N",
    explanation: "Thay $v = 2, F = 120$ vào $F = a v^2$ được $a = \\frac{120}{4} = 30$. Khi $v = 10\\text{ m/s}$, ta có $F = 30 \\cdot 10^2 = 3\\,000\\text{ N}$."
  },

  // =========================================================================
  // ĐỀ SỐ 09 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $A = \\left[\\left(-\\frac{2}{5}\\right)^2 : \\frac{8}{25} - 2 + \\frac{1}{3}\\right] \\cdot \\frac{3}{7}$ là:",
    options: ["$-\\frac{1}{2}$", "$\\frac{1}{2}$", "$-\\frac{7}{6}$", "$-\\frac{1}{6}$"],
    correct_option: 0,
    explanation: "$A = \\left(\\frac{4}{25} \\cdot \\frac{25}{8} - 2 + \\frac{1}{3}\\right) \\cdot \\frac{3}{7} = \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) \\cdot \\frac{3}{7} = \\left(-\\frac{7}{6}\\right) \\cdot \\frac{3}{7} = -\\frac{1}{2}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = 2\\sqrt{0,36} - \\sqrt{1,44} + \\sqrt{\\left(-\\frac{1}{2}\\right)^4}$ là:",
    options: ["$\\frac{1}{4}$", "$-\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{16}$"],
    correct_option: 0,
    explanation: "$B = 2 \\cdot 0,6 - 1,2 + \\left(\\frac{1}{2}\\right)^2 = 1,2 - 1,2 + \\frac{1}{4} = \\frac{1}{4}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Tìm $x$ biết $x : 3\\frac{1}{15} - \\frac{3}{4} = 2\\frac{1}{4}$:",
    options: ["$x = \\frac{46}{5}$", "$x = \\frac{46}{15}$", "$x = \\frac{15}{46}$", "$x = 9$"],
    correct_option: 0,
    explanation: "$x : \\frac{46}{15} = 2\\frac{1}{4} + \\frac{3}{4} = 3 \\Rightarrow x = 3 \\cdot \\frac{46}{15} = \\frac{46}{5}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\left|-\\frac{1}{2} - 2x\\right| = \\frac{3}{2}$:",
    options: [
      "$x = -1$ hoặc $x = \\frac{1}{2}$",
      "$x = 1$ hoặc $x = -\\frac{1}{2}$",
      "$x = -1$",
      "$x = -2$ hoặc $x = 1$"
    ],
    correct_option: 0,
    explanation: "TH1: $-\\frac{1}{2} - 2x = \\frac{3}{2} \\Rightarrow -2x = 2 \\Rightarrow x = -1$. TH2: $-\\frac{1}{2} - 2x = -\\frac{3}{2} \\Rightarrow -2x = -1 \\Rightarrow x = \\frac{1}{2}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Cho ba số $a, b, c$ thỏa mãn $\\frac{a}{3} = \\frac{b}{5} = \\frac{c}{7}$ và $a + b - c = 20$. Giá trị của $b$ là:",
    options: ["$100$", "$60$", "$140$", "$50$"],
    correct_option: 0,
    explanation: "Áp dụng tính chất dãy tỉ số bằng nhau: $\\frac{a}{3} = \\frac{b}{5} = \\frac{c}{7} = \\frac{a + b - c}{3 + 5 - 7} = 20$. Do đó $b = 5 \\cdot 20 = 100$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 09",
    year: "2024-2025",
    prompt: "Một đội gồm $20$ công nhân dự định hoàn thành công việc trong $60$ ngày. Nay đội chuyển đi $8$ công nhân (năng suất mỗi người như nhau). Hỏi số công nhân còn lại hoàn thành công việc trong bao nhiêu ngày?",
    correct_answers: ["100"],
    answer_unit: "ngày",
    explanation: "Số công nhân còn lại là $20 - 8 = 12$ người. Vì số người và số ngày tỉ lệ nghịch nên thời gian cần là $\\frac{20 \\cdot 60}{12} = 100$ ngày."
  },

  // =========================================================================
  // ĐỀ SỐ 10 (MathX HK1 Toán 7)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 10",
    year: "2024-2025",
    prompt: "Giá trị của biểu thức $B = \\left(0,75 \\cdot 1\\frac{1}{3}\\right)^2 + \\left(-\\frac{3}{2}\\right)^3 \\cdot \\sqrt{\\frac{4}{81}} - \\left(\\left|-\\frac{1}{2}\\right|\\right)^0$ là:",
    options: ["$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$-\\frac{7}{4}$", "$\\frac{1}{4}$"],
    correct_option: 0,
    explanation: "$B = 1^2 + \\left(-\\frac{27}{8}\\right) \\cdot \\frac{2}{9} - 1 = 1 - \\frac{3}{4} - 1 = -\\frac{3}{4}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "advanced",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 10",
    year: "2024-2025",
    prompt: "Rút gọn biểu thức $D = \\frac{9^{10} \\cdot 21^5 \\cdot 2^7}{27^7 \\cdot 49^2 \\cdot 6^7}$ ta được:",
    options: ["$\\frac{7}{27}$", "$\\frac{7}{9}$", "$\\frac{7}{81}$", "$\\frac{1}{27}$"],
    correct_option: 0,
    explanation: "$D = \\frac{3^{20} \\cdot 3^5 \\cdot 7^5 \\cdot 2^7}{3^{21} \\cdot 7^4 \\cdot 2^7 \\cdot 3^7} = \\frac{3^{25} \\cdot 7^5}{3^{28} \\cdot 7^4} = \\frac{7}{3^3} = \\frac{7}{27}$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 10",
    year: "2024-2025",
    prompt: "Tìm $x$ trong tỉ lệ thức $\\frac{x + 1}{-15} = \\frac{2}{3}$:",
    correct_answers: ["-11"],
    answer_unit: "",
    explanation: "$x + 1 = \\frac{-15 \\cdot 2}{3} = -10 \\Rightarrow x = -11$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 10",
    year: "2024-2025",
    prompt: "Tìm tất cả các giá trị của $x$ thỏa mãn $\\frac{7}{14} - \\left|\\frac{1}{2} - x\\right| = 0$:",
    options: [
      "$x = 0$ hoặc $x = 1$",
      "$x = 0$",
      "$x = \\frac{1}{2}$ hoặc $x = -\\frac{1}{2}$",
      "$x = 1$ hoặc $x = -1$"
    ],
    correct_option: 0,
    explanation: "$\\left|\\frac{1}{2} - x\\right| = \\frac{1}{2} \\Rightarrow \\frac{1}{2} - x = \\frac{1}{2} \\Rightarrow x = 0$, hoặc $\\frac{1}{2} - x = -\\frac{1}{2} \\Rightarrow x = 1$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "medium",
    source: "10 Đề thi HK1 Toán 7 (MathX) - Đề 10",
    year: "2024-2025",
    prompt: "Bài toán cổ: Có $17$ con lạc đà cần chia cho ba người con theo tỉ lệ $\\frac{1}{2}$, $\\frac{1}{3}$ và $\\frac{1}{9}$. Nhờ mượn tạm $1$ con lạc đà thành $18$ con rồi trả lại sau khi chia, số lạc đà ba người con lần lượt nhận được là:",
    options: [
      "$9$ con; $6$ con; $2$ con",
      "$8$ con; $6$ con; $3$ con",
      "$9$ con; $5$ con; $3$ con",
      "$10$ con; $5$ con; $2$ con"
    ],
    correct_option: 0,
    explanation: "Mượn $1$ con thành $18$ con: người thứ nhất nhận $18 \\cdot \\frac{1}{2} = 9$ con, người thứ hai $18 \\cdot \\frac{1}{3} = 6$ con, người thứ ba $18 \\cdot \\frac{1}{9} = 2$ con. Tổng $9 + 6 + 2 = 17$ con, còn dư đúng $1$ con đem trả."
  }
];
