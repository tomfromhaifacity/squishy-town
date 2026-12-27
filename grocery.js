// המכולת: ממתקים, שתייה קרה וסידור מדפים (לפי סדר, לפי תמונה ומהזיכרון)
const bottle = (a, cap, lab) => c => { rr(c, -8, -48, 16, 12, 3, cap); pt(c, 'M-8-37H8V-28Q20-20 20-8V40Q20 47 13 47H-13Q-20 47-20 40V-8Q-20-20-8-28z', a); rr(c, -20, 0, 40, 24, 2, lab); el(c, -11, -10, 3.5, 8, '#ffffffaa'); };
const carton = (a, b, f) => c => { st(c, 'M8-32V-48h12', '#ffffff', 5); pt(c, 'M-26-22L-18-34H18L26-22z', b); rr(c, -26, -22, 52, 68, 4, a); f(c); };
const can = (a, b) => c => { rr(c, -21, -40, 42, 84, 9, '#dfe6ec'); rr(c, -24, -33, 48, 70, 8, a); st(c, 'M-22 8Q-8-10 0 2T22-6', b, 9); el(c, -15, -18, 3.5, 9, '#ffffff99'); el(c, 0, -38, 9, 3, '#9fb0bd'); };
const GROART = {
  lolly(c) { st(c, 'M0 10V48', '#ffffff', 6); puff(c, E(0, -14, 29), '#ff6fa5'); st(c, 'M0-14q8-8 10 2t-14 10t-14-16t22-14t20 22', '#fff0f6', 5); },
  chocb(c) { rr(c, -28, -44, 56, 60, 4, '#7a4528'); for (const x of [-22, 3]) for (const y of [-38, -14]) rr(c, x, y, 19, 18, 3, '#9a5f3a'); pt(c, 'M-32-2L-20-8L-8-2L4-8L16-2L32-8V46H-32z', '#8a5fd0'); rr(c, -20, 14, 40, 14, 4, '#ffcb3c'); },
  gummy(c) { puff(c, E(-15, -35, 9) + E(15, -35, 9) + E(0, -20, 23, 21) + E(0, 19, 22, 25) + E(-23, 8, 9, 11) + E(23, 8, 9, 11) + E(-13, 40, 11, 8) + E(13, 40, 11, 8), '#5fcf6a'); el(c, 0, 20, 12, 13, '#a5ee9f'); el(c, -8, -22, 3, 4, '#2f6b2b'); el(c, 8, -22, 3, 4, '#2f6b2b'); st(c, 'M-5-13q5 5 10 0', '#2f6b2b', 3); },
  candy(c) { pt(c, 'M-18 0L-44-20L-40 0L-44 20zM18 0L44-20L40 0L44 20z', '#ffd84f'); puff(c, E(0, 0, 25, 22), '#ff5f5f'); st(c, 'M-10-18q12 18 0 36M8-20q12 20 0 40', '#ffffff', 5); },
  marsh(c) { rr(c, -34, 4, 36, 34, 11, '#ffffff'); rr(c, 2, 6, 34, 32, 11, '#ffc4dc'); rr(c, -17, -32, 36, 35, 11, '#bfe6ff'); el(c, 1, -25, 11, 4, '#ffffffaa'); },
  snack(c) { pt(c, 'M-28-42H28L25-32Q34 4 26 36L29 46H-29L-26 36Q-34 4-25-32z', '#ffb02e'); rr(c, -28, -43, 56, 9, 2, '#e8483f'); rr(c, -28, 38, 56, 9, 2, '#e8483f'); for (const [x, y, r] of [[-9, -6, .5], [9, 0, -.6], [-4, 14, 1.4]]) el(c, x, y, 12, 6, '#fff0b0', r); },
  cotton(c) { pt(c, 'M-9 10H9L2 48H-2z', '#fff3dc'); puff(c, E(-15, -8, 20, 18) + E(15, -8, 20, 18) + E(0, -26, 22, 19) + E(0, 2, 22, 14), '#d9a5f5'); st(c, 'M-16-14q8-8 16 0M4-28q8-6 12 2M-4 2q8-6 14 0', '#f0d5ff', 4); },
  cola: can('#d9363a', '#ffffff'), soda: can('#3f9be0', '#c5f0ff'), water: bottle('#bfe8fb', '#3f86c9', '#ffffff'), lemo: bottle('#ffe552', '#58b947', '#fff8d8'), tea: bottle('#c98040', '#e8483f', '#ffd9a8'),
  grape: carton('#a77ad6', '#7a4fb0', c => { for (const [x, y] of [[-9, 2], [2, 2], [13, 2], [-4, 12], [8, 12], [2, 22]]) el(c, x, y, 6.5, 6.5, '#5f3496'); }),
  apple: carton('#a5dc6a', '#5fae45', c => { el(c, -6, 14, 11, 13, '#e8483f'); el(c, 6, 14, 11, 13, '#e8483f'); st(c, 'M0 4q0-8 6-10', '#6b3a26', 4); }),
};
// אוכל לבית
Object.assign(GROART, {
  bread(c) { puff(c, 'M-38 28Q-46 28-43 14L-40-8Q-46-30-18-30H20Q46-30 40-8L43 14Q46 28 38 28z', '#d9904a'); st(c, 'M-20-18l8 14M-2-18l8 14M16-18l8 14', '#ffe2ad', 6); },
  milk: carton('#ffffff', '#4fb0e0', c => { rr(c, -26, 20, 52, 26, 3, '#8fd0f5'); el(c, -8, 0, 8, 7, '#4b4058'); el(c, 12, 8, 6, 6, '#4b4058'); }),
  eggs(c) { for (const x of [-24, 0, 24]) puff(c, `M${x - 13} 6Q${x - 13}-26 ${x}-26Q${x + 13}-26 ${x + 13} 6z`, x ? '#fff3e0' : '#f0c8a0'); rr(c, -44, 2, 88, 30, 9, '#8fc6a8'); st(c, 'M-14 8v18M14 8v18', '#5fa080', 4); },
  cheese(c) { pt(c, 'M-42 4L22-30Q42-22 42 4V32H-42z', '#ffcf45'); pt(c, 'M-42 4H42V32H-42z', '#ffe07a'); for (const [x, y, r] of [[-20, 18, 7], [8, 22, 5], [24, 12, 6]]) el(c, x, y, r, r, '#e8a92e'); },
  applf(c) { st(c, 'M0-22q0-14 8-20', '#6b3a26', 5); pt(c, 'M4-30Q12-46 30-40Q24-24 4-30z', '#58b947'); puff(c, E(-12, 6, 24, 28) + E(12, 6, 24, 28), '#ee4a45'); el(c, -20, -6, 5, 9, '#ffffff88', .4); },
  banana(c) { puff(c, 'M-38-18Q-20 22 24 8L34-14L42-12Q44 32 4 36Q-38 36-46-14z', '#ffdf4f'); st(c, 'M-34-6Q-16 28 26 18', '#e8b82e', 3); pt(c, 'M32-14L36-26L44-24L42-12z', '#8a6a3a'); },
  yog(c) { pt(c, 'M-28-22H28L21 40H-21z', '#ffffff'); rr(c, -32, -32, 64, 13, 5, '#ff8fb8'); el(c, 0, 8, 13, 13, '#ff5f7d'); st(c, 'M-6-4L0 0L6-4', '#58b947', 4); },
  flakes(c) { rr(c, -30, -44, 60, 90, 5, '#4fb0e0'); pt(c, 'M-20 8H20Q18 32 0 32Q-18 32-20 8z', '#ffffff'); for (const [x, y] of [[-12, 4], [0, 0], [12, 4]]) el(c, x, y, 7, 5, '#ffb02e'); rr(c, -22, -36, 44, 18, 4, '#ffe14f'); },
});
for (const k in GROART) art[k] = c => grp(c, () => GROART[k](c), 3.4);
const CANDY = [['lolly', 'סוכרייה על מקל', 2], ['chocb', 'שוקולד', 5], ['gummy', 'דובי גומי', 3], ['candy', 'סוכריית תות', 1], ['marsh', 'מרשמלו', 4], ['snack', 'חטיף תירס', 4], ['cotton', 'שערות סבתא', 6]];
const DRINK = [['cola', 'קולה', 5], ['water', 'מים', 2], ['lemo', 'לימונדה', 4], ['grape', 'מיץ ענבים', 4], ['apple', 'מיץ תפוחים', 4], ['soda', 'סודה', 3], ['tea', 'תה קר', 5]];
const GOODS = [...CANDY, ...DRINK], gName = k => GOODS.find(g => g[0] === k)[1];

SELL.grocery = { n: 'חיים מהמכולת', look: { skin: '#eab083', h: 'short', hair: '#8a7a70', eye: '#4f9a45', out: 'pants', c1: '#fff3dc', c2: '#4f6f8f', acc: 'cap', apron: '#4fa06a', mus: '#8a7a70', wide: 1 } };
RM.grocery = { t: 'המכולת', wall: '#ffe2ae', w2: '#ffeac2', fl: '#d9c3a0', ct: '#4fa06a', bg: '#f2f7e2', tabs: [['לפי הסדר', groOrder], ['לפי תמונה', groPlan], ['מהזיכרון', groMem], ['לקנות הביתה', groHome], ['ממתקים', () => eatMenu(CANDY)], ['שתייה', () => eatMenu(DRINK, 1)]],
  deco(c, H, t, A, shelf, n) { const s = CANDY.map(g => g[0]), d = DRINK.map(g => g[0]); for (let i = 0; i < 3; i++) shelf(-H + 8, -216 + i * 60, n, s.slice(i * 2).concat(s), .44); const w = Math.min(H - 30, 230), m = Math.floor((w - 16) / 42); rr(c, 18, -258, w, 180, 10, '#4f8fc0'); rr(c, 26, -250, w - 16, 164, 6, '#dff4ff'); for (let i = 0; i < 3; i++) { rr(c, 26, -200 + i * 52, w - 16, 5, 1, '#9cc4de'); for (let j = 0; j < m; j++) A(d[(i * 3 + j) % 7], 48 + j * 42, -221 + i * 52, .38); } } };

// ===== סידור מדפים =====
// o: {goal: מפתחות לפי הסדר, cols, item: מפתח → [ציור, גודל, מחיר], tray, now: בדיקה מיד או רק כשהמדף מלא, top, wrong, done}
function shelfUI(o) {
  const n = o.goal.length, on = Array(n).fill(null), ok = Array(n).fill(0), left = {}; let sel = null, lock = 0, ghost = null;
  for (const k of o.tray) left[k] = (left[k] || 0) + 1; const keys = shuf(Object.keys(left));
  const pic1 = k => { const [a, s = 1, p] = o.item(k); return `<span class="gd">${ic(a, 60 * s | 0)}${p ? `<b class="tag">${p} ₪</b>` : ''}</span>`; };
  put(`${o.top || ''}<div class="shf job" style="--c:${o.cols}">${on.map((_, i) => `<button data-z="${i}" aria-label="מקום ${i + 1}"></button>`).join('')}${'<span></span>'.repeat((o.cols - n % o.cols) % o.cols)}</div>${o.ends ? `<div class="ends"><b>${o.ends[0]}</b><b>${o.ends[1]}</b></div>` : ''}<div class="tray"></div>`);
  const box = pan().querySelector('.shf.job'), tr = pan().querySelector('.tray'), slots = [...box.querySelectorAll('button')];
  const paint = () => { slots.forEach((b, i) => { b.innerHTML = on[i] ? pic1(on[i]) : ''; b.className = ok[i] ? 'ok' : on[i] ? '' : 'free'; }); hyd(box); tr.innerHTML = keys.map(k => `<button data-k="${k}" aria-label="${gName(o.item(k)[0])}" aria-pressed="${sel === k}" ${left[k] ? '' : 'disabled'}>${pic1(k)}${left[k] > 1 ? `<i>${left[k]}</i>` : ''}</button>`).join(''); hyd(tr); };
  fresh(); const lose = () => { lock = 1; o.goal.forEach((k, i) => on[i] = k); ok.fill(1); sel = null; paint(); o.lose?.(); tale('לא נורא. ככה היה צריך לסדר.'); tr.innerHTML = '<span class="xx">✗</span><button class="b" id="nx">למדף הבא</button>'; $('#nx').onclick = () => { sfx.tap(); o.again(); }; };
  const back = i => { left[on[i]]++; on[i] = null; };
  const place = i => {
    if (lock || ok[i]) return; if (!sel) { if (on[i]) { sfx.tap(); back(i); paint(); } else toast('קודם בוחרים מוצר, ואחר כך מקום במדף'); return; }
    if (o.now && o.goal[i] !== sel) { shake(slots[i]); return oops(o.wrong, lose); }
    if (on[i]) back(i); on[i] = sel; left[sel]--; if (!left[sel]) sel = null; sfx.pop(); if (o.now) ok[i] = 1; paint();
    if (on.includes(null)) return; const bad = on.map((k, j) => k === o.goal[j] ? -1 : j).filter(j => j >= 0);
    if (!bad.length) { lock = 1; ok.fill(1); sel = null; paint(); return o.done(); }
    lock = 1; on.forEach((_, j) => { if (!bad.includes(j)) ok[j] = 1; }); paint(); bad.forEach(j => shake(slots[j])); if (rm.tr) return oops('', lose); oops(o.miss(n - bad.length), lose); later(() => { bad.forEach(back); lock = 0; paint(); }, 1100);
  };
  slots.forEach((b, i) => b.onclick = () => place(i));
  const choose = k => { if (lock || !left[k]) return; sel = k; tr.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); };
  tr.onclick = e => { const b = e.target.closest('[data-k]'); if (b) { if (sel !== b.dataset.k) sfx.tap(); choose(b.dataset.k); } };
  // אפשר גם לגרור
  tr.onpointerdown = e => { const b = e.target.closest('[data-k]'); if (!b || lock || b.disabled || ghost) return; sfx.tap(); choose(b.dataset.k); const x = e.clientX, y = e.clientY, id = e.pointerId; ghost = document.createElement('div'); ghost.className = 'ghost'; const g = ghost; let go = 0;
    const mv = v => { if (v.pointerId !== id) return; if (!go && Math.hypot(v.clientX - x, v.clientY - y) > 8) { go = 1; g.innerHTML = pic1(b.dataset.k); hyd(g); document.body.append(g); } if (go) g.style.transform = `translate(${v.clientX}px,${v.clientY}px) translate(-50%,-70%)`; };
    const end = v => { if (v && v.pointerId !== id) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); g.remove(); ghost = null; if (go && v?.type === 'pointerup') { const s = document.elementFromPoint(v.clientX, v.clientY)?.closest?.('[data-z]'); if (s && box.contains(s)) place(+s.dataset.z); } };
    addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end); rm.stop.push(() => end()); };
  paint();
  // מציג את הסדר הנכון לכמה שניות
  return { show(ms, cb) { lock = 1; box.classList.add('look'); tr.style.visibility = 'hidden'; slots.forEach((b, i) => { b.innerHTML = pic1(o.goal[i]); b.className = ''; }); hyd(box); const br = $('#tbar'); br.style.visibility = ''; br.firstElementChild.style.animation = `tb ${ms}ms linear forwards`; later(() => { br.style.visibility = 'hidden'; br.firstElementChild.style.animation = ''; box.classList.remove('look'); tr.style.visibility = ''; lock = 0; paint(); cb?.(); }, ms); }, get busy() { return lock; } };
}
const groWin = (m, say, next) => { sfx.win(); rm.happy = 2; pay(m); tale(`${say} קיבלת ${shk(m)}.`); pan().querySelector('.tray').innerHTML = '<button class="b" id="nx">עוד מדף!</button>'; $('#nx').onclick = () => { sfx.tap(); next(); }; };

let ordK = Math.random() * 3 | 0;
function groOrder() {
  const k = ordK++ % 3, a = shuf(GOODS); let goal, item, say, ends, wrong;
  if (k === 0) { goal = ['0', '1', '2', '3']; item = i => [a[0][0], .5 + i * .2]; say = 'מסדרים מהקטן לגדול!'; ends = ['קטן', 'גדול']; wrong = 'זה לא המקום. איזה מהם קטן יותר?'; }
  else if (k === 1) { const p = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort((x, y) => x - y); goal = p.map(String); item = i => [a[goal.indexOf(i)][0], .9, +i]; say = 'מסדרים מהזול ליקר! המחיר כתוב על כל מוצר.'; ends = ['זול', 'יקר']; wrong = 'זה לא המקום. איזה מחיר קטן יותר?'; }
  else { const u = pick([[0, 1], [0, 1, 2], [0, 0, 1]]), all = Array.from({ length: 8 }, (_, i) => a[u[i % u.length]][0]); const h = u.length === 2 ? 4 : 5; goal = all.slice(h); item = i => [i, .95]; say = 'מה בא אחר כך? ממשיכים את הסדר!'; wrong = 'זה לא המקום. מסתכלים על המדף למעלה.';
    tale(say); return shelfUI({ goal, cols: goal.length, item, tray: goal, now: 1, wrong, again: groOrder, top: `<p class="big">${say}</p><div class="shf see" style="--c:${h}">${all.slice(0, h).map(x => `<span>${ic(x, 54)}</span>`).join('')}</div>`, done: () => groWin(4, 'כל הכבוד! המדף מסודר!', groOrder) }); }
  tale(say); shelfUI({ goal, cols: 4, item, tray: goal, now: 1, wrong, again: groOrder, ends, top: `<p class="big">${say}</p>`, done: () => groWin(4, 'כל הכבוד! המדף מסודר!', groOrder) });
}
function groPlan() {
  rm.pl = rm.pl || 0; const rows = rm.pl ? 3 : 2, kinds = shuf(GOODS).slice(0, rows + 2).map(g => g[0]), goal = shuf(Array.from({ length: rows * 4 }, (_, i) => kinds[i % kinds.length])); tale('ככה המדף צריך להיראות. אפשר לסדר אותו בדיוק כמו בתמונה?');
  shelfUI({ goal, cols: 4, item: k => [k, .9], tray: goal, now: 1, wrong: 'זה לא המקום. מסתכלים טוב בתמונה.', again: groPlan, top: `<div class="plan"><b>התמונה</b><div class="shf see" style="--c:4">${goal.map(x => `<span>${ic(x, 34)}</span>`).join('')}</div></div>`, done: () => { rm.pl++; groWin(rows + 3, 'איזה יופי! בדיוק כמו בתמונה!', groPlan); } });
}
// זיכרון קצר: מתחילים משלושה מוצרים, ומתקדמים עד שמונה. הרמה נשמרת
const memN = () => clamp(3 + (S.groLv || 0), 3, 8);
function groMem() {
  tale('חיים צריך עזרה! מסתכלים טוב על המדף, זוכרים את הסדר, ואז מסדרים לבד.');
  put(`<p class="big">זוכרים איפה כל מוצר עומד, ומסדרים כשהתמונה נעלמת!</p><div class="row"><span class="pill">${ic('star', 34)}<b>${cnt(memN(), 'מוצר', 'מוצרים')} במדף</b></span></div><br><div class="row"><button class="b" id="go">להתחיל!</button></div>`); $('#go').onclick = () => { sfx.tap(); memRound(); };
}
function memRound() {
  const n = memN(), a = shuf(GOODS).map(g => g[0]), goal = a.slice(0, n), extra = n > 4 ? 2 : n > 3 ? 1 : 0, ms = 2000 + n * 900; let tries = 0, peeks = 0; tale('מסתכלים וזוכרים...');
  const u = shelfUI({ goal, cols: n < 5 ? n : n < 7 ? 3 : 4, item: k => [k, .95], tray: a.slice(0, n + extra), top: `<div class="tbar" id="tbar"><i></i></div><div class="row" id="pk" style="visibility:hidden"><button class="b w" id="peek">להציץ שוב</button></div>`,
    miss: r => { tries++; return r ? `${r === 1 ? 'מוצר אחד כבר' : cnt(r, 'מוצר', 'מוצרים') + ' כבר'} במקום הנכון!` : 'עוד לא.'; }, again: memRound, lose: () => { $('#pk').style.visibility = 'hidden'; S.groLv = clamp((S.groLv || 0) - 1, 0, 5); save(); },
    done: () => { $('#pk').style.visibility = 'hidden'; const first = !tries && !peeks; S.groLv = clamp((S.groLv || 0) + (first ? 1 : 0), 0, 5); save(); groWin(first ? n + 2 : 4, first ? 'וואו! זכרת הכול בפעם הראשונה!' : 'כל הכבוד! המדף מסודר!', memRound); } });
  const after = () => { $('#pk').style.visibility = peeks ? 'hidden' : ''; tale('עכשיו מסדרים! מה עמד איפה?'); }; u.show(ms, after);
  $('#peek').onclick = () => { if (u.busy) return; sfx.tap(); peeks++; $('#pk').style.visibility = 'hidden'; u.show(2500, after); };
}

// ===== אוכל בבית =====
// [ציור, שם, מחיר, כמה פעמים אפשר לאכול ממנו, משקה]
const FOOD = [['bread', 'לחם', 4, 4], ['milk', 'חלב', 4, 3, 1], ['eggs', 'ביצים', 5, 3], ['cheese', 'גבינה', 4, 3], ['applf', 'תפוח', 2, 1], ['banana', 'בננה', 2, 1], ['yog', 'יוגורט', 3, 1], ['flakes', 'דגני בוקר', 6, 4], ['tomato', 'עגבנייה', 1, 1], ['cuke1', 'מלפפון', 1, 1], ['apple', 'מיץ תפוחים', 4, 2, 1], ['chocb', 'שוקולד', 5, 2]];
art.cuke1 = c => grp(c, () => { c.save(); c.rotate(-.6); rr(c, -40, -14, 80, 28, 14, '#5fae45'); st(c, 'M-26-4h14M-4 4h16M16-5h10', '#a5dc6a', 4); c.restore(); }, 3.4);
const foodN = () => FOOD.reduce((a, f) => a + (S.food[f[0]] || 0), 0);
function groHome() {
  tale('מה חסר בבית? מה שקונים כאן מגיע ישר למטבח שלך!');
  const draw = () => { put(`<p class="big">קונים למטבח בבית</p><div class="g">${FOOD.map(f => `<button class="it" data-f="${f[0]}">${S.food[f[0]] ? `<span class="n">${S.food[f[0]]}</span>` : ''}${ic(f[0], 72)}${f[1]}<small>${ic('coin', 20)}${f[2]}</small></button>`).join('')}</div><p style="text-align:center">המספר הירוק מראה כמה יש בבית.</p>`);
    pan().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = FOOD.find(x => x[0] === b.dataset.f); if (cant(f[2])) return; pay(-f[2]); S.food[f[0]] = (S.food[f[0]] || 0) + f[3]; save(); sfx.good(); rm.happy = 1.4; tale(`קנית ${f[1]}! זה מחכה לך במטבח.`); const y = $('.panel').scrollTop; draw(); $('.panel').scrollTop = y; }); }; draw();
}
function kitchen(said) {
  if (!foodN()) {
    tale('אוי, נגמר האוכל בבית! צריך ללכת למכולת ולקנות.');
    put(`<p class="big">המקרר ריק</p><div class="fridge"><div class="shf" style="--c:4">${'<span></span>'.repeat(8)}</div></div><div class="row"><button class="b" id="toG">ללכת למכולת</button></div>`);
    $('#toG').onclick = () => { $('#exit').click(); const t = setInterval(() => { if (rm) return; clearInterval(t); const b = B.find(b => b.id === 'grocery'); go(doorX(b), b.y + 45, () => goIn(b)); }, 100); }; return;
  }
  const have = FOOD.filter(f => S.food[f[0]] > 0); if (!said) tale('מה בא לך לאכול? אוכל נותן כוח לרוץ מהר!');
  put(`<p class="big">לוחצים על מה שרוצים לאכול או לשתות</p><div class="fridge"><div class="shf" style="--c:4">${have.map(f => `<button data-f="${f[0]}" aria-label="${f[1]}">${`<span class="gd">${ic(f[0], 60)}</span>`}<i>${S.food[f[0]]}</i></button>`).join('')}${'<span></span>'.repeat((4 - have.length % 4) % 4 + (have.length < 5 ? 4 : 0))}</div></div>`);
  pan().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = FOOD.find(x => x[0] === b.dataset.f); S.food[f[0]]--; save(); sfx.good(); eatOne(f, f[4], () => { const left = foodN(); kitchen(left); if (left) tale(left < 3 ? 'היה טעים! נשאר מעט אוכל. כדאי ללכת למכולת.' : 'היה טעים! עכשיו יש לך המון כוח.'); }); });
}
RM.home.tabs.unshift(['המטבח', () => kitchen()]);
