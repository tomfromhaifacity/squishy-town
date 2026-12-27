// ציורים: כל ציור הוא פונקציה שמציירת בתוך ריבוע ‎-50..50
const TAU = Math.PI * 2, INK = '#5b3420';
const pc = {};
const P = d => pc[d] || (/\.\d{4}/.test(d) ? new Path2D(d) : (pc[d] = new Path2D(d))); // צורות שזזות לא נשמרות
const E = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
// קו מתאר: grp מצייר קודם את הצללית בקו עבה, ואחריה את הצבעים. כך לכל דבר יש קו מתאר נקי, כמו בספר ילדים
let SIL = 0, SW = 3, SC = '#5b3420';
const solid = col => col.length === 7;
const ink = (c, w = 0) => { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = SC; c.lineWidth = w + SW * 2; c.stroke(); };
function grp(c, f, w = 2.4, col = '#5b3420') { if (SIL) return f(); const a = SW, b = SC; SW = w; SC = col; SIL = 1; f(); SIL = 0; f(); SW = a; SC = b; }
const el = (c, x, y, a, b, col, r = 0) => { if (SIL && !solid(col)) return; c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); if (SIL) return ink(c); c.fillStyle = col; c.fill(); };
const rr = (c, x, y, w, h, r, col) => { if (SIL && !solid(col)) return; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (SIL) return ink(c); c.fillStyle = col; c.fill(); };
const pt = (c, d, col) => { if (SIL) { if (!solid(col)) return; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = SC; c.lineWidth = SW * 2; c.stroke(P(d)); return; } c.fillStyle = col; c.fill(P(d)); };
const st = (c, d, col, w) => { if (SIL && !solid(col)) return; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = SIL ? SC : col; c.lineWidth = SIL ? w + SW * 2 : w; c.stroke(P(d)); };
const ln = (c, col, w, ...p) => { if (SIL && !solid(col)) return; c.beginPath(); for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); if (SIL) return ink(c, w); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const mix = (h, k) => { // k<0 כהה, k>0 בהיר
  const key = h + k; if (pc[key]) return pc[key];
  const n = parseInt(h.slice(1), 16), t = k < 0 ? [95, 45, 30] : [255, 255, 255], a = Math.abs(k);
  return pc[key] = '#' + [n >> 16, n >> 8 & 255, n & 255].map((v, i) => Math.round(v + (t[i] - v) * a).toString(16).padStart(2, '0')).join('');
};
const txt = (c, s, x, y, size, col, w = 600) => { if (SIL) return; c.font = `${w} ${size}px Fredoka,"Varela Round",Arial,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };

function puff(c, d, col) {
  if (SIL) return pt(c, d, col);
  const p = P(d); c.fillStyle = col; c.fill(p); c.save(); c.clip(p);
  c.fillStyle = '#7a301c26'; c.beginPath(); c.rect(-80, -80, 160, 160); c.ellipse(-9, -11, 50, 48, 0, 0, TAU); c.fill('evenodd');
  el(c, -20, -20, 11, 6, '#ffffff99', -.6); c.restore();
}
function face(c, x = 0, y = 4, s = 1) {
  if (SIL) return;
  for (const k of [-1, 1]) {
    el(c, x + k * 13 * s, y, 4 * s, 5.2 * s, '#3a2140'); el(c, x + k * 13 * s - 1.4 * s, y - 2 * s, 1.6 * s, 1.8 * s, '#fff');
    el(c, x + k * 21 * s, y + 7 * s, 5 * s, 3.2 * s, '#ff6f9c88');
  }
  c.strokeStyle = '#3a2140'; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.beginPath(); c.arc(x, y + 4 * s, 4.5 * s, .3, Math.PI - .3); c.stroke();
}
const BODY = E(0, 8, 39, 33);

const art = {
  cat(c) { puff(c, 'M-37 0L-35-41L-8-24zM37 0L35-41L8-24z' + BODY, '#ffb765'); pt(c, 'M-30-16L-29-31L-18-22zM30-16L29-31L18-22z', '#ff8fa3'); st(c, 'M0-23v10M-9-21v7M9-21v7', '#e08a35', 4); face(c); st(c, 'M-44 12l10 0M44 12l-10 0', '#b8692a', 2); },
  bunny(c) { puff(c, E(-15, -28, 9, 21) + E(15, -28, 9, 21) + E(0, 14, 36, 30), '#fbe6f0'); el(c, -15, -28, 4, 14, '#ff9dbd'); el(c, 15, -28, 4, 14, '#ff9dbd'); face(c, 0, 10); },
  panda(c) { el(c, -28, -24, 13, 13, '#4b4058'); el(c, 28, -24, 13, 13, '#4b4058'); puff(c, BODY, '#ffffff'); el(c, -14, 3, 10, 12, '#4b4058', .5); el(c, 14, 3, 10, 12, '#4b4058', -.5); for (const k of [-1, 1]) { el(c, k * 13, 3, 4.5, 5, '#fff'); el(c, k * 13, 4, 2.8, 3.4, '#2a1a30'); el(c, k * 25, 15, 5, 3, '#ff6f9c88'); } el(c, 0, 13, 4, 3, '#4b4058'); },
  bear(c) { puff(c, E(-27, -24, 13) + E(27, -24, 13) + BODY, '#c98a5b'); el(c, -27, -24, 7, 7, '#f0c49b'); el(c, 27, -24, 7, 7, '#f0c49b'); el(c, 0, 17, 15, 11, '#f0c49b'); face(c, 0, 5); el(c, 0, 11, 5, 3.6, '#5a3425'); },
  frog(c) { puff(c, E(-20, -22, 14) + E(20, -22, 14) + BODY, '#7ccf5f'); for (const k of [-1, 1]) { el(c, k * 20, -23, 9, 9, '#fff'); el(c, k * 20, -22, 5, 6, '#2a1a30'); el(c, k * 20 - 2, -25, 2, 2, '#fff'); el(c, k * 28, 8, 6, 4, '#ff6f9c88'); } st(c, 'M-15 9q15 14 30 0', '#2f6b2b', 3); },
  chick(c) { st(c, 'M-4-28q-6-14 4-12M2-28q8-14 9-6', '#f0a51d', 5); puff(c, E(0, 6, 37, 36), '#ffdf4f'); face(c, 0, 0); pt(c, 'M-8 7h16l-8 10z', '#ff8b2b'); el(c, -33, 14, 7, 11, '#f5c62c', .5); el(c, 33, 14, 7, 11, '#f5c62c', -.5); },
  pig(c) { puff(c, 'M-34-4L-32-36L-10-24zM34-4L32-36L10-24z' + BODY, '#ff9fba'); face(c, 0, 0); el(c, 0, 12, 13, 9, '#ff7c9f'); el(c, -5, 12, 2.6, 4, '#a93a60'); el(c, 5, 12, 2.6, 4, '#a93a60'); },
  penguin(c) { pt(c, 'M-22 38h18v7h-20zM22 38h-18v7h20z', '#ff9d2e'); puff(c, E(0, 2, 36, 40), '#4a6fb5'); el(c, -11, 2, 17, 19, '#fff'); el(c, 11, 2, 17, 19, '#fff'); el(c, 0, 20, 24, 19, '#fff'); face(c, 0, -1); pt(c, 'M-6 5h12l-6 8z', '#ff9d2e'); },
  octo(c) { puff(c, E(0, -8, 37, 34) + E(-28, 27, 10, 13) + E(-10, 32, 10, 13) + E(10, 32, 10, 13) + E(28, 27, 10, 13), '#b78be0'); face(c, 0, -4); el(c, 22, -27, 5, 4, '#d5b6f2'); },
  unicorn(c) { pt(c, 'M-7-26L0-50L7-26z', '#ffc93c'); puff(c, 'M-34-2L-31-34L-12-22zM34-2L31-34L12-22z' + BODY, '#fff3fb'); el(c, -12, -24, 12, 8, '#ff8fc0', -.4); el(c, 4, -27, 11, 8, '#8fd9f0', .1); el(c, 18, -21, 11, 8, '#c5a1f0', .5); face(c, 0, 6); },
  dino(c) { pt(c, 'M-10-26l8-16l7 14l10-10l4 15l12-3l-2 14z', '#ff9d4a'); puff(c, BODY, '#4fc3a1'); el(c, 0, 20, 22, 15, '#bff0dc'); face(c, 0, 2); },
  whale(c) { st(c, 'M2-28q-2-12-13-13M2-28q3-12 13-12', '#8fdcf5', 5); puff(c, 'M26 12q14-6 10-24q8 6 12 2q2 34-20 36z' + E(-5, 10, 38, 30), '#4fa3e0'); c.save(); c.clip(P(E(-5, 10, 38, 30))); el(c, -5, 38, 34, 16, '#d9f2ff'); c.restore(); face(c, -8, 6); },
  berry(c) { puff(c, 'M0 46C-26 36-42 8-36-12C-30-30-10-28 0-22C10-28 30-30 36-12C42 8 26 36 0 46z', '#ff4f68'); for (const [x, y] of [[-22, -6], [22, -8], [-24, 14], [24, 14], [-10, 28], [11, 29], [0, -9]]) el(c, x, y, 1.8, 3, '#ffe08a'); pt(c, 'M0-20L-24-24L-14-34L-6-30L0-44L7-30L16-34L24-24z', '#58b947'); face(c, 0, 9); },
  avo(c) { puff(c, 'M0-44C16-44 18-22 28-6C44 20 28 45 0 45C-28 45-44 20-28-6C-18-22-16-44 0-44z', '#4f9a45'); pt(c, 'M0-36C11-36 13-18 22-3C35 20 22 38 0 38C-22 38-35 20-22-3C-13-18-11-36 0-36z', '#e3f0a0'); el(c, 0, 22, 14, 14, '#9b5f35'); el(c, -5, 17, 4, 3, '#c98a5b'); face(c, 0, -7, .85); },
  donut(c) { puff(c, E(0, 2, 43, 40), '#e8ab63'); pt(c, 'M-39-2C-40-50 40-50 39-2C40 10 30 6 26 14C20 24 12 12 4 18C-6 26-10 14-18 18C-28 22-30 8-39-2z', '#ff8fb8'); el(c, 0, -8, 10, 8, '#fff0dc'); el(c, 0, -10, 10, 7, '#c4823f'); for (const [x, y, k, r] of [[-26, -14, '#fff', .5], [-14, -28, '#ffe14f', 1], [12, -30, '#7fe0ee', .2], [27, -18, '#fff', 2], [30, -2, '#ffe14f', 1], [-30, 2, '#7fe0ee', 2]]) el(c, x, y, 5, 2, k, r); face(c, 0, 9, .8); },
  ice(c) { pt(c, 'M-24 6L0 49L24 6z', '#e9a95c'); st(c, 'M-15 10L6 38M0 8l12 20M15 10L-6 38M0 8l-12 20', '#c98538', 2); puff(c, E(0, -10, 32, 30) + E(-22, 9, 9, 8) + E(0, 12, 10, 9) + E(22, 9, 9, 8), '#8fe3d0'); el(c, 6, -42, 8, 8, '#ff4f68'); el(c, 4, -45, 2.4, 2, '#fff'); face(c, 0, -7); },
  pizza(c) { puff(c, 'M-40-26Q0-46 40-26L4 46Q0 50-4 46z', '#ffd35c'); pt(c, 'M-43-22Q-46-34-36-36Q0-50 36-36Q46-34 43-22Q40-17 34-20Q0-32-34-20Q-40-17-43-22z', '#d98b45'); el(c, -20, -12, 7, 6, '#e8483f'); el(c, 21, -13, 7, 6, '#e8483f'); el(c, 0, 30, 6, 6, '#e8483f'); face(c, 0, 3, .85); },
  cup(c) { pt(c, 'M-27 8h54l-8 38h-38z', '#5cc4d6'); st(c, 'M-14 12l4 32M0 12v32M14 12l-4 32', '#3a9fb2', 3); puff(c, E(0, 2, 36, 15) + E(0, -13, 27, 15) + E(0, -27, 15, 12), '#ffb3d1'); el(c, 0, -40, 7, 7, '#ff4f68'); face(c, 0, -5, .85); },
  melon(c) { puff(c, 'M-46-14H46C46 18 26 38 0 38C-26 38-46 18-46-14z', '#3fa653'); pt(c, 'M-40-14H40C40 14 22 31 0 31C-22 31-40 14-40-14z', '#e3f7c4'); pt(c, 'M-35-14H35C35 10 20 26 0 26C-20 26-35 10-35-14z', '#ff5f6d'); for (const [x, y] of [[-24, -6], [24, -6], [-13, 17], [13, 17], [0, -8]]) el(c, x, y, 2, 3.4, '#4a2030'); face(c, 0, 3, .85); },
  toast(c) { puff(c, 'M-30 42Q-38 42-37 32L-34-4C-52-12-46-40-22-38H22C46-40 52-12 34-4L37 32Q38 42 30 42z', '#d9904a'); pt(c, 'M-26 36Q-31 36-30 30L-27-8C-42-14-36-33-20-32H20C36-33 42-14 27-8L30 30Q31 36 26 36z', '#ffe2ad'); face(c, 0, 6); },
  cloud(c) { puff(c, E(-24, 10, 20, 19) + E(24, 10, 20, 19) + E(-9, -9, 23, 22) + E(13, -4, 20, 20) + E(0, 17, 30, 14), '#dff2ff'); face(c, 0, 8); },
  star(c) { puff(c, 'M0-43Q5-43 8-36L15-19L34-17Q48-15 38-4L24 9L28 29Q31 43 18 37L0 27L-18 37Q-31 43-28 29L-24 9L-38-4Q-48-15-34-17L-15-19L-8-36Q-5-43 0-43z', '#ffd034'); face(c, 0, 0); },
  heart(c) { puff(c, 'M0 42C-60 6-46-34-20-34C-8-34-2-26 0-20C2-26 8-34 20-34C46-34 60 6 0 42z', '#ff5f8f'); face(c, 0, -3); },
  shroom(c) { puff(c, 'M-20 4h40q8 40-6 40h-28q-14 0-6-40z', '#fff0dc'); puff(c, 'M-45 8C-46-54 46-54 45 8Q0 20-45 8z', '#f04f4a'); el(c, -22, -16, 8, 9, '#fff'); el(c, 14, -25, 9, 7, '#fff'); el(c, 31, -3, 6, 7, '#fff'); face(c, 0, 24, .85); },
  cactus(c) { puff(c, E(0, -6, 22, 34) + E(-28, -8, 9, 14) + E(28, -14, 9, 14) + 'M-30-2h20v12h-14zM30-8h-20v12h14z', '#5cbf6a'); el(c, 5, -40, 9, 7, '#ff7fb0'); el(c, 5, -40, 3, 3, '#ffe14f'); pt(c, 'M-26 18h52l-6 28h-40z', '#e8804a'); rr(c, -29, 14, 58, 10, 4, '#f59a62'); face(c, 0, -8, .75); },
  // אוכל
  juice(c) { pt(c, 'M-22-26h44l-6 70h-32z', '#ffffffcc'); pt(c, 'M-20-12h40l-5 52h-30z', '#ff9d2e'); st(c, 'M4 30L14-46l14-2', '#ff5f8f', 5); el(c, -20, -26, 13, 13, '#ffc04a'); el(c, -20, -26, 9, 9, '#ffe08a'); },
  choco(c) { st(c, 'M24-6q24 0 18 18q-4 12-22 10', '#5cc4d6', 7); pt(c, 'M-32-18h62q0 58-20 60h-24q-18-2-18-60z', '#7fdbe8'); el(c, -1, -18, 31, 9, '#8a4b30'); el(c, -10, -22, 10, 7, '#fff'); el(c, 6, -21, 10, 7, '#ffe3ee'); st(c, 'M-12-36q-6-6 0-12M8-36q-6-6 0-12', '#ffffffaa', 4); },
  crois(c) { puff(c, 'M-46 20C-44-30 44-30 46 20C38 32 28 20 24 12C10 2-10 2-24 12C-28 20-38 32-46 20z', '#e8a04a'); st(c, 'M-26-8l6 20M-9-17l1 21M9-17l-1 21M26-8l-6 20', '#b56f22', 4); },
  cake(c) { pt(c, 'M-40-6L34-24Q42-20 40-6V34H-40z', '#fff0dc'); pt(c, 'M-40-6L34-24Q42-20 40-6z', '#ff9fc0'); rr(c, -40, 8, 80, 9, 0, '#ff6f9c'); rr(c, -40, -7, 80, 7, 3, '#ff9fc0'); el(c, 14, -28, 10, 10, '#ff4f68'); pt(c, 'M14-36l-8-5l8-2l8 2z', '#58b947'); },
  cookie(c) { puff(c, E(0, 0, 38), '#d99a55'); for (const [x, y] of [[-16, -14], [12, -20], [20, 6], [-6, 6], [-20, 18], [8, 24]]) el(c, x, y, 6, 5, '#6b3a26'); },
  salad(c) { for (const [x, y, k] of [[-22, -12, '#7ccf5f'], [0, -18, '#a5dd6a'], [22, -12, '#58b947']]) el(c, x, y, 19, 14, k); el(c, -10, -16, 9, 9, '#ff5f5f'); el(c, 14, -17, 9, 7, '#ffd34a'); pt(c, 'M-44-8h88q-4 46-30 46h-28q-26 0-30-46z', '#fff'); pt(c, 'M-43 2h86l-3 9h-80z', '#5cc4d6'); },
  slice(c) { art.pizza(c); }, 
  salmon(c) { sushiBase(c); pt(c, 'M-38 0Q-36-26 0-26Q36-26 38 0Q0 12-38 0z', '#ff8b5c'); st(c, 'M-20-18l8 18M0-22l6 24M18-19l6 17', '#ffd0b5', 4); },
  tuna(c) { sushiBase(c); pt(c, 'M-38 0Q-36-26 0-26Q36-26 38 0Q0 12-38 0z', '#e8405a'); st(c, 'M-20-18l8 18M0-22l6 24', '#ff9aa8', 3); },
  egg(c) { sushiBase(c); pt(c, 'M-38 0Q-36-24 0-24Q36-24 38 0Q0 12-38 0z', '#ffd84f'); pt(c, 'M-9-25h18v52h-18z', '#2f4a3c'); },
  cuke(c) { roll(c, '#6cc65a', '#d3f2b0'); }, avr(c) { roll(c, '#b8d95a', '#f0f7b8'); }, carrot(c) { roll(c, '#ff9d3c', '#ffd09a'); },
  // תוספות
  olive(c) { el(c, 0, 0, 34, 34, '#4b4058'); el(c, 0, 0, 13, 13, '#ffd35c'); el(c, -14, -16, 8, 5, '#8a7a9a', -.6); },
  mush(c) { pt(c, 'M-10 0h20l4 38h-28z', '#e8d3bd'); pt(c, 'M-40 6C-40-46 40-46 40 6Q0 16-40 6z', '#d3b08d'); },
  tomato(c) { el(c, 0, 0, 38, 38, '#e8483f'); el(c, 0, 0, 31, 31, '#ff7a6b'); for (let i = 0; i < 3; i++) el(c, Math.cos(i * 2.1) * 15, Math.sin(i * 2.1) * 15, 10, 8, '#ffd0a0', i * 2.1); },
  corn(c) { for (const [x, y] of [[-14, -10], [12, -14], [0, 12], [-22, 14], [24, 10]]) { el(c, x, y, 12, 10, '#e8a81d'); el(c, x - 2, y - 2, 9, 7, '#ffe04f'); } },
  basil(c) { pt(c, 'M-36 22C-40-22 0-40 38-30C36 14 0 38-36 22z', '#4fae4a'); st(c, 'M-34 20L26-22', '#8fdb7a', 4); },
  // חפצים וסמלים
  coin(c) { el(c, 2, 4, 40, 40, '#d18f10'); el(c, 0, 0, 40, 40, '#ffcf3f'); el(c, 0, 0, 30, 30, '#ffe58a'); txt(c, '₪', 0, 3, 42, '#b57708', 700); },
  heartI(c) { pt(c, 'M0 40C-60 4-46-36-20-36C-8-36-2-28 0-22C2-28 8-36 20-36C46-36 60 4 0 40z', '#ff4f7f'); el(c, -20, -18, 9, 6, '#ffb0c8', -.6); },
  mapI(c) { pt(c, 'M-42-28L-14-36V28L-42 36z', '#8fdb9a'); pt(c, 'M-14-36L14-28V36L-14 28z', '#c8f0b8'); pt(c, 'M14-28L42-36V28L14 36z', '#8fdb9a'); pt(c, 'M8 12C-14-10-8-34 8-34C24-34 30-10 8 12z', '#ff4f7f'); el(c, 8, -18, 6, 6, '#fff'); },
  gearI(c) { for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); rr(c, -9, -42, 18, 20, 5, '#3fc1ae'); c.restore(); } el(c, 0, 0, 31, 31, '#3fc1ae'); el(c, 0, 0, 13, 13, '#ffffff'); },
  noteI(c) { st(c, 'M-14 24V-30L26-38V16', '#3fc1ae', 8); el(c, -24, 26, 13, 10, '#3fc1ae', -.3); el(c, 16, 18, 13, 10, '#3fc1ae', -.3); },
  earring(c) { st(c, 'M0-14C-12-34 12-40 8-24', '#dd9f12', 6); pt(c, 'M0-14L22 10L0 40L-22 10z', '#ff5fa0'); pt(c, 'M0-14L22 10H-22z', '#ffa8cd'); },
  orange(c) { puff(c, E(0, 4, 34), '#ff9d2e'); pt(c, 'M0-28q14-18 28-10q-10 16-28 10z', '#58b947'); },
  trash(c) { puff(c, 'M-28-22L-10-30L6-22L26-28L32 0L24 30L-4 26L-26 32L-34 4z', '#d8e0ea'); st(c, 'M-14-8l12 10l14-12M-8 16l16-4', '#9aa8bb', 4); },
  key(c) { st(c, E(0, -20, 15), '#dd9f12', 9); st(c, 'M0-4V40M0 38h14M0 24h12', '#dd9f12', 9); },
  box(c) { pt(c, 'M-34-14h68v52h-68z', '#ff9fc0'); pt(c, 'M-40-26h80v16h-80z', '#ff6f9c'); rr(c, -7, -26, 14, 64, 0, '#ffe14f'); st(c, 'M0-28C-30-60-30-20 0-28C30-60 30-20 0-28', '#ffe14f', 6); },
  kitty(c) { pt(c, 'M20 34q30 0 22-34', '#0000'); st(c, 'M22 34q24-2 18-32', '#8f8aa8', 8); puff(c, E(0, 26, 24, 18), '#a7a2be'); puff(c, 'M-25-10L-26-40L-6-28zM25-10L26-40L6-28z' + E(0, -8, 27, 22), '#a7a2be'); face(c, 0, -9, .8); },
  puppy(c) { st(c, 'M22 28q18-4 16-20', '#c98a4b', 8); puff(c, E(0, 26, 24, 18), '#e8b06b'); puff(c, E(0, -8, 27, 24), '#f0c080'); el(c, -26, -6, 8, 18, '#a9683a', .3); el(c, 26, -6, 8, 18, '#a9683a', -.3); face(c, 0, -10, .8); el(c, 0, -3, 5, 4, '#4a2a20'); },
  house(c) { rr(c, -30, -8, 60, 46, 4, '#ffe2ad'); pt(c, 'M-42-6L0-44L42-6z', '#ff6f6f'); rr(c, -9, 8, 18, 30, 6, '#5cc4d6'); },
  game(c) { rr(c, -30, -44, 60, 88, 12, '#2fa7a0'); rr(c, -22, -34, 44, 34, 6, '#274b63'); el(c, -8, -18, 7, 7, '#ffe14f'); el(c, 9, -22, 4, 4, '#ff6f9c'); pt(c, 'M-34 6h68v16h-68z', '#7fe0d4'); ln(c, '#5b3420', 4, -14, 14, -14, 2); el(c, -14, 0, 6, 6, '#ff4f68'); el(c, 8, 13, 5, 4, '#ffe14f'); el(c, 21, 13, 5, 4, '#ff6f9c'); },
  dress(c) { pt(c, 'M-16-40L-6-32H6L16-40L22-14L14-8L36 38H-36L-14-8L-22-14z', '#ff7fb0'); rr(c, -14, -11, 28, 7, 3, '#ffe14f'); },
  tree(c) { rr(c, -7, 6, 14, 38, 5, '#a9683a'); puff(c, E(0, -14, 32, 30), '#5cbf6a'); },
  taxiI(c) { c.save(); c.scale(.5, .5); c.translate(0, 34); drawCar(c, { k: 'taxi', col: '#ffd034', d: 1 }, 0); c.restore(); },
};
for (const k in art) { const f = art[k]; art[k] = c => grp(c, () => f(c), 3.4); }
function sushiBase(c) { puff(c, 'M-34 0h68q8 28-10 28h-48q-18 0-10-28z', '#ffffff'); }
function roll(c, a, b) { el(c, 0, 4, 38, 36, '#2f4a3c'); el(c, 0, 0, 38, 36, '#3f6350'); el(c, 0, 0, 30, 28, '#fff'); el(c, 0, 0, 14, 13, a); el(c, -4, -4, 5, 4, b); }

// סוגי הסקווישי
const SQ = [
  ['cat', 'חתול', 8, 'חיה שאומרת מיאו'], ['bunny', 'ארנב', 9, 'חיה עם אוזניים ארוכות'], ['panda', 'פנדה', 12, 'דוב בשחור ולבן'], ['bear', 'דובי', 8, 'חיה חומה שאוהבת דבש'],
  ['frog', 'צפרדע', 7, 'חיה ירוקה שקופצת'], ['chick', 'אפרוח', 6, 'ציפור קטנה וצהובה'], ['pig', 'חזרזיר', 7, 'חיה ורודה עם אף עגול'], ['penguin', 'פינגווין', 11, 'ציפור שגרה בקרח'],
  ['octo', 'תמנון', 10, 'חיה סגולה עם הרבה זרועות'], ['unicorn', 'חד קרן', 20, 'סוס קסום עם קרן'], ['dino', 'דינוזאור', 14, 'חיה מלפני המון שנים'], ['whale', 'לווייתן', 13, 'חיה כחולה וגדולה שגרה בים'],
  ['berry', 'תות', 5, 'פרי אדום ומתוק'], ['avo', 'אבוקדו', 6, 'פרי ירוק עם גלעין גדול'], ['donut', 'דונאט', 7, 'מאפה עגול עם חור'], ['ice', 'גלידה', 9, 'משהו קר בגביע'],
  ['pizza', 'פיצה', 8, 'משולש עם גבינה'], ['cup', 'קאפקייק', 10, 'עוגה קטנה עם קצפת'], ['melon', 'אבטיח', 7, 'פרי גדול של הקיץ'], ['toast', 'טוסט', 5, 'לחם חם'],
  ['cloud', 'ענן', 9, 'משהו לבן בשמיים'], ['star', 'כוכב', 12, 'משהו צהוב שזורח בלילה'], ['heart', 'לב', 10, 'צורה שאומרת אהבה'], ['shroom', 'פטרייה', 8, 'משהו אדום עם נקודות'], ['cactus', 'קקטוס', 9, 'צמח עם קוצים'],
].map(([id, n, p, r]) => ({ id, n, p, r }));
const sq = id => id.includes('.') ? rareSq(id) : SQ.find(s => s.id === id);

// אנשים
const SKIN = [['#ffe0c7', 'בהיר'], ['#fbcba3', 'אפרסק'], ['#eab083', 'דבש'], ['#c98a5b', 'קרמל'], ['#9c6240', 'חום'], ['#6f432c', 'חום כהה']];
const HCOL = [['#5a3425', 'חום'], ['#2f2433', 'שחור'], ['#e8b04a', 'בלונד'], ['#c65f2c', 'ג׳ינג׳י'], ['#a56a3c', 'חום בהיר'], ['#ff7fb0', 'ורוד'], ['#5cb8e0', 'תכלת'], ['#a77ad6', 'סגול']];
const ECOL = [['#5a3425', 'חום'], ['#3f86c9', 'כחול'], ['#4f9a45', 'ירוק'], ['#8a5fc0', 'סגול']];
const COL = [['#ff6f9c', 'ורוד'], ['#a77ad6', 'סגול'], ['#4fb0e0', 'תכלת'], ['#3fc1ae', 'טורקיז'], ['#ffcb3c', 'צהוב'], ['#ff8b4a', 'כתום'], ['#e8483f', 'אדום'], ['#7ccf5f', 'ירוק'], ['#ffffff', 'לבן'], ['#4b4058', 'שחור']];
const HAIR = [['long', 'ארוך'], ['pony', 'קוקו'], ['pig', 'שני קוקו'], ['bun', 'פקעת'], ['curly', 'תלתלים'], ['bob', 'קארה'], ['short', 'קצר']];
const OUT = [['dress', 'שמלה'], ['pants', 'מכנסיים'], ['skirt', 'חצאית'], ['over', 'סרבל'], ['star', 'חולצת כוכב']];
const ACC = [['none', 'בלי', 0], ['bow', 'פפיון', 0], ['glass', 'משקפיים', 0], ['cap', 'כובע', 0], ['flower', 'פרח', 0], ['hat', 'כובע טיולים', 0], ['bag', 'תיק גב', 0], ['ears', 'אוזני חתול', 25], ['sun', 'משקפי לב', 20], ['crown', 'כתר', 50], ['wings', 'כנפיים', 60]];

function drawPerson(c, p, o = {}) {
  const t = o.t || 0, mv = o.moving ? 1 : 0, up = o.up, dx = o.dx || 0, sw = Math.sin(t * 11) * mv, bob = Math.abs(Math.cos(t * 11)) * 3 * mv + (mv ? 0 : Math.sin((o.idle || 0) * 2.4) * .8);
  const sk = p.skin, hc = p.hair, hd = mix(hc, -.2), oc = p.c1, od = mix(oc, -.16), ride = o.ride, f = dx < 0 ? -1 : 1;
  c.save();
  if (o.sh !== 0) el(c, 0, 0, ride ? 46 : 27, 8, '#5b342033');
  if (ride) { c.save(); c.scale(f, 1); grp(c, () => drawRide(c, ride, t, mv)); c.restore(); c.translate(ride === 'bike' ? -6 * f : -8 * f, ride === 'bike' ? -24 : -13); }
  c.translate(0, -bob);
  const H = p.h, fx = up ? 0 : dx * 7, wide = p.wide ? 1.15 : 1;
  if (p.acc === 'wings' && !up) grp(c, () => wings(c, t + (o.idle || 0)));
  // שיער מאחור
  if (!up) grp(c, () => backHair(c, H, hc, hd, sw));
  if (p.acc === 'bag' && !up) grp(c, () => { rr(c, -28, -72, 56, 42, 14, '#a9683a'); });
  // רגליים
  const pan = p.out === 'pants' || p.out === 'over' || p.out === 'star', leg = pan ? p.c2 : sk;
  for (const k of [-1, 1]) {
    let fxx = k * 9, fy = -4 + bob;
    if (ride === 'bike') { fxx = f * 8 + Math.cos(t * 9 + k * 1.57) * 8; fy = 2 + Math.sin(t * 9 + k * 1.57) * 7; }
    else if (!ride) { fxx += sw * k * (Math.abs(dx) > .3 ? 11 : 2); fy -= Math.max(0, sw * k) * 7; }
    grp(c, () => { ln(c, sk, 12, k * 8, -34, fxx, fy - 4); if (pan) ln(c, leg, 14, k * 8, -34, k * 8 + (fxx - k * 8) * .45, -34 + (fy + 30) * .45); el(c, fxx + dx * 3, fy, 10, 6.5, p.shoe || '#ffffff'); el(c, fxx + dx * 3, fy + 4, 9.5, 2.5, '#5b342033'); });
  }
  const arm = k => { let hx = k * 26 * wide, hy = -42 + Math.abs(sw) * -2; if (ride) { hx = f * (ride === 'bike' ? 30 : 32); hy = ride === 'bike' ? -44 : -52; } else if (o.wave && k > 0) { hx = 34; hy = -92 + Math.sin((o.idle || 0) * 12) * 6; } else if (o.hold) { hx = k * 9 + 12 * f; hy = -48; } else hx += sw * k * -6; grp(c, () => { ln(c, sk, 10, k * 17 * wide, -62, hx, hy); ln(c, oc, 13, k * 16 * wide, -63, k * 16 * wide + (hx - k * 16 * wide) * .4, -63 + (hy + 63) * .4); }); if (p.nail) for (let i = -1; i < 2; i++) el(c, hx + i * 3.1, hy + (o.wave && k > 0 && !ride ? -4 : 4), 1.6, 1.9, p.nail); };
  arm(-f);
  // גוף
  c.save(); c.scale(wide, 1); grp(c, () => {
  if (p.out === 'dress') { pt(c, 'M-15-72Q0-78 15-72L28-24Q0-14-28-24z', oc); pt(c, 'M8-73L15-72L28-24Q20-20 12-19z', od); st(c, 'M-25-27Q0-17 25-27', '#ffffff99', 3); el(c, 0, -54, 3, 3, '#fff'); }
  else if (p.out === 'skirt') { pt(c, 'M-15-72Q0-78 15-72L18-42H-18z', oc); pt(c, 'M-17-46H17L29-24Q0-16-29-24z', p.c2); st(c, 'M-9-42l-5 18M0-42v20M9-42l5 18', '#5b34202a', 2.5); }
  else { pt(c, 'M-15-72Q0-78 15-72L18-36Q0-30-18-36z', oc); pt(c, 'M9-73L15-72L18-36L10-33z', od); pt(c, 'M-18-40H18L17-28H-17z', p.c2);
    if (p.out === 'over') { pt(c, 'M-11-60H11V-34H-11z', p.c2); st(c, 'M-10-60L-12-72M10-60L12-72', p.c2, 5); el(c, -8, -57, 2, 2, '#ffe14f'); el(c, 8, -57, 2, 2, '#ffe14f'); }
    if (p.out === 'star' && !up) { c.save(); c.translate(0, -55); c.scale(.2, .2); pt(c, 'M0-43L13-14L45-12L20 9L28 40L0 23L-28 40L-20 9L-45-12L-13-14z', '#ffe14f'); c.restore(); } }
  if (p.apron) { rr(c, -13, -62, 26, 36, 6, p.apron); st(c, 'M-12-61L-9-73M12-61L9-73', p.apron, 3); }
    if (p.acc === 'bag') { if (up) { rr(c, -24, -72, 48, 44, 13, '#c4824a'); rr(c, -16, -50, 32, 17, 6, '#a9683a'); } else st(c, 'M-12-71Q-15-55-15-42M12-71Q15-55 15-42', '#a9683a', 5); }
  }); c.restore();
  arm(f);
  if (o.item) { c.save(); c.translate(12 * f, -52); c.scale(.42, .42); art[o.item](c); c.restore(); }
  // ראש
  c.translate(0, -102); if (mv) c.rotate(sw * .03);
  grp(c, () => { el(c, -32 + fx * .3, 5, 7, 8, sk); el(c, 32 + fx * .3, 5, 7, 8, sk); el(c, 0, 0, 33, 31, sk); el(c, 32 + fx * .3, 6, 3.5, 4.5, '#c4603f44'); el(c, -32 + fx * .3, 6, 3.5, 4.5, '#c4603f44'); });
  if (up) {
    grp(c, () => { el(c, 0, -3, 36, 34, hc); c.translate(0, 102); backHair(c, H, hc, hd, sw, 1); c.translate(0, -102); st(c, 'M-22-20Q-12-30 2-30', '#ffffff44', 4); });
  } else {
    for (const k of [-1, 1]) {
      const ex = k * 13 + fx;
      if (o.blink) { c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(ex, 4, 5, 0, Math.PI); c.stroke(); }
      else { el(c, ex, 4, 5.8, 8.2, '#3a2218'); el(c, ex, 8, 4, 3.4, p.eye === '#5a3425' ? '#8a5433' : p.eye); el(c, ex - 1.8, .6, 2.3, 2.8, '#ffffff'); el(c, ex + 2, 7, 1.2, 1.4, '#ffffff'); if (p.lash) st(c, `M${ex + k * 5} 0l${k * 4}-3`, '#5b3420', 2); }
      el(c, k * 21 + fx, 14, 6, 3.6, '#ff6f8c66');
      if (p.old) st(c, `M${ex - 5}-6q5-3 10 0`, '#b8b0bd', 3); else st(c, `M${ex - 5}-7q5-3 10 0`, hd, 2.4);
    }
    if (o.sad || o.blink === 2) { c.strokeStyle = '#7a3020'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.arc(fx, 24, 6, Math.PI + .5, TAU - .5); c.stroke(); }
    else { c.save(); c.translate(fx, 14); const mo = P('M-8 0Q0 3 8 0Q8 11 0 11Q-8 11-8 0z'); c.fillStyle = '#9c2f2a'; c.fill(mo); c.save(); c.clip(mo); el(c, 0, 11, 6, 4.5, '#ff8f86'); c.restore(); c.strokeStyle = '#5b3420'; c.lineWidth = 1.8; c.lineJoin = 'round'; c.stroke(mo); c.restore(); }
    c.strokeStyle = '#c4603f88'; c.lineWidth = 2; c.beginPath(); c.arc(fx, 9.5, 2.2, .2, Math.PI - .2); c.stroke();
    if (p.beard) { pt(c, 'M-26 8Q-24 34 0 35Q24 34 26 8Q18 22 0 21Q-18 22-26 8z', p.beard); }
    if (p.mus) st(c, `M${fx - 10} 14q5-5 10 0q5-5 10 0`, p.mus, 5);
    // פוני
    if (H !== 'bald') grp(c, () => {
      if (H === 'curly') for (const [x, y, r] of [[-28, -8, 12], [-20, -23, 14], [-4, -30, 15], [14, -27, 14], [27, -13, 12]]) el(c, x, y, r, r, hc);
      else if (H === 'short') pt(c, 'M-35 2C-42-44 42-44 35 2Q31-8 26-13Q8-10-4-20Q-14-10-28-10Q-33-6-35 2z', hc);
      else pt(c, 'M-36 8C-44-46 44-46 36 8Q33-6 24-15Q10-8-2-18Q-12-6-26-10Q-33-4-36 8z', hc);
      if (H !== 'curly' && H !== 'short') st(c, 'M-2-18Q2-26 0-32M24-15Q24-24 18-29', hd, 2.2);
      st(c, 'M-22-23Q-12-33 2-33', '#ffffff4d', 5);
    }, 2.4);
  }
  if (H === 'bun') { grp(c, () => el(c, 0, -40, 14, 12, hc)); st(c, 'M-7-41q7-6 13 1', '#ffffff44', 3); }
  // תוספות
  const A = ride ? 'helmet' : p.acc;
  grp(c, () => {
  if (p.acc === 'glass' && !up) { for (const k of [-1, 1]) st(c, E(k * 13 + fx, 5, 10), p.old ? '#8a7a9a' : '#e8447c', 2.6); st(c, `M${fx - 3} 4h6`, p.old ? '#8a7a9a' : '#e8447c', 2.6); }
  if (p.acc === 'sun' && !up) { for (const k of [-1, 1]) { c.save(); c.translate(k * 13 + fx, 6); c.scale(.29, .27); pt(c, 'M0 42C-60 6-46-34-20-34C-8-34-2-26 0-20C2-26 8-34 20-34C46-34 60 6 0 42z', '#e8447c'); el(c, -18, -14, 9, 6, '#ffffffaa', -.5); c.restore(); } }
  if (A === 'helmet') { pt(c, 'M-37-6C-40-50 40-50 37-6Q0-16-37-6z', '#4fb0e0'); st(c, 'M-14-34Q-18-22-17-13M14-34Q18-22 17-13M0-37V-13', '#2a7fb0', 4); }
  if (A === 'bow') { c.save(); c.translate(20, -27); c.rotate(.35); pt(c, 'M0 0L-17-11V11zM0 0L17-11V11z', '#ff4f7f'); el(c, 0, 0, 5, 5, '#ffb0c8'); c.restore(); }
  if (A === 'flower') { for (let i = 0; i < 5; i++) el(c, 24 + Math.cos(i * 1.257) * 7, -22 + Math.sin(i * 1.257) * 7, 6, 6, '#fff'); el(c, 24, -22, 5, 5, '#ffcb3c'); }
  if (A === 'cap') { pt(c, 'M-36-10C-38-48 38-48 36-10Q0-20-36-10z', p.c1 === '#ffffff' ? '#ff6f9c' : p.c1); if (!up) pt(c, `M${-26 + fx}-14Q${fx}-26 ${26 + fx}-14Q${34 + fx * 2}-4 ${20 + fx * 2}-6Q${fx}-14 ${-20 + fx * 2}-6Q${-34 + fx * 2}-4 ${-26 + fx}-14z`, mix(p.c1 === '#ffffff' ? '#ff6f9c' : p.c1, -.2)); }
  if (A === 'ears') { pt(c, 'M-32-14L-30-46L-9-31zM32-14L30-46L9-31z', '#4b4058'); pt(c, 'M-26-22L-26-37L-16-30zM26-22L26-37L16-30z', '#ff9dbd'); }
  if (A === 'crown') { pt(c, 'M-21-24L-25-50L-11-38L0-55L11-38L25-50L21-24Q0-31-21-24z', '#ffcb3c'); el(c, 0, -34, 4, 5, '#ff4f7f'); el(c, -13, -32, 3, 3, '#4fb0e0'); el(c, 13, -32, 3, 3, '#4fb0e0'); }
  if (A === 'chef') { rr(c, -22, -42, 44, 20, 4, '#ffffff'); el(c, -16, -48, 14, 12, '#ffffff'); el(c, 0, -53, 15, 13, '#ffffff'); el(c, 16, -48, 14, 12, '#ffffff'); rr(c, -22, -28, 44, 5, 0, '#e8d8e0'); }
  if (A === 'band') { st(c, 'M-34-12Q0-26 34-12', '#fff', 9); el(c, 0, -19, 4, 4, '#e8483f'); }
  if (A === 'hat') { pt(c, 'M-26-14C-26-50 26-50 26-14z', '#d9b77c'); st(c, 'M0-40V-20', '#b98f52', 2); pt(c, 'M-27-22Q0-32 27-22L28-13Q0-24-28-13z', '#8a5a35'); pt(c, 'M-46-6Q0-34 46-6Q46-1 40-2Q0-20-40-2Q-46-1-46-6z', '#ecd09a'); }
  });
  c.translate(0, 102);
  if (p.acc === 'wings' && up) grp(c, () => wings(c, t + (o.idle || 0)));
  if (p.cane && !ride) grp(c, () => st(c, 'M30-4V-46q0-9-8-7', '#8a5a35', 5));
  c.restore();
}
function backHair(c, H, hc, hd, sw, up) {
  if (H === 'long') { pt(c, 'M-34-104C-40-80-40-60-33-48Q0-40 33-48C40-60 40-80 34-104z', up ? hc : hd); if (up) st(c, 'M-12-92v38M12-92v38', hd, 3); }
  if (H === 'bob') pt(c, 'M-35-106C-40-86-40-78-32-73Q0-66 32-73C40-78 40-86 35-106z', up ? hc : hd);
  if (H === 'curly') for (const [x, y, r] of [[-32, -98, 14], [-33, -82, 13], [-24, -70, 12], [32, -98, 14], [33, -82, 13], [24, -70, 12], [0, -72, 16]]) el(c, x, y, r, r, up ? hc : hd);
  if (H === 'pony') { pt(c, `M10-132C44-150 56-110 ${46 + sw * 5}-76C36-88 24-112 10-120z`, up ? hc : hd); el(c, 17, -128, 6, 6, '#ff4f7f'); }
  if (H === 'pig') for (const k of [-1, 1]) { pt(c, `M${k * 30}-116C${k * 58}-122 ${k * 58}-84 ${k * 46 + sw * 4}-66C${k * 40}-78 ${k * 32}-90 ${k * 30}-104z`, up ? hc : hd); el(c, k * 34, -110, 6, 6, '#ff4f7f'); }
}
function wings(c, t) { for (const k of [-1, 1]) { c.save(); c.translate(0, -58); c.scale(k * (1 + Math.sin(t * 5) * .1), 1); pt(c, 'M6 0C20-44 62-40 52-10C48 2 30 6 8 4zM6 4C24 4 48 14 38 28C28 38 12 20 6 8z', '#bfeaff'); st(c, 'M10-2Q28-20 42-20M10 6Q22 12 30 22', '#fff', 3); c.restore(); } }
function drawRide(c, k, t, mv) {
  const wh = (x, r) => { el(c, x, -r, r, r, '#4b4058'); el(c, x, -r, r - 4, r - 4, '#e8eef5'); const a = t * 10 * mv; ln(c, '#9aa0b5', 2, x - Math.cos(a) * (r - 4), -r - Math.sin(a) * (r - 4), x + Math.cos(a) * (r - 4), -r + Math.sin(a) * (r - 4)); el(c, x, -r, 3, 3, '#4b4058'); };
  if (k === 'bike') { wh(-32, 18); wh(34, 18); ln(c, '#ff4f7f', 5, -32, -18, -8, -44, 24, -46, 2, -18, -32, -18); ln(c, '#ff4f7f', 5, 2, -18, -10, -48); ln(c, '#ff4f7f', 5, 34, -18, 23, -56); ln(c, '#4b4058', 5, 16, -60, 30, -58); rr(c, -20, -53, 22, 7, 4, '#4b4058'); rr(c, 26, -50, 20, 15, 4, '#e8b06b'); }
  else { ln(c, '#3fc1ae', 7, -30, -11, 24, -11); ln(c, '#3fc1ae', 5, 24, -11, 34, -64); ln(c, '#4b4058', 6, 26, -65, 41, -64); wh(-30, 8); wh(28, 8); }
}
const CARS = ['#ff6f7f', '#4fb0e0', '#7ccf9a', '#ffffff', '#b78be0', '#ff9d4a'];
function drawCar(c, v) { grp(c, () => carBody(c, v), 2.6); }
function carBody(c, v) {
  // פונה ימינה, גלגלים על y=0
  const k = v.k, col = v.col, dk = mix(col, -.18); c.save(); c.scale(v.d, 1); el(c, 0, 0, 100, 10, '#5b342033');
  if (k === 'van') {
    rr(c, -94, -108, 188, 94, 18, col); rr(c, -94, -40, 188, 26, 10, dk); pt(c, 'M52-96H74Q86-90 88-60H52z', '#bfeaff'); rr(c, -78, -92, 112, 40, 8, '#fff'); c.save(); c.translate(-22, -72); if (v.d < 0) c.scale(-1, 1); c.scale(.36, .36); art.ice(c); c.translate(-90, 0); art.berry(c); c.translate(180, 0); art.donut(c); c.restore(); pt(c, 'M-84-50H40l6 10H-90z', '#ff8fb1');
  } else if (k === 'bus') {
    rr(c, -120, -116, 240, 102, 16, col); rr(c, -120, -40, 240, 26, 10, dk); for (let i = 0; i < 5; i++) rr(c, -108 + i * 40, -102, 33, 38, 7, '#bfeaff'); rr(c, 94, -102, 22, 50, 7, '#bfeaff');
  } else {
    pt(c, 'M-62-46C-54-88-44-94-12-94H12C38-94 46-78 62-48z', col); pt(c, 'M-50-50C-44-80-38-85-14-85H-4V-50zM6-85H12C32-85 38-72 48-50H6z', '#c8efff'); pt(c, 'M-40-54l12-30h8l-12 30z', '#ffffff99');
    pt(c, 'M-94-22C-96-46-88-52-62-52H56C84-50 96-44 94-22Q94-12 84-12H-84Q-94-12-94-22z', col); pt(c, 'M-94-28H94Q95-12 84-12H-84Q-94-12-94-28z', dk);
    if (k === 'taxi') { rr(c, -22, -108, 44, 16, 5, '#fff'); c.save(); if (v.d < 0) c.scale(-1, 1); txt(c, 'מונית', 0, -99, 13, INK); c.restore(); for (let i = 0; i < 10; i++) rr(c, -60 + i * 12, i % 2 ? -36 : -42, 6, 6, 0, INK); }
    ln(c, '#5b342055', 3, 2, -48, 2, -18); rr(c, 10, -42, 12, 4, 2, '#5b342055');
  }
  const w = k === 'bus' ? 112 : 86; rr(c, w, -40, 9, 12, 4, '#ffe98a'); rr(c, -w - 8, -40, 8, 12, 4, '#ff5f5f');
  for (const x of k === 'bus' ? [-74, 74] : [-54, 54]) { el(c, x, -14, 19, 19, '#3a3048'); el(c, x, -14, 10, 10, '#dfe6ee'); const a = (v.x || 0) / 19 * v.d; ln(c, '#9aa0b5', 3, x - Math.cos(a) * 8, -14 - Math.sin(a) * 8, x + Math.cos(a) * 8, -14 + Math.sin(a) * 8); }
  c.restore();
}

// ציור לתוך תגי canvas קטנים
const DPR = Math.min(2, window.devicePixelRatio || 1), LOOKS = {};
const ic = (a, s = 60, cls = '') => `<canvas data-a="${a}" data-s="${s}" class="${cls}"></canvas>`;
let lookN = 0;
const pic = (look, s = 96, head) => { const k = 'L' + lookN++; LOOKS[k] = [look, head]; return `<canvas data-p="${k}" data-s="${s}"></canvas>`; };
function hyd(root = document) {
  root.querySelectorAll('canvas[data-s]').forEach(e => {
    if (e.dataset.ok) return; e.dataset.ok = 1; const s = +e.dataset.s; e.width = e.height = s * DPR; e.style.width = e.style.height = s + 'px'; const c = e.getContext('2d');
    if (e.dataset.a) { c.scale(s * DPR / 106, s * DPR / 106); c.translate(53, 53); art[e.dataset.a](c); }
    else { const [l, h] = LOOKS[e.dataset.p]; delete LOOKS[e.dataset.p]; const k = s * DPR / (h ? 100 : 164); c.scale(k, k); c.translate(h ? 50 : 82, h ? 152 : 156); drawPerson(c, l, { sh: 0, sad: l.sad }); }
  });
}
