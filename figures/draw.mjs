import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPeriodicLDS } from '../verify.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, 'diagram.svg');

function renderStripPanel(k, x0, y0, title, subtitle, defectCoords) {
  const { p, s, g } = buildPeriodicLDS(k);
  const cellW = Math.min(28, Math.floor(780 / p));
  const cellH = 26;
  const ox = x0 + Math.floor((820 - p * cellW) / 2);
  const oy = y0 + 46;
  const defectSet = new Set(defectCoords.map(([r, c]) => `${r},${c}`));

  let out = `<rect x="${x0}" y="${y0}" width="860" height="${oy - y0 + k * cellH + 22}" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>\n`;
  out += `<text x="${x0 + 18}" y="${y0 + 22}" font-size="13.5" font-weight="700" fill="#0f172a">${title}</text>\n`;
  out += `<text x="${x0 + 18}" y="${y0 + 38}" font-size="11.5" fill="#475569">${subtitle}</text>\n`;

  // Half-period divider
  const midX = ox + s * cellW;
  out += `<line x1="${midX}" y1="${oy - 6}" x2="${midX}" y2="${oy + k * cellH + 6}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>\n`;

  // Edges
  for (let r = 0; r < k; r++) {
    for (let c = 0; c < p; c++) {
      const cx = ox + c * cellW + cellW / 2;
      const cy = oy + r * cellH + cellH / 2;
      if (c + 1 < p) {
        out += `<line x1="${cx}" y1="${cy}" x2="${cx + cellW}" y2="${cy}" stroke="#cbd5e1" stroke-width="1.4"/>\n`;
      }
      if (((r + c) & 1) === 1 && r + 1 < k) {
        out += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + cellH}" stroke="#94a3b8" stroke-width="1.8"/>\n`;
      }
    }
  }

  // Vertices
  for (let r = 0; r < k; r++) {
    for (let c = 0; c < p; c++) {
      const cx = ox + c * cellW + cellW / 2;
      const cy = oy + r * cellH + cellH / 2;
      const inS = g[r][c] === 1;
      const isDef = defectSet.has(`${r},${c}`);
      const fill = isDef ? '#dc2626' : inS ? '#2563eb' : '#f8fafc';
      const stroke = isDef ? '#7f1d1d' : inS ? '#1d4ed8' : '#64748b';
      const rad = inS ? 7.5 : 4.5;
      out += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>\n`;
    }
  }
  return out;
}

const panel1 = renderStripPanel(
  4,
  30,
  68,
  'Case k = 1 (mod 3): H_4 (k = 4, half-period s = k + 4 = 8, period 2s = 16, density = 11/32 = 1/3 + 1/96)',
  'Diagonal seam r + c = T = 3 separates Phase 0 and Phase 1; red nodes mark the two weight-1 boundary defects (0,4), (0,6) per half-period (D_half = 2).',
  [
    [0, 4],
    [0, 6],
    [3, 12],
    [3, 14],
  ]
);

const panel2 = renderStripPanel(
  5,
  30,
  260,
  'Case k = 2 (mod 3): H_5 (k = 5, half-period s = k + 2 = 7, period 2s = 14, density = 12/35 = 1/3 + 1/105)',
  'Diagonal seam r - c = 2 stitches 6x6 zero-defect tile Q(r,c) to its glide image; red nodes mark the sole weight-2 corner defect (4,3) per half-period (D_half = 2).',
  [
    [4, 3],
    [0, 10],
  ]
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 500" width="920" height="500" font-family="system-ui, -apple-system, Segoe UI, sans-serif">
  <rect width="920" height="500" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="460" y="32" text-anchor="middle" font-size="17.5" font-weight="700" fill="#0f172a">
    Glide-Reflection Locating-Dominating Constructions Matching Gomes-Wakabayashi Conjecture 9
  </text>
  <text x="460" y="51" text-anchor="middle" font-size="12" fill="#475569">
    Global Defect Identity: D(S) = 6|S| - 2|V| = sum_{s in S}((1 - u_1(s)) + b(s) + s_adj(s)) + |V_3|  (Blue = regular S-node, Red = boundary defect S-node)
  </text>
  ${panel1}
  ${panel2}
  <text x="460" y="484" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">
    Improves Theorem 8 of arXiv:2608.01574v1 from 1/3 + O(1/k) to sharp 1/3 + 1/(3k(k+4)) and 1/3 + 1/(3k(k+2)) for ALL k &gt;= 1.
  </text>
</svg>
`;

fs.writeFileSync(outPath, svg, 'utf8');
console.log(`Generated ${outPath}`);
