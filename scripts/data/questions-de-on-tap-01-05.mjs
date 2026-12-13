import { DIAGRAMS } from "./diagrams.mjs";

/**
 * Verified Grade 7 Math questions extracted from:
 * - De_on_tap_So_01.docx (Đề ôn tập CK1 2026-2027 - Đề số 01)
 * - De_on_tap_So_02.docx (Đề ôn tập CK1 2026-2027 - Đề số 02)
 * - De_on_tap_So_03.docx (Đề ôn tập CK1 2026-2027 - Đề số 03)
 * - De_on_tap_So_04.docx (Đề ôn tập CK1 2026-2027 - Đề số 04)
 * - De_on_tap_So_05.docx (Đề ôn tập CK1 2026-2027 - Đề số 05)
 */
export const QUESTIONS_DE_ON_TAP_01_05 = [
  // =========================================================================
  // ĐỀ SỐ 01 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Khẳng định nào sau đây đúng?",
    options: [
      "$-\\frac{2}{3} \\in \\mathbb{Q}$",
      "$-5 \\notin \\mathbb{Q}$",
      "$0,25 \\notin \\mathbb{Q}$",
      "$\\frac{1}{2} \\in \\mathbb{Z}$"
    ],
    correct_option: 0,
    explanation: "Mọi phân số dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$ đều thuộc tập số hữu tỉ $\\mathbb{Q}$. Do đó $-\\frac{2}{3} \\in \\mathbb{Q}$ là đúng."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Phân số nào sau đây viết được dưới dạng số thập phân vô hạn tuần hoàn?",
    options: ["$\\frac{5}{12}$", "$\\frac{3}{8}$", "$\\frac{7}{20}$", "$\\frac{9}{25}$"],
    correct_option: 0,
    explanation: "Phân số tối giản $\\frac{5}{12}$ có mẫu $12 = 2^2 \\cdot 3$ chứa ước nguyên tố $3$ khác $2$ và $5$, nên viết được dưới dạng số thập phân vô hạn tuần hoàn: $\\frac{5}{12} = 0,41(6)$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Số nào sau đây là số vô tỉ?",
    options: ["$\\sqrt{5}$", "$\\sqrt{16}$", "$0,(3)$", "$-\\frac{3}{7}$"],
    correct_option: 0,
    explanation: "$\\sqrt{16} = 4$, $0,(3) = \\frac{1}{3}$ và $-\\frac{3}{7}$ đều là số hữu tỉ. Chỉ có $\\sqrt{5} = 2,236067\\dots$ là số thập phân vô hạn không tuần hoàn (số vô tỉ)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Căn bậc hai số học của $81$ là:",
    options: ["$9$", "$-9$", "$9$ và $-9$", "$40,5$"],
    correct_option: 0,
    explanation: "Căn bậc hai số học của số không âm $a$ là số không âm $x$ sao cho $x^2 = a$. Vì $9 > 0$ và $9^2 = 81$ nên $\\sqrt{81} = 9$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Giá trị tuyệt đối của $-3,5$ là:",
    options: ["$3,5$", "$-3,5$", "$0$", "$7$"],
    correct_option: 0,
    explanation: "Giá trị tuyệt đối của một số âm bằng số đối của nó: $|-3,5| = 3,5$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Số đối của $-\\sqrt{2}$ là:",
    options: ["$\\sqrt{2}$", "$-\\sqrt{2}$", "$\\frac{1}{\\sqrt{2}}$", "$2$"],
    correct_option: 0,
    explanation: "Hai số đối nhau có tổng bằng $0$. Vì $(-\\sqrt{2}) + \\sqrt{2} = 0$ nên số đối của $-\\sqrt{2}$ là $\\sqrt{2}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Cho $\\widehat{xOy} = 50^\\circ$. Góc đối đỉnh với góc $xOy$ có số đo là:",
    options: ["$50^\\circ$", "$130^\\circ$", "$40^\\circ$", "$100^\\circ$"],
    correct_option: 0,
    explanation: "Hai góc đối đỉnh thì bằng nhau nên góc đối đỉnh với $\\widehat{xOy}$ cũng có số đo bằng $50^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Tia $Oz$ là tia phân giác của $\\widehat{xOy} = 80^\\circ$. Số đo $\\widehat{xOz}$ là:",
    options: ["$40^\\circ$", "$80^\\circ$", "$160^\\circ$", "$20^\\circ$"],
    correct_option: 0,
    explanation: "Tia phân giác chia góc thành hai góc bằng nhau: $\\widehat{xOz} = \\frac{1}{2}\\widehat{xOy} = \\frac{80^\\circ}{2} = 40^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Cho định lí: \"Hai góc đối đỉnh thì bằng nhau\". Giả thiết của định lí là:",
    options: [
      "Hai góc đối đỉnh.",
      "Hai góc bằng nhau.",
      "Hai góc kề bù.",
      "Hai góc có chung đỉnh."
    ],
    correct_option: 0,
    explanation: "Trong phát biểu \"Nếu hai góc đối đỉnh thì hai góc đó bằng nhau\", giả thiết (phần cho biết) là \"hai góc đối đỉnh\"."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC = \\triangle MNP$. Cạnh tương ứng với cạnh $BC$ là:",
    options: ["$NP$", "$MN$", "$MP$", "$AC$"],
    correct_option: 0,
    explanation: "Theo đúng thứ tự đỉnh tương ứng $A \\leftrightarrow M$, $B \\leftrightarrow N$, $C \\leftrightarrow P$ nên cạnh tương ứng với $BC$ là $NP$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Dữ liệu nào sau đây là dữ liệu định lượng?",
    options: [
      "Chiều cao (cm) của các bạn trong lớp.",
      "Màu sắc yêu thích của các bạn.",
      "Môn thể thao yêu thích.",
      "Nơi sinh của các bạn."
    ],
    correct_option: 0,
    explanation: "Dữ liệu định lượng được biểu diễn bằng số thực đo đạc hoặc đếm được. Chiều cao (cm) là dữ liệu định lượng."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $-\\frac{3}{4};\\ 0,5;\\ -1;\\ \\frac{2}{3}$ theo thứ tự tăng dần ta được:",
    options: [
      "$-1;\\ -\\frac{3}{4};\\ 0,5;\\ \\frac{2}{3}$",
      "$-\\frac{3}{4};\\ -1;\\ 0,5;\\ \\frac{2}{3}$",
      "$-1;\\ -\\frac{3}{4};\\ \\frac{2}{3};\\ 0,5$",
      "$\\frac{2}{3};\\ 0,5;\\ -\\frac{3}{4};\\ -1$"
    ],
    correct_option: 0,
    explanation: "Ta có $-1 < -0,75 < 0 < 0,5 = \\frac{3}{6} < \\frac{4}{6} = \\frac{2}{3}$. Vậy thứ tự tăng dần là $-1;\\ -\\frac{3}{4};\\ 0,5;\\ \\frac{2}{3}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $\\left(\\frac{1}{2}\\right)^2 + \\frac{3}{4} : \\frac{3}{2} - 1$ là:",
    options: ["$-\\frac{1}{4}$", "$\\frac{1}{4}$", "$-\\frac{3}{4}$", "$\\frac{3}{4}$"],
    correct_option: 0,
    explanation: "$\\frac{1}{4} + \\frac{3}{4} \\cdot \\frac{2}{3} - 1 = \\frac{1}{4} + \\frac{1}{2} - 1 = \\frac{3}{4} - 1 = -\\frac{1}{4}$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Số học sinh đạt giải học sinh giỏi Toán cấp huyện của một trường THCS năm 2024 là $60$ học sinh, năm 2025 là $72$ học sinh. Số học sinh đạt giải năm 2025 tăng bao nhiêu phần trăm so với năm 2024?",
    options: ["$20\\%$", "$12\\%$", "$16,7\\%$", "$25\\%$"],
    correct_option: 0,
    explanation: "Số học sinh tăng thêm là $72 - 60 = 12$ học sinh. Tỉ lệ tăng so với năm 2024 là $\\frac{12}{60} \\cdot 100\\% = 20\\%$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Tính một cách hợp lí: $\\frac{5}{7} \\cdot \\frac{3}{11} + \\frac{5}{7} \\cdot \\frac{8}{11} - \\frac{5}{7}$",
    correct_answers: ["0"],
    answer_unit: "",
    explanation: "Đặt $\\frac{5}{7}$ chung: $\\frac{5}{7}\\left(\\frac{3}{11} + \\frac{8}{11}\\right) - \\frac{5}{7} = \\frac{5}{7} \\cdot 1 - \\frac{5}{7} = 0$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{13} \\approx 3,605551\\dots$. Hãy làm tròn $\\sqrt{13}$ với độ chính xác $d = 0,005$:",
    correct_answers: ["3,61", "3.61"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $5 \\ge 5$ nên cộng $1$ vào $0$, được $3,61$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{A} = 80^\\circ$, $\\widehat{B} = 45^\\circ$ (như hình vẽ). Tính số đo góc $C$ (đơn vị: độ):",
    diagram_svg: DIAGRAMS.tri_80_45,
    correct_answers: ["55"],
    answer_unit: "°",
    explanation: "Tổng ba góc trong một tam giác bằng $180^\\circ$: $\\widehat{C} = 180^\\circ - 80^\\circ - 45^\\circ = 55^\\circ$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 01",
    year: "2026-2027",
    prompt: "Một cửa hàng sách giảm giá $15\\%$ cho mọi mặt hàng. Bạn An mua $2$ quyển sách tham khảo giá niêm yết mỗi quyển $85\\,000$ đồng và $1$ hộp bút giá niêm yết $60\\,000$ đồng. Hỏi bạn An phải trả bao nhiêu đồng?",
    correct_answers: ["195500", "195.500"],
    answer_unit: "đồng",
    explanation: "Tổng giá niêm yết là $2 \\cdot 85\\,000 + 60\\,000 = 230\\,000$ đồng. Giảm $15\\%$ nên An phải trả $230\\,000 \\cdot 0,85 = 195\\,500$ đồng."
  },

  // =========================================================================
  // ĐỀ SỐ 02 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Số đối của số hữu tỉ $\\frac{-5}{6}$ là:",
    options: ["$\\frac{5}{6}$", "$\\frac{-5}{6}$", "$\\frac{6}{5}$", "$\\frac{-6}{5}$"],
    correct_option: 0,
    explanation: "Số đối của $-\\frac{5}{6}$ là $\\frac{5}{6}$ vì $-\\frac{5}{6} + \\frac{5}{6} = 0$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Số nào sau đây là số thập phân vô hạn tuần hoàn?",
    options: ["$0,1(6)$", "$0,125$", "$1,5$", "$-2,75$"],
    correct_option: 0,
    explanation: "$0,1(6) = 0,1666\\dots$ có chữ số $6$ lặp lại vô hạn nên là số thập phân vô hạn tuần hoàn."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Trong các số sau, số vô tỉ là:",
    options: ["$\\sqrt{7}$", "$\\sqrt{25}$", "$\\frac{22}{7}$", "$1,(45)$"],
    correct_option: 0,
    explanation: "$\\sqrt{25} = 5$, $\\frac{22}{7}$ và $1,(45)$ là số hữu tỉ. Số $\\sqrt{7}$ không phải căn của số chính phương nên là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Căn bậc hai số học của $49$ là:",
    options: ["$7$", "$-7$", "$7$ và $-7$", "$24,5$"],
    correct_option: 0,
    explanation: "Vì $7 > 0$ và $7^2 = 49$ nên căn bậc hai số học của $49$ là $\\sqrt{49} = 7$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Giá trị tuyệt đối của $-\\frac{2}{5}$ là:",
    options: ["$\\frac{2}{5}$", "$-\\frac{2}{5}$", "$\\frac{5}{2}$", "$0$"],
    correct_option: 0,
    explanation: "$\\left|-\\frac{2}{5}\\right| = \\frac{2}{5}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Trên trục số, điểm biểu diễn số thực nào sau đây nằm bên trái điểm $0$?",
    options: ["$-\\sqrt{3}$", "$\\sqrt{3}$", "$\\pi$", "$0,5$"],
    correct_option: 0,
    explanation: "Các số thực âm được biểu diễn bởi các điểm nằm bên trái điểm $0$ trên trục số. Trong bốn số chỉ có $-\\sqrt{3} < 0$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Hai góc kề bù có tổng số đo bằng:",
    options: ["$180^\\circ$", "$90^\\circ$", "$360^\\circ$", "$120^\\circ$"],
    correct_option: 0,
    explanation: "Hai góc vừa kề nhau vừa bù nhau gọi là hai góc kề bù, có tổng số đo bằng $180^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Tia $Oz$ là tia phân giác của góc $xOy$ nếu:",
    options: [
      "Tia $Oz$ nằm giữa hai tia $Ox, Oy$ và $\\widehat{xOz} = \\widehat{zOy}$.",
      "$\\widehat{xOz} = \\widehat{zOy}$.",
      "Tia $Oz$ nằm giữa hai tia $Ox$ và $Oy$.",
      "$\\widehat{xOz} + \\widehat{zOy} = 180^\\circ$."
    ],
    correct_option: 0,
    explanation: "Tia phân giác của một góc phải thỏa mãn đủ hai điều kiện: nằm giữa hai cạnh của góc và tạo với hai cạnh ấy hai góc bằng nhau."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Cho định lí: \"Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau\". Kết luận của định lí là:",
    options: [
      "Hai góc so le trong bằng nhau.",
      "Một đường thẳng cắt hai đường thẳng song song.",
      "Hai đường thẳng song song.",
      "Hai góc đồng vị bằng nhau."
    ],
    correct_option: 0,
    explanation: "Phần đứng sau từ \"thì\" trong phát biểu định lí là kết luận: \"hai góc so le trong bằng nhau\"."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Biết $\\triangle DEF = \\triangle HIK$ và $\\widehat{E} = 70^\\circ$. Khẳng định nào sau đây đúng?",
    options: [
      "$\\widehat{I} = 70^\\circ$",
      "$\\widehat{H} = 70^\\circ$",
      "$\\widehat{K} = 70^\\circ$",
      "$\\widehat{D} = 70^\\circ$"
    ],
    correct_option: 0,
    explanation: "Vì $\\triangle DEF = \\triangle HIK$ nên đỉnh $E$ tương ứng với đỉnh $I$, do đó $\\widehat{I} = \\widehat{E} = 70^\\circ$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Dữ liệu nào sau đây là dữ liệu định tính?",
    options: [
      "Phương tiện đến trường (xe đạp, đi bộ, xe buýt).",
      "Số anh chị em ruột của mỗi bạn.",
      "Cân nặng (kg) của mỗi bạn.",
      "Số giờ ngủ mỗi ngày của mỗi bạn."
    ],
    correct_option: 0,
    explanation: "Phương tiện đến trường không được biểu diễn bằng số nên là dữ liệu định tính."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $\\frac{2}{3} - \\frac{1}{3} \\cdot \\left(-\\frac{3}{2}\\right)^2$ là:",
    options: ["$-\\frac{1}{12}$", "$\\frac{1}{12}$", "$-\\frac{5}{12}$", "$\\frac{17}{12}$"],
    correct_option: 0,
    explanation: "$\\frac{2}{3} - \\frac{1}{3} \\cdot \\frac{9}{4} = \\frac{2}{3} - \\frac{3}{4} = \\frac{8 - 9}{12} = -\\frac{1}{12}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{21} \\approx 4,582575\\dots$. Làm tròn $\\sqrt{21}$ với độ chính xác $d = 0,05$ ta được:",
    options: ["$4,6$", "$4,58$", "$4,5$", "$4,59$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,05$ ứng với làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $8 \\ge 5$ nên làm tròn thành $4,6$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Khảo sát $200$ học sinh khối 7 về môn thể thao yêu thích: bóng đá chiếm $35\\%$, cầu lông chiếm $25\\%$, bơi lội chiếm $20\\%$. Số học sinh yêu thích môn cầu lông là:",
    options: ["$50$ học sinh", "$70$ học sinh", "$40$ học sinh", "$25$ học sinh"],
    correct_option: 0,
    explanation: "Số học sinh yêu thích cầu lông là $200 \\cdot 25\\% = 50$ (học sinh)."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Cho hình vẽ biết $Ax \\parallel BC$, $\\widehat{xAB} = 50^\\circ$ và $\\widehat{ACB} = 60^\\circ$. Số đo góc $\\widehat{BAC}$ là:",
    diagram_svg: DIAGRAMS.tri_par_ax_bc_50_60,
    options: ["$70^\\circ$", "$50^\\circ$", "$60^\\circ$", "$80^\\circ$"],
    correct_option: 0,
    explanation: "Vì $Ax \\parallel BC$ nên $\\widehat{ABC} = \\widehat{xAB} = 50^\\circ$ (hai góc so le trong). Trong $\\triangle ABC$: $\\widehat{BAC} = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 02",
    year: "2026-2027",
    prompt: "Một người đi xe máy từ $A$ đến $B$ hết $2,5$ giờ với vận tốc trung bình $42\\text{ km/h}$. Lúc về, người đó đi với vận tốc trung bình $35\\text{ km/h}$. Hỏi thời gian về nhiều hơn thời gian đi bao nhiêu phút?",
    correct_answers: ["30"],
    answer_unit: "phút",
    explanation: "Quãng đường $AB = 42 \\cdot 2,5 = 105\\text{ km}$. Thời gian về là $105 : 35 = 3$ giờ. Thời gian về nhiều hơn thời gian đi là $3 - 2,5 = 0,5$ giờ $= 30$ phút."
  },

  // =========================================================================
  // ĐỀ SỐ 03 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Trong các số hữu tỉ $-\\frac{1}{2};\\ 0;\\ \\frac{1}{3};\\ -2$, số lớn nhất là:",
    options: ["$\\frac{1}{3}$", "$0$", "$-\\frac{1}{2}$", "$-2$"],
    correct_option: 0,
    explanation: "Chỉ có $\\frac{1}{3}$ là số hữu tỉ dương (lớn hơn $0$ và mọi số âm), nên $\\frac{1}{3}$ là số lớn nhất."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Số thập phân vô hạn tuần hoàn $0,666\\dots$ được viết gọn là:",
    options: ["$0,(6)$", "$0,6$", "$6,(0)$", "$0,0(6)$"],
    correct_option: 0,
    explanation: "Chu kì lặp lại ngay sau dấu phẩy là chữ số $6$, nên viết gọn là $0,(6)$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Khẳng định nào sau đây đúng về số vô tỉ?",
    options: [
      "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn.",
      "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn tuần hoàn.",
      "Số vô tỉ là số viết được dưới dạng số thập phân hữu hạn.",
      "Mọi số vô tỉ đều là số hữu tỉ."
    ],
    correct_option: 0,
    explanation: "Theo định nghĩa, số vô tỉ là số được viết dưới dạng số thập phân vô hạn không tuần hoàn."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Giá trị của $\\sqrt{0,36}$ là:",
    options: ["$0,6$", "$0,06$", "$0,18$", "$6$"],
    correct_option: 0,
    explanation: "Vì $0,6 > 0$ và $0,6^2 = 0,36$ nên $\\sqrt{0,36} = 0,6$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Trong các số thực $-2;\\ -\\sqrt{5};\\ 0;\\ 1,5$, số nhỏ nhất là:",
    options: ["$-\\sqrt{5}$", "$-2$", "$0$", "$1,5$"],
    correct_option: 0,
    explanation: "Ta có $\\sqrt{5} > \\sqrt{4} = 2$, nên $-\\sqrt{5} < -2 < 0 < 1,5$. Vậy số nhỏ nhất là $-\\sqrt{5}$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Cho $\\widehat{xOy} = 120^\\circ$, tia $Ot$ là tia phân giác của góc $xOy$. Số đo $\\widehat{xOt}$ là:",
    options: ["$60^\\circ$", "$120^\\circ$", "$240^\\circ$", "$30^\\circ$"],
    correct_option: 0,
    explanation: "$\\widehat{xOt} = \\frac{1}{2}\\widehat{xOy} = \\frac{120^\\circ}{2} = 60^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Khi phát biểu định lí dưới dạng \"Nếu … thì …\", phần giả thiết nằm ở đâu?",
    options: [
      "Sau từ \"Nếu\", trước từ \"thì\".",
      "Sau từ \"thì\".",
      "Trước từ \"Nếu\".",
      "Ở cuối câu."
    ],
    correct_option: 0,
    explanation: "Trong phát biểu \"Nếu A thì B\", A (giữa \"Nếu\" và \"thì\") là giả thiết, còn B (sau \"thì\") là kết luận."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC = \\triangle DEF$ và $AB = 5\\text{ cm}$. Khẳng định nào sau đây đúng?",
    options: [
      "$DE = 5\\text{ cm}$",
      "$EF = 5\\text{ cm}$",
      "$DF = 5\\text{ cm}$",
      "$BC = 5\\text{ cm}$"
    ],
    correct_option: 0,
    explanation: "Vì $\\triangle ABC = \\triangle DEF$ nên hai cạnh tương ứng $AB$ và $DE$ bằng nhau: $DE = AB = 5\\text{ cm}$."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $\\frac{1}{2};\\ -0,75;\\ -\\frac{2}{3};\\ \\frac{5}{4}$ theo thứ tự giảm dần ta được:",
    options: [
      "$\\frac{5}{4};\\ \\frac{1}{2};\\ -\\frac{2}{3};\\ -0,75$",
      "$\\frac{5}{4};\\ \\frac{1}{2};\\ -0,75;\\ -\\frac{2}{3}$",
      "$\\frac{1}{2};\\ \\frac{5}{4};\\ -\\frac{2}{3};\\ -0,75$",
      "$-0,75;\\ -\\frac{2}{3};\\ \\frac{1}{2};\\ \\frac{5}{4}$"
    ],
    correct_option: 0,
    explanation: "Ta có $\\frac{5}{4} > \\frac{1}{2} > 0$ và $-\\frac{2}{3} = -\\frac{8}{12} > -\\frac{9}{12} = -0,75$. Vậy thứ tự giảm dần là $\\frac{5}{4};\\ \\frac{1}{2};\\ -\\frac{2}{3};\\ -0,75$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Tính hợp lí: $\\frac{-7}{13} \\cdot \\frac{5}{12} + \\frac{-7}{13} \\cdot \\frac{7}{12} + \\frac{20}{13}$:",
    options: ["$1$", "$-1$", "$\\frac{13}{12}$", "$\\frac{27}{13}$"],
    correct_option: 0,
    explanation: "$\\frac{-7}{13}\\left(\\frac{5}{12} + \\frac{7}{12}\\right) + \\frac{20}{13} = \\frac{-7}{13} + \\frac{20}{13} = \\frac{13}{13} = 1$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức (viết dạng phân số tối giản): $\\left(-\\frac{2}{3}\\right)^3 \\cdot \\frac{9}{4} + \\frac{1}{3}$",
    correct_answers: ["-1/3"],
    answer_unit: "",
    explanation: "$\\left(-\\frac{2}{3}\\right)^3 \\cdot \\frac{9}{4} + \\frac{1}{3} = -\\frac{8}{27} \\cdot \\frac{9}{4} + \\frac{1}{3} = -\\frac{2}{3} + \\frac{1}{3} = -\\frac{1}{3}$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{30} \\approx 5,477225\\dots$. Làm tròn $\\sqrt{30}$ với độ chính xác $d = 0,005$:",
    correct_answers: ["5,48", "5.48"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $7 \\ge 5$ nên làm tròn thành $5,48$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ vuông tại $A$ có $\\widehat{B} = 2\\widehat{C}$. Tính số đo góc $\\widehat{B}$ (đơn vị: độ):",
    correct_answers: ["60"],
    answer_unit: "°",
    explanation: "Trong $\\triangle ABC$ vuông tại $A$: $\\widehat{B} + \\widehat{C} = 90^\\circ \\Rightarrow 2\\widehat{C} + \\widehat{C} = 90^\\circ \\Rightarrow \\widehat{C} = 30^\\circ$, do đó $\\widehat{B} = 60^\\circ$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 03",
    year: "2026-2027",
    prompt: "Một mảnh vườn hình chữ nhật có chiều dài $12,5\\text{ m}$, chiều rộng bằng $\\frac{4}{5}$ chiều dài. Người ta dành $\\frac{1}{4}$ diện tích mảnh vườn để trồng hoa, phần còn lại trồng rau. Tính diện tích phần trồng rau (đơn vị: m²):",
    correct_answers: ["93,75", "93.75", "375/4"],
    answer_unit: "m²",
    explanation: "Chiều rộng là $12,5 \\cdot \\frac{4}{5} = 10\\text{ m}$; diện tích vườn là $12,5 \\cdot 10 = 125\\text{ m}^2$. Diện tích trồng rau là $125 \\cdot \\left(1 - \\frac{1}{4}\\right) = 93,75\\text{ m}^2$."
  },

  // =========================================================================
  // ĐỀ SỐ 04 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Trên trục số, điểm biểu diễn số hữu tỉ $-\\frac{3}{2}$ nằm:",
    options: [
      "Bên trái điểm $0$ và cách điểm $0$ là $1,5$ đơn vị.",
      "Bên phải điểm $0$ và cách điểm $0$ là $1,5$ đơn vị.",
      "Bên trái điểm $0$ và cách điểm $0$ là $3$ đơn vị.",
      "Bên phải điểm $0$ và cách điểm $0$ là $\\frac{2}{3}$ đơn vị."
    ],
    correct_option: 0,
    explanation: "Vì $-\\frac{3}{2} = -1,5 < 0$ nên điểm biểu diễn nằm bên trái điểm $0$ và cách điểm $0$ một khoảng bằng $|-1,5| = 1,5$ đơn vị."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Phân số $\\frac{1}{3}$ viết dưới dạng số thập phân là:",
    options: ["$0,(3)$", "$0,3$", "$0,33$", "$0,(13)$"],
    correct_option: 0,
    explanation: "$1 : 3 = 0,3333\\dots = 0,(3)$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Số nào sau đây là số vô tỉ?",
    options: ["$\\pi$", "$3,14$", "$\\sqrt{9}$", "$\\frac{1}{7}$"],
    correct_option: 0,
    explanation: "Số $\\pi = 3,1415926\\dots$ là số thập phân vô hạn không tuần hoàn nên là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Số nào sau đây có căn bậc hai số học bằng $5$?",
    options: ["$25$", "$\\sqrt{5}$", "$-25$", "$10$"],
    correct_option: 0,
    explanation: "$\\sqrt{25} = 5$, nên số cần tìm là $25$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Giá trị tuyệt đối của một số thực luôn là một số:",
    options: ["Không âm.", "Dương.", "Âm.", "Khác $0$."],
    correct_option: 0,
    explanation: "Với mọi số thực $x$, ta luôn có $|x| \\ge 0$ (tức là số không âm, có thể bằng $0$ khi $x = 0$)."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Khẳng định nào sau đây đúng?",
    options: [
      "$\\sqrt{2} < 1,5$",
      "$\\pi < 3,14$",
      "$-\\sqrt{2} < -1,5$",
      "$\\sqrt{5} > 2,5$"
    ],
    correct_option: 0,
    explanation: "Vì $1,5^2 = 2,25 > 2$ nên $\\sqrt{2} < 1,5$ là đúng (các khẳng định còn lại đều sai vì $\\pi > 3,14$; $-\\sqrt{2} \\approx -1,414 > -1,5$; $\\sqrt{5} < \\sqrt{6,25} = 2,5$)."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Cho hai góc kề bù $xOy$ và $yOz$, biết $\\widehat{xOy} = 65^\\circ$. Số đo $\\widehat{yOz}$ là:",
    options: ["$115^\\circ$", "$65^\\circ$", "$25^\\circ$", "$295^\\circ$"],
    correct_option: 0,
    explanation: "Hai góc kề bù có tổng bằng $180^\\circ$: $\\widehat{yOz} = 180^\\circ - 65^\\circ = 115^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Để vẽ tia phân giác $Ot$ của $\\widehat{xOy} = 70^\\circ$ bằng thước đo góc, ta vẽ tia $Ot$ nằm giữa hai tia $Ox, Oy$ sao cho $\\widehat{xOt}$ bằng:",
    options: ["$35^\\circ$", "$70^\\circ$", "$140^\\circ$", "$110^\\circ$"],
    correct_option: 0,
    explanation: "$\\widehat{xOt} = \\frac{70^\\circ}{2} = 35^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Qua điểm $A$ nằm ngoài đường thẳng $d$, kẻ hai đường thẳng $m$ và $n$ cùng song song với $d$. Khi đó:",
    options: [
      "$m$ và $n$ trùng nhau.",
      "$m$ vuông góc với $n$.",
      "$m$ song song với $n$.",
      "$m$ cắt $n$ tại một điểm khác $A$."
    ],
    correct_option: 0,
    explanation: "Theo Tiên đề Euclid, qua $A$ chỉ có duy nhất một đường thẳng song song với $d$, nên $m$ và $n$ phải trùng nhau."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Cho định lí: \"Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau\". Giả thiết của định lí là:",
    options: [
      "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba.",
      "Hai đường thẳng song song với nhau.",
      "Hai đường thẳng vuông góc với nhau.",
      "Hai đường thẳng cùng song song với một đường thẳng thứ ba."
    ],
    correct_option: 0,
    explanation: "Giả thiết là điều đã cho trước từ \"thì\": \"hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba\"."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Cho $\\triangle MNP = \\triangle EFG$. Góc tương ứng với góc $P$ là:",
    options: ["$\\widehat{G}$", "$\\widehat{E}$", "$\\widehat{F}$", "$\\widehat{M}$"],
    correct_option: 0,
    explanation: "Thứ tự đỉnh tương ứng $M \\leftrightarrow E$, $N \\leftrightarrow F$, $P \\leftrightarrow G$ nên góc tương ứng với $\\widehat{P}$ là $\\widehat{G}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Giá trị của biểu thức $\\left(\\frac{3}{4}\\right)^5 : \\left(\\frac{3}{4}\\right)^3 - \\frac{1}{16}$ là:",
    options: ["$\\frac{1}{2}$", "$\\frac{5}{8}$", "$\\frac{3}{8}$", "$\\frac{1}{4}$"],
    correct_option: 0,
    explanation: "$\\left(\\frac{3}{4}\\right)^{5-3} - \\frac{1}{16} = \\frac{9}{16} - \\frac{1}{16} = \\frac{8}{16} = \\frac{1}{2}$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{50} \\approx 7,071067\\dots$. Làm tròn $\\sqrt{50}$ với độ chính xác $d = 0,05$ ta được:",
    options: ["$7,1$", "$7,07$", "$7,0$", "$7,08$"],
    correct_option: 0,
    explanation: "Độ chính xác $d = 0,05$ ứng với làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $7 \\ge 5$ nên làm tròn lên thành $7,1$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Cho hình vẽ biết $Ax \\parallel BC$, $\\widehat{xAC} = 40^\\circ$ và $\\widehat{ABC} = 75^\\circ$. Số đo góc $\\widehat{BAC}$ là:",
    diagram_svg: DIAGRAMS.tri_par_ax_bc_75_40,
    options: ["$65^\\circ$", "$40^\\circ$", "$75^\\circ$", "$55^\\circ$"],
    correct_option: 0,
    explanation: "Vì $Ax \\parallel BC$ nên $\\widehat{ACB} = \\widehat{xAC} = 40^\\circ$ (so le trong). Trong $\\triangle ABC$: $\\widehat{BAC} = 180^\\circ - 75^\\circ - 40^\\circ = 65^\\circ$."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Tính một cách hợp lí: $\\frac{3}{8} \\cdot 19\\frac{1}{3} - \\frac{3}{8} \\cdot 33\\frac{1}{3}$",
    correct_answers: ["-21/4", "-5,25", "-5.25"],
    answer_unit: "",
    explanation: "Đặt $\\frac{3}{8}$ chung: $\\frac{3}{8}\\left(19\\frac{1}{3} - 33\\frac{1}{3}\\right) = \\frac{3}{8} \\cdot (-14) = -\\frac{21}{4} = -5,25$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Tổng thu nhập mỗi tháng của gia đình bác Hà là $15$ triệu đồng, trong đó Tiết kiệm đang chiếm $15\\%$ và khoản Khác chiếm $15\\%$. Gia đình muốn tiết kiệm được $3$ triệu đồng mỗi tháng bằng cách giảm bớt khoản Khác (các khoản còn lại giữ nguyên). Khi đó khoản Khác còn chiếm bao nhiêu phần trăm?",
    correct_answers: ["10"],
    answer_unit: "%",
    explanation: "Tiết kiệm hiện tại là $15 \\cdot 15\\% = 2,25$ triệu; cần thêm $0,75$ triệu lấy từ khoản Khác ($2,25$ triệu). Khoản Khác còn $2,25 - 0,75 = 1,5$ triệu, chiếm $\\frac{1,5}{15} \\cdot 100\\% = 10\\%$."
  },
  {
    type: "fill",
    topic: "percent",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 04",
    year: "2026-2027",
    prompt: "Bác An gửi tiết kiệm $50$ triệu đồng với lãi suất $6\\%$ một năm. Sau đúng $1$ năm, bác rút cả gốc và lãi, rồi dùng $\\frac{2}{5}$ số tiền đó để mua một chiếc máy tính. Hỏi bác An còn lại bao nhiêu triệu đồng?",
    correct_answers: ["31,8", "31.8", "159/5"],
    answer_unit: "triệu đồng",
    explanation: "Số tiền cả gốc và lãi sau $1$ năm là $50 \\cdot (100\\% + 6\\%) = 53$ triệu đồng. Sau khi dùng $\\frac{2}{5}$ số tiền, bác còn lại $53 \\cdot \\left(1 - \\frac{2}{5}\\right) = 31,8$ triệu đồng."
  },

  // =========================================================================
  // ĐỀ SỐ 05 (2026-2027)
  // =========================================================================
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Tập hợp các số hữu tỉ được kí hiệu là:",
    options: ["$\\mathbb{Q}$", "$\\mathbb{N}$", "$\\mathbb{Z}$", "$\\mathbb{R}$"],
    correct_option: 0,
    explanation: "$\\mathbb{N}$ là số tự nhiên, $\\mathbb{Z}$ là số nguyên, $\\mathbb{Q}$ là số hữu tỉ và $\\mathbb{R}$ là số thực."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Phân số nào sau đây viết được dưới dạng số thập phân hữu hạn?",
    options: ["$\\frac{7}{40}$", "$\\frac{1}{6}$", "$\\frac{2}{9}$", "$\\frac{5}{14}$"],
    correct_option: 0,
    explanation: "Phân số tối giản $\\frac{7}{40}$ có mẫu $40 = 2^3 \\cdot 5$ chỉ gồm ước nguyên tố $2$ và $5$, nên viết được thành số thập phân hữu hạn $\\frac{7}{40} = 0,175$."
  },
  {
    type: "mcq",
    topic: "rounding",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Trong các số $\\sqrt{4};\\ \\sqrt{10};\\ -\\frac{3}{5};\\ 0,(7)$, số vô tỉ là:",
    options: ["$\\sqrt{10}$", "$\\sqrt{4}$", "$-\\frac{3}{5}$", "$0,(7)$"],
    correct_option: 0,
    explanation: "Vì $\\sqrt{4} = 2$, $-\\frac{3}{5}$ và $0,(7)$ là số hữu tỉ nên chỉ có $\\sqrt{10}$ là số vô tỉ."
  },
  {
    type: "mcq",
    topic: "find_x",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Nếu $|x| = 6$ thì giá trị của $x$ là:",
    options: [
      "$x = 6$ hoặc $x = -6$",
      "$x = 6$",
      "$x = -6$",
      "$x = 36$"
    ],
    correct_option: 0,
    explanation: "Có hai số đối nhau đều có giá trị tuyệt đối bằng $6$ là $x = 6$ và $x = -6$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$, biết $\\widehat{xOy} = 70^\\circ$. Số đo $\\widehat{x'Oy'}$ là:",
    options: ["$70^\\circ$", "$110^\\circ$", "$20^\\circ$", "$140^\\circ$"],
    correct_option: 0,
    explanation: "$\\widehat{xOy}$ và $\\widehat{x'Oy'}$ là hai góc đối đỉnh nên $\\widehat{x'Oy'} = \\widehat{xOy} = 70^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Tia $Ot$ là tia phân giác của góc $mOn$ và $\\widehat{mOt} = 45^\\circ$. Số đo $\\widehat{mOn}$ là:",
    options: ["$90^\\circ$", "$45^\\circ$", "$22,5^\\circ$", "$135^\\circ$"],
    correct_option: 0,
    explanation: "Vì $Ot$ là tia phân giác nên $\\widehat{mOn} = 2\\widehat{mOt} = 2 \\cdot 45^\\circ = 90^\\circ$."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Câu nào sau đây là một định lí đúng?",
    options: [
      "Hai góc đối đỉnh thì bằng nhau.",
      "Hai góc bằng nhau thì đối đỉnh.",
      "Hai góc kề nhau thì bù nhau.",
      "Hai góc có chung đỉnh thì đối đỉnh."
    ],
    correct_option: 0,
    explanation: "\"Hai góc đối đỉnh thì bằng nhau\" là định lí đúng; các câu còn lại đều có phản ví dụ nên sai."
  },
  {
    type: "mcq",
    topic: "triangle",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Hai tam giác $ABC$ và $DEF$ có $AB = DE$, $BC = EF$, $AC = DF$. Cách viết nào sau đây đúng?",
    options: [
      "$\\triangle ABC = \\triangle DEF$",
      "$\\triangle ABC = \\triangle EDF$",
      "$\\triangle ABC = \\triangle DFE$",
      "$\\triangle ABC = \\triangle FED$"
    ],
    correct_option: 0,
    explanation: "Các đỉnh tương ứng là $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$, nên $\\triangle ABC = \\triangle DEF$ (c.c.c)."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Dữ liệu \"Xếp loại học lực: Tốt, Khá, Đạt, Chưa đạt\" thuộc loại dữ liệu nào?",
    options: [
      "Dữ liệu định tính.",
      "Dữ liệu định lượng.",
      "Số liệu rời rạc.",
      "Số liệu liên tục."
    ],
    correct_option: 0,
    explanation: "Các mức xếp loại Tốt, Khá, Đạt, Chưa đạt không phải là số nên là dữ liệu định tính (có thể sắp thứ tự)."
  },
  {
    type: "mcq",
    topic: "advanced",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Sắp xếp các số hữu tỉ $\\frac{3}{-5};\\ -0,4;\\ \\frac{1}{5};\\ -\\frac{7}{10}$ theo thứ tự tăng dần ta được:",
    options: [
      "$-\\frac{7}{10};\\ \\frac{3}{-5};\\ -0,4;\\ \\frac{1}{5}$",
      "$-0,4;\\ \\frac{3}{-5};\\ -\\frac{7}{10};\\ \\frac{1}{5}$",
      "$-\\frac{7}{10};\\ -0,4;\\ \\frac{3}{-5};\\ \\frac{1}{5}$",
      "$\\frac{1}{5};\\ -0,4;\\ \\frac{3}{-5};\\ -\\frac{7}{10}$"
    ],
    correct_option: 0,
    explanation: "Đổi sang số thập phân: $-\\frac{7}{10} = -0,7$; $\\frac{3}{-5} = -0,6$; $-0,4$; $\\frac{1}{5} = 0,2$. Vì $-0,7 < -0,6 < -0,4 < 0,2$ nên thứ tự tăng dần là $-\\frac{7}{10};\\ \\frac{3}{-5};\\ -0,4;\\ \\frac{1}{5}$."
  },
  {
    type: "mcq",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Tính hợp lí: $\\left(-\\frac{4}{9}\\right) \\cdot \\frac{13}{17} + \\left(-\\frac{5}{9}\\right) \\cdot \\frac{13}{17} - \\frac{4}{17}$:",
    options: ["$-1$", "$1$", "$-\\frac{9}{17}$", "$\\frac{9}{17}$"],
    correct_option: 0,
    explanation: "Đặt $\\frac{13}{17}$ chung: $\\frac{13}{17}\\left(-\\frac{4}{9} - \\frac{5}{9}\\right) - \\frac{4}{17} = -\\frac{13}{17} - \\frac{4}{17} = -1$."
  },
  {
    type: "mcq",
    topic: "percent",
    difficulty: "basic",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Tháng 12 năm 2025 một cửa hàng bán được $55$ xe đạp điện. Cửa hàng đặt mục tiêu tháng 1 năm 2026 bán nhiều hơn tháng 12 là $20\\%$. Số xe cửa hàng cần bán trong tháng 1 năm 2026 là:",
    options: ["$66$ xe", "$65$ xe", "$75$ xe", "$60$ xe"],
    correct_option: 0,
    explanation: "Số xe cần bán thêm là $55 \\cdot 20\\% = 11$ xe. Tổng số xe tháng 1 cần bán là $55 + 11 = 66$ xe."
  },
  {
    type: "fill",
    topic: "quick_solve",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Tính giá trị biểu thức: $\\frac{1}{2} - \\left[\\frac{3}{4} - \\left(\\frac{1}{2}\\right)^3\\right] \\cdot 2$",
    correct_answers: ["-3/4", "-0,75", "-0.75"],
    answer_unit: "",
    explanation: "$\\frac{1}{2} - \\left(\\frac{3}{4} - \\frac{1}{8}\\right) \\cdot 2 = \\frac{1}{2} - \\frac{5}{8} \\cdot 2 = \\frac{1}{2} - \\frac{5}{4} = -\\frac{3}{4} = -0,75$."
  },
  {
    type: "fill",
    topic: "rounding",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Biết $\\sqrt{2026} \\approx 45,011109\\dots$. Làm tròn $\\sqrt{2026}$ với độ chính xác $d = 0,005$:",
    correct_answers: ["45,01", "45.01"],
    answer_unit: "",
    explanation: "Độ chính xác $d = 0,005$ ứng với làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $1 < 5$ nên giữ nguyên, được $45,01$."
  },
  {
    type: "fill",
    topic: "triangle",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Cho $\\triangle ABC$ có $\\widehat{B} = 50^\\circ$, $\\widehat{C} = 70^\\circ$. Tia phân giác của góc $A$ cắt $BC$ tại $D$ (hình vẽ). Tính số đo góc $\\widehat{ADC}$ (đơn vị: độ):",
    diagram_svg: DIAGRAMS.tri_bisector_50_70,
    correct_answers: ["80"],
    answer_unit: "°",
    explanation: "Ta có $\\widehat{BAC} = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$, suy ra $\\widehat{DAC} = 30^\\circ$. Trong $\\triangle ADC$: $\\widehat{ADC} = 180^\\circ - 30^\\circ - 70^\\circ = 80^\\circ$."
  },
  {
    type: "fill",
    topic: "advanced",
    difficulty: "medium",
    source: "Đề ôn tập CK1 - Đề số 05",
    year: "2026-2027",
    prompt: "Một bể nước dạng hình hộp chữ nhật có chiều dài $2\\text{ m}$, chiều rộng $1,5\\text{ m}$, chiều cao $1,2\\text{ m}$. Lượng nước trong bể đang chiếm $\\frac{3}{4}$ thể tích bể. Mỗi ngày gia đình dùng hết $0,45\\text{ m}^3$ nước. Hỏi lượng nước trong bể đủ dùng trong bao nhiêu ngày?",
    correct_answers: ["6"],
    answer_unit: "ngày",
    explanation: "Thể tích bể là $2 \\cdot 1,5 \\cdot 1,2 = 3,6\\text{ m}^3$. Lượng nước trong bể là $3,6 \\cdot \\frac{3}{4} = 2,7\\text{ m}^3$. Số ngày đủ dùng là $2,7 : 0,45 = 6$ ngày."
  }
];
