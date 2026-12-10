export const THEORY_NOTES = [
  {
    topic: "quick_solve",
    sort_order: 1,
    title: "Tính nhanh & Tính hợp lý (Số hữu tỉ, Lũy thừa)",
    summary:
      "Áp dụng tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng, quy tắc dấu ngoặc và các công thức lũy thừa để ghép nhóm thành số tròn chục, tròn trăm, 0 hoặc 1.",
    formulas: [
      {
        label: "Tính chất phân phối",
        formula: "$a \\cdot b + a \\cdot c = a \\cdot (b + c)$",
        note: "Đặt thừa số chung $a$ ra ngoài ngoặc khi thấy cùng một phân số lặp lại."
      },
      {
        label: "Quy tắc dấu ngoặc",
        formula: "$a - (b - c) = a - b + c$",
        note: "Bỏ ngoặc có dấu trừ đằng trước phải đổi dấu tất cả số hạng bên trong."
      },
      {
        label: "Nhân, chia lũy thừa cùng cơ số",
        formula: "$x^m \\cdot x^n = x^{m+n};\\quad x^m : x^n = x^{m-n}\\ (x \\neq 0, m \\ge n)$",
        note: "Nhớ $x^0 = 1$ với mọi $x \\neq 0$ và $x^1 = x$."
      },
      {
        label: "Lũy thừa của lũy thừa và tích",
        formula: "$(x^m)^n = x^{m \\cdot n};\\quad (x \\cdot y)^n = x^n \\cdot y^n;\\quad \\left(\\frac{x}{y}\\right)^n = \\frac{x^n}{y^n}$",
        note: "Đưa về cùng cơ số nhỏ (như $2, 3, 5$) hoặc cùng số mũ để rút gọn nhanh."
      },
      {
        label: "Giá trị tuyệt đối & Căn bậc hai số học",
        formula: "$|-a| = |a| \\ge 0;\\quad \\sqrt{a^2} = |a|$",
        note: "Với $a \\ge 0$, $\\sqrt{a}$ là số không âm sao cho $(\\sqrt{a})^2 = a$."
      }
    ],
    example_problem:
      "Tính hợp lý: $A = \\frac{3}{7} \\cdot \\left(-\\frac{5}{9}\\right) + \\frac{3}{7} \\cdot \\left(-\\frac{4}{9}\\right) + 1\\frac{3}{7}$",
    example_solution:
      "Đặt $\\frac{3}{7}$ làm thừa số chung: $A = \\frac{3}{7} \\cdot \\left(-\\frac{5}{9} - \\frac{4}{9}\\right) + 1 + \\frac{3}{7} = \\frac{3}{7} \\cdot (-1) + 1 + \\frac{3}{7} = \\left(-\\frac{3}{7} + \\frac{3}{7}\\right) + 1 = 1$.",
    tips: "Luôn quan sát mẫu số giống nhau để ghép nhóm trước khi quy đồng. Khi thấy phép chia phân số ở dạng $(a + b) : c$, ta có thể đổi thành $(a + b) \\cdot \\frac{1}{c}$, nhưng KHÔNG được tách $a : (b + c)$ thành $a : b + a : c$!"
  },
  {
    topic: "find_x",
    sort_order: 2,
    title: "Các dạng toán Tìm x (Lớp 7)",
    summary:
      "Kết hợp quy tắc chuyển vế đổi dấu, tính chất tỉ lệ thức, quy tắc lũy thừa cùng cơ số hoặc cùng số mũ, và xét đủ hai trường hợp khi gặp giá trị tuyệt đối hoặc bình phương.",
    formulas: [
      {
        label: "Quy tắc chuyển vế",
        formula: "$x + a = b \\Rightarrow x = b - a$",
        note: "Chuyển một số hạng từ vế này sang vế kia phải đổi dấu số hạng đó."
      },
      {
        label: "Tỉ lệ thức",
        formula: "$\\frac{a}{b} = \\frac{c}{d} \\Rightarrow a \\cdot d = b \\cdot c$",
        note: "Nhân chéo để khử mẫu, sau đó tìm $x$ như bình thường."
      },
      {
        label: "Tìm x chứa giá trị tuyệt đối",
        formula: "$|A(x)| = m\\ (m > 0) \\Rightarrow A(x) = m \\text{ hoặc } A(x) = -m$",
        note: "Nếu $m < 0$ thì không có giá trị $x$ nào thỏa mãn; nếu $m = 0$ thì $A(x) = 0$."
      },
      {
        label: "Tìm x chứa lũy thừa",
        formula: "$A^n = B^n \\Rightarrow \\begin{cases} A = B & (n \\text{ lẻ}) \\\\ A = B \\text{ hoặc } A = -B & (n \\text{ chẵn}) \\end{cases}$",
        note: "Nếu cùng cơ số $a^x = a^k$ (với $a \\neq 0, \\pm 1$) thì suy ra $x = k$."
      },
      {
        label: "Phương trình tích",
        formula: "$A(x) \\cdot B(x) = 0 \\Rightarrow A(x) = 0 \\text{ hoặc } B(x) = 0$",
        note: "Tách từng thừa số bằng $0$ để không bỏ sót nghiệm."
      }
    ],
    example_problem: "Tìm $x$, biết: $\\left|x - \\frac{1}{3}\\right| - \\frac{2}{3} = 1$",
    example_solution:
      "Chuyển vế: $\\left|x - \\frac{1}{3}\\right| = 1 + \\frac{2}{3} = \\frac{5}{3}$.\nTrường hợp 1: $x - \\frac{1}{3} = \\frac{5}{3} \\Rightarrow x = \\frac{6}{3} = 2$.\nTrường hợp 2: $x - \\frac{1}{3} = -\\frac{5}{3} \\Rightarrow x = -\\frac{4}{3}$.\nVậy $x \\in \\left\\{2;\\ -\\frac{4}{3}\\right\\}$.",
    tips: "Lỗi hay gặp nhất là quên trường hợp số âm khi gặp $|x| = m$ hoặc $x^2 = k^2$. Hãy luôn kiểm tra lại bằng cách thay giá trị $x$ vừa tìm được vào đề bài!"
  },
  {
    topic: "percent",
    sort_order: 3,
    title: "Tỉ số phần trăm & Bài toán thực tế",
    summary:
      "Vận dụng tỉ số phần trăm vào bài toán mua bán giảm giá, giảm giá kép (thẻ thành viên), tính lãi suất ngân hàng, tính giá gốc ban đầu và thống kê biểu đồ.",
    formulas: [
      {
        label: "Tỉ số phần trăm của a và b",
        formula: "$\\frac{a}{b} \\cdot 100\\%$",
        note: "Đọc kỹ câu hỏi so sánh phần trăm so với đại lượng nào (đại lượng mốc nằm ở mẫu)."
      },
      {
        label: "Giá sau khi giảm p%",
        formula: "$G_{\\text{mới}} = G_{\\text{gốc}} \\cdot (100\\% - p\\%) = G_{\\text{gốc}} \\cdot \\left(1 - \\frac{p}{100}\\right)$",
        note: "Ví dụ giảm $20\\%$ nghĩa là người mua trả $80\\%$ giá niêm yết."
      },
      {
        label: "Giá sau khi tăng p%",
        formula: "$G_{\\text{mới}} = G_{\\text{gốc}} \\cdot (100\\% + p\\%) = G_{\\text{gốc}} \\cdot \\left(1 + \\frac{p}{100}\\right)$",
        note: "Dùng cho bài toán thuế VAT, lãi bán hàng hoặc tăng dân số/sản lượng."
      },
      {
        label: "Giảm giá 2 lần liên tiếp (p% rồi q%)",
        formula: "$G_{\\text{cuối}} = G_{\\text{gốc}} \\cdot \\left(1 - \\frac{p}{100}\\right) \\cdot \\left(1 - \\frac{q}{100}\\right)$",
        note: "Cẩn thận: giảm $20\\%$ rồi giảm tiếp $10\\%$ trên giá đã giảm KHÔNG bằng giảm $30\\%$!"
      },
      {
        label: "Tìm giá gốc khi biết giá sau giảm",
        formula: "$G_{\\text{gốc}} = \\frac{G_{\\text{sau giảm}}}{1 - \\frac{p}{100}}$",
        note: "Lấy giá đã thanh toán chia cho tỉ lệ phần trăm tương ứng."
      }
    ],
    example_problem:
      "Một đôi giày niêm yết $500.000$ đồng được giảm $20\\%$. Khách có thẻ thành viên được giảm thêm $10\\%$ trên giá đã giảm. Hỏi khách phải trả bao nhiêu tiền?",
    example_solution:
      "Giá sau lần giảm thứ nhất: $500.000 \\cdot (1 - 0,2) = 400.000$ (đồng).\nGiá khách phải trả sau lần giảm thứ hai: $400.000 \\cdot (1 - 0,1) = 360.000$ (đồng).",
    tips: "Với bài toán gửi tiết kiệm kì hạn $1$ năm lãi suất $r\\%$/năm: Tiền lãi $= \\text{Tiền gốc} \\cdot \\frac{r}{100}$, Tổng tiền nhận về $= \\text{Tiền gốc} + \\text{Tiền lãi}$."
  },
  {
    topic: "rounding",
    sort_order: 4,
    title: "Làm tròn số & Ước lượng kết quả",
    summary:
      "Nắm chắc quy tắc làm tròn đến một hàng cho trước và đặc biệt là quy tắc làm tròn số với độ chính xác $d$ trong chương trình Toán 7 GDPT 2018.",
    formulas: [
      {
        label: "Quy tắc làm tròn cơ bản",
        formula: "$\\text{Chữ số đầu tiên bỏ đi} < 5 \\Rightarrow \\text{giữ nguyên};\\quad \\ge 5 \\Rightarrow \\text{cộng thêm } 1$",
        note: "Với phần nguyên, các chữ số bỏ đi phải thay bằng chữ số $0$; với phần thập phân, bỏ hẳn các chữ số sau hàng làm tròn."
      },
      {
        label: "Độ chính xác d = 0,05 (hoặc 0,005; 0,5)",
        formula: "$d = 0,05 \\Rightarrow \\text{làm tròn đến hàng phần mười } (0,1)$",
        note: "Ghi nhớ nhanh: chữ số $5$ ở hàng nào thì làm tròn đến hàng liền trước bên trái nó!"
      },
      {
        label: "Độ chính xác d = 50 (hoặc 500; 5)",
        formula: "$d = 50 \\Rightarrow \\text{làm tròn đến hàng trăm } (100)$",
        note: "Ví dụ $d = 500$ làm tròn đến hàng nghìn; $d = 5$ làm tròn đến hàng chục."
      },
      {
        label: "Bảng đối chiếu hàng làm tròn",
        formula: "$\\dots\\ \\text{nghìn} \\mid \\text{trăm} \\mid \\text{chục} \\mid \\text{đơn vị} , \\text{phần mười} \\mid \\text{phần trăm} \\mid \\text{phần nghìn}$",
        note: "Phân biệt rõ 'hàng chục' (10) với 'hàng phần mười' (0,1); 'hàng trăm' (100) với 'hàng phần trăm' (0,01)."
      },
      {
        label: "Ước lượng kết quả phép tính",
        formula: "Làm tròn các thừa số / số hạng đến hàng cao nhất rồi tính nhẩm",
        note: "Giúp kiểm tra nhanh đáp số có hợp lý hay không."
      }
    ],
    example_problem: "Làm tròn số $a = 15,7482$ với độ chính xác $d = 0,005$.",
    example_solution:
      "Vì độ chính xác $d = 0,005$ (chữ số $5$ ở hàng phần nghìn) nên ta làm tròn đến hàng phần trăm.\nChữ số ngay sau hàng phần trăm là $8 \\ge 5$, nên ta cộng thêm $1$ vào $4$ thành $5$.\nKết quả: $15,75$.",
    tips: "Rất nhiều bạn nhầm độ chính xác $d = 0,05$ là làm tròn đến hàng phần trăm! Hãy nhớ mẹo: độ chính xác $d$ luôn bằng MỘT NỬA của hàng làm tròn ($0,1 : 2 = 0,05$, $100 : 2 = 50$)."
  },
  {
    topic: "triangle",
    sort_order: 5,
    title: "Hình học Tam giác (Góc, Bằng nhau, Các đường đồng quy)",
    summary:
      "Tổng hợp toàn bộ kiến thức tam giác lớp 7: tổng 3 góc, góc ngoài, các trường hợp bằng nhau của tam giác thường và tam giác vuông, tam giác cân/đều, quan hệ cạnh-góc và bốn đường đồng quy.",
    formulas: [
      {
        label: "Tổng ba góc & Góc ngoài của tam giác",
        formula: "$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ;\\quad \\widehat{ACx} = \\widehat{A} + \\widehat{B}$",
        note: "Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó."
      },
      {
        label: "Tam giác cân & Tam giác đều",
        formula: "$\\triangle ABC \\text{ cân tại } A \\Leftrightarrow AB = AC \\Leftrightarrow \\widehat{B} = \\widehat{C} = \\frac{180^\\circ - \\widehat{A}}{2}$",
        note: "Tam giác cân có một góc bằng $60^\\circ$ là tam giác đều (ba góc bằng $60^\\circ$)."
      },
      {
        label: "Các trường hợp bằng nhau của tam giác",
        formula: "$\\text{c.c.c};\\quad \\text{c.g.c (góc xen giữa)};\\quad \\text{g.c.g (cạnh xen giữa)}$",
        note: "Tam giác vuông có thêm: cạnh huyền – góc nhọn và cạnh huyền – cạnh góc vuông."
      },
      {
        label: "Bất đẳng thức tam giác & Quan hệ góc – cạnh",
        formula: "$|b - c| < a < b + c;\\quad AB < AC \\Leftrightarrow \\widehat{C} < \\widehat{B}$",
        note: "Góc đối diện với cạnh lớn hơn là góc lớn hơn."
      },
      {
        label: "Tính chất trọng tâm G (3 đường trung tuyến)",
        formula: "$AG = \\frac{2}{3}AM;\\quad GM = \\frac{1}{3}AM;\\quad AG = 2GM$",
        note: "Ngoài ra: trực tâm (3 đường cao), giao 3 phân giác (cách đều 3 cạnh), giao 3 trung trực (cách đều 3 đỉnh)."
      }
    ],
    example_problem:
      "Cho $\\triangle ABC$ cân tại $A$ có $\\widehat{A} = 50^\\circ$. Tính số đo $\\widehat{B}$ và góc ngoài tại đỉnh $C$.",
    example_solution:
      "Vì $\\triangle ABC$ cân tại $A$ nên $\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ$.\nGóc ngoài tại đỉnh $C$ là $180^\\circ - 65^\\circ = 115^\\circ$ (hoặc $\\widehat{A} + \\widehat{B} = 50^\\circ + 65^\\circ = 115^\\circ$).",
    tips: "Khi viết hai tam giác bằng nhau $\\triangle ABC = \\triangle DEF$, BẮT BUỘC phải viết đúng thứ tự đỉnh tương ứng ($A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$) để suy ra đúng cạnh và góc bằng nhau."
  },
  {
    topic: "advanced",
    sort_order: 6,
    title: "Bí kíp Toán Nâng cao Lớp 7 (Vận dụng cao)",
    summary:
      "Các kỹ thuật giải toán thường xuất hiện ở câu điểm 9–10 trong đề thi học kỳ và khảo sát các trường THCS: dãy tỉ số bằng nhau, tổng phân số sai phân, tìm GTLN/GTNN và tìm số nguyên.",
    formulas: [
      {
        label: "Tính chất dãy tỉ số bằng nhau",
        formula: "$\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a + c - e}{b + d - f} = k$",
        note: "Với biểu thức bậc hai ($x^2 + y^2$), hãy đặt tỉ số bằng $k$ rồi rút $x = bk, y = dk$ thay vào."
      },
      {
        label: "Tổng dãy phân số quy luật (sai phân)",
        formula: "$\\frac{k}{n(n+k)} = \\frac{1}{n} - \\frac{1}{n+k}$",
        note: "Tách mỗi phân số thành hiệu hai phân số để các số hạng ở giữa triệt tiêu nhau."
      },
      {
        label: "Đánh giá GTLN / GTNN",
        formula: "$|A| \\ge 0;\\quad A^2 \\ge 0;\\quad \\sqrt{A} \\ge 0 \\quad \\text{với mọi } x$",
        note: "Nếu $P = c + |A| \\ge c$ thì $\\min P = c$ khi $A = 0$. Nếu $Q = c - A^2 \\le c$ thì $\\max Q = c$ khi $A = 0$."
      },
      {
        label: "Tìm số nguyên x để phân thức nguyên",
        formula: "Tách $\\frac{ax + b}{cx + d} = q + \\frac{r}{cx + d}$ rồi tìm $cx + d \\in \\text{Ư}(r)$",
        note: "Kiểm tra lại điều kiện mẫu khác $0$ và $x \\in \\mathbb{Z}$."
      },
      {
        label: "Lũy thừa tổng hình học",
        formula: "$S = 1 + a + a^2 + \\dots + a^n \\Rightarrow aS - S = a^{n+1} - 1$",
        note: "Nhân hai vế với cơ số $a$ rồi lấy hiệu để khử toàn bộ các số hạng trung gian."
      }
    ],
    example_problem:
      "Tính tổng $S = \\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\dots + \\frac{1}{99 \\cdot 100}$.",
    example_solution:
      "Tách từng phân số: $S = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{99} - \\frac{1}{100}\\right) = 1 - \\frac{1}{100} = \\frac{99}{100}$.",
    tips: "Với câu tìm GTLN/GTNN, sau khi chứng minh $A \\ge m$ (hoặc $A \\le M$), ĐỪNG QUÊN chỉ ra dấu '=' xảy ra khi $x$ bằng bao nhiêu!"
  }
];
