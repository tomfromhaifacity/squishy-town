// העיר: רחובות, בניינים, מכוניות, אנשים ומשימות עזרה
const W = 6600, HH = 2560, cv = $('#city'), cx = cv.getContext('2d');
// רצועות: מדרכה 1 | כביש | מדרכה 2 | בניינים ושבילים | מדרכה 3 | כביש | מדרכה 4 ופארק
const Y = { s1: [575, 690], r1: [690, 900], s2: [900, 1015], s3: [1575, 1690], r2: [1690, 1900], s4: [1900, 2500] };
const XW = [[905, 2130, 3440, 5000, 6080], [720, 2180, 3770, 5040, 6470]], PROM = [1250, 2730, 3770, 5040, 6470], CW = 62, PW = 105;
const POND = { x: 2230, y: 2250, a: 290, b: 125 };

const B = [
  { id: 'n1', k: 'house', x: 110, y: 560, w: 300, h: 210, col: '#ffd98a', roof: '#e8705a', n: 'בית משפחת כהן' },
  { id: 'home', k: 'house', x: 480, y: 560, w: 340, h: 230, col: '#d5c3f2', roof: '#ff8fb1', n: 'הבית שלי', room: 'home', ic: 'house' },
  { id: 'squishy', k: 'shop', x: 960, y: 560, w: 540, h: 270, col: '#ff9dbb', aw: '#e8447c', n: 'חנות הסקווישי', room: 'squishy', ic: 'cat', top: 'cat', win: ['bunny', 'berry', 'frog', 'star', 'donut', 'chick'] },
  { id: 'arcade', k: 'shop', x: 1580, y: 560, w: 470, h: 290, col: '#4fc3b8', aw: '#ffcb3c', n: 'משחקיה', room: 'arcade', ic: 'game', top: 'star', win: ['game', 'heart', 'game', 'game', 'ice', 'game'], bulbs: 1 },
  { id: 'cafe', k: 'shop', x: 2220, y: 560, w: 430, h: 250, col: '#f5e2c0', aw: '#3fa08f', n: 'בית קפה', room: 'cafe', ic: 'choco', top: 'choco', win: ['cake', 'crois', 'cookie', 'cup', 'juice', 'cake'] },
  { id: 'n2', k: 'tower', x: 2730, y: 560, w: 300, h: 400, col: '#8fc6e8', roof: '#4f8fc0', n: 'בית דירות' },
  { id: 'n3', k: 'house', x: 3090, y: 560, w: 290, h: 200, col: '#b9e3a0', roof: '#c9704a', n: 'בית משפחת לוי' },
  { id: 'clothes', k: 'shop', x: 3530, y: 560, w: 400, h: 250, col: '#ffe08a', aw: '#a77ad6', n: 'חנות בגדים', room: 'clothes', ic: 'dress', top: 'dress', win: ['dress', 'heart', 'dress', 'dress', 'heart', 'dress'] },
  { id: 'salon', k: 'shop', x: 3990, y: 560, w: 330, h: 250, col: '#ffd0e0', aw: '#ff6f9c', n: 'סלון יופי', room: 'salon', ic: 'polish', top: 'polish', win: ['pol0', 'pol1', 'heart', 'pol2', 'pol3', 'flow'] },
  { id: 'pizza', k: 'shop', x: 170, y: 1560, w: 460, h: 260, col: '#fff0d0', aw: '#d8433a', n: 'פיצריה', room: 'pizza', ic: 'pizza', top: 'pizza', win: ['pizza', 'tomato', 'pizza', 'pizza', 'corn', 'pizza'] },
  { id: 'grocery', k: 'shop', x: 790, y: 1560, w: 345, h: 250, col: '#ffe2ae', aw: '#4fa06a', n: 'מכולת', room: 'grocery', ic: 'lolly', top: 'lolly', win: ['cola', 'chocb', 'gummy', 'lemo', 'candy', 'grape'] },
  { id: 'library', k: 'shop', x: 1385, y: 1560, w: 340, h: 250, col: '#d9c6f0', aw: '#8a6fc0', n: 'ספרייה', room: 'library', ic: 'bookI', top: 'bookI', win: ['bookI', 'star', 'bookI', 'bookI', 'heart', 'bookI'] },
  { id: 'n7', k: 'tower', x: 1780, y: 1560, w: 310, h: 390, col: '#ffd0a0', roof: '#d9804a', n: 'בית דירות' },
  { id: 'sushi', k: 'stand', x: 2270, y: 1560, w: 320, h: 190, col: '#c98a55', aw: '#3f6fb5', n: 'דוכן סושי', room: 'sushi', ic: 'salmon', top: 'salmon' },
  { id: 'slime', k: 'shop', x: 2870, y: 1560, w: 335, h: 250, col: '#b8ecc0', aw: '#8d5fc9', n: 'חנות סליים', room: 'slime', ic: SLSH[0], top: SLSH[2], win: [SLSH[1], SLSH[3], SLSH[4], SLSH[5], SLSH[0], SLSH[6]] },
  { id: 'n9', k: 'tower', x: 3250, y: 1560, w: 330, h: 410, col: '#e8b8d8', roof: '#a86f9f', n: 'בית דירות' },
  { id: 'school', k: 'shop', x: 3950, y: 1560, w: 360, h: 290, col: '#ffe2a0', aw: '#e8483f', n: 'בית ספר', room: 'school', ic: 'schoolI', top: 'schoolI', win: ['pencil', 'bookI', 'abc', 'abc', 'pencil', 'bookI'] },
  { id: 'cinema', k: 'shop', x: 4440, y: 560, w: 500, h: 310, col: '#c9505f', aw: '#ffcb3c', n: 'קולנוע', room: 'cinema', ic: 'film', top: 'popc', win: ['film', 'popc', 'cat', 'dino', 'popc', 'film'], bulbs: 1 },
  { id: 'lego', k: 'shop', x: 5080, y: 560, w: 480, h: 270, col: '#ffd84f', aw: '#e8483f', n: 'חנות הלגו', room: 'lego', ic: 'brick', top: 'brick', win: ['brick', 'house', 'brick', 'brick', 'game', 'brick'], studs: 1 },
  { id: 'ice', k: 'shop', x: 5640, y: 560, w: 390, h: 250, col: '#bfe8f5', aw: '#ff8fb8', n: 'גלידריה', room: 'ice', ic: 'iceS', top: 'ice', win: ['iceV', 'iceS', 'iceC', 'iceM', 'iceB', 'iceS'] },
  { id: 'n11', k: 'house', x: 6170, y: 560, w: 320, h: 220, col: '#e8d0f5', roof: '#4fa08f', n: 'בית משפחת גולן' },
  { id: 'pets', k: 'shop', x: 4440, y: 1560, w: 440, h: 250, col: '#c4e8a8', aw: '#4fa06a', n: 'חנות חיות', room: 'pets', ic: 'pupW', top: 'pupW', win: ['kitO', 'bunP', 'bone', 'fish', 'kitW', 'pupB'] },
  { id: 'n12', k: 'house', x: 5200, y: 1560, w: 290, h: 210, col: '#ffd98a', roof: '#d8609a', n: 'בית משפחת חדד' },
  { id: 'luna', k: 'luna', x: 5570, y: 1560, w: 770, h: 420, col: '#7fd0c4', n: 'לונה פארק', room: 'luna', ic: 'wheel' },
];
const doorX = b => b.x + b.w * (b.k === 'shop' ? .5 : b.k === 'house' ? .5 : .5);
for (const b of B) b.key = b.id;

// נוף קבוע
let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, rs = (a, b) => a + rnd() * (b - a);
const DEC = [];
for (const x of [60, 445, 850, 1540, 2085, 2690, 3060, 3440, 3965, 4350, 5000, 5600, 6095, 6540]) DEC.push({ k: 'tree', x, y: 545, s: rs(.8, 1.05) });
for (const x of [70, 690, 1130, 1370, 1745, 2130, 2230, 2615, 2850, 3215, 3630, 3900, 4340, 4910, 5170, 5520, 6350, 6580]) DEC.push({ k: 'tree', x, y: rs(1470, 1540), s: rs(.85, 1.1) });
for (let i = 0; i < 39; i++) { const x = 120 + i * 168 + rs(-40, 40); if (Math.abs(x - POND.x) < 420 || XW[1].some(q => Math.abs(q - x) < 150) || (x > 980 && x < 1560)) continue; DEC.push({ k: 'tree', x, y: rs(2060, 2470), s: rs(.95, 1.35) }); }
for (let i = 0; i < 135; i++) { const x = rs(40, W - 40), y = rs(1960, 2540); if (((x - POND.x) / (POND.a + 40)) ** 2 + ((y - POND.y) / (POND.b + 40)) ** 2 < 1) continue; DEC.push({ k: pick2(['tulip', 'daisy', 'tulip', 'tuft', 'bush']), x, y, c: pick2(['#ff6f7f', '#ff9d3c', '#ff8fc0', '#ffcb3c']) }); }
for (let i = 0; i < 90; i++) { const x = rs(30, W - 30); if (PROM.some(p => Math.abs(p - x) < 150)) continue; DEC.push({ k: pick2(['tulip', 'daisy', 'bush', 'tuft']), x, y: rs(1040, 1130), c: pick2(['#ff6f7f', '#ff9d3c', '#ffcb3c']) }); }
for (const p of PROM) for (const y of [1130, 1290, 1450]) for (const k of [-1, 1]) DEC.push({ k: y === 1290 ? 'lamp' : 'daisy', x: p + k * 125, y, c: '#fff' });
for (const [x, y] of [[560, 690], [1545, 690], [2690, 690], [3960, 690], [300, 1012], [1700, 1012], [3050, 1012], [1120, 1690], [3640, 1690], [4980, 690], [6160, 690], [4500, 1012], [5900, 1012], [5180, 1690]]) DEC.push({ k: 'lamp', x, y });
for (const [x, y] of [[1540, 1000], [2420, 1000], [3000, 1960], [1760, 1970], [420, 1985], [4700, 1000], [5500, 1000], [4600, 1975], [5800, 1970]]) DEC.push({ k: 'bench', x, y });
DEC.push({ k: 'slide', x: 1130, y: 2260 }, { k: 'swing', x: 1420, y: 2230 }, { k: 'cafeT', x: 2300, y: 640 }, { k: 'cafeT', x: 2570, y: 640 }, { k: 'taxiS', x: 2070, y: 1000 }, { k: 'taxiS', x: 2060, y: 685 }, { k: 'taxiS', x: 3480, y: 1685 }, { k: 'taxiS', x: 5605, y: 640 }, { k: 'taxiS', x: 5510, y: 1650 }, { k: 'slide', x: 5250, y: 2260 }, { k: 'swing', x: 5560, y: 2240 });
function pick2(a) { return a[rnd() * a.length | 0]; }
const VEH0 = [['scooter', 880, 600], ['bike', 1530, 640], ['scooter', 2690, 630], ['bike', 3410, 640], ['bike', 740, 1600], ['scooter', 2650, 1640], ['bike', 1650, 2010], ['scooter', 3300, 2000], ['bike', 4970, 640], ['scooter', 6120, 635], ['bike', 4920, 1640], ['scooter', 6400, 1640], ['bike', 5000, 2010]];

function decor(c, d, t) {
  const g = (f, w = 2.4, col) => grp(c, f, w, col); c.save(); c.translate(d.x, d.y);
  if (d.k === 'tree') {
    c.scale(d.s, d.s); el(c, 0, 0, 58, 13, '#2f5a2033');
    g(() => { pt(c, 'M-14 2Q-8-30-12-62L-34-86L-28-92L-9-78L-6-110H8L10-76L28-90L34-84L13-58Q10-28 18 2Q6-4 2 3Q-4-4-14 2z', '#a8683a'); st(c, 'M-3-14v-22M4-34v-18', '#8a4f28', 3); });
    g(() => { pt(c, E(0, -150, 52, 44) + E(-46, -116, 38, 32) + E(46, -116, 38, 32) + E(0, -106, 46, 30) + E(-34, -148, 34, 32) + E(34, -148, 34, 32), '#6dbb4a'); pt(c, E(-8, -156, 44, 34) + E(-46, -124, 28, 21) + E(34, -126, 28, 20), '#8ad35c'); el(c, -22, -170, 16, 9, '#c4ee8a99', -.4); el(c, -56, -132, 9, 5, '#c4ee8a99', -.4); st(c, 'M-6-118q8 8 18 2M28-146q8 7 16 1M-40-104q8 6 14 0', '#4f9a3a', 3); }, 2.8, '#2f6b35');
  } else if (d.k === 'tulip') { const w = Math.sin(t * 1.4 + d.x) * 2; g(() => { st(c, `M0 0Q0-12 ${w.toFixed(1)}-22M0-2q-12-4-12-14M0-2q12-4 12-14`, '#58a845', 4); pt(c, 'M-9-34L-4-29L0-37L4-29L9-34Q13-16 0-16Q-13-16-9-34z', d.c); }, 1.8, '#4a5a2a'); }
  else if (d.k === 'daisy') { g(() => { st(c, 'M0 0V-18', '#58a845', 4); for (let i = 0; i < 6; i++) el(c, Math.cos(i * 1.047) * 8, -25 + Math.sin(i * 1.047) * 7, 5.4, 5, '#ffffff'); el(c, 0, -25, 5, 4.6, '#ffcb3c'); }, 1.6, '#6a7a3a'); }
  else if (d.k === 'tuft') st(c, 'M-8 0q-2-8-6-10M0 0v-14M8 0q2-8 6-10', '#5fae45', 4);
  else if (d.k === 'bush') { g(() => { pt(c, E(-24, -14, 20, 17) + E(0, -22, 24, 21) + E(25, -13, 19, 16) + E(0, -7, 36, 9), '#6dbb4a'); el(c, -8, -30, 12, 7, '#a8e07299'); el(c, -26, -12, 4, 4, '#ff8fb1'); el(c, 9, -16, 4, 4, '#ff8fb1'); el(c, 27, -14, 4, 4, '#ffcb3c'); }, 2.4, '#2f6b35'); }
  else if (d.k === 'lamp') g(() => { rr(c, -8, -8, 16, 8, 3, '#4f6f8f'); rr(c, -3, -130, 6, 124, 2, '#4f6f8f'); pt(c, 'M-13-158h26l-5 30h-16z', '#fff0a8'); pt(c, 'M-17-158L0-172L17-158z', '#4f6f8f'); });
  else if (d.k === 'bench') { el(c, 0, 0, 56, 8, '#5b342022'); g(() => { rr(c, -44, -26, 8, 26, 2, '#4f6f8f'); rr(c, 36, -26, 8, 26, 2, '#4f6f8f'); rr(c, -54, -60, 108, 12, 5, '#d99a55'); rr(c, -54, -44, 108, 12, 5, '#d99a55'); rr(c, -58, -30, 116, 12, 5, '#e8b06b'); }); }
  else if (d.k === 'slide') { el(c, 0, 0, 110, 16, '#2f5a2033'); g(() => { ln(c, '#4fb0e0', 8, -70, 0, -70, -140); ln(c, '#4fb0e0', 8, -30, 0, -30, -140); for (let i = 1; i < 5; i++) ln(c, '#4fb0e0', 5, -70, -i * 25, -30, -i * 25); pt(c, 'M-34-124L-20-124Q30-110 60-40Q72-16 104-16V0Q52 2 34-34Q6-94-34-104z', '#ffcb3c'); pt(c, 'M-82-140L-50-176L-18-140z', '#e8483f'); }); }
  else if (d.k === 'swing') { el(c, 0, 0, 110, 14, '#2f5a2033'); g(() => { ln(c, '#e8705a', 8, -100, 0, -80, -150); ln(c, '#e8705a', 8, 100, 0, 80, -150); ln(c, '#e8705a', 8, -86, -150, 86, -150); }); for (const k of [-1, 1]) { c.save(); c.translate(k * 38, -150); c.rotate(Math.sin(t * 1.7 + k) * .22); g(() => { ln(c, '#8a7a6a', 3, -16, 0, -16, 112); ln(c, '#8a7a6a', 3, 16, 0, 16, 112); rr(c, -22, 108, 44, 9, 3, k > 0 ? '#4fb0e0' : '#7ccf5f'); }); c.restore(); } }
  else if (d.k === 'cafeT') { el(c, 0, 0, 50, 9, '#5b342022'); g(() => { rr(c, -3, -150, 6, 150, 2, '#a8683a'); rr(c, -34, -44, 68, 9, 4, '#fff0d0'); pt(c, 'M-66-116Q-50-162 0-166Q50-162 66-116Q55-124 44-116Q33-124 22-116Q11-124 0-116Q-11-124-22-116Q-33-124-44-116Q-55-124-66-116z', '#3fa08f'); pt(c, 'M-22-116Q-18-150 0-166Q18-150 22-116Q11-124 0-116Q-11-124-22-116z', '#fff8ea'); }); c.save(); c.translate(-16, -57); c.scale(.24, .24); art.choco(c); c.translate(130, 0); art.cake(c); c.restore(); }
  else if (d.k === 'taxiS') { g(() => { rr(c, -4, -110, 8, 110, 2, '#4f6f8f'); rr(c, -42, -150, 84, 46, 10, '#ffcb3c'); }); txt(c, 'מונית', 0, -126, 26, '#5b3420', 700); }
  c.restore();
}

function building(c, b, t) {
  const { x, y, w, h, col } = b, dk = mix(col, -.13), lt = mix(col, .3), g = (f, q = 3) => grp(c, f, q);
  c.fillStyle = '#5b34201f'; c.fillRect(x + 8, y - 2, w + 4, 12);
  const win = (X, Yy, a, d) => { rr(c, X, Yy, a, d, 7, '#a9e2f2'); rr(c, X + a / 2 - 2, Yy, 4, d, 0, '#ffffff'); rr(c, X, Yy + d / 2 - 2, a, 4, 0, '#fff'); if (!SIL) pt(c, `M${X + 5} ${Yy + d * .4}L${X + a * .3} ${Yy + 5}h8L${X + 5} ${Yy + d * .4 + 12}z`, '#ffffffaa'); };
  const door = (X, a, d, q) => { rr(c, X - a / 2 - 6, y - d - 6, a + 12, d + 6, [16, 16, 0, 0], '#ffffff'); rr(c, X - a / 2, y - d, a, d, [12, 12, 0, 0], q); rr(c, X - a / 2 + 9, y - d + 12, a - 18, d * .35, 6, '#bfeaff'); el(c, X + a / 2 - 11, y - d * .42, 4, 4, '#ffcb3c'); };
  if (b.k === 'house') {
    g(() => { rr(c, x + w * .72, y - h - 66, 30, 60, 3, '#d9804a'); rr(c, x + w * .72 - 5, y - h - 74, 40, 12, 3, '#e8a070'); });
    g(() => { c.save(); rr(c, x, y - h + 40, w, h - 40, 4, col); rr(c, x, y - 24, w, 24, 0, dk); c.restore(); });
    g(() => { pt(c, `M${x - 22} ${y - h + 58}L${x + w / 2 - 34} ${y - h - 74}Q${x + w / 2} ${y - h - 96} ${x + w / 2 + 34} ${y - h - 74}L${x + w + 22} ${y - h + 58}Q${x + w / 2} ${y - h + 46} ${x - 22} ${y - h + 58}z`, b.roof); if (!SIL) { st(c, `M${x + 34} ${y - h + 22}h${w - 68}M${x + 72} ${y - h - 14}h${w - 144}`, mix(b.roof, -.15), 4); st(c, `M${x + 12} ${y - h + 34}L${x + w / 2 - 38} ${y - h - 62}`, '#ffffff66', 6); } el(c, x + w / 2, y - h - 14, 22, 22, '#ffffff'); el(c, x + w / 2, y - h - 14, 16, 16, '#a9e2f2'); });
    g(() => { win(x + 24, y - 118, 62, 58); win(x + w - 86, y - 118, 62, 58); for (const X of [x + 20, x + w - 90]) { rr(c, X, y - 56, 70, 14, 4, '#c9804a'); for (let i = 0; i < 4; i++) el(c, X + 10 + i * 17, y - 61, 7, 7, ['#ff8fb1', '#ffcb3c'][i % 2]); } door(x + w / 2, 58, 98, mix(b.roof, -.05)); }, 2.2);
    if (b.id === 'home') { c.save(); c.translate(x + w / 2, y - 134); c.scale(.42, .42); art.heartI(c); c.restore(); }
    sign(c, x + w / 2, y - h - 118, b.n, 22);
  } else if (b.k === 'tower') {
    g(() => { rr(c, x, y - h, w, h, 6, col); rr(c, x + w - 26, y - h, 26, h, 0, dk); rr(c, x - 10, y - h - 22, w + 20, 32, 8, b.roof); });
    g(() => { for (let r = 0; r < Math.floor((h - 130) / 82); r++) for (let i = 0; i < 3; i++) { win(x + 24 + i * (w - 104) / 2, y - h + 28 + r * 82, 54, 48); if ((r + i) % 2) { rr(c, x + 16 + i * (w - 104) / 2, y - h + 66 + r * 82, 70, 16, 4, lt); } } door(x + w / 2, 64, 98, b.roof); }, 2.2);
    sign(c, x + w / 2, y - h - 52, b.n, 22);
  } else if (b.k === 'shop') {
    g(() => { rr(c, x, y - h, w, h, 8, col); rr(c, x, y - 22, w, 22, 0, dk); rr(c, x - 12, y - h - 24, w + 24, 34, 10, mix(b.aw, .15)); });
    const ww = w / 2 - 78; for (const [X, o] of [[x + 24, 0], [x + w / 2 + 54, 3]]) { g(() => { rr(c, X, y - 132, ww, 104, 8, '#d3f2fa'); rr(c, X - 6, y - 32, ww + 12, 10, 4, '#ffffff'); }, 2.4); for (let i = 0; i < 3; i++) { c.save(); c.translate(X + ww * (i + .5) / 3, y - 62 + Math.sin(t * 2 + i + o) * 2); const s = Math.min(.5, ww / 330); c.scale(s, s); art[b.win[o + i]](c); c.restore(); } pt(c, `M${X + 8} ${y - 80}L${X + 40} ${y - 128}h14L${X + 8} ${y - 60}z`, '#ffffff99'); }
    g(() => door(x + w / 2, 72, 118, b.aw), 2.4);
    const n = Math.round(w / 44), q = w / n; g(() => { for (let i = 0; i < n; i++) { const X = x + i * q, cc = i % 2 ? '#fff8ea' : b.aw; pt(c, `M${X} ${y - 180}h${q}v42a${q / 2} 14 0 0 1 ${-q} 0z`, cc); } }, 2.4); c.fillStyle = '#5b34201a'; c.fillRect(x, y - 148, w, 10);
    sign(c, x + w / 2, y - h + 34, b.n, 34, 1);
    c.save(); c.translate(x + w / 2, y - h - 78 + Math.sin(t * 1.6) * 2); c.scale(1.35, 1.35 + Math.sin(t * 1.6) * .04); art[b.top](c); c.restore();
    if (b.studs) g(() => { for (let i = 0; i < 8; i++) if (i < 3 || i > 4) rr(c, x + 14 + i * (w - 28) / 8, y - h - 44, 42, 24, 6, COL[[6, 2, 7, 0, 0, 1, 5, 2][i]][0]); });
    if (b.bulbs) for (let i = 0; i * 26 < w; i++) el(c, x + 12 + i * 26, y - h - 7, 6, 6, (i + (t * 2 | 0)) % 2 ? '#fff6b0' : '#ff8f5a');
  } else if (b.k === 'luna') {
    const X = x + 215, Yc = y - 280, r = 185; g(() => { ln(c, '#4f6f8f', 14, X - 90, y - 6, X, Yc); ln(c, '#4f6f8f', 14, X + 90, y - 6, X, Yc); }); g(() => { for (let i = 0; i < 8; i++) { const a = t * .22 + i * .785; ln(c, '#fff0b0', 5, X, Yc, X + Math.cos(a) * r, Yc + Math.sin(a) * r); } st(c, E(X, Yc, r), '#e8447c', 9); }); g(() => { el(c, X, Yc, 22, 22, '#ffcb3c'); for (let i = 0; i < 8; i++) { const a = t * .22 + i * .785, p = X + Math.cos(a) * r, q = Yc + Math.sin(a) * r; pt(c, `M${(p - 26).toFixed(4)} ${(q + 4).toFixed(4)}h52v22q-26 16-52 0z`, COL[i % 8][0]); pt(c, `M${(p - 30).toFixed(4)} ${(q - 12).toFixed(4)}q30-26 60 0z`, '#fff8ea'); } }, 2.6);
    const q = x + 590; g(() => { st(c, `M${x + 400} ${y - 20}C${x + 440} ${y - 330} ${x + 500} ${y - 330} ${x + 540} ${y - 170}S${x + 640} ${y - 120} ${x + 670} ${y - 260}S${x + 750} ${y - 200} ${x + 756} ${y - 20}`, '#4fb0e0', 10); }); g(() => { rr(c, q - 110, y - 120, 220, 120, 4, '#fff8ea'); for (let i = 0; i < 4; i++) rr(c, q - 110 + i * 60, y - 120, 30, 120, 0, '#ff8fb8'); pt(c, `M${q - 132} ${y - 112}L${q} ${y - 216}L${q + 132} ${y - 112}Q${q} ${y - 136} ${q - 132} ${y - 112}z`, '#ffcb3c'); pt(c, `M${q} ${y - 216}v-34l30 12l-30 12z`, '#e8483f'); });
    g(() => { rr(c, x, y - 52, w, 52, 6, '#7fd0c4'); for (let i = 0; i < w / 40 - 1; i++) rr(c, x + 14 + i * 40, y - 46, 16, 42, 4, '#fff8ea'); }, 2.4); const m = x + w / 2; g(() => { rr(c, m - 150, y - 176, 36, 176, 6, '#ff8b4a'); rr(c, m + 114, y - 176, 36, 176, 6, '#ff8b4a'); rr(c, m - 114, y - 120, 228, 120, 0, '#fbe8c8'); pt(c, `M${m - 170} ${y - 160}Q${m} ${y - 270} ${m + 170} ${y - 160}V${y - 122}Q${m} ${y - 200} ${m - 170} ${y - 122}z`, '#e8447c'); }); txt(c, b.n, m, y - 194, 40, '#fffaf0', 700); for (const k of [-1, 1]) A3(c, 'balloon', m + k * 132, y - 214 + Math.sin(t * 2 + k) * 4, .7);
  } else {
    g(() => { rr(c, x + 6, y - h, 14, h, 2, '#8a5535'); rr(c, x + w - 20, y - h, 14, h, 2, '#8a5535'); rr(c, x + 20, y - h + 20, w - 40, 90, 0, '#ffe9c4'); rr(c, x, y - 84, w, 84, 6, col); rr(c, x - 10, y - 96, w + 20, 18, 6, '#e8b06b'); });
    const s = SELL.sushi; c.save(); c.beginPath(); c.rect(x, y - h, w, h - 97); c.clip(); c.translate(x + w / 2, y - 46); drawPerson(c, s.look, { idle: t, blink: t % 4 < .13, wave: t % 7 < 1.5, sh: 0 }); c.restore();
    for (const [a, i] of [['salmon', 0], ['cuke', 1], ['egg', 5], ['tuna', 6]]) { c.save(); c.translate(x + 34 + i * (w - 68) / 6, y - 108); c.scale(.36, .36); art[a](c); c.restore(); }
    g(() => { pt(c, `M${x - 24} ${y - h + 6}L${x + 16} ${y - h - 44}H${x + w - 16}L${x + w + 24} ${y - h + 6}z`, b.aw); for (let i = 0; i < 5; i++) pt(c, `M${x + 10 + i * (w - 20) / 5} ${y - h + 6}h${(w - 20) / 5}v24q${-(w - 20) / 10} 8 ${-(w - 20) / 5} 0z`, i % 2 ? '#fff8ea' : '#e8483f'); }, 2.6);
    sign(c, x + w / 2, y - 42, b.n, 30, 1); c.save(); c.translate(x + w / 2, y - h - 76); c.scale(1, 1); art.salmon(c); c.restore();
  }
}
function sign(c, x, y, s, z, big) { c.font = `600 ${z}px Fredoka,"Varela Round",Arial`; const w = c.measureText(s).width + z * 1.2; grp(c, () => rr(c, x - w / 2, y - z * .8, w, z * 1.6, z * .5, '#fffaf0'), big ? 2.8 : 2.2); txt(c, s, x, y + z * .06, z, INK, 600); }

// ===== דמויות =====
const PL = { x: S.x, y: S.y, path: [], ride: null, dx: 0, up: 0, moving: 0, t: 0, boost: 0 };
let VEH, PEDS, CARS_, NPC, ITEMS, STARS, Q = null, T = 0, tipT = 0, honk = 0;
const zone = (x, y) => y < 795 ? 0 : y < 1290 ? 1 : y < 1795 ? 2 : 3;
const rnY = z => [R(590, 675), R(915, 1000), R(1595, 1675), R(1935, 2300)][z];
const inPond = (x, y, m = 0) => ((x - POND.x) / (POND.a + m)) ** 2 + ((y - POND.y) / (POND.b + m)) ** 2 < 1;
const near = (a, x) => a.reduce((p, q) => Math.abs(q - x) < Math.abs(p - x) ? q : p);
function walkable(x, y) { if (x < 30 || x > W - 30) return false; if (y < 572 || y > 2520) return false; if (y > 1018 && y < 1572) return PROM.some(p => Math.abs(p - x) < PW - 8); return !inPond(x, y); }
function route(a, x, y) { // הליכה תמיד דרך מעברי חציה ושבילים
  x = clamp(x, 40, W - 40); y = clamp(y, 585, 2510); if (y > 1012 && y < 1578 && !PROM.some(p => Math.abs(p - x) < PW - 12)) y = y < 1290 ? 1005 : 1585; if (y > 690 && y < 900 && !XW[0].some(q => Math.abs(q - x) < CW)) y = y < 795 ? 682 : 908; if (y > 1690 && y < 1900 && !XW[1].some(q => Math.abs(q - x) < CW)) y = y < 1795 ? 1682 : 1908;
  if (inPond(x, y, 12)) { const an = Math.atan2((y - POND.y) / POND.b, (x - POND.x) / POND.a); x = POND.x + Math.cos(an) * (POND.a + 14); y = POND.y + Math.sin(an) * (POND.b + 14); }
  let z = zone(a.x, a.y); const e = zone(x, y), p = [], d = e > z ? 1 : -1; let cxx = a.x;
  while (z !== e) { const g = d > 0 ? z : z - 1, gx = g === 1 ? near(PROM, (cxx + x) / 2) : near(XW[g ? 1 : 0], (cxx + x) / 2), ys = [[680, 912], [1000, 1590], [1680, 1912]][g], jx = gx + R(-22, 22); p.push([jx, ys[d > 0 ? 0 : 1]], [jx, ys[d > 0 ? 1 : 0]]); cxx = gx; z += d; }
  if (z === 3 && !p.length && ((a.x < POND.x) !== (x < POND.x)) && Math.abs(a.x - POND.x) < 900) { const uy = (a.y + y) / 2 < POND.y ? 2085 : 2415; if (Math.min(a.x, x) < POND.x - 200 || Math.max(a.x, x) > POND.x + 200) p.push([POND.x + (a.x < x ? -250 : 250), uy], [POND.x + (a.x < x ? 250 : -250), uy]); }
  p.push([x, y]); return p;
}
function step(a, v, dt) { // תנועה לאורך מסלול
  if (!a.path.length) { a.moving = 0; return false; } const [x, y] = a.path[0], ex = x - a.x, ey = y - a.y, d = Math.hypot(ex, ey), m = v * dt; a.moving = 1; if (d > 4) { a.dx = Math.abs(ex) < 20 && Math.abs(ey) > 30 ? 0 : clamp(ex / d * 1.6, -1, 1); a.up = ey < 0 && Math.abs(ex) < Math.abs(ey) * .6; }
  if (d <= m + 1) { a.x = x; a.y = y; a.path.shift(); if (!a.path.length) { a.moving = 0; return true; } } else { a.x += ex / d * m; a.y += ey / d * m; if (inPond(a.x, a.y)) { const an = Math.atan2((a.y - POND.y) / POND.b, (a.x - POND.x) / POND.a) + (Math.cos(0) * (ex > 0) === (a.y < POND.y) ? .02 : -.02); a.x = POND.x + Math.cos(an) * (POND.a + 2); a.y = POND.y + Math.sin(an) * (POND.b + 2); } }
  return false;
}
const go = (x, y, then) => { PL.path = route(PL, x, y); PL.then = then; };

// ===== משימות עזרה =====
const LK = o => ({ skin: '#fbcba3', h: 'short', hair: '#5a3425', eye: '#5a3425', out: 'pants', c1: '#4fb0e0', c2: '#4b4058', shoe: '#a8683a', acc: 'none', ...o });
const old = { old: 1, hair: '#d9d3de', acc: 'glass' };
const QT = [
  { id: 'granny', n: 'סבתא שושנה', x: 840, y: 640, look: LK({ ...old, h: 'bun', out: 'skirt', c1: '#a77ad6', c2: '#ff8fb1', cane: 1, lash: 1 }), ask: 'שלום חמודה! אני צריכה לעבור את הכביש ואני קצת מפחדת. תעזרי לי?', ty: 'lead', to: [905, 960], task: 'לעזור לסבתא שושנה לעבור במעבר החציה', thx: 'הגענו בשלום! תודה רבה, איזו ילדה טובה!', pay: 10 },
  { id: 'earr', n: 'נועה', x: 2620, y: 1000, look: LK({ h: 'pig', hair: '#c65f2c', out: 'dress', c1: '#ffcb3c', lash: 1, kid: 1, sad: 1 }), ask: 'אוי, איבדתי את העגילים שלי! הם ורודים ונוצצים. תעזרי לי לחפש?', ty: 'find', it: 'earring', at: [[2380, 940], [2860, 975]], task: 'למצוא את העגילים של נועה', thx: 'מצאת אותם! תודה תודה תודה!', pay: 12 },
  { id: 'cat', n: 'איתי', x: 1680, y: 1640, look: LK({ hair: '#2f2433', skin: '#c98a5b', out: 'star', c1: '#7ccf5f', c2: '#4fb0e0', kid: 1, sad: 1 }), ask: 'החתול שלי ברח לפארק! הוא אפור וחמוד. תעזרי לי להחזיר אותו?', ty: 'pet', it: 'kitty', at: [1830, 2380], task: 'למצוא את החתול של איתי בפארק', back: 'להחזיר את החתול לאיתי', thx: 'מיצי! חזרת הביתה! תודה רבה לך!', pay: 14 },
  { id: 'dog', n: 'ליאור', x: 3250, y: 640, look: LK({ h: 'curly', hair: '#a56a3c', out: 'over', c1: '#ff9d3c', c2: '#4fb0e0', kid: 1, sad: 1 }), ask: 'הכלב שלי רץ אחרי פרפר ולא חזר. תעזרי לי למצוא אותו?', ty: 'pet', it: 'puppy', at: [3770, 1240], task: 'למצוא את הכלב של ליאור', back: 'להחזיר את הכלב לליאור', thx: 'באדי! התגעגעתי! תודה שעזרת לי!', pay: 14 },
  { id: 'orng', n: 'סבא משה', x: 3060, y: 985, look: LK({ ...old, h: 'short', beard: '#e8e3ec', c1: '#7ccf9a', c2: '#a8683a' }), ask: 'אוי, השקית נקרעה וכל התפוזים התגלגלו! תעזרי לי לאסוף?', ty: 'find', it: 'orange', at: [[2950, 930], [3180, 990], [3260, 925], [2900, 995], [3130, 945]], task: 'לאסוף את התפוזים של סבא משה', thx: 'אספת את כולם! תודה, לב של זהב!', pay: 10 },
  { id: 'clean', n: 'דנה הגננת', x: 620, y: 1990, look: LK({ h: 'pony', out: 'over', c1: '#ffcb3c', c2: '#5cae4a', acc: 'hat', lash: 1 }), ask: 'מישהו השאיר זבל בפארק. תעזרי לי לאסוף כדי שיהיה נקי ויפה?', ty: 'find', it: 'trash', at: [[470, 2090], [760, 2130], [860, 2010], [560, 2220]], task: 'לאסוף את הזבל בפארק', thx: 'הפארק נקי! החיות והפרחים אומרים תודה!', pay: 10 },
  { id: 'tour', n: 'תום התייר', x: 1330, y: 1640, look: LK({ skin: '#ffe0c7', hair: '#e8b04a', eye: '#3f86c9', c1: '#ff8b4a', c2: '#d9b77c', acc: 'hat' }), ask: 'שלום! אני חדש בעיר ואני רעב. איפה הפיצריה? תראי לי את הדרך?', ty: 'lead', to: [400, 1625], task: 'להביא את תום לפיצריה', thx: 'ממ, איזה ריח טוב! תודה שעזרת לי!', pay: 12 },
  { id: 'cake', n: 'רותי', x: 2460, y: 660, look: LK({ h: 'bob', hair: '#2f2433', skin: '#9c6240', out: 'dress', c1: '#e8483f', lash: 1 }), ask: 'לסבא יוסי יש היום יום הולדת! תביאי לו את המתנה הזאת?', ty: 'give', it: 'box', to: [2990, 1640], who: { n: 'סבא יוסי', look: LK({ ...old, h: 'short', beard: '#ffffff', skin: '#eab083', c1: '#4fb0e0', c2: '#8a5535', cane: 1 }) }, task: 'להביא את המתנה לסבא יוסי', thx: 'בשבילי? איזו הפתעה! תודה שהבאת לי אותה!', pay: 12 },
  { id: 'key', n: 'יעל', x: 3420, y: 1640, look: LK({ h: 'long', hair: '#a56a3c', out: 'skirt', c1: '#3fc1ae', c2: '#ffcb3c', lash: 1, acc: 'glass' }), ask: 'אני לא מוצאת את המפתח של הבית! אולי הוא נפל בפארק. תחפשי איתי?', ty: 'find', it: 'key', at: [[3560, 2140]], task: 'למצוא את המפתח של יעל בפארק', thx: 'המפתח! עכשיו אפשר להיכנס הביתה. תודה!', pay: 12 },
  { id: 'sad', n: 'גיל', x: 1200, y: 2010, look: LK({ skin: '#eab083', out: 'star', c1: '#e8483f', c2: '#4b4058', kid: 1, sad: 1 }), ask: 'אף אחד לא משחק איתי...', ty: 'pick', o: [['בוא נשחק ביחד!', 1], ['ללכת משם', 0]], thx: 'באמת? יש! את חברה טובה. קחי, זה בשבילך!', no: 'עצוב להיות לבד... אולי נשחק בפעם אחרת.', pay: 6 },
  { id: 'fall', n: 'מיקה', x: 3760, y: 640, look: LK({ skin: '#6f432c', hair: '#2f2433', h: 'pig', out: 'dress', c1: '#a77ad6', kid: 1, lash: 1, sad: 1 }), ask: 'נפלתי מהקורקינט והברך כואבת לי...', ty: 'pick', o: [['לעזור לה לקום ולשים פלסטר', 1], ['לצחוק עליה', 0]], thx: 'עכשיו כבר פחות כואב. תודה שעזרת לי!', no: 'זה לא נעים כשצוחקים. אני אבקש עזרה ממישהו אחר.', pay: 6 },
  { id: 'line', n: 'עומר', x: 1000, y: 965, look: LK({ hair: '#e8b04a', c1: '#ffcb3c', c2: '#7ccf5f', kid: 1 }), ask: 'יש לי גלידה, ולחבר שלי אין. מה כדאי לעשות?', ty: 'pick', o: [['לתת לו לטעום', 1], ['להתחבא ולאכול לבד', 0]], thx: 'רעיון מעולה! ככה לשנינו כיף. תודה!', no: 'אז החבר שלי יהיה עצוב... אני דווקא אתן לו לטעום.', pay: 6 },
  { id: 'lost', n: 'כלב קטן לבד', an: 'pupW', btn: 'ללטף את הכלב', x: 4300, y: 965, look: LK({}), ask: 'הכלב הזה הלך לאיבוד! על הקולר כתוב: לוקי. בואי נמצא את הבעלים שלו!', ty: 'owner', go: 'למצוא את הבעלים!', at: [[3850, 650], [4760, 640], [4700, 965], [3900, 1640]], task: 'לשאול אנשים: של מי הכלב לוקי?', thx: 'לוקי! חיפשתי אותך בכל מקום! תודה רבה שהבאת אותו!', pay: 18, love: 2 },
  { id: 'lost2', n: 'חתולה קטנה לבד', an: 'kitO', btn: 'ללטף את החתולה', x: 1850, y: 640, look: LK({}), ask: 'החתולה הזאת הלכה לאיבוד! על הקולר כתוב: קלמנטינה. בואי נמצא את הבעלים שלה!', ty: 'owner', go: 'למצוא את הבעלים!', at: [[1480, 965], [2250, 965], [2620, 640], [1220, 1210]], task: 'לשאול אנשים: של מי החתולה?', thx: 'קלמנטינה! איזה מזל שמצאת אותה! תודה!', pay: 18, love: 2 },
  { id: 'wallet', n: 'ארנק על הרצפה', an: 'wallet', btn: 'להרים את הארנק', x: 2380, y: 960, look: LK({}), ask: 'מצאת ארנק! יש בו 20 שקלים, ותמונה של דני. דני גר ליד הלונה פארק. מה תעשי?', ty: 'give', it: 'wallet', to: [5350, 1640], who: { n: 'דני', look: LK({ hair: '#5a3425', skin: '#eab083', c1: '#3fc1ae', c2: '#4b4058', acc: 'glass', sad: 1 }) }, task: 'להחזיר לדני את הארנק', thx: 'הארנק שלי! יש בו כסף למתנה לאמא. תודה שהחזרת לי! קחי פרס.', pay: 20, love: 2 },
  { id: 'kid', n: 'רוני הקטנה', x: 5860, y: 1640, look: LK({ h: 'pig', hair: '#2f2433', out: 'dress', c1: '#4fb0e0', kid: 1, lash: 1, sad: 1 }), ask: 'הלכתי לאיבוד! אמא שלי אמרה שניפגש ליד הגלידריה. תבואי איתי?', ty: 'lead', to: [5835, 640], task: 'להביא את רוני לאמא, ליד הגלידריה', thx: 'הנה אמא! תודה ששמרת עליי!', pay: 14 },
  { id: 'bags', n: 'רחל', x: 4120, y: 1640, look: LK({ ...old, h: 'bob', out: 'dress', c1: '#7a8fd0', lash: 1 }), ask: 'קניתי המון ירקות והסלים כבדים. תעזרי לי לסחוב לבית הדירות?', ty: 'lead', to: [3415, 1630], task: 'לעזור לרחל עם הסלים עד בית הדירות', thx: 'הגענו! איזו עזרה גדולה! תודה, מתוקה.', pay: 12 },
  { id: 'post', n: 'זיו הדוור', x: 3300, y: 965, look: LK({ c1: '#e8483f', c2: '#4b4058', acc: 'cap', skin: '#c98a5b', hair: '#2f2433' }), ask: 'יש לי מכתב חשוב, והאופניים שלי התקלקלו. תביאי אותו לאורית?', ty: 'give', it: 'letter', to: [4660, 1640], who: { n: 'אורית', look: LK({ h: 'curly', hair: '#a56a3c', out: 'dress', c1: '#7ccf5f', lash: 1 }) }, task: 'להביא את המכתב לאורית, ליד חנות החיות', thx: 'מכתב מסבתא שלי! חיכיתי לו כל כך! תודה!', pay: 12 },
  { id: 'pizz', n: 'מרקו הפיצאי', x: 690, y: 1640, look: { ...SELL.pizza.look }, ask: 'הפיצה הזאת חמה וטעימה, ונועם מחכה לה! תביאי לו אותה?', ty: 'give', it: 'pizza', to: [2700, 960], who: { n: 'נועם', look: LK({ h: 'curly', hair: '#c65f2c', out: 'star', c1: '#a77ad6', c2: '#4fb0e0', kid: 1 }) }, task: 'להביא את הפיצה לנועם', thx: 'פיצה! ועוד חמה! תודה רבה!', pay: 12 },
  { id: 'flow', n: 'אלון', x: 5120, y: 2010, look: LK({ hair: '#e8b04a', c1: '#8fd0f5', c2: '#a8683a', kid: 1 }), ask: 'לאמא שלי יש יום הולדת! תעזרי לי לקטוף פרחים ורודים לזר?', ty: 'find', it: 'flow', at: [[4860, 2090], [5060, 2230], [5420, 2100], [5330, 2360]], task: 'לאסוף פרחים לזר של אלון', thx: 'איזה זר יפה! אמא תשמח כל כך! תודה!', pay: 10 },
  { id: 'duck', n: 'שירה', x: 2560, y: 1990, look: LK({ h: 'long', hair: '#c65f2c', out: 'skirt', c1: '#ffcb3c', c2: '#7ccf5f', lash: 1, kid: 1, sad: 1 }), ask: 'הברווזונים התפזרו בפארק, ואמא ברווזה מחכה להם באגם! תעזרי לי?', ty: 'find', it: 'duckl', at: [[1860, 2130], [2620, 2180], [2720, 2380], [1960, 2430]], task: 'לאסוף את הברווזונים', thx: 'כל הברווזונים חזרו לאמא! קוואק קוואק, זה אומר תודה!', pay: 14 },
  { id: 'bric', n: 'יונתן', x: 5450, y: 960, look: LK({ skin: '#9c6240', hair: '#2f2433', out: 'star', c1: '#e8483f', c2: '#3f86c9', kid: 1, sad: 1 }), ask: 'הקופסה נפתחה וכל הלגו שלי נפל ברחוב! תעזרי לי לאסוף?', ty: 'find', it: 'brick', at: [[5300, 930], [5380, 995], [5580, 925], [5680, 985], [5210, 985]], task: 'לאסוף את הלגו של יונתן', thx: 'כל החלקים כאן! עכשיו אבנה חללית! תודה!', pay: 12 },
  { id: 'ball', n: 'עדן', x: 6000, y: 2000, look: LK({ h: 'pony', hair: '#5a3425', out: 'pants', c1: '#7ccf5f', c2: '#ff8b4a', kid: 1, lash: 1 }), ask: 'בעטתי חזק מדי והכדור עף רחוק. ראית אותו?', ty: 'find', it: 'ball', at: [[6420, 2330]], task: 'למצוא את הכדור של עדן בפארק', thx: 'יש! הכדור שלי! רוצה לשחק איתי פעם?', pay: 10 },
  { id: 'queue', n: 'ליה', x: 4560, y: 640, look: LK({ h: 'bob', hair: '#a56a3c', out: 'dress', c1: '#ff8b4a', kid: 1, lash: 1 }), ask: 'יש תור ארוך לקולנוע, ואני ממש רוצה להיכנס. מה כדאי לעשות?', ty: 'pick', o: [['לחכות בתור בסבלנות', 1], ['לדחוף ולעקוף', 0]], thx: 'צודקת. ובינתיים אפשר לדבר עם חברים! תודה!', no: 'אבל אז אחרים ייפגעו. עדיף לחכות בתור.', pay: 6 },
  { id: 'new', n: 'אדם', x: 6300, y: 640, look: LK({ skin: '#6f432c', hair: '#2f2433', h: 'curly', out: 'over', c1: '#ffcb3c', c2: '#3f86c9', kid: 1, sad: 1 }), ask: 'אני חדש בשכונה ואין לי עדיין חברים...', ty: 'pick', o: [['נעים להכיר! בוא איתי', 1], ['להתעלם ממנו', 0]], thx: 'איזה כיף! עכשיו יש לי חברה! תודה!', no: 'עכשיו אני עוד יותר לבד...', pay: 6 },
  { id: 'sorry', n: 'נדב', x: 1450, y: 1640, look: LK({ hair: '#c65f2c', c1: '#a77ad6', c2: '#4b4058', kid: 1, sad: 1 }), ask: 'שברתי בטעות את הצעצוע של אחותי. מה לעשות?', ty: 'pick', o: [['לספר לה ולבקש סליחה', 1], ['להחביא את הצעצוע', 0]], thx: 'סיפרתי לה, והיא סלחה לי. עכשיו נתקן ביחד. תודה!', no: 'היא תחפש אותו ותהיה עצובה. עדיף לספר לה את האמת.', pay: 6 },
];
const DANI = { id: 'dani', n: 'דני', x: 5350, y: 1640, look: LK({ hair: '#5a3425', skin: '#eab083', c1: '#3fc1ae', c2: '#4b4058', acc: 'glass', sad: 1 }), ty: 'dani', ask: 'איבדתי את הארנק שלי, והיה בו כסף למתנה לאמא. ראית אותו?' };
const PET = { x: 0, y: 0, path: [], t: 0 };
const live = () => NPC.filter(n => n.q && !n.done);
function addNpc() { const have = NPC.map(n => n.q?.id), f = QT.filter(q => !have.includes(q.id) && !(S.wal && q.id === 'wallet') && q.id !== addNpc.last && Math.hypot(q.x - PL.x, q.y - PL.y) > 260); if (!f.length) return; const q = pick(f); NPC.push({ q, n: q.n, look: { ...q.look }, x: q.x, y: q.y, hx: q.x, path: [], dx: .3, moving: 0 }); }
function startQ(n) {
  const q = n.q; Q = { q, n, got: 0 }; n.act = 1; if (q.ty === 'find') ITEMS = q.at.map(([x, y]) => ({ a: q.it, x, y })); if (q.ty === 'pet') ITEMS = [{ a: q.it, x: q.at[0], y: q.at[1], pet: 1 }];
  if (q.ty === 'lead') { off(); toast(q.id === 'granny' ? 'נותנים יד, מסתכלים לשני הצדדים וחוצים!' : `הולכים ביחד עם ${n.n}`, 1); }
  if (q.ty === 'owner') { // שלושה אנשים, ורק אחד מהם הוא הבעלים
    const cs = shuf([['#e8483f', 'אדומה'], ['#4fb0e0', 'תכולה'], ['#ffcb3c', 'צהובה'], ['#7ccf5f', 'ירוקה']]), ps = shuf(q.at).slice(0, 3), nm = shuf([['אביב', 'short'], ['תמר', 'long'], ['עמית', 'curly'], ['שקד', 'bob']]), ow = Math.random() < .3 ? 0 : 1 + (Math.random() * 2 | 0); ps.sort((a, b) => Math.hypot(a[0] - n.x, a[1] - n.y) - Math.hypot(b[0] - n.x, b[1] - n.y));
    Q.pet = { a: q.an, x: n.x, y: n.y, path: [] }; Q.shirt = cs[ow][1]; Q.ex = ps.map(([x, y], i) => ({ n: nm[i][0], look: LK({ h: nm[i][1], hair: pick(HCOL.slice(0, 5))[0], skin: pick(SKIN)[0], out: 'pants', c1: cs[i][0], c2: '#4b4058', sad: i === ow }), x, y, path: [], dx: .2, moving: 0, cand: i === ow ? 2 : 1 })); NPC.push(...Q.ex); } if (q.ty === 'give') { Q.who = { n: q.who.n, look: q.who.look, x: q.to[0], y: q.to[1], path: [], dx: 0, moving: 0, tgt: 1 }; NPC.push(Q.who); }
  taskUI();
}
function taskUI() { const e = $('#task'); e.hidden = !Q; if (Q) e.firstElementChild.textContent = (Q.clue ? `לחפש מישהו עם חולצה ${Q.shirt}` : Q.back ? (Q.q.back || `לחזור אל ${Q.n.n}`) : Q.q.task) + (Q.q.ty === 'find' && Q.q.at.length > 1 && !Q.back ? ` (${Q.got} מתוך ${Q.q.at.length})` : ''); }
$('#task').firstElementChild.onclick = () => speak($('#task').firstElementChild.textContent, 1);
function dropQ() { if (!Q) return; const n = Q.n; n.act = 0; n.x = n.q.x; n.y = n.q.y; n.path = []; n.moving = 0; if (Q.who) NPC.splice(NPC.indexOf(Q.who), 1); if (Q.ex) NPC = NPC.filter(e => !Q.ex.includes(e)); ITEMS = []; Q = null; taskUI(); }
$('#taskX').onclick = () => { sfx.tap(); dropQ(); toast('אפשר לעזור גם אחר כך'); };
function endQ(speaker, n, q) {
  speaker.look.sad = 0; const mine = Q?.q === q, pet = mine && Q.pet; dialog({ ...speaker.look, sad: 0 }, speaker.n, q.thx, [[`קיבלתי ${q.pay} ₪!`, () => { pay(q.pay); love(q.love || 1); confetti(); setTimeout(() => busy() || gift(), 900); }]]); sfx.win();
  n.done = q.an ? .01 : 6; n.act = q.an ? 1 : 0; n.look.sad = 0; if (pet) speaker.pet = pet.a; addNpc.last = q.id; if (!mine) return; if (Q.who) Q.who.done = 6; if (Q.ex) for (const e of Q.ex) e.done = 6; ITEMS = []; Q = null; taskUI();
}
function talk(n) {
  PL.dx = clamp((n.x - PL.x) / 30, -1, 1); n.dx = -PL.dx; const q = n.q;
  if (n.tgt && !n.done) return endQ(n, Q.n, Q.q);
  if (n.cand && !n.done) { if (n.cand === 2) return endQ(n, Q.n, Q.q); const first = !n.asked; n.asked = 1; Q.clue = 1; taskUI(); return dialog(n.look, n.n, first ? `לא, ${Q.q.an === 'kitO' ? 'החתולה הזאת לא שלי' : 'הכלב הזה לא שלי'}. אבל ראיתי מישהו עם חולצה ${Q.shirt} שמחפש!` : `${Q.q.an === 'kitO' ? 'היא לא שלי' : 'הוא לא שלי'}. חפשי מישהו עם חולצה ${Q.shirt}.`, [['תודה על העזרה!']]); }
  if (q?.ty === 'dani') return dani(n);
  if (!q || n.done) return hello(n);
  if (Q?.n === n) { if (Q.back) return endQ(n, n, q); return dialog(n.look, n.n, q.ask, [['אני בדרך!']]); }
  if (q.ty === 'pick') { const ask = () => dialog(n.look, n.n, q.ask, (q.sh = q.sh || shuf(q.o)).map(o => [o[0], () => { if (o[1]) endQ(n, n, q); else { sfx.bad(); q.sh = null; n.done = 6; n.act = 0; addNpc.last = q.id; dialog({ ...n.look, sad: 1 }, n.n + ' ✗', q.no, [['אוי, סליחה']]); } }, 'y'])); return ask(); }
  if (Q) return dialog(n.look, n.n, 'אני רואה שאת כבר עוזרת למישהו. תבואי אליי אחר כך?', [['בטח!']]);
  if (q.id === 'wallet') return dialog('wallet', q.n, q.ask, [['להחזיר לדני', () => startQ(n)], ['לשמור לעצמי', () => { S.wal = 1; pay(20); n.done = .01; n.act = 1; addDani(); toast('שמרת את הכסף. דני עדיין מחפש את הארנק שלו...', 1); }, 'y']]);
  if (q.an) return dialog(q.an, q.n, q.ask, [[q.go, () => startQ(n)], ['אולי אחר כך']]);
  dialog(n.look, n.n, q.ask, [['כן, בשמחה!', () => startQ(n)], ['אולי אחר כך']]);
}
function addDani() { NPC.push({ q: DANI, n: DANI.n, look: { ...DANI.look }, x: DANI.x, y: DANI.y, path: [], dx: .3, moving: 0 }); }
function dani(n) { // מי ששמרה את הארנק יכולה תמיד להתחרט ולהחזיר
  dialog(n.look, n.n, DANI.ask, [['כן, הנה הארנק שלך', () => { if (S.money < 20) return dialog(n.look, n.n, 'אבל חסר בו כסף... תחזרי אליי כשיהיו לך 20 שקלים?', [['בסדר, אני אחזור']]); S.wal = 0; pay(-20); endQ(n, n, { id: 'dani', ty: 'dani', thx: 'תודה שסיפרת לי את האמת! זה היה אמיץ. הנה, זה בשבילך.', pay: 10 }); }], ['לא ראיתי', () => dialog(n.look, n.n, 'טוב... אני אמשיך לחפש.', [['להתראות']])]]);
}
const HI = ['שלום {שם}! איזה יום יפה!', 'היי! ראית את הסקווישי החדשים בחנות?', 'בוקר טוב! איזה כיף לפגוש אותך.', 'שלום שלום! את תמיד כל כך נחמדה.', 'היי! אני בדרך לבית הקפה.', 'שלום! תזכרי לחצות רק במעבר חציה.', 'היי {שם}! הבגדים שלך ממש יפים.', 'שלום! במשחקיה אפשר לזכות בסקווישי!', 'היי! היית כבר בקולנוע?', 'שלום! הגלידה פה ממש טעימה.', 'היי! בספרייה יש סיפורים יפים.', 'היי! במכולת אפשר לעזור לסדר מדפים.', 'היי {שם}! בלונה פארק יש רכבת הרים!', 'היי! בבית הספר לומדים גם אנגלית.'];
function hello(n) { sfx.pop(); n.wave = 2; PL.wave = 2; const s = pick(HI).replace('{שם}', () => S.name); n.say = s; n.sayT = 4; speak(s); if (!n.met) { n.met = 1; if (Math.random() < .35) { love(); toast('אמרת שלום יפה וקיבלת לב!'); } } }
function knock(b) {
  sfx.tap(); tone(180, .08, 'square', .08); tone(180, .08, 'square', .08, .18); const look = b.nb || (b.nb = randLook(Math.random() < .4));
  dialog(look, b.n, pick(['דינג דונג! שלום {שם}, איזה כיף שבאת לבקר!', 'שלום! אפינו עוגיות. רוצה לטעום?', 'היי {שם}! אנחנו משחקים עכשיו. בואי שוב אחר כך!', 'שלום שכנה! תודה שבאת להגיד שלום.']), [['תודה, להתראות!', () => { if (!b.v || T - b.v > 180) { b.v = T; if (Math.random() < .5) { pay(2); toast('השכנים נתנו לך 2 ₪ במתנה'); } else love(); } }]]);
}
// ===== נסיעה, כניסה, מונית =====
function off() { if (!PL.ride) return; VEH.push({ k: PL.ride, x: PL.x + 50, y: clamp(PL.y + 4, 580, 2500) }); PL.ride = null; }
function on(v) { if (Q?.q.ty === 'lead') return toast(`עכשיו הולכים ברגל עם ${Q.n.n}`, 1); off(); PL.x = v.x; PL.y = v.y; VEH.splice(VEH.indexOf(v), 1); PL.ride = v.k; sfx.good(); if (!S.tips.helm) { S.tips.helm = 1; toast('שמים קסדה ויוצאים לדרך!', 1); } }
function goIn(b) { off(); PL.path = []; PL.x = doorX(b); PL.y = 600; if (b.y > 1000) PL.y = 1600; PET.x = PL.x + 60; PET.y = PL.y + 6; PL.up = 0; S.x = PL.x; S.y = PL.y; save(); if (!b.room) return knock(b); sfx.good(); hush(); curtain(() => b.room === 'clothes' ? maker(3) : openRoom(b.room)); }
function places(title, sub, f) { modal(`<h2>${title}</h2><p>${sub}</p><div class="places">${B.filter(b => b.room).map(b => `<button data-b="${b.id}">${ic(b.ic, 64)}${b.n}</button>`).join('')}<button data-b="park">${ic('tree', 64)}הפארק</button></div><div class="row"><button class="b w" data-x>לסגור</button></div>`, m => m.querySelectorAll('[data-b]').forEach(e => e.onclick = () => { sfx.tap(); m.hidden = true; const b = B.find(b => b.id === e.dataset.b); f(b ? doorX(b) : 1280, b ? b.y + 45 : 2080, b); })); }
$('#bMap').onclick = () => { sfx.tap(); places('לאן הולכים?', 'בוחרים מקום, והדמות הולכת לשם לבד', (x, y, b) => go(x, y, b && (() => goIn(b)))); };
const taxi = () => places('מונית!', 'נסיעה עולה 2 ₪', (x, y) => { if (Q?.q.ty === 'lead') return toast(`עכשיו הולכים ברגל עם ${Q.n.n}`, 1); if (S.money < 2) { sfx.bad(); return toast('צריך 2 ₪ למונית', 1); } off(); sfx.horn(); curtain(() => { pay(-2); PL.x = x; PL.y = y; PL.path = []; cam.x = null; PET.x = x + 60; PET.y = y; if (Q?.pet) { Q.pet.x = x + 40; Q.pet.y = y; } toast('הגענו! נסיעה טובה', 1); }); });

// ===== התחלה =====
function resetCity() {
  Object.assign(PL, { x: S.x, y: S.y, path: [], ride: null }); PET.x = PL.x + 60; PET.y = PL.y; VEH = VEH0.map(([k, x, y]) => ({ k, x, y })); NPC = []; ITEMS = []; Q = null; taskUI();
  PEDS = Array.from({ length: 24 }, (_, i) => { const z = i % 4, x = R(100, W - 100); let y = rnY(z); if (inPond(x, y, 20)) y = 1960; return { x, y, z, path: [], look: randLook(Math.random() < .4), wait: R(0, 4), dx: .3, moving: 0, v: R(60, 95), dog: Math.random() < .2 }; });
  CARS_ = []; for (const [ry, n] of [[0, 5], [1, 5]]) for (const d of [1, -1]) for (let i = 0; i < 5; i++) { const k = pick(['car', 'car', 'car', 'taxi', 'van', 'bus']); CARS_.push({ x: i * 1400 + R(0, 600), y: [[785, 880], [1785, 1880]][ry][d > 0 ? 1 : 0], ry, d, k, col: k === 'taxi' ? '#ffd034' : k === 'van' ? '#ffffff' : k === 'bus' ? '#5cbf8a' : pick(CARS), v: 0, m: R(170, 235) }); }
  STARS = []; for (let i = 0; i < 14; i++) newStar(); for (let i = 0; i < 11; i++) addNpc(); if (S.wal) addDani(); if (!S.made) { NPC = NPC.filter(n => n.q.id !== 'granny'); }
}
function newStar() { const z = Math.random() * 4 | 0, x = R(80, W - 80); let y = rnY(z); if (inPond(x, y, 30)) y = 1950; STARS.push({ x, y }); }
function intro() {
  S.tips.v2 = 1;
  PL.x = 1150; PL.y = 640; if (!NPC.some(n => n.q?.id === 'granny')) { const q = QT[0]; NPC.push({ q, n: q.n, look: { ...q.look }, x: q.x, y: q.y, path: [], dx: .5, moving: 0 }); }
  setTimeout(() => dialog(SELL.squishy.look, 'אורי המוכר', 'שלום {שם}! ברוכה הבאה לעיר הסקווישי! אני אורי, המוכר בחנות הסקווישי.', [['היי אורי!', () => dialog(SELL.squishy.look, 'אורי המוכר', 'לוחצים על הרחוב כדי ללכת, ועל חנות כדי להיכנס. מי שיש מעליו סימן קריאה צריך עזרה. בהצלחה!', [['יאללה, מתחילים!', () => { au(); toast('אפשר להיכנס לחנות או לעזור לסבתא שושנה'); }]])]]), 500);
}

// ===== קלט =====
const cam = { x: null, y: 0, k: 1, w: 0, h: 0 }, keys = {}; let hold = null;
const world = e => [cam.x + e.clientX / cam.k, cam.y + e.clientY / cam.k];
function tapAt(x, y) {
  const hit = (o, h = 150, r = 46) => Math.abs(o.x - x) < r && y < o.y + 18 && y > o.y - h;
  const n = NPC.concat(PEDS).filter(o => !(o.q?.an && o.act) && hit(o)).sort((a, b) => !!(b.q || b.tgt || b.cand) - !!(a.q || a.tgt || a.cand) || b.y - a.y)[0]; if (n && !(n.act && Q?.q.ty === 'lead')) { if (Math.hypot(n.x - PL.x, n.y - PL.y) < 95) { PL.path = []; return talk(n); } n.hold = 9; const s = PL.x < n.x ? -62 : 62; return go(n.x + s, n.y + 2, () => { if (Math.hypot(n.x - PL.x, n.y - PL.y) < 160) talk(n); }); }
  const v = VEH.find(o => hit(o, 80, 60)); if (v) return go(v.x, v.y, () => VEH.includes(v) && on(v));
  const tx = DEC.find(o => o.k === 'taxiS' && hit(o, 160, 50)); if (tx) return go(tx.x - 40, tx.y - 5, taxi);
  const b = B.find(b => x > b.x - 10 && x < b.x + b.w + 10 && y < b.y + 8 && y > b.y - b.h - 130); if (b) return go(doorX(b), b.y + 32, () => goIn(b));
  const car = CARS_.find(o => Math.abs(o.x - x) < 110 && y < o.y && y > o.y - 100); if (car) { sfx.horn(); return; }
  go(x, y);
}
cv.addEventListener('pointerdown', e => { au(); if (busy() || !S.made) return; const [x, y] = world(e); hold = { id: e.pointerId, e, t: performance.now(), x: e.clientX, y: e.clientY }; PL.tap = { x, y, t: .5 }; tapAt(x, y); });
addEventListener('pointermove', e => { if (hold?.id === e.pointerId) hold.e = e; });
for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, () => { if (hold?.on) PL.path = []; hold = null; });
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; keys[e.code] = 1; if (/Arrow|Space/.test(e.code) && !busy()) e.preventDefault(); if (e.code === 'Space' && !busy() && !e.repeat) $('#acts button')?.click(); });
addEventListener('keyup', e => keys[e.code] = 0);
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });

// כפתורי פעולה לפי מה שקרוב
let actK = '';
function acts() {
  const L = [], near2 = (o, d = 95) => Math.hypot(o.x - PL.x, o.y - PL.y) < d;
  if (!PL.moving) { const n = NPC.find(n => near2(n) && !n.done && !(n.act && !Q?.back)); if (n) L.push([n.q?.btn || `לדבר עם ${n.n}`, () => talk(n), '']); const b = B.find(b => Math.abs(doorX(b) - PL.x) < 75 && PL.y - b.y > 0 && PL.y - b.y < 85); if (b) L.push([b.room ? `להיכנס: ${b.n}` : 'לדפוק בדלת', () => goIn(b), 'y']); if (!PL.ride) { const v = VEH.find(v => near2(v, 85)); if (v) L.push([v.k === 'bike' ? 'לעלות על האופניים' : 'לעלות על הקורקינט', () => on(v), 'w']); } if (DEC.some(d => d.k === 'taxiS' && near2(d, 85))) L.push(['להזמין מונית', taxi, 'y']); }
  if (PL.ride) L.push([PL.ride === 'bike' ? 'לרדת מהאופניים' : 'לרדת מהקורקינט', () => { sfx.tap(); off(); }, 'w']);
  const k = L.map(a => a[0]).join(); if (k === actK) return; actK = k; const e = $('#acts'); e.innerHTML = L.slice(0, 3).map((a, i) => `<button class="b ${a[2]}" data-i="${i}">${a[0]}</button>`).join(''); e.querySelectorAll('button').forEach(b => b.onclick = () => { sfx.tap(); L[b.dataset.i][1](); });
}

// ===== עדכון =====
function update(dt) {
  T += dt; PL.boost = Math.max(0, PL.boost - dt); PL.wave = Math.max(0, (PL.wave || 0) - dt); const v = (PL.ride === 'bike' ? 520 : PL.ride ? 430 : 270) * (PL.boost ? 1.3 : 1) * (Q?.q.ty === 'lead' ? .72 : 1);
  if (hold && performance.now() - hold.t > 260 && (hold.on || Math.hypot(hold.e.clientX - hold.x, hold.e.clientY - hold.y) > 14 || performance.now() - hold.t > 500)) hold.on = 1;
  let mx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0), my = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
  if (hold?.on) { const [x, y] = world(hold.e); mx = x - PL.x; my = y - PL.y; if (Math.hypot(mx, my) < 24) mx = my = 0; }
  if (mx || my) { const d = Math.hypot(mx, my), a = mx / d * v * dt, b = my / d * v * dt; PL.path = []; PL.moving = 1; PL.dx = Math.abs(mx) < d * .3 ? 0 : clamp(mx / d * 1.6, -1, 1); PL.up = my < 0 && Math.abs(mx) < d * .5; if (walkable(PL.x + a, PL.y)) PL.x += a; if (walkable(PL.x, PL.y + b)) PL.y += b; }
  else if (step(PL, v, dt) && PL.then) { const f = PL.then; PL.then = null; f(); }
  if (PL.moving) PL.t += dt * (PL.ride ? .9 : 1);
  // כוכבים בדרך
  for (const s of STARS) if (Math.hypot(s.x - PL.x, s.y - PL.y) < 48) { s.x = -1; pay(1); if (!S.tips.star) { S.tips.star = 1; toast('מצאת כוכב! כל כוכב שווה שקל'); } } const c0 = STARS.length; STARS = STARS.filter(s => s.x > 0); while (STARS.length < c0) newStar();
  // זהירות בדרכים
  const road = (PL.y > 700 && PL.y < 892) ? 0 : (PL.y > 1700 && PL.y < 1892) ? 1 : -1; tipT -= dt; if (road >= 0 && tipT < 0 && !XW[road].some(q => Math.abs(q - PL.x) < CW + 25)) { tipT = 14; toast('בטוח יותר לחצות במעבר החציה', 1); }
  // משימה
  if (Q) {
    for (const i of ITEMS) if (!i.g && Math.hypot(i.x - PL.x, i.y - PL.y) < 58) { i.g = 1; if (i.pet) { Q.pet = { a: i.a, x: i.x, y: i.y, path: [] }; Q.back = 1; sfx.good(); toast(`מצאת את ${i.a === 'kitty' ? 'החתול' : 'הכלב'}!`, 1); } else { sfx.pop(); Q.got++; fly(ic(i.a, 60)); if (Q.got === ITEMS.length) { Q.back = 1; sfx.good(); toast('מצאת הכול! עכשיו חוזרים.', 1); } } taskUI(); }
    ITEMS = ITEMS.filter(i => !i.g || !i.pet);
    const f = Q.pet || (Q.q.ty === 'lead' ? Q.n : null); if (f) { const d = Math.hypot(PL.x - f.x, PL.y - f.y); if (d > 1500) { f.x = PL.x + 40; f.y = PL.y; } const to = Q.q.ty === 'lead' && Math.hypot(PL.x - Q.q.to[0], PL.y - Q.q.to[1]) < 170; f.path = to ? [[...Q.q.to]] : d > (Q.pet ? 62 : 56) ? (zone(f.x, f.y) === zone(PL.x, PL.y) || d < 330 ? [[PL.x, PL.y]] : route(f, PL.x, PL.y)) : []; f.t = (f.t || 0) + dt; step(f, Q.pet ? 560 : 300, dt); }
    if (Q.q.ty === 'lead') { const [tx, ty] = Q.q.to, n = Q.n, ok = Q.q.id === 'granny' ? n.y > 912 && PL.y > 912 : Math.hypot(n.x - tx, n.y - ty) < 130; if (ok) { PL.path = []; hold = null; endQ(n, n, Q.q); } }
  }
  if (S.pet) { PET.t += dt; const d = Math.hypot(PL.x - PET.x, PL.y - PET.y); if (d > 1400) { PET.x = PL.x + 50; PET.y = PL.y; } PET.path = d > 88 ? (zone(PET.x, PET.y) === zone(PL.x, PL.y) || d < 330 ? [[PL.x, PL.y]] : route(PET, PL.x, PL.y)) : []; step(PET, d > 260 ? 620 : 380, dt); }
  for (const n of NPC) { if (n.wave) n.wave = Math.max(0, n.wave - dt); if (n.sayT) n.sayT = Math.max(0, n.sayT - dt); if (n.done) { n.done -= dt; if (n.done <= 0) n.gone = 1; } } if (NPC.some(n => n.gone)) { NPC = NPC.filter(n => !n.gone); while (live().length < 11) { const c = NPC.length; addNpc(); if (NPC.length === c) break; } }
  // עוברי אורח
  for (const p of PEDS) { p.t = (p.t || 0) + dt; if (p.wave) p.wave = Math.max(0, p.wave - dt); if (p.sayT) { p.sayT = Math.max(0, p.sayT - dt); p.moving = 0; continue; } if (p.hold) { p.hold = Math.max(0, p.hold - dt); p.moving = 0; if (Math.hypot(p.x - PL.x, p.y - PL.y) < 120) p.hold = Math.min(p.hold, 1); continue; } if (p.path.length) { step(p, p.v, dt); if (!p.path.length) p.wait = R(1, 6); } else if ((p.wait -= dt) < 0) { let y = rnY(p.z), x = clamp(p.x + R(-700, 700), 60, W - 60); if (Math.random() < .12) { p.z = clamp(p.z + pick([-1, 1]), 0, 3); y = rnY(p.z); } p.path = route(p, x, y); } }
  // מכוניות: תמיד עוצרות לאנשים
  const ppl = [PL, ...PEDS]; if (Q?.q.ty === 'lead') ppl.push(Q.n); if (Q?.pet) ppl.push(Q.pet); if (S.pet) ppl.push(PET);
  for (const c of CARS_) { let gap = 9999; const L = c.k === 'bus' ? 128 : 100, r = [Y.r1, Y.r2][c.ry];
    for (const p of ppl) { if (p.y < r[0] - 8 || p.y > r[1] + 8) continue; const d = (p.x - c.x) * c.d; const zeb = XW[c.ry].some(q => Math.abs(q - p.x) < CW + 20); if (d > -20 && (zeb || Math.abs(p.y - c.y + 12) < 85)) gap = Math.min(gap, d - L - (zeb ? 85 : 45)); }
    for (const o of CARS_) if (o !== c && o.y === c.y) { let d = (o.x - c.x) * c.d; if (d < 0) d += W + 800; gap = Math.min(gap, d - L - (o.k === 'bus' ? 128 : 100) - 36); }
    const tv = gap < 0 ? 0 : Math.min(c.m, gap * 1.6); c.v += clamp(tv - c.v, -900 * dt, 160 * dt); if (gap < 0) c.v = 0; c.x += c.v * c.d * dt; if (c.x > W + 400) c.x = -400; if (c.x < -400) c.x = W + 400;
  }
  if ((S._t = (S._t || 0) + dt) > 4) { S._t = 0; S.x = PL.x; S.y = PL.y; save(); }
}

// ===== ציור =====
function ground(c, x0, y0, x1, y1, t) {
  const F = (col, y, h) => { if (y < y1 && y + h > y0) { c.fillStyle = col; c.fillRect(x0, y, x1 - x0, h); } };
  if (y0 < 430) { const g = c.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#6fc5f0'); g.addColorStop(1, '#d9f3fb'); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, 440);
    const px = x0 * .55; for (let i = Math.floor((x0 - px) / 420) - 1; i * 420 + px < x1 + 300; i++) { const x = i * 420 + px + ((t * 6) % 420), y = 60 + (((i % 3) + 3) % 3) * 38; pt3(c, x, y); }
    const hx = x0 * .3; for (let i = Math.floor((x0 - hx) / 260) - 1; i * 260 + hx < x1 + 300; i++) { const x = i * 260 + hx; el(c, x, 390, 200, 120 + ((i * 7) % 3) * 14, '#a5dcc4'); } for (let i = Math.floor((x0 - hx) / 210) - 1; i * 210 + hx < x1 + 300; i++) el(c, i * 210 + hx + 90, 430, 160, 104 + ((i * 5) % 3) * 12, '#8ed08a'); }
  F('#9ad760', 400, 200); F('#8cca55', 548, 14);
  F('#a5dc6a', 1010, 570); F('#a5dc6a', 1950, 800);
  c.fillStyle = '#b8e67c'; for (let x = Math.floor(x0 / 330) * 330; x < x1; x += 330) for (const y of [1080, 2070, 2230, 2400, 2540]) { c.beginPath(); c.ellipse(x + (y * 7 % 210), y, 150, 26, 0, 0, TAU); c.fill(); }
  for (const p of PROM) if (p + PW > x0 && p - PW < x1) { c.fillStyle = '#c99a62'; c.fillRect(p - PW - 6, 1000, PW * 2 + 12, 590); c.fillStyle = '#f7dfb4'; c.fillRect(p - PW, 1000, PW * 2, 590); c.fillStyle = '#ebcb95'; for (let y = 1030; y < 1570; y += 46) for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(p - 78 + i * 52 + (y / 46 % 2 | 0) * 12, y, 17, 11, 0, 0, TAU); c.fill(); } }
  for (const [a, b] of [[562, 690], [900, 1018], [1562, 1690], [1900, 1955]]) { if (b < y0 || a > y1) continue; F('#fbe8c8', a, b - a); c.fillStyle = '#efd3a5'; for (let x = Math.floor(x0 / 90) * 90; x < x1; x += 90) c.fillRect(x, a, 3, b - a); c.fillRect(x0, (a + b) / 2, x1 - x0, 3); }
  for (const [a, b, X] of [[690, 900, XW[0]], [1690, 1900, XW[1]]]) { if (b < y0 || a > y1) continue; F('#8a8fa3', a, b - a); F('#5b3420', a - 3, 4); F('#d9c4a0', a - 11, 8); F('#d9c4a0', b, 8); F('#5b3420', b - 1, 4); c.fillStyle = '#fff6da'; for (let x = Math.floor(x0 / 120) * 120; x < x1; x += 120) c.fillRect(x, (a + b) / 2 - 4, 62, 7);
    for (const q of X) { c.fillStyle = '#8a8fa3'; c.fillRect(q - CW - 6, a + 4, CW * 2 + 12, b - a - 8); for (let y = a + 12; y < b - 14; y += 33) rr(c, q - CW, y, CW * 2, 19, 5, '#fffdf5'); } }
  if (y1 > 2080) { grp(c, () => { el(c, POND.x, POND.y, POND.a, POND.b, '#f3d79c'); }, 3, '#6a7a3a'); el(c, POND.x, POND.y, POND.a - 16, POND.b - 13, '#5cc0e8'); el(c, POND.x - 20, POND.y - 12, POND.a - 60, POND.b - 40, '#7fd3f2'); for (let i = 0; i < 5; i++) st(c, `M${POND.x - 170 + i * 74} ${POND.y - 30 + (i % 3) * 34 + Math.round(Math.sin(t * 1.5 + i) * 3)}q14-9 28 0`, '#ffffffbb', 4); for (const [i, k] of [[0, '#ffd34a'], [1, '#fff3b0']]) { const X = POND.x + Math.sin(t * .22 + i * .5) * 160, d = Math.cos(t * .22 + i * .5) > 0 ? 1 : -1; c.save(); c.translate(X, POND.y + 10 + i * 34); c.scale(d * (1 - i * .25), 1 - i * .25); grp(c, () => { el(c, 0, 0, 32, 17, k); pt(c, 'M-26-4L-42-16L-34 6z', k); el(c, 24, -22, 15, 15, k); pt(c, 'M36-24L52-18L36-13z', '#ff8b2b'); }, 2.4); el(c, 28, -25, 3, 4, '#3a2218'); c.restore(); } }
}
const pt3 = (c, x, y) => { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x, y, 70, 20, 0, 0, TAU); c.ellipse(x - 24, y - 14, 30, 24, 0, 0, TAU); c.ellipse(x + 16, y - 20, 36, 30, 0, 0, TAU); c.fill(); };
function mark(c, x, y, a, t) { c.save(); c.translate(x, y + Math.sin(t * 4) * 5); if (a === '!') { grp(c, () => pt(c, 'M-22-22Q-22-42 0-42Q22-42 22-22Q22-4 8-3L0 10L-8-3Q-22-4-22-22z', '#ffcb3c'), 2.8); txt(c, '!', 0, -21, 34, INK, 700); } else grp(c, () => pt(c, 'M-20-34H20L0 0z', '#ff5f6d'), 2.8); c.restore(); }
function bubble(c, x, y, s) { const ws = s.split(' '), L = ['']; for (const w of ws) { if ((L[L.length - 1] + w).length > 18) L.push(''); L[L.length - 1] += w + ' '; } const h = L.length * 27 + 18; grp(c, () => { rr(c, x - 118, y - h, 236, h, 18, '#ffffff'); pt(c, `M${x - 10} ${y - 3}h20L${x} ${y + 13}z`, '#ffffff'); }, 2.4); rr(c, x - 16, y - 9, 32, 7, 0, '#ffffff'); L.forEach((l, i) => txt(c, l.trim(), x, y - h + 23 + i * 27, 22, INK, 500)); }
const person = (c, p, o) => { c.save(); c.translate(p.x, p.y); if (p.look.kid) c.scale(.84, .84); drawPerson(c, p.look, { t: p.t || 0, idle: T + p.x, dx: p.dx, up: p.up && p.moving, moving: p.moving, blink: (T + p.x) % 3.7 < .13, sad: p.look.sad && !p.act, wave: p.wave, ...o }); c.restore(); };
const A3 = (c, a, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); art[a](c); c.restore(); };

function draw() {
  const w = innerWidth, h = innerHeight, t = T; if (cv.width !== (w * DPR | 0) || cv.height !== (h * DPR | 0)) { cv.width = w * DPR; cv.height = h * DPR; }
  cam.k = clamp(Math.sqrt(w * h) / 1020, .5, 1.5); cam.w = w / cam.k; cam.h = h / cam.k; if (cam.h > HH) cam.k = h / HH;
  const tx = clamp(PL.x - cam.w / 2, 0, Math.max(0, W - cam.w)), ty = clamp(PL.y - 80 - cam.h * .54, 0, HH - cam.h); if (cam.x === null) { cam.x = tx; cam.y = ty; } cam.x += (tx - cam.x) * .12; cam.y += (ty - cam.y) * .12; if (cam.w > W) cam.x = (W - cam.w) / 2;
  const c = cx, k = cam.k * DPR; c.setTransform(k, 0, 0, k, -cam.x * k, -cam.y * k); const x0 = cam.x, y0 = cam.y, x1 = x0 + cam.w, y1 = y0 + cam.h, see = (x, y, r = 120, u = 220) => x > x0 - r && x < x1 + r && y > y0 - 30 && y < y1 + u;
  ground(c, x0 - 2, y0 - 2, x1 + 2, y1 + 2, t); const L = [];
  for (const b of B) if (b.x < x1 + 40 && b.x + b.w > x0 - 40 && b.y > y0 - 20 && b.y - b.h - 170 < y1) L.push([b.y, () => building(c, b, t)]);
  for (const d of DEC) if (see(d.x, d.y, 130, 240)) L.push([d.y, () => decor(c, d, t)]);
  for (const v of CARS_) if (see(v.x, v.y, 160, 140)) L.push([v.y + 6, () => { c.save(); c.translate(v.x, v.y); drawCar(c, v); c.restore(); }]);
  for (const v of VEH) if (see(v.x, v.y)) L.push([v.y, () => { c.save(); c.translate(v.x, v.y); el(c, 0, 0, 44, 7, '#5b342022'); grp(c, () => drawRide(c, v.k, 0, 0)); c.restore(); }]);
  for (const i of ITEMS) if (!i.g && see(i.x, i.y)) L.push([i.y, () => { el(c, i.x, i.y, 18, 5, '#5b342022'); A3(c, i.a, i.x, i.y - 24, i.pet ? .72 : .46); mark(c, i.x, i.y - (i.pet ? 70 : 52), 'v', t); }]);
  for (const s of STARS) if (see(s.x, s.y)) L.push([s.y, () => { el(c, s.x, s.y, 14, 4, '#5b342022'); A3(c, 'star', s.x, s.y - 34 + Math.sin(t * 3 + s.x) * 5, .42); }]);
  for (const p of PEDS) if (see(p.x, p.y)) L.push([p.y, () => { if (p.dog) A3(c, 'puppy', p.x - 46, p.y - 24 - Math.abs(Math.sin(p.t * 9)) * (p.moving ? 5 : 0), .62); person(c, p); }]);
  for (const n of NPC) if (see(n.x, n.y)) L.push([n.y, () => { if (n.q?.an) { if (n.act) return; el(c, n.x, n.y, 24, 6, '#5b342022'); A3(c, n.q.an, n.x, n.y - (n.q.an === 'wallet' ? 20 : 30), n.q.an === 'wallet' ? .5 : .72); return mark(c, n.x, n.y - 78, '!', t); } person(c, n, n.done ? { wave: 1 } : {}); if (n.cand && !n.done && !n.asked) mark(c, n.x, n.y - 160, 'v', t); if (n.pet) A3(c, n.pet, n.x + 52, n.y - 24, .62); if (n.tgt && !n.done || (n.act && Q?.back)) mark(c, n.x, n.y - 160, 'v', t); else if (n.q && !n.done && !n.act) mark(c, n.x, n.y - 160, '!', t); }]);
  if (Q?.pet) L.push([Q.pet.y, () => A3(c, Q.pet.a, Q.pet.x, Q.pet.y - 28 - Math.abs(Math.sin(t * 9)) * (Q.pet.moving ? 6 : 0), .72)]);
  if (S.pet) L.push([PET.y, () => { el(c, PET.x, PET.y, 24, 6, '#5b342022'); A3(c, S.pet, PET.x, PET.y - 30 - Math.abs(Math.sin(t * 9)) * (PET.moving ? 6 : 0), .72); }]);
  L.push([PL.y + .5, () => { c.save(); c.translate(PL.x, PL.y); if (PL.boost && PL.moving) for (let i = 0; i < 3; i++) el(c, -PL.dx * (30 + i * 16), -20 - i * 14, 5 - i, 5 - i, '#ffcb3c'); drawPerson(c, S.look, { t: PL.t, idle: t, dx: PL.dx, up: PL.up && !(PL.ride && Math.abs(PL.dx) > .2), moving: PL.moving, ride: PL.ride, blink: t % 3.6 < .13, item: Q?.q.ty === 'give' && !PL.ride ? Q.q.it : null, hold: Q?.q.ty === 'give', wave: PL.wave }); c.restore(); }]);
  if (PL.tap) { const p = PL.tap; p.t -= .016; if (p.t > 0) { c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.beginPath(); c.ellipse(p.x, p.y, 34 * (1 - p.t), 15 * (1 - p.t), 0, 0, TAU); c.stroke(); } else PL.tap = null; }
  L.sort((a, b) => a[0] - b[0]); for (const l of L) l[1]();
  for (const p of PEDS.concat(NPC)) if (p.sayT) bubble(c, clamp(p.x, x0 + 124, x1 - 124), p.y - 150, p.say);
  // חץ ליעד
  if (Q) { let g = Q.ex ? Q.ex.filter(e => !e.asked).sort((a, b) => Math.hypot(a.x - PL.x, a.y - PL.y) - Math.hypot(b.x - PL.x, b.y - PL.y))[0] : Q.back ? Q.n : Q.q.to ? { x: Q.q.to[0], y: Q.q.to[1] } : ITEMS.filter(i => !i.g).sort((a, b) => Math.hypot(a.x - PL.x, a.y - PL.y) - Math.hypot(b.x - PL.x, b.y - PL.y))[0]; if (g) { if (Q.q.ty === 'lead') { c.strokeStyle = '#ff5f6d'; c.lineWidth = 6; c.beginPath(); c.ellipse(g.x, g.y, 60 + Math.sin(t * 4) * 5, 25, 0, 0, TAU); c.stroke(); mark(c, g.x, g.y - 20, 'v', t); }
    const r = Math.hypot(g.x - PL.x, g.y - PL.y); if (r > 260) { const p = route(PL, g.x, g.y).find(p => Math.hypot(p[0] - PL.x, p[1] - PL.y) > 60) || [g.x, g.y], a = Math.atan2(p[1] - PL.y, p[0] - PL.x); c.save(); c.translate(PL.x + Math.cos(a) * 125, PL.y - 60 + Math.sin(a) * 115); c.rotate(a); c.translate(Math.sin(t * 6) * 6, 0); grp(c, () => pt(c, 'M-26-9H2V-22L30 0L2 22V9H-26z', '#ffcb3c'), 3); c.restore(); } } }
}
let lastT = performance.now();
function frame(n) { requestAnimationFrame(frame); const dt = Math.min(.05, (n - lastT) / 1000); lastT = n; const rmOn = !$('#room').hidden || !$('#make').hidden; if (rmOn) return; if (S.made && $('#dlg').hidden && $('#modal').hidden) { update(dt); acts(); } else { T += dt; hold = null; if (!$('#dlg').hidden) PL.moving = 0; } draw(); }

hyd(); hud(); resetCity(); if (S.made) $('#hud').hidden = false; else maker(1);
if (S.made && !S.tips.v4) {
  const old = S.tips.v2, nw = old ? (S.tips.v3 ? ['library'] : ['grocery', 'library']) : ['library', 'grocery', 'cinema', 'lego', 'luna', 'ice', 'pets']; S.tips.v2 = S.tips.v3 = S.tips.v4 = 1; save();
  modal(`<h2>${nw.length === 1 ? 'נפתחה ספרייה!' : 'העיר גדלה!'}</h2><p>${nw.length === 1 ? 'יש בה סיפורים עם שאלות וחידות חשבון. לוחצים על המפה כדי להגיע:' : 'נפתחו מקומות חדשים. לוחצים על המפה כדי להגיע:'}</p><div class="places">${nw.map(i => B.find(b => b.id === i)).map(b => `<div class="it">${ic(b.ic, 72)}${b.n}</div>`).join('')}</div><div class="row"><button class="b" data-x>יאללה!</button></div>`);
}
else if (S.made && !S.tips.v5) modal(`<h2>הגיעו סקווישי נדירים!</h2><p>זהב, כסף, נצנצים, בועות ג׳ל ועוד. מחפשים אותם בקופסת ההפתעה בחנות הסקווישי:</p><div class="places">${['cat.gold', 'heart.gel', 'bunny.rain', 'bear.glow'].map(i => `<div class="it">${ic(i, 72)}</div>`).join('')}</div><div class="row"><button class="b" data-x>יאללה!</button></div>`);
else if (S.made && !S.tips.v6) modal(`<h2>חדש בעיר!</h2><p>מכינים סליים, מעצבים ציפורניים וקונים טלפון. את החנויות מוצאים במפה:</p><div class="places">${['slime', 'salon'].map(i => B.find(b => b.id === i)).map(b => `<div class="it">${ic(b.ic, 72)}${b.n}</div>`).join('')}<div class="it">${ic('phoneI', 72)}טלפון</div></div><div class="row"><button class="b" data-x>יאללה!</button></div>`);
else if (S.made && !S.tips.v7) modal(`<h2>נפתח בית ספר!</h2><p>יש בו שיעורים בחשבון, בהבנת הנקרא ובאנגלית. מוצאים אותו במפה.</p>${ic('schoolI', 110, 'mid')}<p>מעכשיו יש שתי הזדמנויות לכל שאלה במשחק. אחרי שתי טעויות מקבלים <b class="rx">✗</b> וממשיכים הלאה.</p><p>ולחנות הסקווישי נכנסים לקוחות שמדברים רק אנגלית!</p><div class="row"><button class="b" data-x>יאללה!</button></div>`);
S.tips.v5 = S.tips.v6 = S.tips.v7 = 1; save();
requestAnimationFrame(frame);
