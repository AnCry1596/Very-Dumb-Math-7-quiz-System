/**
 * Pure geometric textbook SVG diagrams for Grade 7 Triangle problems.
 * Uses CSS variables from tokens.css so linework adapts seamlessly to the Dose paper surface.
 */

const wrap = (body, width = 260, height = 175) =>
  `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Hình vẽ minh họa tam giác" xmlns="http://www.w3.org/2000/svg" class="geo-svg">${body}</svg>`;

export const DIAGRAMS = {
  // General triangle ABC with angle A=50°, B=65°, find C
  tri_angles_abc: wrap(`
    <polygon points="118,26 42,146 218,146" fill="color-mix(in oklab, var(--p-sat) 26%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 107,43 A 20,20 0 0,0 130,42" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <path d="M 59,146 A 18,18 0 0,0 52,130" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="114" y="18" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="26" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="223" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="108" y="62" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">50°</text>
    <text x="64" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">65°</text>
    <text x="180" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `),

  // Exterior angle at C: ray Cx extends BC to right, angle A=48°, B=62°
  tri_exterior_c: wrap(`
    <polygon points="95,28 38,142 178,142" fill="color-mix(in oklab, var(--p-sat) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="178" y1="142" x2="246" y2="142" stroke="var(--color-ink)" stroke-width="2"/>
    <path d="M 167,127 A 18,18 0 0,1 196,142" fill="color-mix(in oklab, var(--color-accent) 22%, transparent)" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="90" y="20" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="22" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="174" y="160" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="244" y="158" font-size="13" font-style="italic" fill="var(--color-ink)">x</text>
    <text x="86" y="62" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">48°</text>
    <text x="58" y="133" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">62°</text>
    <text x="192" y="122" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">?</text>
  `),

  // Isosceles triangle ABC at A (AB = AC) with tick marks
  tri_isosceles: wrap(`
    <polygon points="130,24 52,148 208,148" fill="color-mix(in oklab, var(--p-thu) 28%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="85" y1="84" x2="97" y2="91" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="175" y1="84" x2="163" y2="91" stroke="var(--color-accent)" stroke-width="2"/>
    <path d="M 121,40 A 18,18 0 0,0 139,40" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="125" y="17" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="36" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="214" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="118" y="60" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">40°</text>
    <text x="68" y="139" font-size="12" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `),

  // Right triangle ABC at A with right angle square
  tri_right_a: wrap(`
    <polygon points="56,30 56,144 214,144" fill="color-mix(in oklab, var(--p-fri) 26%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="56,130 70,130 70,144" fill="none" stroke="var(--color-ink)" stroke-width="1.8"/>
    <path d="M 56,50 A 20,20 0 0,0 72,42" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="40" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="48" y="22" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="220" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="72" y="64" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">37°</text>
    <text x="174" y="136" font-size="12" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `),

  // Centroid G on median AM of triangle ABC
  tri_centroid: wrap(`
    <polygon points="130,22 44,148 216,148" fill="color-mix(in oklab, var(--p-wed) 28%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="130" y1="22" x2="130" y2="148" stroke="var(--color-accent)" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="130" cy="106" r="4" fill="var(--color-accent)"/>
    <line x1="84" y1="143" x2="84" y2="153" stroke="var(--color-ink)" stroke-width="1.6"/>
    <line x1="176" y1="143" x2="176" y2="153" stroke="var(--color-ink)" stroke-width="1.6"/>
    <text x="125" y="15" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="28" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="222" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="124" y="166" font-size="13" font-weight="700" fill="var(--color-ink)">M</text>
    <text x="139" y="110" font-size="13" font-weight="700" fill="var(--color-accent-deep)">G</text>
  `),

  // Two congruent triangles ABC and DEF side-by-side
  tri_congruent: wrap(`
    <polygon points="68,30 22,140 116,140" fill="color-mix(in oklab, var(--p-thu) 28%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="192,30 146,140 240,140" fill="color-mix(in oklab, var(--p-fri) 28%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <text x="64" y="22" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="10" y="150" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="120" y="150" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="188" y="22" font-size="13" font-weight="700" fill="var(--color-ink)">D</text>
    <text x="135" y="150" font-size="13" font-weight="700" fill="var(--color-ink)">E</text>
    <text x="244" y="150" font-size="13" font-weight="700" fill="var(--color-ink)">F</text>
    <text x="125" y="92" font-size="15" font-weight="700" fill="var(--color-accent-deep)">=</text>
  `, 264, 168),

  // Isosceles triangle with exterior angle at base or bisector AD
  tri_bisector_isosceles: wrap(`
    <polygon points="130,22 48,146 212,146" fill="color-mix(in oklab, var(--p-sat) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="130" y1="22" x2="130" y2="146" stroke="var(--color-accent)" stroke-width="2"/>
    <polyline points="130,134 142,134 142,146" fill="none" stroke="var(--color-accent)" stroke-width="1.6"/>
    <line x1="83" y1="81" x2="95" y2="89" stroke="var(--color-ink)" stroke-width="1.8"/>
    <line x1="177" y1="81" x2="165" y2="89" stroke="var(--color-ink)" stroke-width="1.8"/>
    <text x="125" y="15" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="32" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="218" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="125" y="164" font-size="13" font-weight="700" fill="var(--color-accent-deep)">H</text>
  `),

  // Đề 1 Câu 8: Đo khoảng cách qua ao (△OAB = △OCD, CD = 48m)
  pond_ab_cd: wrap(`
    <ellipse cx="130" cy="36" rx="54" ry="18" fill="color-mix(in oklab, var(--p-fri) 48%, transparent)" stroke="var(--color-muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="68" y1="36" x2="192" y2="36" stroke="var(--color-ink)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="68" y1="36" x2="192" y2="148" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="192" y1="36" x2="68" y2="148" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="68" y1="148" x2="192" y2="148" stroke="var(--color-accent)" stroke-width="2.2"/>
    <circle cx="68" cy="36" r="3.5" fill="var(--color-accent)"/>
    <circle cx="192" cy="36" r="3.5" fill="var(--color-accent)"/>
    <circle cx="130" cy="92" r="3" fill="var(--color-ink)"/>
    <text x="124" y="15" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">?</text>
    <text x="122" y="40" font-size="11" fill="var(--color-muted)">ao</text>
    <text x="52" y="40" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="200" y="40" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="139" y="96" font-size="13" font-weight="700" fill="var(--color-ink)">O</text>
    <text x="52" y="154" font-size="13" font-weight="700" fill="var(--color-ink)">D</text>
    <text x="200" y="154" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="112" y="166" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">48 m</text>
  `),

  // Đề 1 Câu 17: △ABC vuông tại A (9, 12, 15), phân giác BD, DE ⊥ BC
  tri_bisector_dec: wrap(`
    <polygon points="56,30 56,144 208,144" fill="color-mix(in oklab, var(--p-thu) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="56,131 69,131 69,144" fill="none" stroke="var(--color-ink)" stroke-width="1.6"/>
    <line x1="56" y1="30" x2="112" y2="144" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="112" y1="144" x2="148" y2="99" stroke="var(--color-accent)" stroke-width="2"/>
    <polyline points="140,109 148,116 156,106" fill="none" stroke="var(--color-accent)" stroke-width="1.5"/>
    <text x="49" y="21" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="41" y="152" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="108" y="160" font-size="13" font-weight="700" fill="var(--color-accent-deep)">D</text>
    <text x="214" y="152" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="154" y="92" font-size="13" font-weight="700" fill="var(--color-accent-deep)">E</text>
    <text x="16" y="92" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">9 cm</text>
    <text x="118" y="172" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">12 cm</text>
    <text x="132" y="64" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">15 cm</text>
  `),

  // Đề 1 Câu 13: Đường thẳng xy cắt mn, pq tại A, B với ∠xAn = 55°, ∠pBy = 125°
  parallel_transversal: wrap(`
    <line x1="22" y1="90" x2="238" y2="90" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="50" y1="152" x2="118" y2="28" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="142" y1="28" x2="210" y2="152" stroke="var(--color-ink)" stroke-width="2"/>
    <path d="M 65,90 A 18,18 0 0,0 75,105" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <path d="M 167,74 A 18,18 0 0,1 194,90" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="12" y="94" font-size="12" font-style="italic" fill="var(--color-ink)">x</text>
    <text x="242" y="94" font-size="12" font-style="italic" fill="var(--color-ink)">y</text>
    <text x="120" y="25" font-size="12" font-style="italic" fill="var(--color-ink)">m</text>
    <text x="40" y="156" font-size="12" font-style="italic" fill="var(--color-ink)">n</text>
    <text x="134" y="25" font-size="12" font-style="italic" fill="var(--color-ink)">p</text>
    <text x="213" y="156" font-size="12" font-style="italic" fill="var(--color-ink)">q</text>
    <text x="72" y="83" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="172" y="106" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="38" y="114" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">55°</text>
    <text x="184" y="66" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">125°</text>
  `),

  // Đề 3 Bài 3: Biểu đồ quạt tròn thể loại sách yêu thích của 160 HS (144°, 90°, 72°, 54°)
  pie_books_160: wrap(`
    <!-- Center (82, 88), R = 62. Angles from -90° clockwise: 144°, 90°, 72°, 54° -->
    <path d="M 82,88 L 82,26 A 62,62 0 0,1 118.4,138.2 Z" fill="var(--p-fri)" stroke="var(--color-surface)" stroke-width="1.6"/>
    <path d="M 82,88 L 118.4,138.2 A 62,62 0 0,1 31.8,124.4 Z" fill="var(--p-mon)" stroke="var(--color-surface)" stroke-width="1.6"/>
    <path d="M 82,88 L 31.8,124.4 A 62,62 0 0,1 31.8,51.6 Z" fill="var(--p-sat)" stroke="var(--color-surface)" stroke-width="1.6"/>
    <path d="M 82,88 L 31.8,51.6 A 62,62 0 0,1 82,26 Z" fill="var(--p-wed)" stroke="var(--color-surface)" stroke-width="1.6"/>
    <text x="102" y="88" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink)">144°</text>
    <text x="64" y="132" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink)">90°</text>
    <text x="34" y="92" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink)">72°</text>
    <text x="52" y="54" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink)">54°</text>
    <rect x="164" y="42" width="10" height="10" rx="2" fill="var(--p-fri)" stroke="var(--color-rule)"/>
    <text x="180" y="51" font-size="11" fill="var(--color-ink)">Truyện tranh</text>
    <rect x="164" y="66" width="10" height="10" rx="2" fill="var(--p-mon)" stroke="var(--color-rule)"/>
    <text x="180" y="75" font-size="11" fill="var(--color-ink)">Khoa học</text>
    <rect x="164" y="90" width="10" height="10" rx="2" fill="var(--p-sat)" stroke="var(--color-rule)"/>
    <text x="180" y="99" font-size="11" fill="var(--color-ink)">Văn học</text>
    <rect x="164" y="114" width="10" height="10" rx="2" fill="var(--p-wed)" stroke="var(--color-rule)"/>
    <text x="180" y="123" font-size="11" fill="var(--color-ink)">Lịch sử</text>
  `, 276, 174),

  // Đề 3 Bài 4: △ABC vuông tại A, M trung điểm BC = 10cm, Cx ∥ AB cắt AM tại D
  tri_median_right: wrap(`
    <polygon points="106,24 44,86 216,86" fill="color-mix(in oklab, var(--p-thu) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="106" y1="24" x2="154" y2="148" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="216" y1="86" x2="154" y2="148" stroke="var(--color-ink)" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="44" y1="86" x2="154" y2="148" stroke="var(--color-muted)" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="130" cy="86" r="3.2" fill="var(--color-accent)"/>
    <text x="102" y="17" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="29" y="90" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="222" y="90" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="122" y="102" font-size="12" font-weight="700" fill="var(--color-accent-deep)">M</text>
    <text x="158" y="156" font-size="13" font-weight="700" fill="var(--color-ink)">D</text>
  `),

  // Đề ôn tập 01 Bài 3: △ABC có ∠A = 80°, ∠B = 45°
  tri_80_45: wrap(`
    <polygon points="116,28 42,146 214,146" fill="color-mix(in oklab, var(--p-sat) 26%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 105,45 A 20,20 0 0,0 130,43" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <path d="M 60,146 A 18,18 0 0,0 53,131" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="112" y="20" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="26" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="220" y="156" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="106" y="64" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">80°</text>
    <text x="64" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">45°</text>
    <text x="180" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `),

  // Đề ôn tập 02 Bài 3: Ax ∥ BC, ∠xAB = 50°, ∠ACB = 60°
  tri_par_ax_bc_50_60: wrap(`
    <line x1="26" y1="34" x2="140" y2="34" stroke="var(--color-accent)" stroke-width="2"/>
    <polygon points="140,34 62,144 218,144" fill="color-mix(in oklab, var(--p-fri) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 118,34 A 22,22 0 0,0 127,52" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="16" y="38" font-size="13" font-style="italic" fill="var(--color-accent-deep)">x</text>
    <text x="142" y="26" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="46" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="224" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="86" y="54" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">50°</text>
    <text x="176" y="136" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">60°</text>
  `),

  // Đề ôn tập 04 Bài 3: Ax ∥ BC (tia Ax hướng phải), ∠xAC = 40°, ∠ABC = 75°
  tri_par_ax_bc_75_40: wrap(`
    <line x1="118" y1="34" x2="236" y2="34" stroke="var(--color-accent)" stroke-width="2"/>
    <polygon points="118,34 46,144 206,144" fill="color-mix(in oklab, var(--p-fri) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 140,34 A 22,22 0 0,1 131,51" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="240" y="38" font-size="13" font-style="italic" fill="var(--color-accent-deep)">x</text>
    <text x="112" y="25" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="30" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="212" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="148" y="54" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">40°</text>
    <text x="64" y="136" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">75°</text>
  `),

  // Đề ôn tập 05 Bài 3: △ABC có ∠B=50°, ∠C=70°, phân giác AD
  tri_bisector_50_70: wrap(`
    <polygon points="122,26 42,146 218,146" fill="color-mix(in oklab, var(--p-thu) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="122" y1="26" x2="146" y2="146" stroke="var(--color-accent)" stroke-width="2"/>
    <text x="118" y="18" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="26" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="224" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="141" y="164" font-size="13" font-weight="700" fill="var(--color-accent-deep)">D</text>
    <text x="60" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">50°</text>
    <text x="180" y="138" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">70°</text>
  `),

  // Đề ôn tập 06 Bài 3: △MNP vuông tại M, ∠N=58°, MH ⊥ NP
  tri_right_alt_58: wrap(`
    <polygon points="94,34 40,144 222,144" fill="color-mix(in oklab, var(--p-sat) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="94" y1="34" x2="94" y2="144" stroke="var(--color-accent)" stroke-width="2"/>
    <polyline points="94,132 106,132 106,144" fill="none" stroke="var(--color-accent)" stroke-width="1.6"/>
    <text x="89" y="25" font-size="14" font-weight="700" fill="var(--color-ink)">M</text>
    <text x="24" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">N</text>
    <text x="228" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">P</text>
    <text x="89" y="162" font-size="13" font-weight="700" fill="var(--color-accent-deep)">H</text>
    <text x="54" y="136" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">58°</text>
  `),

  // Đề ôn tập 07 Bài 3: DE ∥ BC, ∠ADE=65°, ∠BAC=55°
  tri_de_par_bc: wrap(`
    <polygon points="122,26 42,146 216,146" fill="color-mix(in oklab, var(--p-wed) 26%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="82" y1="86" x2="169" y2="86" stroke="var(--color-accent)" stroke-width="2"/>
    <text x="118" y="18" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="26" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="222" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="64" y="88" font-size="13" font-weight="700" fill="var(--color-accent-deep)">D</text>
    <text x="175" y="88" font-size="13" font-weight="700" fill="var(--color-accent-deep)">E</text>
    <text x="114" y="56" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">55°</text>
    <text x="92" y="80" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">65°</text>
  `),

  // Đề ôn tập 09 Bài 3: xy qua A, xy ∥ BC, ∠xAB=48°, ∠yAC=62°
  tri_xy_par_bc: wrap(`
    <line x1="26" y1="34" x2="234" y2="34" stroke="var(--color-accent)" stroke-width="2"/>
    <polygon points="130,34 48,144 212,144" fill="color-mix(in oklab, var(--p-thu) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <text x="14" y="38" font-size="13" font-style="italic" fill="var(--color-accent-deep)">x</text>
    <text x="238" y="38" font-size="13" font-style="italic" fill="var(--color-accent-deep)">y</text>
    <text x="125" y="25" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="32" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="218" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="72" y="52" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">48°</text>
    <text x="164" y="52" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">62°</text>
  `),

  // Đề ôn tập 10 Bài 3: △ABC vuông tại A, ∠C=36°, phân giác BD
  tri_right_bisector_36: wrap(`
    <polygon points="54,30 54,144 216,144" fill="color-mix(in oklab, var(--p-fri) 24%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="54,132 66,132 66,144" fill="none" stroke="var(--color-ink)" stroke-width="1.6"/>
    <line x1="54" y1="30" x2="112" y2="144" stroke="var(--color-accent)" stroke-width="2"/>
    <text x="48" y="22" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="38" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="108" y="162" font-size="13" font-weight="700" fill="var(--color-accent-deep)">D</text>
    <text x="222" y="152" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="174" y="136" font-size="12" font-family="var(--font-outlier)" fill="var(--color-ink-2)">36°</text>
  `),

  // Đề 11 KNTT Câu 10: △ABC, D, E trên BC sao cho AD = AE, ∠B = 48°, ∠AED = 65°
  tri_ade_isosceles_48_65: wrap(`
    <polygon points="122,26 30,146 232,146" fill="color-mix(in oklab, var(--p-sat) 22%, transparent)" stroke="var(--color-ink)" stroke-width="2" stroke-linejoin="round"/>
    <line x1="122" y1="26" x2="94" y2="146" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="122" y1="26" x2="150" y2="146" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="103" y1="84" x2="113" y2="87" stroke="var(--color-accent)" stroke-width="1.8"/>
    <line x1="141" y1="84" x2="131" y2="87" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="118" y="18" font-size="14" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="16" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="236" y="154" font-size="14" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="89" y="164" font-size="13" font-weight="700" fill="var(--color-accent-deep)">D</text>
    <text x="146" y="164" font-size="13" font-weight="700" fill="var(--color-accent-deep)">E</text>
    <text x="46" y="138" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">48°</text>
    <text x="122" y="138" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">65°</text>
  `),

  // Đề 11 KNTT Bài 5: m ⊥ a, m ⊥ b, ∠CDb = 110°, tìm ∠ACD
  angle_cd_par_110: wrap(`
    <line x1="24" y1="42" x2="236" y2="42" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="24" y1="138" x2="236" y2="138" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="68" y1="18" x2="68" y2="162" stroke="var(--color-muted)" stroke-width="1.8"/>
    <polyline points="68,54 80,54 80,42" fill="none" stroke="var(--color-muted)" stroke-width="1.5"/>
    <polyline points="68,126 80,126 80,138" fill="none" stroke="var(--color-muted)" stroke-width="1.5"/>
    <line x1="176" y1="18" x2="128" y2="162" stroke="var(--color-accent)" stroke-width="2"/>
    <path d="M 142,120 A 18,18 0 0,1 154,138" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
    <text x="240" y="46" font-size="12" font-style="italic" fill="var(--color-ink)">a</text>
    <text x="240" y="142" font-size="12" font-style="italic" fill="var(--color-ink)">b</text>
    <text x="54" y="24" font-size="12" font-style="italic" fill="var(--color-muted)">m</text>
    <text x="176" y="34" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="118" y="156" font-size="13" font-weight="700" fill="var(--color-ink)">D</text>
    <text x="158" y="128" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">110°</text>
    <text x="172" y="64" font-size="11" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `),

  // KNTT Đề 05 Bài 4: Ax ∥ By, ∠xAM = 50°, ∠yBM = 30°, tính ∠AMB
  angle_amb_50_30: wrap(`
    <line x1="50" y1="36" x2="226" y2="36" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="50" y1="142" x2="226" y2="142" stroke="var(--color-ink)" stroke-width="2"/>
    <polyline points="50,36 144,92 50,142" fill="none" stroke="var(--color-accent)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 74,36 A 24,24 0 0,1 70,48" fill="none" stroke="var(--color-accent)" stroke-width="1.6"/>
    <path d="M 74,142 A 24,24 0 0,0 70,131" fill="none" stroke="var(--color-accent)" stroke-width="1.6"/>
    <text x="34" y="40" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="230" y="40" font-size="13" font-style="italic" fill="var(--color-ink)">x</text>
    <text x="34" y="146" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="230" y="146" font-size="13" font-style="italic" fill="var(--color-ink)">y</text>
    <text x="152" y="96" font-size="13" font-weight="700" fill="var(--color-accent-deep)">M</text>
    <text x="86" y="54" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">50°</text>
    <text x="86" y="132" font-size="11" font-family="var(--font-outlier)" fill="var(--color-ink-2)">30°</text>
    <text x="116" y="96" font-size="12" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">?</text>
  `),

  // MathX Đề 06 Bài 6: AB ∥ EF, CD ⊥ DE, DE ⊥ EF, ∠BCD = 124°, tính ∠ABC
  angle_abc_124_par: wrap(`
    <line x1="28" y1="36" x2="122" y2="36" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="122" y1="36" x2="178" y2="96" stroke="var(--color-accent)" stroke-width="2"/>
    <line x1="178" y1="96" x2="232" y2="96" stroke="var(--color-ink)" stroke-width="2"/>
    <line x1="232" y1="96" x2="232" y2="148" stroke="var(--color-muted)" stroke-width="2"/>
    <line x1="36" y1="148" x2="232" y2="148" stroke="var(--color-ink)" stroke-width="2"/>
    <polyline points="220,96 220,108 232,108" fill="none" stroke="var(--color-muted)" stroke-width="1.5"/>
    <polyline points="220,148 220,136 232,136" fill="none" stroke="var(--color-muted)" stroke-width="1.5"/>
    <text x="16" y="40" font-size="13" font-weight="700" fill="var(--color-ink)">A</text>
    <text x="124" y="28" font-size="13" font-weight="700" fill="var(--color-ink)">B</text>
    <text x="166" y="114" font-size="13" font-weight="700" fill="var(--color-ink)">C</text>
    <text x="236" y="96" font-size="13" font-weight="700" fill="var(--color-ink)">D</text>
    <text x="236" y="154" font-size="13" font-weight="700" fill="var(--color-ink)">E</text>
    <text x="22" y="154" font-size="13" font-weight="700" fill="var(--color-ink)">F</text>
    <text x="176" y="88" font-size="11" font-family="var(--font-outlier)" fill="var(--color-accent-deep)">124°</text>
    <text x="96" y="54" font-size="11" font-family="var(--font-outlier)" fill="var(--color-muted)">?</text>
  `)
};
