// סלון יופי: לק ג׳ל לציפורניים
const NF1 = ['מבריק', 'נצנצים', 'עין חתול', 'קצוות לבנים'], NFS = ['', ' עם נצנצים', ' בסגנון עין חתול', ' עם קצוות לבנים'], NST = [['', 'בלי'], ['heart', 'לבבות'], ['star', 'כוכבים'], ['flow', 'פרחים'], ['cat', 'חתולים']], NSH = ['עגול', 'שקד', 'מרובע'], NPR = 20;
const FNG = [[-84, 52, -.82, 92, 41], [-54, 0, -.17, 122, 36], [-13, -8, -.03, 142, 37], [29, -2, .09, 128, 35], [66, 18, .25, 98, 31]];
art.polish = c => grp(c, () => { rr(c, -10, -46, 20, 42, 6, '#4b4058'); rr(c, -26, -6, 52, 46, 12, '#ff6f9c'); if (!SIL) { rr(c, -18, 2, 9, 28, 5, '#ffffff99'); } }, 3.4);
for (const [i, k] of [0, 1, 2, 4, 6].entries()) art['pol' + i] = c => grp(c, () => { rr(c, -10, -46, 20, 42, 6, '#4b4058'); rr(c, -26, -6, 52, 46, 12, COL[k][0]); if (!SIL) rr(c, -18, 2, 9, 28, 5, '#ffffff99'); }, 3.4);
function nailPath(w, sh) { const h = w / 2, b = `M${-h} 0Q${-h} ${w * .42} 0 ${w * .42}Q${h} ${w * .42} ${h} 0`; return sh === 0 ? `${b}V${-w * .5}Q${h} ${-w} 0 ${-w}Q${-h} ${-w} ${-h} ${-w * .5}z` : sh === 1 ? `${b}V${-w * .35}Q${h * .85} ${-w * 1.25} 0 ${-w * 1.5}Q${-h * .85} ${-w * 1.25} ${-h} ${-w * .35}z` : `${b}V${-w * 1.1}Q${h} ${-w * 1.24} ${h * .75} ${-w * 1.24}H${-h * .75}Q${-h} ${-w * 1.24} ${-h} ${-w * 1.1}z`; }
function drawNail(c, w, sh, n) {
  const d = nailPath(w, sh), p = new Path2D(d), top = -w * (sh === 0 ? 1 : sh === 1 ? 1.5 : 1.24); c.lineJoin = 'round'; c.strokeStyle = '#5b3420'; c.lineWidth = 4; c.stroke(p);
  c.save(); c.clip(p); const base = n.c == null ? '#ffd3cf' : COL[n.c][0], g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, mix(base, -.18)); g.addColorStop(.35, base); g.addColorStop(.7, mix(base, .12)); g.addColorStop(1, mix(base, -.22)); c.fillStyle = g; c.fillRect(-w, top, 2 * w, w * 2.2);
  if (n.c != null) {
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; r(); r();
    if (n.f === 1) for (let i = 0; i < 70; i++) { c.fillStyle = ['#ffffff', '#ffe98a', '#ffd0ee', '#c8f4ff'][i % 4]; c.beginPath(); c.arc((r() - .5) * w, top + r() * w * 2, .6 + r() * 1.2, 0, 7); c.fill(); }
    if (n.f === 2) { const q = c.createLinearGradient(-w * .6, w * .1, w * .5, top * .9); q.addColorStop(.3, '#ffffff00'); q.addColorStop(.5, '#ffffffee'); q.addColorStop(.7, '#ffffff00'); c.fillStyle = '#1a102055'; c.fillRect(-w, top, 2 * w, w * 2.2); c.fillStyle = q; c.fillRect(-w, top, 2 * w, w * 2.2); }
    if (n.f === 3) { c.fillStyle = '#fffdf8'; c.beginPath(); c.ellipse(0, top - w * .05, w * .62, w * .42, 0, 0, 7); c.fill(); }
    if (n.s) A2(c, n.s, 0, top * .36, w / 128);
    c.strokeStyle = '#ffffffcc'; c.lineWidth = w * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w * .28, -w * .05); c.quadraticCurveTo(-w * .32, top * .5, -w * .2, top * .72); c.stroke();
  } else { c.fillStyle = '#ffffff88'; c.beginPath(); c.ellipse(0, w * .3, w * .3, w * .2, 0, 0, 7); c.fill(); }
  c.restore();
}
function drawHand(c, skin, N, sh, dry = 0) {
  const sd = mix(skin, -.14), F = f => { c.save(); c.translate(f[0], f[1]); c.rotate(f[2]); rr(c, -f[4] / 2, -f[3], f[4], f[3] + 30, f[4] / 2, skin); c.restore(); };
  grp(c, () => { rr(c, -46, 90, 104, 120, 20, skin); FNG.forEach(F); pt(c, 'M-74 4Q-84 60-54 104Q-30 134 10 134Q60 132 76 84Q84 48 80 16Q40-18-10-14Q-50-12-74 4z', skin); }, 3);
  for (const f of FNG.slice(1)) { c.save(); c.translate(f[0], f[1]); c.rotate(f[2]); st(c, `M-7 ${-f[3] * .5}q7 4 14 0M-6 ${-f[3] * .5 + 6}q6 3 12 0`, sd, 2.4); c.restore(); } st(c, 'M-34 14q4 8 0 16M8 8q3 8 0 16M46 16q2 8-2 14', sd, 3);
  FNG.forEach((f, i) => { c.save(); c.translate(f[0], f[1]); c.rotate(f[2]); c.translate(0, -f[3] + f[4] * .78); drawNail(c, f[4] * .72, sh, N[i]); c.restore(); });
  if (dry) { c.fillStyle = `rgba(140,80,255,${.34 * dry})`; c.fillRect(-200, -220, 400, 460); grp(c, () => { rr(c, -150, -205, 300, 30, 14, '#ffffff'); for (let i = 0; i < 6; i++) el(c, -110 + i * 44, -178, 9, 6, '#c9a6ff'); }, 3); }
}
// שולחן הלק. ord: הזמנה של לקוח, או null לעצמי
function nailTable(skin, st0, top, btn, done) {
  const N = st0.n.map(x => ({ ...x })), o = { c: 0, f: 0, s: '', sh: st0.sh }; let dry = 0, lock = 0;
  put(`<canvas id="nl" class="nl"></canvas>${top}<div id="no"></div><div class="row"><button class="b y" id="na">לצבוע הכול</button><button class="b" id="nd">${btn}</button></div>`);
  const e = $('#nl'), c = e.getContext('2d'); e.width = 340 * DPR; e.height = 340 * DPR;
  const paint = () => { c.setTransform(DPR, 0, 0, DPR, 0, 0); c.fillStyle = '#fff3f7'; c.fillRect(0, 0, 340, 340); c.fillStyle = '#ffdbe7'; c.beginPath(); c.ellipse(170, 250, 165, 130, 0, 0, 7); c.fill(); c.translate(166, 196); drawHand(c, skin, N, o.sh, dry); };
  const row = (k, n, l) => `<h3>${n}</h3><div class="fins">${l.map(([v, t]) => `<button data-k="${k}" data-v="${v}" class="${String(o[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const opts = () => { $('#no').innerHTML = `<h3>בוחרים לק, ולוחצים על ציפורן</h3><div class="sw">${COL.map(([v, l], i) => `<button data-c="${i}" aria-label="${l}" title="${l}" style="background:${v}" aria-pressed="${o.c === i}"></button>`).join('')}</div>${row('f', 'סוג הלק', NF1.map((t, i) => [i, t]))}${row('s', 'מדבקות', NST)}${row('sh', 'צורה', NSH.map((t, i) => [i, t]))}`;
    $('#no').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sfx.tap(); o.c = +b.dataset.c; opts(); });
    $('#no').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { sfx.tap(); const k = b.dataset.k; o[k] = k === 's' ? b.dataset.v : +b.dataset.v; opts(); paint(); }); };
  const put1 = i => N[i] = { c: o.c, f: o.f, s: o.s };
  e.onclick = v => { if (lock) return; const b = e.getBoundingClientRect(), x = (v.clientX - b.left) / b.width * 340 - 166, y = (v.clientY - b.top) / b.height * 340 - 196; const d = FNG.map((f, i) => { const L = f[3] - f[4] * .5; return [Math.hypot(f[0] + Math.sin(f[2]) * L - x, f[1] - Math.cos(f[2]) * L - y), i]; }).sort((a, b) => a[0] - b[0])[0]; if (d[0] > 42) return; put1(d[1]); sfx.pop(); paint(); };
  $('#na').onclick = () => { if (lock) return; sfx.good(); N.forEach((_, i) => put1(i)); paint(); };
  $('#nd').onclick = () => { if (lock) return; if (N.some(n => n.c == null)) { sfx.bad(); return tale('עוד לא צבענו את כל הציפורניים.'); }
    done(N, o.sh, next => { lock = 1; tale('מייבשים את הלק במנורה...'); tone(240, 1.8, 'sine', .05, 0, 480); const t0 = performance.now(); $('.panel').scrollTop = 0; (function go() { if (!e.isConnected) return; const t = (performance.now() - t0) / 1900; dry = Math.min(1, t * 5, Math.max(0, (1 - t) * 5)); paint(); if (t < 1) requestAnimationFrame(go); else next(e); })(); }); };
  opts(); paint();
}
const bareN = () => Array.from({ length: 5 }, () => ({ c: null, f: 0, s: '' }));
function nailJob() {
  put('<p class="big">הנה באה לקוחה...</p>');
  enter(() => {
    const l = rm.lv = rm.lv || 0, w = { c: pick(COL.map((_, i) => i)), f: l ? pick([0, 1, 2, 3]) : pick([0, 1]), s: l && Math.random() < .7 ? pick(NST.slice(1)) : null }; if (w.f === 3 && w.c === 8) w.c = 0;
    const say = `אפשר לק ${COL[w.c][1]}${NFS[w.f]}${w.s ? (w.f ? ', ועם' : ' עם') + ' מדבקות של ' + w.s[1] : ''}?`; fresh(); tale(say);
    nailTable(rm.cust.look.skin, { n: bareN(), sh: pick([0, 1, 2]) }, `<p class="big order">${say}</p>`, 'לייבש במנורה', (N, sh, dry) => {
      const bad = N.some(n => n.c !== w.c) ? `ביקשתי לק ${COL[w.c][1]} בכל הציפורניים.` : N.some(n => n.f !== w.f) ? (w.f ? `ביקשתי לק${NFS[w.f]}.` : 'ביקשתי לק מבריק ורגיל.') : w.s && !N.some(n => n.s === w.s[0]) ? `ביקשתי מדבקות של ${w.s[1]}.` : !w.s && N.some(n => n.s) ? 'לא ביקשתי מדבקות.' : '';
      if (bad) return oops('כמעט! ' + bad, () => noDeal(was(`לק ${COL[w.c][1]}${NFS[w.f]}${w.s ? ', מדבקות: ' + w.s[1] : ''}`), nailJob));
      dry(() => { rm.lv++; sfx.good(); tale(pick(THX)); pay(8); leave('polish', nailJob); });
    });
  }, 1);
}
function nailMine() {
  tale('איזה לק בא לך היום?');
  nailTable(S.look.skin, S.nails ? { n: S.nails.n, sh: S.nails.sh } : { n: bareN(), sh: 0 }, '', `לייבש במנורה ב־${NPR} ₪`, (N, sh, dry) => { if (cant(NPR)) return; pay(-NPR);
    dry(() => { S.nails = { n: N, sh }; S.look.nail = COL[N[2].c][0]; save(); sfx.win(); confetti(); rm.happy = 2; tale('וואו, איזה ציפורניים יפות! הלק יישאר עלייך גם ברחוב.'); later(nailMine2, 2600); }); });
}
const nailMine2 = () => { const t = $('#bub').textContent; nailMine(); hush(); tale(t, 1); };
SELL.salon = { n: 'לין מהסלון', look: { skin: '#eab083', h: 'pony', hair: '#ff7fb0', eye: '#8a5fc0', out: 'dress', c1: '#ffffff', c2: '#ff6f9c', acc: 'flower', lash: 1, nail: '#e8483f' } };
RM.salon = { t: 'סלון היופי', wall: '#ffd0e0', w2: '#ffdde9', fl: '#f0dccb', ct: '#ff8fb8', bg: '#fff1f6', tabs: [['לעזור ללקוחות', nailJob], ['הציפורניים שלי', nailMine]],
  deco(c, H, t, A, shelf, n) { for (const x of [-H + 60, -H + 160]) { el(c, x, -178, 40, 54, '#ffcb3c'); el(c, x, -178, 33, 47, '#d5f0fa'); if (!SIL) st(c, `M${x - 14}-190l16-20M${x - 6}-176l22-28`, '#ffffff', 5); } for (let i = 0; i < 3; i++) shelf(16, -212 + i * 60, n, ['pol0', 'pol1', 'pol2', 'pol3', 'pol4', 'pol0', 'pol2'].slice(i), .4); } };
