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
  `)
};
