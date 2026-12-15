// Geometric plates for the music and the reading room. Run from the repository root.
const { Resvg } = require('@resvg/resvg-js');
const { execFileSync } = require('node:child_process');
const n = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
function plate(title, paper, ink, drawing) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 600 600"><rect width="600" height="600" fill="${paper}"/><g fill="none" stroke="${ink}">${drawing}</g></svg>`;
  const input = new Resvg(svg).render().asPng();
  for (const [target, width] of [
    ['art/', 1200],
    ['art/thumb/', 550],
  ])
    execFileSync(
      'convert',
      ['png:-', '-resize', String(width), '-quality', '92', 'dist/' + target + title + '.webp'],
      { input },
    );
}
const circ = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="none" fill="${c}"/>`;
const ring = (x, y, w, h, z = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" stroke-width="${z}"/>`;
plate(
  'drizzle',
  '#112d36',
  '#aed0cb',
  n(7, (i) => {
    const [x, y, k] = [
      [116, 220, 6],
      [435, 168, 12],
      [246, 308, 21],
      [62, 398, 11],
      [522, 400, 14],
      [378, 492, 9],
      [259, 115, 4],
    ][i];
    return (
      n(k, (j) => ring(x, y, j * 11 + 3, (j * 11 + 3) * 0.31, 0.72)) +
      `<path d="M${x} ${y - 15}l38 -170" opacity=".68"/>` +
      circ(x, y, 4.4, '#ff8653')
    );
  }),
);
plate(
  'reply',
  '#d6451c',
  '#ffeacc',
  n(
    72,
    (i) =>
      `<g transform="rotate(${i * 1.48 - 53} 300 300)">${ring(210, 300, 151, 189, 0.75)}${ring(390, 300, 151, 189, 0.75)}</g>`,
  ) + circ(300, 300, 27, '#23251f'),
);
plate(
  'prelude',
  '#ead9bc',
  '#293a31',
  n(4, (j) =>
    n(
      16,
      (i) =>
        `<path stroke-width="8" d="M${j * 123 + i * 7 + 61} 513v-${[1, 2, 3, 4, 5, 3, 4, 5][i % 8] * [71, 83, 77, 71][j]}"/>`,
    ),
  ) + circ(112, 124, 43, '#c4381b'),
);
plate(
  'sonnet',
  '#214778',
  '#faf0cc',
  n(
    64,
    (i) => `<path stroke-width="2" d="M-5 ${134 + i * 6}q119 ${-145 + i * 1.65} 300 0t311 0"/>`,
  ) + circ(433, 139, 61, '#ffa85d'),
);
plate(
  'dalloway',
  '#662a43',
  '#fae498',
  n(
    12,
    (i) =>
      `<g transform="rotate(${30 * i} 300 300)">${n(5, (j) => ring(300, 181, 65 - j * 6, 133 - j * 9, 2))}</g>`,
  ) +
    circ(300, 300, 97, '#ef8768') +
    circ(300, 300, 48, '#53273b'),
);
plate(
  'fog',
  '#b4c3bc',
  '#f7f5e9',
  circ(374, 247, 112, '#ece9d8') +
    n(50, (i) => `<path stroke-width="${1 + i * 0.064}" d="M0 ${290 + 4.6 * i}h600"/>`) +
    n(5, (i) => circ(131 + 53 * i, 354 - 10 * i, 3.8, '#344840')),
);
plate(
  'coat',
  '#eee4cd',
  '#aa3825',
  n(18, (i) => `<path stroke-width="5" d="M${55 + i * 28} 0l0 600M0 ${55 + i * 28}h600"/>`) +
    n(8, (i) => `<path stroke-width="4" stroke="#323125" d="M0 ${i * 87}l600 -120"/>`) +
    circ(300, 300, 132, '#a82e24') +
    circ(300, 300, 8, '#fff4d5'),
);
