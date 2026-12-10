import { DIAGRAMS } from "./diagrams.mjs";

export const QUESTIONS_PART_2 = [
  // =========================================================================
  // TOPIC 4: ROUNDING (LÀM TRÒN SỐ & ƯỚC LƯỢNG) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "SGK Toán 7 Kết nối tri thức",
    year: "2024-2025",
    prompt: "Làm tròn số $12,3456$ đến hàng phần trăm ta được kết quả là:",
    options: ["$12,35$", "$12,34$", "$12,3$", "$12,346$"],
    correct_option: 0,
    explanation: "Chữ số ở hàng phần trăm là $4$, chữ số ngay sau nó (hàng phần nghìn) là $5 \\ge 5$ nên cộng thêm $1$ vào $4$, thu được $12,35$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2024-2025",
    prompt: "Kết quả làm tròn số $7,8492$ đến hàng phần mười là:",
    options: ["$7,8$", "$7,9$", "$7,85$", "$8$"],
    correct_option: 0,
    explanation: "Chữ số ở hàng phần mười là $8$, chữ số ngay sau nó (hàng phần trăm) là $4 < 5$ nên giữ nguyên $8$, bỏ phần sau, được $7,8$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2025-2026",
    prompt: "Làm tròn số $23,468$ với độ chính xác $d = 0,05$ ta được:",
    options: ["$23,5$", "$23,47$", "$23,4$", "$23,46$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,05$ tương ứng làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $6 \\ge 5$ nên làm tròn thành $23,5$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2025-2026",
    prompt: "Làm tròn số $145.672$ với độ chính xác $d = 50$ ta được:",
    options: ["$145.700$", "$145.670$", "$146.000$", "$145.600$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 50$ ứng với làm tròn đến hàng trăm. Chữ số hàng chục là $7 \\ge 5$ nên cộng $1$ vào hàng trăm và thay hai chữ số cuối bằng $0$, được $145.700$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "SGK Toán 7 Chân trời sáng tạo",
    year: "2025-2026",
    prompt: "Biết $\\pi \\approx 3,1415926\\dots$. Làm tròn số $\\pi$ với độ chính xác $d = 0,005$ ta được:",
    options: ["$3,14$", "$3,142$", "$3,1416$", "$3,1$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $1 < 5$ nên giữ nguyên được $3,14$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2024-2025",
    prompt: "Làm tròn số âm $-8,376$ đến hàng phần trăm ta được:",
    options: ["$-8,38$", "$-8,37$", "$-8,4$", "$-8,3$"],
    correct_option: 0,
    explanation: "Chữ số ngay sau hàng phần trăm là $6 \\ge 5$, do đó làm tròn phần giá trị tuyệt đối $8,376 \\approx 8,38$, gắn lại dấu âm ta được $-8,38$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2025-2026",
    prompt: "Làm tròn số $49.580$ đến hàng nghìn ta được:",
    options: ["$50.000$", "$49.000$", "$49.600$", "$49.500$"],
    correct_option: 0,
    explanation: "Chữ số hàng nghìn là $9$, chữ số hàng trăm là $5 \\ge 5$ nên cộng thêm $1$ vào $49$ thành $50$, thay ba chữ số cuối bằng $0$, được $50.000$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2024-2025",
    prompt: "Biết $\\sqrt{2} \\approx 1,4142135\\dots$. Làm tròn $\\sqrt{2}$ đến chữ số thập phân thứ ba ta được:",
    options: ["$1,414$", "$1,415$", "$1,41$", "$1,4142$"],
    correct_option: 0,
    explanation: "Chữ số thập phân thứ ba là $4$, chữ số thứ tư là $2 < 5$ nên giữ nguyên, thu được $1,414$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2026-2027",
    prompt: "Làm tròn một số với độ chính xác $d = 500$ nghĩa là làm tròn số đó đến hàng nào?",
    options: ["Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng chục nghìn"],
    correct_option: 0,
    explanation: "Hàng làm tròn luôn gấp đôi độ chính xác $d$: $500 \\cdot 2 = 1000$, tức là làm tròn đến hàng nghìn."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "SGK Toán 7 Cánh Diều",
    year: "2025-2026",
    prompt: "Ước lượng kết quả phép nhân $49,8 \\cdot 2,03$ bằng cách làm tròn mỗi thừa số đến hàng đơn vị ta được:",
    options: ["$100$", "$98$", "$102$", "$90$"],
    correct_option: 0,
    explanation: "Làm tròn đến hàng đơn vị: $49,8 \\approx 50$ và $2,03 \\approx 2$. Vậy $49,8 \\cdot 2,03 \\approx 50 \\cdot 2 = 100$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2026-2027",
    prompt: "Dân số một tỉnh là $1.482.650$ người. Làm tròn dân số tỉnh đó với độ chính xác $d = 5.000$ ta được:",
    options: ["$1.480.000$ người", "$1.483.000$ người", "$1.500.000$ người", "$1.482.700$ người"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 5.000$ ứng với làm tròn đến hàng chục nghìn. Chữ số hàng nghìn là $2 < 5$ nên giữ nguyên hàng chục nghìn là $8$, thu được $1.480.000$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2025-2026",
    prompt: "Viết phân số $\\frac{17}{6}$ dưới dạng số thập phân rồi làm tròn đến hàng phần trăm ta được:",
    options: ["$2,83$", "$2,84$", "$2,8$", "$2,833$"],
    correct_option: 0,
    explanation: "Ta có $\\frac{17}{6} = 2,8333\\dots$. Chữ số hàng phần nghìn là $3 < 5$ nên làm tròn đến hàng phần trăm được $2,83$."
  },
  // Rounding Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "rounding",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Làm tròn số $18,6749$ đến hàng phần trăm:",
    correct_answers: ["18,67", "18.67"],
    answer_unit: "",
    explanation: "Chữ số ở hàng phần nghìn là $4 < 5$, nên giữ nguyên chữ số hàng phần trăm là $7$. Kết quả là $18,67$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2026-2027",
    prompt: "Làm tròn số $54,283$ với độ chính xác $d = 0,05$:",
    correct_answers: ["54,3", "54.3"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,05$ ứng với làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $8 \\ge 5$ nên cộng $1$ vào $2$, kết quả là $54,3$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2025-2026",
    prompt: "Làm tròn số $27.460$ với độ chính xác $d = 500$:",
    correct_answers: ["27000", "27.000"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 500$ ứng với làm tròn đến hàng nghìn. Chữ số hàng trăm là $4 < 5$ nên giữ nguyên hàng nghìn và thay ba chữ số sau bằng $0$, được $27.000$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2026-2027",
    prompt: "Tính giá trị phân số $\\frac{23}{7}$ và làm tròn kết quả đến hàng phần trăm:",
    correct_answers: ["3,29", "3.29"],
    answer_unit: "",
    explanation: "Ta có $\\frac{23}{7} = 3,285714\\dots$. Chữ số hàng phần nghìn là $5 \\ge 5$ nên cộng $1$ vào hàng phần trăm $8$, thu được $3,29$."
  },

  // =========================================================================
  // TOPIC 5: TRIANGLE (HÌNH HỌC TAM GIÁC) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "SGK Toán 7 Kết nối tri thức",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{A} = 50^\\circ$ và $\\widehat{B} = 65^\\circ$ (như hình vẽ). Số đo $\\widehat{C}$ bằng:",
    diagram_svg: DIAGRAMS.tri_angles_abc,
    options: ["$65^\\circ$", "$75^\\circ$", "$55^\\circ$", "$115^\\circ$"],
    correct_option: 0,
    explanation: "Tổng ba góc trong một tam giác bằng $180^\\circ$: $\\widehat{C} = 180^\\circ - (50^\\circ + 65^\\circ) = 65^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{A} = 48^\\circ$, $\\widehat{B} = 62^\\circ$. Số đo góc ngoài $\\widehat{ACx}$ tại đỉnh $C$ là:",
    diagram_svg: DIAGRAMS.tri_exterior_c,
    options: ["$110^\\circ$", "$70^\\circ$", "$120^\\circ$", "$100^\\circ$"],
    correct_option: 0,
    explanation: "Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: $\\widehat{ACx} = \\widehat{A} + \\widehat{B} = 48^\\circ + 62^\\circ = 110^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ cân tại $A$ có góc ở đỉnh $\\widehat{A} = 40^\\circ$. Số đo góc ở đáy $\\widehat{B}$ bằng:",
    diagram_svg: DIAGRAMS.tri_isosceles,
    options: ["$70^\\circ$", "$40^\\circ$", "$140^\\circ$", "$80^\\circ$"],
    correct_option: 0,
    explanation: "Vì $\\triangle ABC$ cân tại $A$ nên $\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2024-2025",
    prompt: "Cho $\\triangle ABC$ vuông tại $A$ có $\\widehat{B} = 37^\\circ$. Số đo góc nhọn $\\widehat{C}$ là:",
    diagram_svg: DIAGRAMS.tri_right_a,
    options: ["$53^\\circ$", "$63^\\circ$", "$43^\\circ$", "$143^\\circ$"],
    correct_option: 0,
    explanation: "Trong tam giác vuông, hai góc nhọn phụ nhau: $\\widehat{C} = 90^\\circ - 37^\\circ = 53^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC = \\triangle DEF$ với $AB = 5\\text{ cm}$, $BC = 7\\text{ cm}$, $DF = 6\\text{ cm}$. Chu vi $\\triangle DEF$ là:",
    diagram_svg: DIAGRAMS.tri_congruent,
    options: ["$18\\text{ cm}$", "$17\\text{ cm}$", "$19\\text{ cm}$", "$16\\text{ cm}$"],
    correct_option: 0,
    explanation: "Vì $\\triangle ABC = \\triangle DEF$ nên $DE = AB = 5\\text{ cm}$ và $EF = BC = 7\\text{ cm}$. Chu vi $\\triangle DEF = 5 + 7 + 6 = 18\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2024-2025",
    prompt: "Bộ ba độ dài đoạn thẳng nào sau đây KHÔNG thể là độ dài ba cạnh của một tam giác?",
    options: [
      "$3\\text{ cm};\\ 4\\text{ cm};\\ 7\\text{ cm}$",
      "$3\\text{ cm};\\ 4\\text{ cm};\\ 5\\text{ cm}$",
      "$5\\text{ cm};\\ 6\\text{ cm};\\ 9\\text{ cm}$",
      "$4\\text{ cm};\\ 5\\text{ cm};\\ 8\\text{ cm}$"
    ],
    correct_option: 0,
    explanation: "Theo bất đẳng thức tam giác, tổng độ dài hai cạnh bất kỳ phải lớn hơn độ dài cạnh còn lại. Với bộ $(3; 4; 7)$ ta có $3 + 4 = 7$ (không lớn hơn $7$) nên không tạo thành tam giác."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2025-2026",
    prompt: "Cho $\\triangle MNP$ có $MN = 4\\text{ cm}$, $MP = 5\\text{ cm}$, $NP = 7\\text{ cm}$. Khẳng định nào sau đây đúng?",
    options: [
      "$\\widehat{P} < \\widehat{N} < \\widehat{M}$",
      "$\\widehat{M} < \\widehat{N} < \\widehat{P}$",
      "$\\widehat{N} < \\widehat{P} < \\widehat{M}$",
      "$\\widehat{P} < \\widehat{M} < \\widehat{N}$"
    ],
    correct_option: 0,
    explanation: "Vì $MN < MP < NP$ ($4 < 5 < 7$) và góc đối diện với cạnh lớn hơn thì lớn hơn nên $\\widehat{P} < \\widehat{N} < \\widehat{M}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ có đường trung tuyến $AM = 12\\text{ cm}$ và $G$ là trọng tâm tam giác. Độ dài đoạn thẳng $AG$ là:",
    diagram_svg: DIAGRAMS.tri_centroid,
    options: ["$8\\text{ cm}$", "$4\\text{ cm}$", "$6\\text{ cm}$", "$9\\text{ cm}$"],
    correct_option: 0,
    explanation: "Trọng tâm $G$ cách đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh đó: $AG = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "SGK Toán 7 Chân trời sáng tạo",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ và $\\triangle MNP$ có $AB = MN$ và $AC = MP$. Cần thêm điều kiện nào để $\\triangle ABC = \\triangle MNP$ theo trường hợp cạnh – góc – cạnh (c.g.c)?",
    options: [
      "$\\widehat{A} = \\widehat{M}$",
      "$\\widehat{B} = \\widehat{N}$",
      "$\\widehat{C} = \\widehat{P}$",
      "$BC = NP$"
    ],
    correct_option: 0,
    explanation: "Trường hợp c.g.c đòi hỏi hai góc bằng nhau phải XEN GIỮA hai cặp cạnh tương ứng bằng nhau, tức là $\\widehat{A} = \\widehat{M}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2025-2026",
    prompt: "Trong một tam giác, giao điểm của ba đường trung trực của ba cạnh có tính chất nào sau đây?",
    options: [
      "Cách đều ba đỉnh của tam giác",
      "Cách đều ba cạnh của tam giác",
      "Chia mỗi đường trung tuyến theo tỉ lệ $2 : 1$",
      "Luôn nằm trên một cạnh của tam giác"
    ],
    correct_option: 0,
    explanation: "Mọi điểm trên đường trung trực của một đoạn thẳng đều cách đều hai đầu mút. Do đó giao điểm ba đường trung trực cách đều cả ba đỉnh của tam giác (tâm đường tròn ngoại tiếp)."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ cân tại $A$ có $\\widehat{B} = 60^\\circ$ và $BC = 8\\text{ cm}$. Chu vi $\\triangle ABC$ là:",
    options: ["$24\\text{ cm}$", "$16\\text{ cm}$", "$20\\text{ cm}$", "$32\\text{ cm}$"],
    correct_option: 0,
    explanation: "Tam giác cân có một góc bằng $60^\\circ$ là tam giác đều, suy ra $AB = AC = BC = 8\\text{ cm}$. Chu vi bằng $3 \\cdot 8 = 24\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ cân tại $A$, kẻ đường cao $AH$ ($H \\in BC$). Biết $BC = 10\\text{ cm}$, độ dài đoạn thẳng $BH$ là:",
    diagram_svg: DIAGRAMS.tri_bisector_isosceles,
    options: ["$5\\text{ cm}$", "$10\\text{ cm}$", "$4\\text{ cm}$", "$6\\text{ cm}$"],
    correct_option: 0,
    explanation: "Xét hai tam giác vuông $\\triangle AHB$ và $\\triangle AHC$ có cạnh huyền $AB = AC$ và cạnh góc vuông $AH$ chung nên $\\triangle AHB = \\triangle AHC$, suy ra $HB = HC = \\frac{BC}{2} = 5\\text{ cm}$."
  },
  // Triangle Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "triangle",
    difficulty: "basic",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ cân tại $A$ có góc ở đáy $\\widehat{B} = 55^\\circ$. Tính số đo góc ở đỉnh $\\widehat{A}$ (đơn vị: độ):",
    correct_answers: ["70"],
    answer_unit: "°",
    explanation: "Vì $\\triangle ABC$ cân tại $A$ nên $\\widehat{C} = \\widehat{B} = 55^\\circ$. Do đó $\\widehat{A} = 180^\\circ - 55^\\circ - 55^\\circ = 70^\\circ$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ có trọng tâm $G$ nằm trên đường trung tuyến $AM$. Biết $GM = 4,5\\text{ cm}$, tính độ dài đường trung tuyến $AM$ (đơn vị: cm):",
    diagram_svg: DIAGRAMS.tri_centroid,
    correct_answers: ["13,5", "13.5", "27/2"],
    answer_unit: "cm",
    explanation: "Theo tính chất trọng tâm, $GM = \\frac{1}{3}AM \\Rightarrow AM = 3 \\cdot GM = 3 \\cdot 4,5 = 13,5\\text{ cm}$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\triangle ABC$ có số đo ba góc $\\widehat{A}, \\widehat{B}, \\widehat{C}$ lần lượt tỉ lệ với $2;\\ 3;\\ 4$. Tính số đo góc lớn nhất của tam giác đó (đơn vị: độ):",
    correct_answers: ["80"],
    answer_unit: "°",
    explanation: "Áp dụng dãy tỉ số bằng nhau: $\\frac{\\widehat{A}}{2} = \\frac{\\widehat{B}}{3} = \\frac{\\widehat{C}}{4} = \\frac{\\widehat{A}+\\widehat{B}+\\widehat{C}}{2+3+4} = \\frac{180^\\circ}{9} = 20^\\circ$. Góc lớn nhất là $\\widehat{C} = 4 \\cdot 20^\\circ = 80^\\circ$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ có $AB = 3\\text{ cm}$ và $AC = 8\\text{ cm}$. Biết độ dài cạnh $BC$ là một số nguyên lớn nhất có thể (theo đơn vị cm). Tìm độ dài cạnh $BC$:",
    correct_answers: ["10"],
    answer_unit: "cm",
    explanation: "Theo bất đẳng thức tam giác: $8 - 3 < BC < 8 + 3 \\Rightarrow 5 < BC < 11$. Vì $BC$ nguyên lớn nhất nên $BC = 10\\text{ cm}$."
  },

  // =========================================================================
  // TOPIC 6: ADVANCED (NÂNG CAO — VẬN DỤNG CAO) — 12 MCQ + 4 FILL
  // =========================================================================
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tính tổng dãy phân số $S = \\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\dots + \\frac{1}{99 \\cdot 100}$:",
    options: ["$\\frac{99}{100}$", "$\\frac{100}{101}$", "$\\frac{98}{99}$", "$\\frac{1}{100}$"],
    correct_option: 0,
    explanation: "Tách $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$, các số hạng giữa triệt tiêu hết còn $S = 1 - \\frac{1}{100} = \\frac{99}{100}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2025-2026",
    prompt: "Giá trị nhỏ nhất của biểu thức $A = |2x - 6| + 2026$ là:",
    options: ["$2026$", "$2020$", "$3$", "$2029$"],
    correct_option: 0,
    explanation: "Vì $|2x - 6| \\ge 0$ với mọi $x$ nên $A \\ge 2026$. Dấu '=' xảy ra khi $2x - 6 = 0 \\Leftrightarrow x = 3$. Vậy $\\min A = 2026$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Giảng Võ (Hà Nội)",
    year: "2024-2025",
    prompt: "Giá trị lớn nhất của biểu thức $B = 15 - (3x + 1)^2$ là:",
    options: ["$15$", "$14$", "$16$", "$-15$"],
    correct_option: 0,
    explanation: "Vì $(3x + 1)^2 \\ge 0$ với mọi $x$ nên $-(3x + 1)^2 \\le 0 \\Rightarrow B \\le 15$. Dấu '=' xảy ra khi $x = -\\frac{1}{3}$. Vậy $\\max B = 15$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Archimedes Academy (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho ba số dương $x, y, z$ thỏa mãn $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5}$ và $x^2 - y^2 + 2z^2 = 180$. Giá trị của $z$ là:",
    options: ["$z = 10$", "$z = 5$", "$z = 15$", "$z = 20$"],
    correct_option: 0,
    explanation: "Đặt $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = k > 0 \\Rightarrow x = 2k, y = 3k, z = 5k$. Thay vào: $4k^2 - 9k^2 + 50k^2 = 45k^2 = 180 \\Rightarrow k^2 = 4 \\Rightarrow k = 2$. Vậy $z = 5 \\cdot 2 = 10$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Nguyễn Trường Tộ (Hà Nội)",
    year: "2024-2025",
    prompt: "Có bao nhiêu giá trị nguyên của $x$ để biểu thức $M = \\frac{5}{x - 2}$ nhận giá trị là số nguyên?",
    options: ["$4$", "$2$", "$3$", "$6$"],
    correct_option: 0,
    explanation: "Để $M \\in \\mathbb{Z}$ thì $x - 2 \\in \\text{Ư}(5) = \\{-5;\\ -1;\\ 1;\\ 5\\}$, suy ra $x \\in \\{-3;\\ 1;\\ 3;\\ 7\\}$. Có đúng $4$ giá trị nguyên."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2025-2026",
    prompt: "Tổng tất cả các số nguyên $x$ ($x \\neq -1$) để phân thức $P = \\frac{3x + 5}{x + 1}$ có giá trị nguyên là:",
    options: ["$-4$", "$4$", "$-2$", "$0$"],
    correct_option: 0,
    explanation: "Tách $P = \\frac{3(x + 1) + 2}{x + 1} = 3 + \\frac{2}{x + 1}$. Để $P \\in \\mathbb{Z}$ cần $x + 1 \\in \\{-2;\\ -1;\\ 1;\\ 2\\} \\Rightarrow x \\in \\{-3;\\ -2;\\ 0;\\ 1\\}$. Tổng bằng $-3 + (-2) + 0 + 1 = -4$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Ngô Sĩ Liên (Hà Nội)",
    year: "2026-2027",
    prompt: "Tính tổng $T = \\frac{2}{1 \\cdot 3} + \\frac{2}{3 \\cdot 5} + \\frac{2}{5 \\cdot 7} + \\dots + \\frac{2}{49 \\cdot 51}$:",
    options: ["$\\frac{50}{51}$", "$\\frac{25}{51}$", "$\\frac{49}{51}$", "$\\frac{51}{52}$"],
    correct_option: 0,
    explanation: "Vì $\\frac{2}{n(n+2)} = \\frac{1}{n} - \\frac{1}{n+2}$ nên $T = \\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{49} - \\frac{1}{51}\\right) = 1 - \\frac{1}{51} = \\frac{50}{51}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Lê Quý Đôn (TP.HCM)",
    year: "2025-2026",
    prompt: "Cho $\\frac{a}{b} = \\frac{c}{d} = 3$ (giả thiết các mẫu số đều khác $0$). Giá trị của biểu thức $Q = \\frac{5a - 2c}{5b - 2d}$ là:",
    options: ["$3$", "$9$", "$1$", "$\\frac{5}{2}$"],
    correct_option: 0,
    explanation: "Từ giả thiết có $a = 3b$ và $c = 3d$. Thay vào $Q = \\frac{5(3b) - 2(3d)}{5b - 2d} = \\frac{3(5b - 2d)}{5b - 2d} = 3$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Nguyễn Du (TP.HCM)",
    year: "2025-2026",
    prompt: "Cho $x, y$ thỏa mãn $(x - 3)^2 + |2y + 4| = 0$. Giá trị của biểu thức $K = x^2 + y^3$ là:",
    options: ["$1$", "$17$", "$-1$", "$5$"],
    correct_option: 0,
    explanation: "Vì $(x - 3)^2 \\ge 0$ và $|2y + 4| \\ge 0$, tổng bằng $0$ khi $x - 3 = 0 \\Rightarrow x = 3$ và $2y + 4 = 0 \\Rightarrow y = -2$. Vậy $K = 3^2 + (-2)^3 = 9 - 8 = 1$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Trưng Vương (Hà Nội)",
    year: "2026-2027",
    prompt: "Giá trị của tổng lũy thừa $S = 1 + 2 + 2^2 + 2^3 + \\dots + 2^{10}$ là:",
    options: ["$2047$", "$2048$", "$1023$", "$2046$"],
    correct_option: 0,
    explanation: "Nhân hai vế với $2$: $2S = 2 + 2^2 + \\dots + 2^{11}$. Lấy $2S - S = 2^{11} - 1 = 2048 - 1 = 2047$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Nguyễn Khuyến (Đà Nẵng)",
    year: "2025-2026",
    prompt: "Giá trị lớn nhất của biểu thức $E = \\frac{12}{|x - 5| + 3}$ là:",
    options: ["$4$", "$12$", "$3$", "$6$"],
    correct_option: 0,
    explanation: "Vì $|x - 5| + 3 \\ge 3 > 0$ nên $E = \\frac{12}{|x - 5| + 3} \\le \\frac{12}{3} = 4$. Dấu '=' xảy ra khi $x = 5$. Vậy $\\max E = 4$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Archimedes Academy (Hà Nội)",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ cân tại $A$ có $\\widehat{A} = 36^\\circ$. Tia phân giác góc $\\widehat{B}$ cắt cạnh $AC$ tại $D$. Hỏi trên hình vẽ có tất cả bao nhiêu tam giác cân (kể cả $\\triangle ABC$)?",
    options: ["$3$", "$2$", "$1$", "$4$"],
    correct_option: 0,
    explanation: "Ta có $\\widehat{ABC} = \\widehat{C} = 72^\\circ$. Vì $BD$ là phân giác nên $\\widehat{ABD} = \\widehat{DBC} = 36^\\circ$. Suy ra $\\triangle ABD$ cân tại $D$ ($\\widehat{A} = \\widehat{ABD} = 36^\\circ$) và $\\triangle BCD$ cân tại $B$ ($\\widehat{BDC} = \\widehat{C} = 72^\\circ$). Tổng cộng có $3$ tam giác cân: $\\triangle ABC, \\triangle ABD, \\triangle BCD$."
  },
  // Advanced Fill-in-the-blank (4)
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Chu Văn An (Hà Nội)",
    year: "2026-2027",
    prompt: "Tìm giá trị nhỏ nhất của biểu thức $A = (2x - 5)^2 + |y + 3| + 2027$:",
    correct_answers: ["2027"],
    answer_unit: "",
    explanation: "Vì $(2x - 5)^2 \\ge 0$ và $|y + 3| \\ge 0$ với mọi $x, y$ nên $A \\ge 2027$. Dấu '=' xảy ra khi $x = 2,5$ và $y = -3$. Vậy $\\min A = 2027$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Cầu Giấy (Hà Nội)",
    year: "2025-2026",
    prompt: "Cho $\\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4}$ và $2x + 3y - z = 50$. Tìm giá trị của $z$:",
    correct_answers: ["23"],
    answer_unit: "",
    explanation: "Đặt giá trị chung bằng $k$: $x = 2k + 1$, $y = 3k + 2$, $z = 4k + 3$. Thay vào $2x + 3y - z = 50$ ta có $9k + 5 = 50 \\Rightarrow k = 5$. Suy ra $z = 4 \\cdot 5 + 3 = 23$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Archimedes Academy (Hà Nội)",
    year: "2025-2026",
    prompt: "Tính giá trị tổng $S = \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\frac{1}{4 \\cdot 5} + \\dots + \\frac{1}{19 \\cdot 20}$ (viết dưới dạng phân số tối giản hoặc số thập phân):",
    correct_answers: ["9/20", "0,45", "0.45"],
    answer_unit: "",
    explanation: "Tách mỗi số hạng: $S = \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right) + \\dots + \\left(\\frac{1}{19} - \\frac{1}{20}\\right) = \\frac{1}{2} - \\frac{1}{20} = \\frac{9}{20} = 0,45$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "advanced",
    source: "THCS Trần Đại Nghĩa (TP.HCM)",
    year: "2026-2027",
    prompt: "Tìm giá trị lớn nhất của biểu thức $P = \\frac{20}{(x - 4)^2 + 4} + 3$:",
    correct_answers: ["8"],
    answer_unit: "",
    explanation: "Vì $(x - 4)^2 + 4 \\ge 4 > 0$ nên $\\frac{20}{(x - 4)^2 + 4} \\le \\frac{20}{4} = 5$. Suy ra $P \\le 5 + 3 = 8$, đạt được khi $x = 4$. Vậy $\\max P = 8$."
  }
];
