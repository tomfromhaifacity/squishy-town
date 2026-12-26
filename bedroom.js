// החדר של הדמות: עיצוב, ציור, שינה, ריקוד, פסנתר, חברים וחיה
const FUR = {
  lampF: ['מנורה', 8, 0, c => { rr(c, -3, -30, 6, 74, 2, '#a8683a'); rr(c, -18, 42, 36, 7, 3, '#a8683a'); pt(c, 'M-16-46H16L28-12H-28z', '#ffe08a'); }],
  plant: ['עציץ', 6, 0, c => { for (const [x, r] of [[-20, -.6], [0, 0], [20, .6]]) el(c, x, -14, 11, 30, '#58b947', r); pt(c, 'M-24 12h48l-7 36h-34z', '#ff8b4a'); }],
  bean: ['פוף', 12, 0, c => puff(c, 'M-46 44Q-56 6-24-10Q-10-40 14-30Q26-10 42 8Q56 40 44 46Q0 54-46 44z', '#4fc3b8')],
  tent: ['אוהל', 25, 0, c => { pt(c, 'M0-44L46 46H-46z', '#fff0d0'); pt(c, 'M0-30L18 46H-18z', '#ff8fb8'); st(c, 'M0-40L-10-52M0-40L10-52', '#a8683a', 4); for (const [x, y] of [[-24, 26], [26, 30], [-14, 4], [16, 2]]) el(c, x, y, 4, 4, '#ffcb3c'); }],
  teddy: ['דובי ענק', 18, 0, c => { puff(c, E(0, 22, 30, 26) + E(-30, 18, 11, 15) + E(30, 18, 11, 15) + E(-18, 42, 13, 9) + E(18, 42, 13, 9), '#d99a65'); puff(c, E(-20, -36, 10) + E(20, -36, 10) + E(0, -18, 28, 24), '#d99a65'); el(c, 0, 24, 17, 15, '#f3cfa3'); face(c, 0, -20, .85); }],
  fishT: ['אקווריום', 20, 0, c => { rr(c, -44, -26, 88, 60, 8, '#8fdcf5'); rr(c, -44, 22, 88, 12, 4, '#f3d79c'); rr(c, -48, 34, 96, 14, 4, '#a8683a'); el(c, -14, -4, 11, 7, '#ff8b4a'); pt(c, 'M-4-4l12-8v16z', '#ff8b4a'); el(c, 20, 10, 8, 5, '#ffcb3c'); pt(c, 'M13 10l-8-6v12z', '#ffcb3c'); st(c, 'M32 22q-6-12 2-24', '#58b947', 4); }],
  books: ['ספרייה', 15, 0, c => { rr(c, -38, -48, 76, 96, 5, '#d99a55'); for (let j = 0; j < 3; j++) { rr(c, -32, -42 + j * 30, 64, 25, 0, '#a8683a'); for (let i = 0; i < 6; i++) rr(c, -30 + i * 10, -38 + j * 30 + (i * j % 3) * 2, 8, 21 - (i * j % 3) * 2, 1, COL[(i + j * 2) % 7][0]); } }],
  poster: ['פוסטר', 6, 1, c => { rr(c, -32, -42, 64, 84, 4, '#4fb0e0'); c.save(); c.scale(.55, .55); NEWISH.uni(c); c.restore(); }],
  clock: ['שעון', 8, 1, c => { el(c, 0, 0, 36, 36, '#ff6f9c'); el(c, 0, 0, 28, 28, '#fffaf0'); if (SIL) return; const d = new Date(), m = d.getMinutes() / 60 * TAU - 1.57, h = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * TAU - 1.57; ln(c, '#5b3420', 5, 0, 0, Math.cos(h) * 13, Math.sin(h) * 13); ln(c, '#5b3420', 3.5, 0, 0, Math.cos(m) * 21, Math.sin(m) * 21); }],
  rainb: ['קשת', 10, 1, c => { for (const [r, k] of [[42, '#ff5f6d'], [34, '#ffcb3c'], [26, '#6cc65a'], [18, '#4fb0e0']]) { c.beginPath(); c.arc(0, 18, r, Math.PI, 0); c.lineWidth = SIL ? 9 + SW * 2 : 9; c.strokeStyle = SIL ? SC : k; c.lineCap = 'butt'; c.stroke(); } el(c, -32, 20, 17, 12, '#ffffff'); el(c, 32, 20, 17, 12, '#ffffff'); }],
  moonL: ['מנורת ירח', 12, 1, c => pt(c, 'M10-38A38 38 0 1 0 36 16A30 30 0 0 1 10-38z', '#ffe58a')],
  lights: ['שרשרת אורות', 14, 2, c => { st(c, 'M-46-14Q-23 14 0-8Q23 14 46-14', '#5b3420', 3); for (const [x, y, k] of [[-34, 2, 0], [-16, 4, 4], [0, -4, 2], [16, 4, 3], [34, 2, 5]]) el(c, x, y + 5, 7, 8, COL[k][0]); }],
};
const NEWISH = { uni: c => { puff(c, 'M-34-2L-31-34L-12-22zM34-2L31-34L12-22z' + BODY, '#fff3fb'); pt(c, 'M-7-26L0-50L7-26z', '#ffc93c'); el(c, -12, -24, 12, 8, '#ff8fc0', -.4); el(c, 6, -26, 12, 8, '#c5a1f0', .2); face(c, 0, 6); } };
for (const k in FUR) art['f_' + k] = c => grp(c, () => FUR[k][3](c), 3);
art.piano = c => grp(c, () => { rr(c, -44, -30, 88, 60, 8, '#ff6f9c'); for (let i = 0; i < 5; i++) rr(c, -38 + i * 15.4, -10, 14, 34, 3, '#ffffff'); if (!SIL) for (const i of [0, 1, 3]) rr(c, -28 + i * 15.4, -10, 9, 20, 2, '#4b4058'); }, 3.4);
art.bedI = c => grp(c, () => { rr(c, -44, -30, 8, 66, 3, '#d99a55'); rr(c, 36, -8, 8, 44, 3, '#d99a55'); rr(c, -38, 0, 76, 24, 6, '#ff8fb1'); el(c, -22, -4, 14, 8, '#ffffff'); }, 3.4);
art.zzz = c => grp(c, () => { pt(c, 'M10-38A38 38 0 1 0 36 16A30 30 0 0 1 10-38z', '#ffe58a'); }, 3.4);
art.paintI = c => grp(c, () => { puff(c, E(0, 4, 42, 34), '#e8b06b'); for (const [x, y, k] of [[-22, -8, '#e8483f'], [0, -16, '#ffcb3c'], [22, -6, '#4fb0e0'], [-20, 14, '#6cc65a']]) el(c, x, y, 8, 7, k); el(c, 14, 18, 8, 7, '#fff8ea'); }, 3.4);

if (!S.rm) S.rm = { wall: '#c9b3ec', rug: '#ffe9a8', bed: '#ff8fb1', own: [], put: {} };
let paintImg = null; const loadPaint = () => { if (!S.paint) return paintImg = null; paintImg = new Image(); paintImg.src = S.paint; }; loadPaint();
let HA = { k: null, t: 0 }, grab = null, notes = [];
const act = (k, x) => { HA = { k, t: 0, ...x }; }, bedX = H => Math.min(40, H - 184);

function homeScene(c, H, t, dt) {
  const M = S.rm, A = (a, x, y, s, r = 0) => A2(c, a, x, y, s, r); HA.t += dt; const nite = HA.k === 'sleep' ? Math.min(1, HA.t / 1.2, Math.max(0, 8 - HA.t)) : 0;
  c.fillStyle = M.wall; c.fillRect(-H, -300, 2 * H, 230); c.fillStyle = mix(M.wall, .14); for (let x = -Math.ceil(H / 60) * 60; x < H; x += 60) c.fillRect(x, -300, 30, 222);
  c.fillStyle = '#f0cfa8'; c.fillRect(-H, -72, 2 * H, 72); c.fillStyle = '#ffffff'; c.fillRect(-H, -78, 2 * H, 7);
  const wx = -H + 14; grp(c, () => { rr(c, wx, -232, 92, 92, 10, '#ffffff'); rr(c, wx + 7, -225, 78, 78, 6, nite > .5 ? '#2f3a7a' : '#a9e2f2'); st(c, `M${wx + 46}-222v72`, '#ffffff', 5); }, 2.2); el(c, wx + 66, -206, 10, 10, '#ffe98a');
  const got = bestSq(), n = Math.min(got.length, Math.max(2, Math.floor((H - 30) / 48))); if (n) { grp(c, () => rr(c, H - 14 - n * 48, -164, n * 48 + 8, 10, 4, '#d99a55'), 2); for (let i = 0; i < n; i++) A(got[i], H - 34 - i * 48, -183, .42); }
  const ns = Math.min(S.sl?.length || 0, Math.max(2, Math.floor((H - 30) / 48))); if (ns) { grp(c, () => rr(c, H - 14 - ns * 48, -222, ns * 48 + 8, 10, 4, '#d99a55'), 2); for (let i = 0; i < ns; i++) A(S.sl[S.sl.length - 1 - i], H - 34 - i * 48, -241, .42); }
  let fx = wx + 106; if (paintImg?.complete && paintImg.naturalWidth) { grp(c, () => rr(c, fx, -232, 90, 60, 4, '#ffcb3c'), 2); c.drawImage(paintImg, fx + 5, -227, 80, 50); fx += 100; } if (S.lego) { grp(c, () => rr(c, fx, -232, 80, 62, 4, '#e8483f'), 2); drawModel(c, S.lego, fx + 4, -228, 6, 1); }
  const it = Object.entries(M.put).map(([k, p]) => ({ k, x: p.x * H, y: p.y, w: FUR[k][2] })); const F = o => { if (!o.w) el(c, o.x, o.y + 40, 40, 6, '#5b342022'); A('f_' + o.k, o.x, o.y, o.w === 2 ? 1.6 : .92); if (grab?.k === o.k) { c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.arc(o.x, o.y, 54, 0, TAU); c.stroke(); } };
  it.filter(o => o.w).forEach(F);
  const bx = bedX(H), sl = HA.k === 'sleep', jp = HA.k === 'jump', hop = jp ? Math.abs(Math.sin(HA.t * 4)) : 0, sq = jp ? (1 - hop) * 6 : 0;
  grp(c, () => { rr(c, bx + 150, -112, 12, 82, 5, '#d99a55'); rr(c, bx - 6, -146, 12, 116, 5, '#d99a55'); rr(c, bx, -96 + sq, 156, 48 - sq, 12, '#ffffff'); el(c, bx + 32, -100 + sq, 26, 13, '#fff3d0'); }, 2.2);
  if (sl) { c.save(); c.translate(bx + 104, -96); c.rotate(-Math.PI / 2); c.scale(.62, .62); drawPerson(c, { ...S.look, acc: 'none' }, { idle: 0, blink: 1, sh: 0 }); c.restore(); }
  grp(c, () => { const y = (sl ? -120 : -100) + sq; rr(c, bx + 62, y, 94, -44 - y, 12, M.bed); rr(c, bx + 62, y, 94, 15, 7, mix(M.bed, .5)); }, 2.2);
  el(c, -26, -24, 112, 20, mix(M.rug, -.2)); el(c, -26, -26, 106, 17, M.rug);
  const L = it.filter(o => !o.w).map(o => [o.y + 40, () => F(o)]);
  const P = (look, x, y, s, o) => { c.save(); c.translate(x, y); c.scale(s, s); drawPerson(c, look, { idle: t + x, t, blink: (t + x) % 3.6 < .13, ...o }); c.restore(); };
  const dc = HA.k === 'dance' || HA.k === 'party', by = dc ? Math.abs(Math.sin(t * 6)) * 14 : 0; let px = -26;
  if (jp) { P(S.look, bx + 100, -98 - hop * 52, .8, { wave: 1, sh: 0 }); if (HA.t > 7) act(null); }
  else if (!sl && HA.k !== 'deco') L.push([-20, () => { const m = HA.k === 'dance' || HA.k === 'party'; P(S.look, px + (m ? Math.sin(t * 3) * 22 : 0), -20 - by, 1.02, { dx: m ? Math.sin(t * 3) : Math.sin(t * .6) * .6, wave: m && Math.sin(t * 6) > 0 || HA.k === 'piano', hold: HA.k === 'piano' }); }]);
  if (HA.k === 'party') HA.fr.forEach((f, i) => L.push([-14 - i, () => { const s = i ? 1 : -1, x = clamp(px + s * 92, -H + 36, H - 36), y = Math.min(1, HA.t / 1.4); P(f, x + s * (1 - y) * 260, -10 - Math.abs(Math.sin(t * 6 + i + 1)) * 12, .9, { dx: Math.sin(t * 3 + i * 2), wave: Math.sin(t * 6 + i) > 0, moving: y < 1 }); }]));
  if (S.pet && !sl && HA.k !== 'deco') { const pl = HA.k === 'pet', a = pl ? Math.sin(HA.t * 2.2) : 0; L.push([-8, () => { if (pl) A('ball', px + 84 + a * 40, -34 - Math.abs(Math.cos(HA.t * 2.2)) * 70, .4, HA.t * 4); A(S.pet, px + 78 + a * 56, -36 - Math.abs(Math.sin(t * (pl || dc ? 7 : 2))) * (pl || dc ? 12 : 3), .8); }]); if (pl && HA.t > 8) act(null); }
  if (sl && S.pet) A(S.pet, bx - 30, -30, .7);
  L.sort((a, b) => a[0] - b[0]).forEach(l => l[1]());
  if (HA.k === 'pet' || HA.hearts) for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; c.globalAlpha = 1 - q; A('heartI', 30 + i * 24, -90 - q * 60, .24); c.globalAlpha = 1; }
  notes = notes.filter(o => (o.l -= dt) > 0); for (const o of notes) { c.globalAlpha = Math.min(1, o.l); A('noteI', o.x, -150 - (1.4 - o.l) * 50, .36); c.globalAlpha = 1; }
  if (nite) { c.fillStyle = `rgba(30,34,90,${.55 * nite})`; c.fillRect(-H, -300, 2 * H, 300); for (let i = 0; i < 3; i++) { const q = (t * .35 + i / 3) % 1; c.globalAlpha = nite * (1 - q); txt(c, 'Z', bx + 30 + q * 26, -130 - q * 80, 18 + q * 20, '#ffffff', 700); c.globalAlpha = 1; } for (const o of it) if (o.k === 'moonL' || o.k === 'lights' || o.k === 'lampF') { el(c, o.x, o.y, 50, 50, '#ffe98a33'); F(o); } }
}
const stageXY = e => { const b = $('.stage canvas').getBoundingClientRect(), k = b.height / 300; return [(e.clientX - b.left - b.width / 2) / k, (e.clientY - b.top) / k - 300, b.width / k / 2]; };

function decorate() {
  act('deco'); rm.stop.push(() => act(null)); tale('גוררים את הרהיטים בחדר לאן שרוצים!'); later(() => tale('', 1), 3500); const M = S.rm, pal2 = [...COL.slice(0, 8), ['#c9b3ec', 'לילך'], ['#ffe9a8', 'שמנת'], ['#bfe8f5', 'שמיים'], ['#ffd0dd', 'ורוד בהיר']], row = (k, n) => `<h3>${n}</h3><div class="sw">${pal2.map(([v, l]) => `<button data-r="${k}" data-v="${v}" aria-label="${n}: ${l}" title="${l}" style="background:${v}" aria-pressed="${M[k] === v}"></button>`).join('')}</div>`;
  const draw = () => {
    put(`<div class="g">${Object.entries(FUR).map(([k, f]) => `<button class="it ${M.put[k] ? 'good' : ''}" data-u="${k}">${ic('f_' + k, 70)}${f[0]}<small>${M.put[k] ? 'בחדר' : M.own.includes(k) ? 'להחזיר לחדר' : ic('coin', 20) + f[1]}</small></button>`).join('')}</div>${row('wall', 'צבע הקיר')}${row('rug', 'צבע השטיח')}${row('bed', 'צבע המיטה')}`);
    pan().querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const k = b.dataset.u, f = FUR[k]; if (M.put[k]) { sfx.tap(); delete M.put[k]; } else { if (!M.own.includes(k)) { if (cant(f[1])) return; pay(-f[1]); M.own.push(k); sfx.win(); } else sfx.pop(); const n = Object.keys(M.put).length; M.put[k] = f[2] ? { x: -.05 + (n % 4) * .16, y: f[2] === 2 ? -215 : -150 } : { x: -.8 + (n % 5) * .22, y: -62 }; } save(); draw(); });
    pan().querySelectorAll('[data-r]').forEach(b => b.onclick = () => { sfx.pop(); M[b.dataset.r] = b.dataset.v; save(); draw(); });
  }; draw();
  const cv = $('.stage canvas'); cv.style.touchAction = 'none';
  const dn = e => { const [x, y, H] = stageXY(e), o = Object.entries(M.put).map(([k, p]) => [k, Math.hypot(p.x * H - x, p.y - y)]).filter(a => a[1] < 56).sort((a, b) => a[1] - b[1])[0]; if (!o) return; grab = { k: o[0], ox: M.put[o[0]].x * H - x, oy: M.put[o[0]].y - y }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} sfx.tap(); };
  const mv = e => { if (!grab) return; const [x, y, H] = stageXY(e), p = M.put[grab.k]; p.x = clamp((x + grab.ox) / H, -.92, .92); p.y = FUR[grab.k][2] ? clamp(y + grab.oy, -245, -120) : clamp(y + grab.oy, -76, -44); }, up = () => { if (grab) { grab = null; sfx.pop(); save(); } };
  cv.onpointerdown = dn; cv.onpointermove = mv; cv.onpointerup = cv.onpointercancel = up; rm.stop.push(() => { cv.onpointerdown = cv.onpointermove = cv.onpointerup = null; grab = null; });
}
function todo() {
  act(null); rm.stop.push(() => act(null)); tale('מה בא לך לעשות?');
  put(`<div class="g" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">${[['sleep', 'zzz', 'לישון'], ['jump', 'bedI', 'לקפוץ על המיטה'], ['dance', 'noteI', 'לרקוד'], ['piano', 'piano', 'לנגן בפסנתר'], ['party', 'balloon', 'להזמין חברים'], ['pet', S.pet || 'pupW', 'לשחק עם החיה']].map(a => `<button class="it" data-h="${a[0]}">${ic(a[1], 78)}${a[2]}</button>`).join('')}</div><div id="pno"></div>`);
  let mus = 0; const stop = () => { clearInterval(mus); }; rm.stop.push(stop);
  const music = () => { stop(); let i = 0; const T1 = [523, 523, 784, 784, 880, 880, 784, 0, 698, 698, 659, 659, 587, 587, 523, 0]; mus = setInterval(() => { const f = T1[i % 16]; if (f) tone(f, .22, 'triangle', .11); tone(i % 2 ? 196 : 131, .12, 'sine', .14); if (i % 2 === 0) notes.push({ x: R(-90, 60), l: 1.4 }); i++; }, 230); };
  pan().querySelectorAll('[data-h]').forEach(b => b.onclick = () => {
    const k = b.dataset.h; if (HA.k === 'sleep') return; sfx.tap(); stop(); $('#pno').innerHTML = '';
    if (k === 'sleep') { act('sleep'); tale('לילה טוב...'); [523, 440, 392, 330, 392, 330, 294, 262].forEach((f, i) => tone(f, .7, 'sine', .09, .6 + i * .75)); later(() => { act(null); PL.boost = 120; sfx.good(); tale(`בוקר טוב, ${S.name}! עכשיו יש לך המון כוח לרוץ.`); }, 8000); }
    if (k === 'jump') { act('jump'); tale('יוהו! גבוה גבוה!'); for (let i = 0; i < 8; i++) later(() => tone(200, .25, 'sine', .14, 0, 520), i * 785 + 60); }
    if (k === 'dance') { act('dance'); tale('איזו מוזיקה! כולם לרקוד!'); music(); }
    if (k === 'party') { act('party', { fr: [randLook(1), randLook(1)] }); tale('דינג דונג! החברים הגיעו למסיבה!'); music(); confetti(); }
    if (k === 'pet') { if (!S.pet) return tale('עוד אין לך חיה. אפשר לאמץ בחנות החיות!'); act('pet'); tale('תפוס את הכדור!'); for (let i = 0; i < 6; i++) later(() => sfx.pop(), i * 1400); }
    if (k === 'piano') { act('piano'); tale('נגני מנגינה!'); const N = [['דו', 262], ['רה', 294], ['מי', 330], ['פה', 349], ['סול', 392], ['לה', 440], ['סי', 494], ['דו', 523]]; $('#pno').innerHTML = `<div class="pno" dir="ltr">${N.map((n, i) => `<button data-j="${i}" style="--k:${COL[i][0]}">${n[0]}</button>`).join('')}</div>`; $('#pno').querySelectorAll('button').forEach(q => q.onpointerdown = () => { tone(N[q.dataset.j][1], .7, 'triangle', .2); notes.push({ x: -90 + q.dataset.j * 22, l: 1.4 }); q.classList.add('on'); setTimeout(() => q.classList.remove('on'), 160); }); $('#pno').scrollIntoView({ block: 'nearest' }); }
  });
}
function paint() {
  act(null); tale('ציירי ציור, ונתלה אותו על הקיר!'); let col = '#e8483f', sz = 7, stamp = null; const cs = [...COL.slice(0, 8).map(c => c[0]), '#4b4058', '#a8683a', '#ffffff'];
  put(`<canvas id="pt" style="width:100%;max-width:620px;aspect-ratio:8/5;margin:0 auto 12px;border:4px solid var(--ink);border-radius:16px;touch-action:none;cursor:crosshair"></canvas><div class="row lc">${cs.map(c => `<button data-c="${c}" style="background:${c}" aria-label="צבע"></button>`).join('')}</div><br><div class="row lc">${[4, 8, 16].map(s => `<button data-s="${s}" aria-label="עובי ${s}" style="display:grid;place-items:center"><span style="width:${s * 1.6}px;height:${s * 1.6}px;border-radius:50%;background:var(--ink)"></span></button>`).join('')}${['star', 'heart', 'cat', 'flow'].map(a => `<button data-w="${a}" aria-label="חותמת">${ic(a, 42)}</button>`).join('')}</div><br><div class="row"><button class="b" id="hang">לתלות על הקיר</button><button class="b w" id="pcl">דף חדש</button></div>`);
  const e = $('#pt'), c = e.getContext('2d'); e.width = 480; e.height = 300; const clr = () => { c.fillStyle = '#fffdf8'; c.fillRect(0, 0, 480, 300); }; clr(); if (paintImg?.complete && paintImg.naturalWidth) c.drawImage(paintImg, 0, 0, 480, 300);
  const mk = () => pan().querySelectorAll('.lc button').forEach(b => b.setAttribute('aria-pressed', stamp ? b.dataset.w === stamp : b.dataset.c === col || b.dataset.s == sz)); mk();
  pan().querySelectorAll('.lc button').forEach(b => b.onclick = () => { sfx.tap(); if (b.dataset.w) stamp = b.dataset.w; else { stamp = null; if (b.dataset.c) col = b.dataset.c; else sz = +b.dataset.s; } mk(); });
  let p = null; const at = v => { const b = e.getBoundingClientRect(); return [(v.clientX - b.left) / b.width * 480, (v.clientY - b.top) / b.height * 300]; };
  e.onpointerdown = v => { v.preventDefault(); try { e.setPointerCapture(v.pointerId); } catch (_) {} const q = at(v); if (stamp) { A2(c, stamp, ...q, .55); sfx.pop(); return; } p = q; ln(c, col, sz, ...p, p[0] + .1, p[1]); }; e.onpointermove = v => { if (!p) return; const q = at(v); ln(c, col, sz, ...p, ...q); p = q; }; e.onpointerup = e.onpointercancel = () => p = null;
  $('#pcl').onclick = () => { sfx.tap(); clr(); }; $('#hang').onclick = () => { S.paint = e.toDataURL('image/png'); save(); loadPaint(); confetti(); sfx.win(); tale('איזה ציור יפה! הוא תלוי על הקיר בחדר.'); };
}
RM.home.tabs.unshift(['לשחק בחדר', todo]); RM.home.tabs.splice(2, 0, ['לעצב את החדר', decorate], ['לצייר', paint]);
RM.home.tabs.find(t => t[0] === 'הארון שלי')[1] = () => maker(2, () => tab(0));
