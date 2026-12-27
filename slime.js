// חנות הסליים. מתכון נשמר כמזהה: sl_צבעים_נצנצים_חרוזים_קישוט_סמיכות, למשל sl_0-2_1_0_2_1
if (!S.sl) S.sl = [];
const SLP = 50, SLMAX = 18, SG = ['בלי', 'כסופים', 'זהובים', 'צבעוניים'], SB = ['בלי', 'קטנים', 'גדולים'], SD = ['בלי', 'כוכבים', 'לבבות', 'פרחים'], SV = ['נוזלי', 'רך', 'סמיך'];
const slKey = q => regSl(`sl_${q.c.join('-')}_${q.g}_${q.b}_${q.d}_${q.v}`);
function slOf(id) { const p = id.split('_'); return { c: p[1].split('-').map(Number), g: +p[2], b: +p[3], d: +p[4], v: +p[5] }; }
function slName(q) { const x = [q.g && 'נצנצים', q.b && 'חרוזים', q.d && SD[q.d]].filter(Boolean); return `סליים ${listH(q.c.map(i => COL[i][1]))}${x.length ? ' עם ' + listH(x) : ''}`; }
function regSl(id) { art[id] ||= c => slDraw(c, slOf(id)); return id; }
function slDraw(c, q) {
  const C = i => COL[q.c[Math.min(i, q.c.length - 1)]][0]; let n = 11; const r = () => (n = n * 16807 % 2147483647) / 2147483647; r(); r();
  const blob = 'M-34 10C-48-6-38-26-20-24C-14-40 12-40 18-28C36-30 46-6 34 10z';
  grp(c, () => { pt(c, blob, C(0)); pt(c, 'M-35 4H35V34Q35 43 26 43H-26Q-35 43-35 34z', C(0)); }, 3.4); if (SIL) return;
  c.save(); c.clip(P(blob + 'M-35 4H35V34Q35 43 26 43H-26Q-35 43-35 34z'));
  if (q.c.length > 1) { st(c, 'M-40 24Q-14 4 6 18T44 10M-20-18Q0-6 22-20', C(1), 11); }
  if (q.c.length > 2) { st(c, 'M-40 38Q-10 22 12 34T44 28M-30-4Q-6 4 14-6T40-4', C(2), 8); }
  if (q.b) for (let i = 0; i < (q.b > 1 ? 12 : 26); i++) { const x = r() * 76 - 38, y = r() * 78 - 38, s = q.b > 1 ? 5.4 : 2.9; el(c, x, y, s, s, COL[(r() * 8) | 0][0]); el(c, x - s * .3, y - s * .3, s * .35, s * .35, '#ffffffcc'); }
  if (q.g) for (let i = 0; i < 46; i++) { const s = 1 + r() * 1.3; el(c, r() * 76 - 38, r() * 80 - 40, s, s, q.g === 1 ? '#f4f8ff' : q.g === 2 ? '#ffd95a' : COL[(r() * 8) | 0][0]); }
  c.restore(); if (q.d) for (const [x, y, a] of [[-19, 0, -.3], [15, -6, .3], [2, 24, 0], [-2, -22, .1]]) A2(c, ['', 'star', 'heart', 'flow'][q.d], x, y, .2, a);
  st(c, 'M-20-12Q-16-20-8-22', '#ffffffaa', 4); pt(c, 'M-35 5H35V34Q35 43 26 43H-26Q-35 43-35 34z', '#ffffff2e'); st(c, 'M-26 14v18', '#ffffff99', 4);
}
S.sl.forEach(regSl);

// שולחן ההכנה: תצוגה חיה בתלת־ממד, ומתחתיה האפשרויות
function slTable(q, top, btn, done) {
  put(`<div class="slp"><div class="box3" id="slb">${ic(slKey(q), 150)}</div></div>${top}<div id="slo"></div><div class="row"><button class="b" id="slok">${btn}</button></div>`);
  let S3 = null; const box = $('#slb'); SQ3.upgrade(box, slKey(q)).then(s => S3 = s);
  const row = (k, n, l) => `<h3>${n}</h3><div class="fins">${l.map((t, i) => `<button data-k="${k}" data-v="${i}" class="${q[k] === i ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const draw = () => {
    $('#slo').innerHTML = `<h3>צבעים (עד 3)</h3><div class="sw">${COL.map(([v, l], i) => `<button data-c="${i}" aria-label="${l}" title="${l}" style="background:${v}" aria-pressed="${q.c.includes(i)}"></button>`).join('')}</div>${row('v', 'כמה סמיך?', SV)}${row('g', 'נצנצים', SG)}${row('b', 'חרוזים', SB)}${row('d', 'קישוטים', SD)}`;
    $('#slo').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const i = +b.dataset.c; if (q.c.includes(i)) { if (q.c.length < 2) return toast('צריך לפחות צבע אחד'); q.c = q.c.filter(x => x !== i); } else if (q.c.length > 2) return toast('אפשר לערבב עד 3 צבעים'); else q.c.push(i); upd(); });
    $('#slo').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { q[b.dataset.k] = +b.dataset.v; upd(); });
  };
  const upd = () => { sfx.pop(); draw(); if (S3) S3.skin(slKey(q)); else { box.innerHTML = ic(slKey(q), 150); hyd(box); } }; draw();
  $('#slok').onclick = () => done(q);
}
function slimeJob() {
  put('<p class="big">הנה בא לקוח...</p>');
  enter(() => {
    const l = rm.lv = rm.lv || 0, w = { c: shuf(COL.map((_, i) => i)).slice(0, l < 1 ? 1 : l < 4 ? 2 : pick([2, 3])), v: pick([0, 1, 2]), g: 0, b: 0, d: 0 }; for (const k of shuf(['g', 'b', 'd']).slice(0, l < 1 ? 1 : l < 3 ? 2 : pick([1, 2, 3]))) w[k] = k === 'd' ? pick([1, 2, 3]) : 1;
    const say = `אני רוצה ${slName(w)}. שיהיה ${SV[w.v]}!`; fresh(); tale(say);
    slTable({ c: [w.c[0] === 8 ? 2 : 8], g: 0, b: 0, d: 0, v: w.v === 1 ? 0 : 1 }, `<p class="big order">${say}</p>`, 'להגיש ללקוח', q => {
      const bad = w.c.some(i => !q.c.includes(i)) || q.c.length !== w.c.length ? `הצבעים צריכים להיות ${listH(w.c.map(i => COL[i][1]))}.` : q.v !== w.v ? `ביקשתי סליים ${SV[w.v]}.` : !!q.g !== !!w.g ? (w.g ? 'שכחת את הנצנצים.' : 'לא ביקשתי נצנצים.') : !!q.b !== !!w.b ? (w.b ? 'שכחת את החרוזים.' : 'לא ביקשתי חרוזים.') : q.d !== w.d ? (w.d ? `ביקשתי ${SD[w.d]}.` : 'לא ביקשתי קישוטים.') : '';
      if (bad) return oops('כמעט! ' + bad, () => { rm.lv = Math.max(0, rm.lv - 1); noDeal(was(`${slName(w)}, ${SV[w.v]}`, ic(slKey(w), 100)), slimeJob); });
      rm.lv++; sfx.good(); const k = slKey(q); tale(pick(THX)); pay(7 + w.c.length); put(`<p class="big">כל הכבוד! הסליים מוכן!</p><div class="mbox">${ic(k, 150)}</div>`); leave(k, slimeJob);
    });
  });
}
function slimeMine() {
  tale('איזה סליים בא לך להכין?');
  slTable({ c: [0, 2], g: 1, b: 0, d: 0, v: 1 }, '', `לקנות קופסה ב־${SLP} ₪`, q => {
    if (S.sl.length >= SLMAX) { sfx.bad(); return toast('מדף הסליים מלא. אפשר לתת סליים במתנה בבית.', 1); } if (cant(SLP)) return;
    pay(-SLP); const k = slKey(q); S.sl.push(k); save(); sfx.win(); confetti(); rm.happy = 2; speak('איזה סליים יפה! הוא מחכה לך על המדף בבית.');
    modal(`<h2>${slName(q)}</h2><p>הוא מחכה לך על מדף הסליים בבית!</p>${sq3(k)}<br><div class="row"><button class="b" data-x>יש!</button></div>`, m => m.querySelector('[data-x]').addEventListener('click', () => rm?.id === 'slime' && tab(1)));
  });
}
function homeSlime() {
  tale(S.sl.length ? 'עם איזה סליים בא לך לשחק?' : 'עוד אין לך סליים. אפשר להכין בחנות הסליים!');
  put(`<p class="big">מדף הסליים: ${S.sl.length} מתוך ${SLMAX}</p><div class="g">${S.sl.map((k, i) => `<button class="it" data-i="${i}">${ic(k, 84)}${SV[slOf(k).v]}</button>`).join('')}</div>`);
  pan().querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i, k = S.sl[i], q = slOf(k); sfx.sq(); speak(slName(q));
    modal(`<h2>${slName(q)}</h2><p>לוחצים, מושכים ומורחים. הסליים חוזר לאט לצורה שלו.</p>${sq3(k, 1)}<div class="row"><button class="b" data-x>סיימתי</button><button class="b w" id="slg">לתת במתנה</button></div>`, m => m.querySelector('#slg').onclick = e => { const g = e.target; if (!g.dataset.s) { g.dataset.s = 1; g.textContent = 'בטוח? הוא ירד מהמדף'; return; } S.sl.splice(i, 1); save(); m.hidden = true; m.innerHTML = ''; love(); sfx.good(); homeSlime(); tale('איזו מתנה יפה! קיבלת לב.'); }); });
}
RM.home.tabs.splice(RM.home.tabs.findIndex(t => t[0] === 'האוסף שלי') + 1, 0, ['הסליים שלי', homeSlime]);
SELL.slime = { n: 'גיא מהסליים', look: { skin: '#fbcba3', h: 'curly', hair: '#a56a3c', eye: '#4f9a45', out: 'over', c1: '#ffffff', c2: '#7ccf5f', acc: 'none', apron: '#a77ad6' } };
const SLSH = ['sl_0-2_1_0_0_1', 'sl_7-4_0_1_0_1', 'sl_1-8_2_0_1_1', 'sl_4-5_0_0_3_1', 'sl_2-3_3_0_0_1', 'sl_6-8_0_0_2_1', 'sl_3_1_2_0_1'].map(regSl);
RM.slime = { t: 'חנות הסליים', wall: '#b8ecc0', w2: '#c8f3cd', fl: '#e8d5f5', ct: '#8d5fc9', bg: '#eefaef', tabs: [['לעזור ללקוחות', slimeJob], ['סליים משלי', slimeMine]],
  deco(c, H, t, A, shelf, n) { for (let i = 0; i < 3; i++) { shelf(-H + 8, -212 + i * 60, n, SLSH.slice(i * 2), .44); shelf(16, -212 + i * 60, n, SLSH.slice(i + 1), .44); } } };
