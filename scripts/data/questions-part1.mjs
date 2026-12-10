export const QUESTIONS_PART_1 = [
  // =========================================================================
  // TOPIC 1: QUICK SOLVE (TÍNH NHANH / TÍNH HỢP LÝ) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2024-2025",
    prompt: "Tính hợp lý biểu thức $A = \\left(-\\frac{3}{5}\\right) + \\frac{7}{15} + \\left(-\\frac{2}{5}\\right) + \\frac{8}{15}$:",
    options: ["$0$", "$1$", "$-1$", "$\\frac{1}{15}$"],
    correct_option: 0,
    explanation: "Ghép nhóm các phân số cùng mẫu: $A = \\left(-\\frac{3}{5} - \\frac{2}{5}\\right) + \\left(\\frac{7}{15} + \\frac{8}{15}\\right) = -1 + 1 = 0$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2025-2026",
    prompt: "Giá trị của biểu thức $B = \\frac{5}{9} \\cdot \\left(-\\frac{3}{11}\\right) + \\frac{5}{9} \\cdot \\left(-\\frac{8}{11}\\right) + \\frac{23}{9}$ là:",
    options: ["$2$", "$1$", "$\\frac{18}{11}$", "$-2$"],
    correct_option: 0,
    explanation: "Đặt $\\frac{5}{9}$ làm thừa số chung: $B = \\frac{5}{9}\\left(-\\frac{3}{11} - \\frac{8}{11}\\right) + \\frac{23}{9} = \\frac{5}{9} \\cdot (-1) + \\frac{23}{9} = \\frac{18}{9} = 2$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2024-2025",
    prompt: "Rút gọn biểu thức $C = \\frac{2^7 \\cdot 9^3}{6^5 \\cdot 8^2}$ ta được kết quả là:",
    options: ["$\\frac{3}{16}$", "$\\frac{3}{8}$", "$\\frac{9}{16}$", "$\\frac{1}{16}$"],
    correct_option: 0,
    explanation: "Đưa về cơ số $2$ và $3$: $C = \\frac{2^7 \\cdot (3^2)^3}{(2 \\cdot 3)^5 \\cdot (2^3)^2} = \\frac{2^7 \\cdot 3^6}{2^5 \\cdot 3^5 \\cdot 2^6} = \\frac{2^7 \\cdot 3^6}{2^{11} \\cdot 3^5} = \\frac{3}{2^4} = \\frac{3}{16}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2025-2026",
    prompt: "Tính nhanh giá trị biểu thức $D = \\left(\\frac{4}{9} - \\frac{7}{12}\\right) : \\frac{5}{6} + \\left(\\frac{5}{9} - \\frac{5}{12}\\right) : \\frac{5}{6}$:",
    options: ["$0$", "$\\frac{6}{5}$", "$\\frac{5}{6}$", "$-1$"],
    correct_option: 0,
    explanation: "Gộp cùng phép chia cho $\\frac{5}{6}$: $D = \\left[\\left(\\frac{4}{9} + \\frac{5}{9}\\right) - \\left(\\frac{7}{12} + \\frac{5}{12}\\right)\\right] : \\frac{5}{6} = (1 - 1) : \\frac{5}{6} = 0$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2024-2025",
    prompt: "Tính giá trị biểu thức $E = \\left(-\\frac{1}{2}\\right)^2 + \\sqrt{25} - |-3,25| + 2026^0$:",
    options: ["$3$", "$2$", "$4$", "$2,5$"],
    correct_option: 0,
    explanation: "Ta có $\\left(-\\frac{1}{2}\\right)^2 = 0,25$; $\\sqrt{25} = 5$; $|-3,25| = 3,25$; $2026^0 = 1$. Do đó $E = (0,25 - 3,25) + 5 + 1 = -3 + 6 = 3$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2025-2026",
    prompt: "Tính hợp lý $F = 12,7 \\cdot (-5,4) + 12,7 \\cdot (-4,6) + 140$:",
    options: ["$13$", "$-13$", "$267$", "$12,7$"],
    correct_option: 0,
    explanation: "Đặt $12,7$ ra ngoài: $F = 12,7 \\cdot (-5,4 - 4,6) + 140 = 12,7 \\cdot (-10) + 140 = -127 + 140 = 13$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "advanced",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2025-2026",
    prompt: "Kết quả rút gọn của biểu thức $G = \\frac{4^5 \\cdot 9^4 - 2 \\cdot 6^9}{2^{10} \\cdot 3^8 + 6^8 \\cdot 20}$ là:",
    options: ["$-\\frac{1}{3}$", "$\\frac{1}{3}$", "$-\\frac{2}{3}$", "$-\\frac{1}{6}$"],
    correct_option: 0,
    explanation: "Tử số $= 2^{10}\\cdot 3^8 - 2^{10}\\cdot 3^9 = 2^{10}\\cdot 3^8(1 - 3) = -2 \\cdot 2^{10}\\cdot 3^8$. Mẫu số $= 2^{10}\\cdot 3^8 + 2^8\\cdot 3^8 \\cdot 4 \\cdot 5 = 2^{10}\\cdot 3^8(1 + 5) = 6 \\cdot 2^{10}\\cdot 3^8$. Vậy $G = \\frac{-2}{6} = -\\frac{1}{3}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2024-2025",
    prompt: "Tính nhanh: $H = \\frac{7}{19} \\cdot \\frac{8}{11} + \\frac{7}{19} \\cdot \\frac{3}{11} + \\frac{12}{19}$:",
    options: ["$1$", "$\\frac{19}{11}$", "$\\frac{7}{19}$", "$2$"],
    correct_option: 0,
    explanation: "$H = \\frac{7}{19}\\left(\\frac{8}{11} + \\frac{3}{11}\\right) + \\frac{12}{19} = \\frac{7}{19} \\cdot 1 + \\frac{12}{19} = \\frac{19}{19} = 1$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2025-2026",
    prompt: "Tính giá trị biểu thức $K = \\left(2\\frac{1}{3} - 1,5\\right) : \\left(-\\frac{5}{6}\\right) + \\sqrt{\\frac{16}{9}}$:",
    options: ["$\\frac{1}{3}$", "$-\\frac{1}{3}$", "$\\frac{7}{3}$", "$\\frac{5}{3}$"],
    correct_option: 0,
    explanation: "$2\\frac{1}{3} - 1,5 = \\frac{7}{3} - \\frac{3}{2} = \\frac{5}{6}$. Chia cho $-\\frac{5}{6}$ được $-1$. Cộng với $\\sqrt{\\frac{16}{9}} = \\frac{4}{3}$ ta được $-1 + \\frac{4}{3} = \\frac{1}{3}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "advanced",
    source: "THCS Archimedes Academy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tính nhanh giá trị phân số $M = \\frac{15^3 + 5 \\cdot 15^2 - 5^3}{18^3 + 6 \\cdot 18^2 - 6^3}$:",
    options: ["$\\frac{125}{216}$", "$\\frac{25}{36}$", "$\\frac{5}{6}$", "$\\frac{125}{36}$"],
    correct_option: 0,
    explanation: "Tử số $= 5^3(3^3 + 3^2 - 1)$; Mẫu số $= 6^3(3^3 + 3^2 - 1)$. Rút gọn thừa số chung $(3^3 + 3^2 - 1) = 35$, ta còn $M = \\frac{5^3}{6^3} = \\frac{125}{216}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "SGK Toán 7 Kết nối tri thức",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $N = 0,75 - \\left(-\\frac{1}{4}\\right) + \\left(-\\frac{2}{3}\\right)^2 : \\frac{4}{9}$ là:",
    options: ["$2$", "$0$", "$1$", "$\\frac{3}{2}$"],
    correct_option: 0,
    explanation: "$0,75 - (-0,25) = 1$, và $\\left(-\\frac{2}{3}\\right)^2 : \\frac{4}{9} = \\frac{4}{9} : \\frac{4}{9} = 1$. Do đó $N = 1 + 1 = 2$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2025-2026",
    prompt: "Tính hợp lý $P = \\left(-\\frac{5}{13}\\right) + \\frac{2}{11} + \\left(-\\frac{8}{13}\\right) + \\frac{9}{11} - \\frac{3}{7}$:",
    options: ["$-\\frac{3}{7}$", "$\\frac{3}{7}$", "$\\frac{11}{7}$", "$-\\frac{10}{7}$"],
    correct_option: 0,
    explanation: "$P = \\left(-\\frac{5}{13} - \\frac{8}{13}\\right) + \\left(\\frac{2}{11} + \\frac{9}{11}\\right) - \\frac{3}{7} = -1 + 1 - \\frac{3}{7} = -\\frac{3}{7}$."
  },
  // Quick Solve Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tính hợp lý giá trị biểu thức: $A = \\frac{4}{17} \\cdot \\left(-\\frac{5}{12}\\right) + \\frac{4}{17} \\cdot \\left(-\\frac{7}{12}\\right) + 2\\frac{4}{17}$",
    correct_answers: ["2"],
    answer_unit: "",
    explanation: "Đặt $\\frac{4}{17}$ làm thừa số chung: $A = \\frac{4}{17}\\left(-\\frac{5}{12} - \\frac{7}{12}\\right) + 2 + \\frac{4}{17} = -\\frac{4}{17} + 2 + \\frac{4}{17} = 2$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức: $B = \\frac{8^3 \\cdot 9^3}{6^4 \\cdot 4^2}$",
    correct_answers: ["18"],
    answer_unit: "",
    explanation: "Đưa về cơ số $2$ và $3$: $B = \\frac{(2^3)^3 \\cdot (3^2)^3}{(2 \\cdot 3)^4 \\cdot (2^2)^2} = \\frac{2^9 \\cdot 3^6}{2^4 \\cdot 3^4 \\cdot 2^4} = \\frac{2^9 \\cdot 3^6}{2^8 \\cdot 3^4} = 2 \\cdot 3^2 = 18$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2025-2026",
    prompt: "Tính nhanh giá trị biểu thức: $C = 3,75 \\cdot (-7,2) + 3,75 \\cdot (-2,8) + 45$",
    correct_answers: ["7,5", "7.5", "15/2"],
    answer_unit: "",
    explanation: "$C = 3,75 \\cdot (-7,2 - 2,8) + 45 = 3,75 \\cdot (-10) + 45 = -37,5 + 45 = 7,5$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức: $D = \\sqrt{81} - \\left(-\\frac{1}{2}\\right)^3 \\cdot 8 + |-3,5| - 2025^0$",
    correct_answers: ["12,5", "12.5", "25/2"],
    answer_unit: "",
    explanation: "Ta có $\\sqrt{81} = 9$; $\\left(-\\frac{1}{2}\\right)^3 \\cdot 8 = -\\frac{1}{8} \\cdot 8 = -1$; $|-3,5| = 3,5$; $2025^0 = 1$. Do đó $D = 9 - (-1) + 3,5 - 1 = 12,5$."
  },

  // =========================================================================
  // TOPIC 2: FIND X (TÌM X) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2024-2025",
    prompt: "Tìm $x$, biết: $\\frac{2}{3}x - \\frac{1}{2} = \\frac{1}{6}$:",
    options: ["$x = 1$", "$x = \\frac{1}{2}$", "$x = -1$", "$x = \\frac{4}{9}$"],
    correct_option: 0,
    explanation: "$\\frac{2}{3}x = \\frac{1}{6} + \\frac{1}{2} = \\frac{4}{6} = \\frac{2}{3} \\Rightarrow x = \\frac{2}{3} : \\frac{2}{3} = 1$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2024-2025",
    prompt: "Giá trị của $x$ thỏa mãn $\\frac{3}{4} - \\frac{2}{5}x = \\frac{29}{20}$ là:",
    options: ["$x = -\\frac{7}{4}$", "$x = \\frac{7}{4}$", "$x = -\\frac{7}{10}$", "$x = -\\frac{11}{4}$"],
    correct_option: 0,
    explanation: "$\\frac{2}{5}x = \\frac{3}{4} - \\frac{29}{20} = \\frac{15 - 29}{20} = -\\frac{7}{10} \\Rightarrow x = -\\frac{7}{10} \\cdot \\frac{5}{2} = -\\frac{7}{4}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2024-2025",
    prompt: "Tìm $x$ trong tỉ lệ thức $\\frac{x - 3}{4} = \\frac{-5}{2}$:",
    options: ["$x = -7$", "$x = -13$", "$x = 7$", "$x = -10$"],
    correct_option: 0,
    explanation: "Nhân chéo: $2(x - 3) = 4 \\cdot (-5) = -20 \\Rightarrow x - 3 = -10 \\Rightarrow x = -7$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2025-2026",
    prompt: "Tìm $x$, biết $(2x - 1)^3 = -27$:",
    options: ["$x = -1$", "$x = 2$", "$x = -2$", "$x = -13$"],
    correct_option: 0,
    explanation: "Vì $-27 = (-3)^3$ nên $2x - 1 = -3 \\Rightarrow 2x = -2 \\Rightarrow x = -1$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2025-2026",
    prompt: "Tập hợp các giá trị $x$ thỏa mãn $(x + 2)^2 = \\frac{9}{16}$ là:",
    options: [
      "$x \\in \\left\\{-\\frac{5}{4};\\ -\\frac{11}{4}\\right\\}$",
      "$x = -\\frac{5}{4}$",
      "$x \\in \\left\\{\\frac{5}{4};\\ -\\frac{11}{4}\\right\\}$",
      "$x \\in \\left\\{-\\frac{3}{4};\\ \\frac{3}{4}\\right\\}$"
    ],
    correct_option: 0,
    explanation: "Suy ra $x + 2 = \\frac{3}{4} \\Rightarrow x = -\\frac{5}{4}$ hoặc $x + 2 = -\\frac{3}{4} \\Rightarrow x = -\\frac{11}{4}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "SGK Toán 7 Chân trời sáng tạo",
    year: "2025-2026",
    prompt: "Tìm tất cả giá trị của $x$ biết $\\left|x - \\frac{1}{2}\\right| = \\frac{3}{4}$:",
    options: [
      "$x = \\frac{5}{4}$ hoặc $x = -\\frac{1}{4}$",
      "$x = \\frac{5}{4}$",
      "$x = \\frac{5}{4}$ hoặc $x = \\frac{1}{4}$",
      "$x = -\\frac{5}{4}$ hoặc $x = \\frac{1}{4}$"
    ],
    correct_option: 0,
    explanation: "Xét 2 trường hợp: $x - \\frac{1}{2} = \\frac{3}{4} \\Rightarrow x = \\frac{5}{4}$; hoặc $x - \\frac{1}{2} = -\\frac{3}{4} \\Rightarrow x = -\\frac{1}{4}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2025-2026",
    prompt: "Tìm số tự nhiên $x$ biết $3^{x + 1} - 3^x = 54$:",
    options: ["$x = 3$", "$x = 2$", "$x = 4$", "$x = 27$"],
    correct_option: 0,
    explanation: "Đặt $3^x$ làm thừa số chung: $3^x(3 - 1) = 54 \\Rightarrow 2 \\cdot 3^x = 54 \\Rightarrow 3^x = 27 = 3^3 \\Rightarrow x = 3$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2025-2026",
    prompt: "Các giá trị của $x$ thỏa mãn $\\left(\\frac{2}{3}x - 4\\right)\\left(x + \\frac{5}{2}\\right) = 0$ là:",
    options: [
      "$x = 6$ hoặc $x = -\\frac{5}{2}$",
      "$x = \\frac{8}{3}$ hoặc $x = -\\frac{5}{2}$",
      "$x = 6$ hoặc $x = \\frac{5}{2}$",
      "$x = -6$ hoặc $x = -\\frac{5}{2}$"
    ],
    correct_option: 0,
    explanation: "Tích bằng $0$ khi $\\frac{2}{3}x - 4 = 0 \\Rightarrow x = 6$, hoặc $x + \\frac{5}{2} = 0 \\Rightarrow x = -\\frac{5}{2}$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2025-2026",
    prompt: "Cho $\\frac{x}{5} = \\frac{y}{3}$ và $x - y = 12$. Giá trị của $x$ là:",
    options: ["$x = 30$", "$x = 18$", "$x = 24$", "$x = 20$"],
    correct_option: 0,
    explanation: "Áp dụng tính chất dãy tỉ số bằng nhau: $\\frac{x}{5} = \\frac{y}{3} = \\frac{x - y}{5 - 3} = \\frac{12}{2} = 6$. Vậy $x = 5 \\cdot 6 = 30$."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2026-2027",
    prompt: "Tìm $x$ biết $\\sqrt{x + 5} = 4$ (với $x \\ge -5$):",
    options: ["$x = 11$", "$x = 21$", "$x = -1$", "$x = 9$"],
    correct_option: 0,
    explanation: "Bình phương hai vế không âm: $x + 5 = 4^2 = 16 \\Rightarrow x = 11$ (thỏa mãn điều kiện)."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Archimedes Academy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tìm $x$ thỏa mãn $2\\left|x + \\frac{1}{3}\\right| + 5 = 3$:",
    options: [
      "Không có giá trị $x$ nào thỏa mãn",
      "$x = \\frac{2}{3}$ hoặc $x = -\\frac{4}{3}$",
      "$x = -\\frac{4}{3}$",
      "$x = -\\frac{1}{3}$"
    ],
    correct_option: 0,
    explanation: "Chuyển vế ta được $2\\left|x + \\frac{1}{3}\\right| = -2 \\Rightarrow \\left|x + \\frac{1}{3}\\right| = -1$. Vì giá trị tuyệt đối luôn không âm ($\\ge 0$) nên không có giá trị $x$ nào thỏa mãn."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2026-2027",
    prompt: "Tìm $x \\neq 2$ biết tỉ lệ thức $\\frac{x - 2}{3} = \\frac{27}{x - 2}$:",
    options: [
      "$x = 11$ hoặc $x = -7$",
      "$x = 11$",
      "$x = 9$ hoặc $x = -9$",
      "$x = 7$ hoặc $x = -11$"
    ],
    correct_option: 0,
    explanation: "Nhân chéo: $(x - 2)^2 = 3 \\cdot 27 = 81 = 9^2$. Suy ra $x - 2 = 9 \\Rightarrow x = 11$, hoặc $x - 2 = -9 \\Rightarrow x = -7$."
  },
  // Find X Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "find_x",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tìm $x$ (viết dưới dạng phân số tối giản hoặc số thập phân), biết: $\\frac{5}{6}x + \\frac{1}{4} = \\frac{11}{12}$",
    correct_answers: ["4/5", "0,8", "0.8"],
    answer_unit: "",
    explanation: "$\\frac{5}{6}x = \\frac{11}{12} - \\frac{3}{12} = \\frac{8}{12} = \\frac{2}{3} \\Rightarrow x = \\frac{2}{3} : \\frac{5}{6} = \\frac{2}{3} \\cdot \\frac{6}{5} = \\frac{4}{5} = 0,8$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2026-2027",
    prompt: "Tìm số tự nhiên $x$, biết: $2^{x + 2} + 2^x = 80$",
    correct_answers: ["4"],
    answer_unit: "",
    explanation: "Ta có $2^x(2^2 + 1) = 80 \\Rightarrow 5 \\cdot 2^x = 80 \\Rightarrow 2^x = 16 = 2^4 \\Rightarrow x = 4$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2025-2026",
    prompt: "Tìm $x$ thỏa mãn tỉ lệ thức: $\\frac{2x - 1}{5} = \\frac{x + 2}{3}$",
    correct_answers: ["13"],
    answer_unit: "",
    explanation: "Nhân chéo: $3(2x - 1) = 5(x + 2) \\Rightarrow 6x - 3 = 5x + 10 \\Rightarrow 6x - 5x = 10 + 3 \\Rightarrow x = 13$."
  },
  {
    type: "fill",
    topic: "find_x",
    difficulty: "medium",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2026-2027",
    prompt: "Tính tổng tất cả các giá trị của $x$ thỏa mãn $|2x - 5| = 9$:",
    correct_answers: ["5"],
    answer_unit: "",
    explanation: "Trường hợp 1: $2x - 5 = 9 \\Rightarrow x = 7$. Trường hợp 2: $2x - 5 = -9 \\Rightarrow x = -2$. Tổng các giá trị của $x$ là $7 + (-2) = 5$."
  },

  // =========================================================================
  // TOPIC 3: FIND PERCENT (TỈ SỐ PHẦN TRĂM) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "SGK Toán 7 Kết nối tri thức",
    year: "2024-2025",
    prompt: "Một chiếc áo sơ mi có giá niêm yết $320.000$ đồng. Nhân dịp lễ, cửa hàng giảm giá $25\\%$. Số tiền khách phải trả để mua chiếc áo đó là:",
    options: ["$240.000$ đồng", "$280.000$ đồng", "$80.000$ đồng", "$256.000$ đồng"],
    correct_option: 0,
    explanation: "Giảm $25\\%$ nên khách trả $75\\%$ giá niêm yết: $320.000 \\cdot 75\\% = 240.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2024-2025",
    prompt: "Lớp 7A có $40$ học sinh, trong đó có $14$ học sinh đạt mức Tốt môn Toán. Tỉ số phần trăm học sinh đạt mức Tốt của lớp 7A là:",
    options: ["$35\\%$", "$28\\%$", "$32\\%$", "$40\\%$"],
    correct_option: 0,
    explanation: "Tỉ số phần trăm là $\\frac{14}{40} \\cdot 100\\% = 0,35 \\cdot 100\\% = 35\\%$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Mẹ gửi tiết kiệm $50.000.000$ đồng vào ngân hàng kì hạn $1$ năm với lãi suất $6,4\\%$/năm. Hết $1$ năm, tổng số tiền cả gốc và lãi mẹ nhận được là:",
    options: ["$53.200.000$ đồng", "$53.400.000$ đồng", "$56.400.000$ đồng", "$52.800.000$ đồng"],
    correct_option: 0,
    explanation: "Tiền lãi sau $1$ năm là $50.000.000 \\cdot 6,4\\% = 3.200.000$ đồng. Tổng tiền nhận về: $50.000.000 + 3.200.000 = 53.200.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2024-2025",
    prompt: "Một chiếc ba lô học sinh sau khi giảm giá $20\\%$ được bán với giá $360.000$ đồng. Giá niêm yết ban đầu của chiếc ba lô là:",
    options: ["$450.000$ đồng", "$432.000$ đồng", "$420.000$ đồng", "$480.000$ đồng"],
    correct_option: 0,
    explanation: "Giá sau giảm ứng với $100\\% - 20\\% = 80\\%$ giá gốc. Vậy giá niêm yết là $360.000 : 0,8 = 450.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2025-2026",
    prompt: "Một chiếc máy tính bảng niêm yết $8.000.000$ đồng, được giảm $10\\%$ cho tất cả khách hàng và giảm tiếp $5\\%$ trên giá đã giảm cho học sinh. Bạn Nam mua máy phải trả:",
    options: ["$6.840.000$ đồng", "$6.800.000$ đồng", "$7.160.000$ đồng", "$6.900.000$ đồng"],
    correct_option: 0,
    explanation: "Sau lần giảm $10\\%$, giá còn $8.000.000 \\cdot 0,9 = 7.200.000$ đồng. Giảm tiếp $5\\%$ còn $7.200.000 \\cdot 0,95 = 6.840.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2025-2026",
    prompt: "Một cửa hàng nhập một chiếc đồng hồ với giá $400.000$ đồng. Để bán ra lãi $15\\%$ so với giá nhập, cửa hàng cần bán với giá:",
    options: ["$460.000$ đồng", "$450.000$ đồng", "$415.000$ đồng", "$470.000$ đồng"],
    correct_option: 0,
    explanation: "Giá bán $= 400.000 \\cdot (100\\% + 15\\%) = 400.000 \\cdot 1,15 = 460.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2024-2025",
    prompt: "Biết nước biển chứa $4\\%$ muối. Cần bao nhiêu kilôgam nước biển để làm bay hơi thu được $18\\text{ kg}$ muối?",
    options: ["$450\\text{ kg}$", "$720\\text{ kg}$", "$360\\text{ kg}$", "$420\\text{ kg}$"],
    correct_option: 0,
    explanation: "Lượng nước biển cần dùng là $18 : 4\\% = 18 : 0,04 = 450\\text{ kg}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "advanced",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2026-2027",
    prompt: "Nếu tăng chiều dài một hình chữ nhật thêm $20\\%$ và giảm chiều rộng đi $20\\%$ thì diện tích hình chữ nhật đó thay đổi như thế nào?",
    options: ["Giảm $4\\%$", "Không đổi", "Tăng $4\\%$", "Giảm $2\\%$"],
    correct_option: 0,
    explanation: "Chiều dài mới bằng $120\\% = 1,2$ chiều dài cũ; chiều rộng mới bằng $80\\% = 0,8$ chiều rộng cũ. Diện tích mới bằng $1,2 \\cdot 0,8 = 0,96 = 96\\%$ diện tích cũ, tức giảm $4\\%$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2025-2026",
    prompt: "Tháng 1 nhà sách bán được $250$ cuốn truyện, tháng 2 bán được $300$ cuốn. Số truyện bán ra tháng 2 tăng bao nhiêu phần trăm so với tháng 1?",
    options: ["$20\\%$", "$16,7\\%$", "$25\\%$", "$50\\%$"],
    correct_option: 0,
    explanation: "Số cuốn tăng thêm là $300 - 250 = 50$ cuốn. Tỉ số phần trăm tăng so với tháng 1 là $\\frac{50}{250} \\cdot 100\\% = 20\\%$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2025-2026",
    prompt: "Một chiếc xe đạp niêm yết $2.500.000$ đồng, đặt mua trực tuyến được giảm $12\\%$ nhưng phải trả thêm $50.000$ đồng phí giao hàng. Tổng số tiền người mua cần trả là:",
    options: ["$2.250.000$ đồng", "$2.200.000$ đồng", "$2.150.000$ đồng", "$2.300.000$ đồng"],
    correct_option: 0,
    explanation: "Giá xe sau giảm: $2.500.000 \\cdot (1 - 0,12) = 2.200.000$ đồng. Cộng $50.000$ đồng phí giao hàng thành $2.250.000$ đồng."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "SGK Toán 7 Cánh Diều",
    year: "2025-2026",
    prompt: "Khảo sát $400$ học sinh khối 7 về cách đi học: $45\\%$ đi xe đạp, $20\\%$ đi bộ, còn lại do phụ huynh đưa đón. Số học sinh được phụ huynh đưa đón là:",
    options: ["$140$ học sinh", "$180$ học sinh", "$120$ học sinh", "$160$ học sinh"],
    correct_option: 0,
    explanation: "Tỉ lệ học sinh được phụ huynh đưa đón là $100\\% - 45\\% - 20\\% = 35\\%$. Số học sinh là $400 \\cdot 35\\% = 140$ học sinh."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2026-2027",
    prompt: "Một hóa đơn ăn uống chưa tính thuế VAT là $800.000$ đồng. Biết thuế VAT là $8\\%$, tổng số tiền gia đình cần thanh toán là:",
    options: ["$864.000$ đồng", "$880.000$ đồng", "$856.000$ đồng", "$736.000$ đồng"],
    correct_option: 0,
    explanation: "Tiền thuế VAT là $800.000 \\cdot 8\\% = 64.000$ đồng. Tổng thanh toán: $800.000 + 64.000 = 864.000$ đồng."
  },
  // Percent Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2026-2027",
    prompt: "Nhân dịp khai giảng, một nhà sách giảm giá $15\\%$ cho tất cả bộ sách giáo khoa. Bạn Minh mua một bộ sách có giá niêm yết $280.000$ đồng. Hỏi bạn Minh phải trả bao nhiêu tiền?",
    correct_answers: ["238000", "238.000"],
    answer_unit: "đồng",
    explanation: "Số tiền bạn Minh phải trả là $280.000 \\cdot (100\\% - 15\\%) = 280.000 \\cdot 0,85 = 238.000$ đồng."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2025-2026",
    prompt: "Một chiếc tai nghe sau khi giảm giá $30\\%$ được bán với giá $490.000$ đồng. Hỏi giá niêm yết ban đầu của chiếc tai nghe là bao nhiêu đồng?",
    correct_answers: ["700000", "700.000"],
    answer_unit: "đồng",
    explanation: "Giá bán sau giảm chiếm $100\\% - 30\\% = 70\\%$ giá gốc. Vậy giá niêm yết là $490.000 : 0,7 = 700.000$ đồng."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "basic",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2025-2026",
    prompt: "Bố gửi tiết kiệm $80.000.000$ đồng vào ngân hàng với lãi suất $5,5\\%$/năm. Hỏi sau $1$ năm bố nhận được bao nhiêu tiền lãi?",
    correct_answers: ["4400000", "4.400.000"],
    answer_unit: "đồng",
    explanation: "Tiền lãi sau $1$ năm là $80.000.000 \\cdot 5,5\\% = 80.000.000 \\cdot 0,055 = 4.400.000$ đồng."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2026-2027",
    prompt: "Một cửa hàng bán chiếc quạt điện với giá $660.000$ đồng, tính ra đã lãi $10\\%$ so với giá nhập. Hỏi giá nhập của chiếc quạt đó là bao nhiêu đồng?",
    correct_answers: ["600000", "600.000"],
    answer_unit: "đồng",
    explanation: "Giá bán bằng $100\\% + 10\\% = 110\\%$ giá nhập. Vậy giá nhập là $660.000 : 1,1 = 600.000$ đồng."
  }
];
