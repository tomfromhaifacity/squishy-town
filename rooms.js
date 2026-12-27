// בתוך החנויות
const SELL = {
  squishy: { n: 'אורי המוכר', look: { skin: '#eab083', h: 'short', hair: '#5a3425', eye: '#5a3425', out: 'pants', c1: '#ffcb3c', c2: '#4fb0e0', acc: 'none', apron: '#e8447c', mus: '#5a3425' } },
  arcade: { n: 'טל מהמשחקיה', look: { skin: '#c98a5b', h: 'curly', hair: '#2f2433', eye: '#5a3425', out: 'star', c1: '#a77ad6', c2: '#4b4058', acc: 'cap' } },
  cafe: { n: 'מאיה מבית הקפה', look: { skin: '#fbcba3', h: 'bun', hair: '#c65f2c', eye: '#4f9a45', out: 'skirt', c1: '#ffffff', c2: '#3fc1ae', acc: 'none', apron: '#3fc1ae', lash: 1 } },
  pizza: { n: 'מרקו הפיצאי', look: { skin: '#fbcba3', h: 'short', hair: '#2f2433', eye: '#5a3425', out: 'pants', c1: '#ffffff', c2: '#e8483f', acc: 'chef', mus: '#2f2433', wide: 1 } },
  sushi: { n: 'יוקי מהסושי', look: { skin: '#ffe0c7', h: 'bob', hair: '#2f2433', eye: '#5a3425', out: 'pants', c1: '#3f86c9', c2: '#4b4058', acc: 'band', lash: 1 } },
};
const RM = {
  squishy: { t: 'חנות הסקווישי', wall: '#ff9dbb', w2: '#ffb3ca', fl: '#f7d9b8', ct: '#e8447c', bg: '#ffe3ea', tabs: [['לעזור למוכר', sellJob], ['לקנות לי', sqShop]] },
  arcade: { t: 'המשחקיה', wall: '#1f7f8c', w2: '#26919c', fl: '#4b4a78', ct: '#ffcb3c', bg: '#cdeeea', tabs: [['מכונת הבובות', claw], ['משחק הזיכרון', memory], ['לתפוס סקווישי', catcher]] },
  cafe: { t: 'בית הקפה', wall: '#9adccb', w2: '#aee6d8', fl: '#d9a878', ct: '#a9683a', bg: '#dff5ee', tabs: [['לעזור בבית הקפה', cafeJob], ['לאכול משהו', () => eatMenu([['juice', 'מיץ תפוזים', 4], ['choco', 'שוקו חם', 5], ['crois', 'קרואסון', 5], ['cake', 'עוגת תות', 7], ['cookie', 'עוגייה', 3], ['ice', 'גלידה', 6]])]] },
  pizza: { t: 'הפיצריה', wall: '#ffd98a', w2: '#ffe2a3', fl: '#e8a890', ct: '#d8433a', bg: '#fff0cf', tabs: [['להכין פיצות', pizzaJob], ['לאכול משהו', () => eatMenu([['pizza', 'משולש פיצה', 5], ['salad', 'סלט', 4], ['juice', 'מיץ תפוזים', 4], ['ice', 'גלידה', 6]])]] },
  sushi: { t: 'דוכן הסושי', wall: '#4a6fb5', w2: '#567bc0', fl: '#c99a68', ct: '#8a5535', bg: '#dce7fa', tabs: [['להגיש סושי', sushiJob], ['לאכול משהו', () => eatMenu([['salmon', 'סושי סלמון', 5], ['egg', 'סושי ביצה', 4], ['cuke', 'רול מלפפון', 3], ['avr', 'רול אבוקדו', 4], ['carrot', 'רול גזר', 3]])]] },
  home: { t: 'הבית שלי', wall: '#c9b3ec', w2: '#d5c3f2', fl: '#f0cfa8', bg: '#efe6fb', tabs: [['האוסף שלי', homeCol], ['הארון שלי', () => maker(2, () => tab(0))]] },
};
let rm = null; // {id, cust, t, stop[]}
const pan = () => $('#pan'), tale = (s, quiet) => { const b = $('#bub'); if (!b) return; b.textContent = s; b.dir = isEn(s) ? 'ltr' : 'rtl'; if (!quiet) speak(s); };
const later = (f, ms) => { const k = rm, i = setTimeout(() => k === rm && f(), ms); rm.stop.push(() => clearTimeout(i)); };
const tabClean = () => { noTry(); rm.stop.forEach(f => f()); rm.stop = []; rm.cust = null; };

// ===== שתי הזדמנויות לכל תשובה =====
// fresh פותח שאלה חדשה, oops סופר טעות. אחרי שתי טעויות out נקרא, ועוברים הלאה
const tryUI = () => { const e = $('#tries'); if (e) { e.hidden = rm.tr == null; e.innerHTML = [0, 1].map(i => `<i class="${i < rm.tr ? 'x' : ''}">${i < rm.tr ? '✗' : ''}</i>`).join(''); e.setAttribute('aria-label', `טעויות: ${rm.tr || 0} מתוך 2`); } };
const fresh = () => { rm.tr = 0; tryUI(); }, noTry = () => { if (rm) { rm.tr = null; tryUI(); } };
function oops(say, out) { if (rm.tr > 1) return; rm.tr++; sfx.bad(); tryUI(); if (rm.tr < 2) { tale(isEn(say) ? say : say + ' נשאר עוד ניסיון אחד.'); return; } pan().querySelectorAll('button:not([data-en])').forEach(b => b.disabled = true); out(); }
// הלקוח יוצא מאוכזב, ורואים מה הייתה התשובה הנכונה
function noDeal(ans, next, say = pick(['חבל... זה לא מה שרציתי.', 'לא נורא. אולי בפעם אחרת.'])) {
  const u = rm.cust, g = u.look.lash, H = $('.stage').clientWidth / $('.stage').clientHeight * 150; tale(say); u.sad = 1; later(() => { if (rm.cust === u) Object.assign(u, { to: -H - 60, cb: 0 }); }, 1500);
  put(`<div class="lost"><span class="xx">✗</span><p class="big">${g ? 'הלקוחה יצאה מאוכזבת' : 'הלקוח יצא מאוכזב'}</p></div>${ans}<div class="row" style="margin-top:16px"><button class="b" id="nx">ללקוח הבא</button></div>`); $('#nx').onclick = () => { sfx.tap(); next(); }; $('.panel').scrollTop = 0;
}
const was = (t, pics = '') => `<div class="hint"><b>התשובה הנכונה:</b> ${t}${pics ? `<div class="row">${pics}</div>` : ''}</div>`;

function openRoom(id) {
  const r = RM[id], e = $('#room'); e.dataset.r = id; rm = { id, t: 0, stop: [], cust: null, happy: 0 }; e.hidden = false; $('#acts').innerHTML = '';
  e.innerHTML = `<div class="stage"><canvas></canvas><div class="top"><div class="pill">${ic('coin', 30)}<b id="rm">${S.money}</b></div><div class="tries" id="tries" hidden></div><button class="b w" id="exit">לצאת לרחוב</button></div><div class="bub" id="bub"></div></div><div class="panel" style="--bgp:${r.bg}"><div class="in"><div class="tabs">${r.tabs.map((t, i) => `<button data-t="${i}">${t[0]}</button>`).join('')}</div><div id="pan"></div></div></div>`;
  hyd(e); $('#bub').onclick = () => speak($('#bub').textContent, 1);
  $('#exit').onclick = () => { sfx.tap(); hush(); curtain(() => { tabClean(); rm = null; e.hidden = true; e.innerHTML = ''; hud(); gift(); }); };
  e.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sfx.tap(); tab(+b.dataset.t); });
  const k = rm; let last = performance.now(); (function loop(n) { if (rm !== k) return; requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; rm.t += dt; if ($('#make').hidden) scene(e.querySelector('.stage canvas'), r, dt); })(last);
  tab(0);
}
function tab(i) { if (!rm) return; tabClean(); $('#room').querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == i)); pan().inert = false; pan().innerHTML = ''; tale('', 1); RM[rm.id].tabs[i][1](); }
const put = html => { pan().inert = false; pan().innerHTML = html; hyd(pan()); squish(pan()); };

function scene(cv, r, dt) {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== (w * DPR | 0) || cv.height !== (h * DPR | 0)) { cv.width = w * DPR; cv.height = h * DPR; }
  const c = cv.getContext('2d'), k = h * DPR / 300, H = w * DPR / k / 2, t = rm.t, id = rm.id; c.setTransform(k, 0, 0, k, w * DPR / 2, h * DPR);
  if (id === 'home') return homeScene(c, H, t, dt);
  c.fillStyle = r.wall; c.fillRect(-H, -300, 2 * H, 300); c.fillStyle = r.w2; for (let x = -Math.ceil(H / 60) * 60; x < H; x += 60) c.fillRect(x, -300, 30, 300);
  c.fillStyle = r.fl; c.fillRect(-H, -72, 2 * H, 72); c.fillStyle = '#ffffff'; c.fillRect(-H, -78, 2 * H, 7); c.fillStyle = '#5b342014'; for (let i = -12; i < 13; i++) { c.beginPath(); c.moveTo(i * 60, -71); c.lineTo(i * 85, 0); c.lineTo(i * 85 + 4, 0); c.lineTo(i * 60 + 3, -71); c.fill(); }
  const A = (a, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); art[a](c); c.restore(); };
  const shelf = (x, y, n, list, s = .46) => { grp(c, () => rr(c, x, y, n * 52 + 10, 11, 4, '#d99a55'), 2); for (let i = 0; i < n; i++) A(list[i % list.length], x + 31 + i * 52, y - 20, s); };
  const n = Math.max(2, Math.floor((H - 20) / 52));
  grp(c, () => {
  if (id === 'squishy') { const a = SQ.map(s => s.id); for (let i = 0; i < 3; i++) { shelf(-H + 8, -222 + i * 62, n, a.slice(i * 5)); shelf(16, -222 + i * 62, n, a.slice(i * 5 + 11)); } }
  if (id === 'arcade') { for (let i = -3; i < 4; i++) { const x = i * 118; rr(c, x - 36, -210, 72, 145, 12, COL[(i + 9) % 7][0]); rr(c, x - 28, -196, 56, 48, 6, '#22324f'); for (let j = 0; j < 3; j++) A(['star', 'heart', 'ice'][j], x - 17 + j * 17, -172 + Math.sin(t * 3 + i + j) * 9, .15); rr(c, x - 40, -140, 80, 16, 5, '#fff8f1'); el(c, x - 16, -141, 6, 6, '#ff4f68'); el(c, x + 10, -136, 5, 4, '#ffcb3c'); el(c, x + 23, -136, 5, 4, '#3fc1ae'); } for (let i = 0; i < 26; i++) el(c, -H + i * 34, -246 + Math.sin(i * .9) * 8, 6, 6, (i + (t * 2 | 0)) % 2 ? '#ffe14f' : '#ff8fb8'); }
  if (id === 'cafe') { rr(c, -H + 14, -230, 130, 120, 12, '#fff'); rr(c, -H + 21, -223, 116, 106, 8, '#bfeaff'); el(c, -H + 60, -130, 40, 20, '#8fd87a'); st(c, `M${-H + 79}-222v104`, '#fff', 6); shelf(20, -168, n, ['cake', 'crois', 'cookie', 'cup', 'choco'], .42); rr(c, 40, -248, 120, 44, 8, '#4b4058'); txt(c, 'קפה ועוגה', 100, -225, 20, '#fff'); }
  if (id === 'pizza') { pt(c, 'M-190-72V-170Q-190-240-115-240Q-40-240-40-170V-72z', '#c9604a'); pt(c, 'M-160-92V-150Q-160-200-115-200Q-70-200-70-150V-92z', '#4a2530'); for (let i = 0; i < 4; i++) el(c, -142 + i * 18, -96, 10, 20 + Math.sin(t * 8 + i * 2) * 7, i % 2 ? '#ffcb3c' : '#ff7a2e'); st(c, 'M-190-130h28M-68-130h28M-180-180h26M-74-180h24M-150-220l12 16M-82-220l-10 16', '#a84a38', 4); shelf(30, -160, n, ['tomato', 'olive', 'corn', 'basil', 'mush'], .36); }
  if (id === 'sushi') { for (let x = -H; x < H; x += 74) { pt(c, `M${x + 2}-262h70v${50 + Math.sin(t * 1.5 + x) * 3}h-70z`, '#e8483f'); el(c, x + 37, -236, 13, 13, '#fff'); } shelf(20, -146, n, ['salmon', 'cuke', 'egg', 'avr'], .4); for (const x of [-H + 40, -H + 110]) { el(c, x, -180, 20, 26, '#fff3c9'); rr(c, x - 10, -209, 20, 6, 2, INK); rr(c, x - 10, -157, 20, 6, 2, INK); } }
  r.deco?.(c, H, t, A, shelf, n);
  }, 2.2);
  const s = SELL[id]; c.save(); c.translate(92, -58); c.scale(.98, .98); drawPerson(c, s.look, { idle: t, t, blink: t % 4 < .13, dx: -.6, wave: rm.happy > 0, sh: 0 }); c.restore();
  r.front?.(c, H, t);
  // הדמות שלנו ליד המוכר
  c.save(); c.translate(172, -58); c.scale(.92, .92); drawPerson(c, S.look, { idle: t + 1, blink: t % 3.1 < .13, dx: -.6, sh: 0, wave: rm.happy > 0 }); c.restore();
  grp(c, () => { rr(c, 30, -92, Math.max(210, H), 78, 10, mix(r.ct, -.12)); rr(c, 20, -100, Math.max(220, H), 20, 9, mix(r.ct, .25)); for (let x = 60; x < H + 60; x += 48) rr(c, x - 12, -70, 34, 46, 7, r.ct); }, 2.4);
  rm.happy = Math.max(0, rm.happy - dt);
  const u = rm.cust; if (u) { const d = u.to - u.x, m = Math.abs(d) > 3; if (m) u.x += Math.sign(d) * Math.min(Math.abs(d), 190 * dt); else if (u.cb) { const f = u.cb; u.cb = 0; f(); } c.save(); c.translate(u.x, -10); const q = u.look.kid ? .95 : 1.1; c.scale(q, q); drawPerson(c, u.look, { idle: t, t, moving: m, dx: m ? Math.sign(d) : .6, wave: u.joy, sad: u.sad, item: u.item, hold: u.item, blink: t % 3.3 < .13 }); c.restore(); }
}
const enter = (cb, girl) => { noTry(); const H = $('.stage').clientWidth / $('.stage').clientHeight * 150; rm.cust = { look: randLook(Math.random() < .5, girl), x: -H - 50, to: -Math.min(90, H * .5), cb }; };
const leave = (item, next, ms = 1300) => { noTry(); const H = $('.stage').clientWidth / $('.stage').clientHeight * 150; Object.assign(rm.cust, { joy: 1, item }); rm.happy = 1.4; later(() => { if (rm.cust) Object.assign(rm.cust, { joy: 0, to: -H - 60, cb: () => { rm.cust = null; later(next, 300); } }); }, ms); };
const THX = ['תודה רבה!', 'וואו, איזה יופי!', 'תודה, את מקסימה!', 'בדיוק מה שרציתי!', 'איזה שירות טוב!'];

// ===== חנות הסקווישי =====
function sellJob() {
  put('<p class="big">הנה בא לקוח...</p>'); const n = rm.sold = (rm.sold || 0) + 1, en = S.tips.en ? Math.random() < .33 : n > 1; // חלק מהלקוחות מדברים רק אנגלית
  enter(() => {
    if (en) return enJob(); fresh();
    const opts = shuf(SQ).slice(0, 10), s = opts[0], hard = Math.random() < .35; tale(hard ? `אני רוצה סקווישי של ${s.r}. מה זה?` : pick([`שלום! אפשר לקנות סקווישי ${s.n}?`, `אני רוצה בבקשה סקווישי ${s.n}!`, `היי! יש לכם סקווישי ${s.n}?`]));
    put(`<div class="g">${shuf(opts).map(o => `<button class="it" data-o="${o.id}">${ic(o.id, 74)}${o.n}</button>`).join('')}</div>`);
    pan().querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (b.dataset.o !== s.id) { shake(b); return oops(`לא, זה סקווישי ${sq(b.dataset.o).n}. ` + (hard ? `אני רוצה ${s.r}.` : `אני רוצה סקווישי ${s.n}.`), () => noDeal(was(`סקווישי ${s.n}`, ic(s.id, 90)), sellJob)); } sfx.good(); money(s); });
  });
}
function pack(s, wrong) { sfx.good(); tale(pick(THX)); put(`<p class="big">כל הכבוד! אפשר למעוך עד שהלקוח הבא מגיע</p>${sqBig(s.id, 150)}`); pay(wrong ? 4 : 5 + (mLv() / 2 | 0)); leave(s.id, sellJob); }
function sqShop() {
  tale('בחרי סקווישי לאוסף שלך!');
  const draw = () => { put(`<div class="g">${SQ.map(s => `<button class="it" data-b="${s.id}">${S.col[s.id] ? `<span class="n">${S.col[s.id]}</span>` : ''}${ic(s.id, 74)}${s.n}<small>${ic('coin', 20)}${s.p}</small></button>`).join('')}</div>`);
    pan().querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const s = sq(b.dataset.b); sfx.tap(); speak(`${s.n}. ${s.p} שקלים`);
      modal(`<h2>סקווישי ${s.n}</h2><p>אפשר למעוך ולבדוק אם הוא נעים</p>${sq3(s.id)}<br><div class="row"><button class="b" id="buy">לקנות ב־${s.p} ₪</button><button class="b w" data-x>לא עכשיו</button></div>`, m => m.querySelector('#buy').onclick = () => {
        if (S.money < s.p) { sfx.bad(); toast(`${miss(s.p - S.money)}. אפשר לעזור למוכר ולהרוויח!`, 1); return; }
        pay(-s.p); addSq(s.id); sfx.win(); confetti(); m.hidden = true; rm.happy = 1.5; draw(); if (colN() === SQ.length && !S.tips.all) { S.tips.all = 1; save(); modal(`<h2>האוסף מלא!</h2><p>אספת את כל ${SQ.length} הסקווישי בעיר. את אלופה!</p>${sq3('unicorn')}<br><div class="row"><button class="b" data-x>יש!</button></div>`); } else tale(`איזה יופי! סקווישי ${s.n} עכשיו באוסף שלך.`); }); }); };
  draw();
}

// ===== בית קפה: לזכור הזמנה =====
const CAFE = [['juice', 'מיץ'], ['choco', 'שוקו'], ['crois', 'קרואסון'], ['cake', 'עוגה'], ['cookie', 'עוגייה'], ['salad', 'סלט'], ['ice', 'גלידה'], ['toast', 'טוסט']];
function cafeJob() {
  put('<p class="big">הנה בא לקוח...</p>'); rm.lv = rm.lv || 0;
  enter(() => {
    const need = shuf(CAFE).slice(0, clamp(2 + (rm.lv / 2 | 0), 2, 4)), got = [], say = 'אפשר בבקשה ' + listH(need.map(n => n[1])) + '?'; let k = 0; fresh();
    const show = () => { tale(say); const me = ++k; later(() => { if (k === me && got.length < need.length) tale('זוכרת מה ביקשתי?', 1); }, 5500); }; show();
    put(`<p class="big">זכרי את ההזמנה ושימי הכול על המגש</p><div class="g">${CAFE.map(f => `<button class="it" data-f="${f[0]}">${ic(f[0], 74)}${f[1]}</button>`).join('')}</div><br><div class="row"><button class="b w" id="again">לשמוע שוב</button></div>`); $('#again').onclick = show;
    pan().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (got.includes(b.dataset.f)) return; if (!need.some(n => n[0] === b.dataset.f)) { shake(b); return oops('את זה לא ביקשתי.', () => { k++; rm.lv = Math.max(0, rm.lv - 1); noDeal(was(listH(need.map(n => n[1])), need.map(n => ic(n[0], 64)).join('')), cafeJob); }); } sfx.pop(); b.classList.add('good'); got.push(b.dataset.f); if (got.length === need.length) { k++; rm.lv++; sfx.good(); tale(pick(THX)); pay(3 + need.length); put('<p class="big">כל הכבוד! זכרת הכול!</p>'); leave(need[0][0], cafeJob); } });
  });
}
// ===== פיצריה =====
const TOP = [['olive', 'זיתים', n => cnt(n, 'זית', 'זיתים')], ['mush', 'פטריות', n => cnt(n, 'פטרייה', 'פטריות', 'f')], ['tomato', 'עגבניות', n => cnt(n, 'עגבנייה', 'עגבניות', 'f')], ['corn', 'תירס', n => cnt(n, 'כף תירס', 'כפות תירס', 'f')], ['basil', 'בזיליקום', n => n === 1 ? 'עלה בזיליקום אחד' : cnt(n, '', 'עלי בזיליקום')]];
function pizzaJob() {
  put('<p class="big">הנה בא לקוח...</p>');
  enter(() => {
    const need = shuf(TOP).slice(0, pick([2, 2, 3])).map(t => [t[0], t[1], pick([1, 2, 3, 4]), t[2]]), on = []; fresh(); tale('אני רוצה פיצה עם ' + listH(need.map(n => n[3](n[2]))));
    put(`<div class="row" style="margin-bottom:12px">${need.map(n => `<span class="pill">${ic(n[0], 34)}<b>${n[2]}</b></span>`).join('')}</div><canvas id="pz" style="width:250px;height:250px;margin:0 auto 12px"></canvas><div class="g" style="max-width:560px;margin:auto">${TOP.map(t => `<button class="it" data-p="${t[0]}">${ic(t[0], 56)}${t[1]}</button>`).join('')}</div><br><div class="row"><button class="b" id="oven">לתנור!</button><button class="b w" id="undo">להוריד אחד</button></div>`);
    const cv = $('#pz'), c = cv.getContext('2d'); cv.width = cv.height = 250 * DPR;
    const draw = (bake = 0) => { c.setTransform(DPR * 2.4, 0, 0, DPR * 2.4, 125 * DPR, 125 * DPR); c.clearRect(-60, -60, 120, 120); el(c, 1, 3, 49, 48, '#5b342022'); el(c, 0, 0, 49, 48, bake ? '#c9803a' : '#e8b06b'); el(c, 0, 0, 43, 42, '#e8583f'); el(c, 0, 0, 40, 39, bake ? '#ffc94a' : '#fff0b8'); for (let i = 0; i < 9; i++) el(c, Math.cos(i * 2.4) * (8 + i * 3), Math.sin(i * 2.4) * (8 + i * 3), 6, 4, bake ? '#ffb02e' : '#ffe58a'); on.forEach((k, i) => { const a = i * 2.4 + .5, r = 9 + Math.sqrt(i) * 8; c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.scale(.17, .17); art[k](c); c.restore(); }); }; draw();
    pan().querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (on.length > 15) return; sfx.pop(); on.push(b.dataset.p); draw(); }); $('#undo').onclick = () => { sfx.tap(); on.pop(); draw(); };
    $('#oven').onclick = () => {
      const cnt = k => on.filter(x => x === k).length, bad = need.find(n => cnt(n[0]) !== n[2]), ex = on.find(k => !need.some(n => n[0] === k));
      if (ex || bad) return oops(ex ? `לא ביקשתי ${TOP.find(t => t[0] === ex)[1]}.` : cnt(bad[0]) < bad[2] ? `צריך עוד ${bad[1]}.` : `יש יותר מדי ${bad[1]}.`, () => noDeal(was('פיצה עם ' + listH(need.map(n => n[3](n[2])))), pizzaJob));
      pan().querySelectorAll('button').forEach(b => b.disabled = true); tale('הפיצה בתנור... איזה ריח!'); tone(200, 1.2, 'sine', .08, 0, 420); later(() => { draw(1); sfx.good(); tale(pick(THX)); pay(6); leave('pizza', pizzaJob); }, 1500);
    };
  });
}
// ===== סושי =====
const SUS = [['salmon', 'סלמון'], ['tuna', 'טונה'], ['egg', 'ביצה'], ['cuke', 'מלפפון'], ['avr', 'אבוקדו'], ['carrot', 'גזר']];
function sushiJob() {
  put('<p class="big">הנה בא לקוח...</p>');
  enter(() => {
    const need = shuf(SUS).slice(0, 2).map(s => ({ id: s[0], n: s[1], roll: /cuke|avr|carrot/.test(s[0]), k: pick([1, 2, 3]) })); fresh(); tale('אפשר בבקשה ' + listH(need.map(n => cnt(n.k, n.roll ? 'רול' : 'סושי', n.roll ? 'רולים' : 'סושי') + ` עם ${n.n}`)));
    put(`<p class="big">לוחצים על הסושי הנכון כשהוא עובר</p><div class="belt"></div><div class="row" id="nd"></div>`);
    const nd = () => { $('#nd').innerHTML = need.map(n => `<span class="pill">${ic(n.id, 44)}<b>${n.k ? 'עוד ' + n.k : 'יש!'}</b></span>`).join(''); hyd($('#nd')); }; nd();
    const belt = pan().querySelector('.belt'), W = Math.max(belt.clientWidth + 110, 660), N = Math.floor(W / 110), ps = []; let on = 1, last = performance.now();
    const fill = p => { p.id = Math.random() < .55 ? pick(need.filter(n => n.k).concat(need[0])).id : pick(SUS)[0]; p.e.innerHTML = ic(p.id, 92); p.e.setAttribute('aria-label', SUS.find(s => s[0] === p.id)[1]); hyd(p.e); p.e.style.visibility = ''; };
    for (let i = 0; i < N; i++) { const p = { x: i * W / N, e: document.createElement('button') }; belt.append(p.e); fill(p); ps.push(p); p.e.onpointerdown = () => { if (!on || p.e.style.visibility) return; const n = need.find(n => n.id === p.id && n.k); if (!n) return oops('את זה לא ביקשתי.', () => { on = 0; noDeal(was(listH(need.map(n => n.n)), need.map(n => ic(n.id, 70)).join('')), sushiJob); }); sfx.pop(); n.k--; p.e.style.visibility = 'hidden'; nd(); if (need.every(n => !n.k)) { on = 0; sfx.good(); tale(pick(THX)); pay(6); leave(need[0].id, sushiJob); } }; }
    rm.stop.push(() => on = 0); (function go(n) { if (!on || !belt.isConnected) return; requestAnimationFrame(go); const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; for (const p of ps) { p.x += 78 * dt; if (p.x > W - 105) { p.x -= W; fill(p); } p.e.style.transform = `translateX(${p.x}px)`; } })(last);
  });
}
// ===== לאכול =====
// f: [ציור, שם]
function eatOne(f, sip, done) {
    tale(sip ? 'לרוויה!' : 'בתיאבון!');
    put(`<p class="big">לוחצים כדי ${sip ? 'לשתות' : 'לאכול'} ${f[1]}</p>${ic(f[0], 230, 'eat')}`); const e = pan().querySelector('.eat'), c = e.getContext('2d'); let n = 0; e.style.margin = 'auto'; e.style.cursor = 'pointer';
    e.onclick = () => { if (n > 4) return; sfx.bite(); c.globalCompositeOperation = 'destination-out'; const [x, y] = [[30, -30], [-30, -28], [30, 22], [-28, 26], [0, 0]][n]; for (const [a, d] of [[0, 0], [-14, 10], [14, -8], [6, 14]]) el(c, x + a, y + d, 21, 21, '#000'); if (++n === 5) { c.clearRect(-60, -60, 120, 120); PL.boost = 60; later(() => { done(); }, 400); } };
}
function eatMenu(list, sip) {
  tale(sip ? 'מה תרצי לשתות? שתייה נותנת כוח לרוץ מהר!' : 'מה תרצי לאכול? אוכל נותן כוח לרוץ מהר!');
  put(`<div class="g">${list.map(f => `<button class="it" data-e="${f[0]}">${ic(f[0], 78)}${f[1]}<small>${ic('coin', 20)}${f[2]}</small></button>`).join('')}</div>`);
  pan().querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
    const f = list.find(x => x[0] === b.dataset.e); if (S.money < f[2]) { sfx.bad(); toast(miss(f[2] - S.money), 1); return; } pay(-f[2]); sfx.good(); 
    eatOne(f, sip, () => { toast('דקה שלמה את רצה מהר יותר!'); eatMenu2(list, sip); });
  });
}
const eatMenu2 = (l, sip) => { eatMenu(l, sip); hush(); tale('היה טעים! עכשיו יש לך המון כוח.'); };
// ===== הבית =====
function homeCol() { tale(allN() ? `ברוכה הבאה הביתה, ${S.name}!` : 'עוד אין לך סקווישי. בחנות הסקווישי יש המון!'); put(`<p class="big">יש לך ${allN()} מתוך ${TOT}</p><div id="cg"></div>`); colUI($('#cg')); }

// ===== משחקיה =====
function memory() {
  tale('מצאי את כל הזוגות ותקבלי 5 שקלים!'); let up = [], left = 6, lock = 0; const ids = shuf(shuf(SQ).slice(0, 6).flatMap(s => [s.id, s.id]));
  put(`<div class="mem">${ids.map((id, i) => `<button data-m="${id}" aria-label="קלף ${i + 1}">${ic(id, Math.min(92, (Math.min(innerWidth, 548) - 70) / 4 - 8))}</button>`).join('')}</div>`);
  pan().querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (lock || b.classList.contains('on')) return; sfx.tap(); b.classList.add('on'); up.push(b); if (up.length < 2) return; const [x, y] = up; up = []; if (x.dataset.m === y.dataset.m) { sfx.good(); if (!--left) { pay(5); rm.happy = 2; confetti(); tale('ניצחת! מצאת את כל הזוגות!'); later(() => { pan().insertAdjacentHTML('beforeend', '<br><div class="row"><button class="b" id="ag">עוד משחק</button></div>'); $('#ag').onclick = memory; }, 500); } } else { lock = 1; later(() => { x.classList.remove('on'); y.classList.remove('on'); lock = 0; }, 850); } });
}
function game(h, step, input) { // קנבס קטן למשחק
  const cv = pan().querySelector('.play'), c = cv.getContext('2d'); let on = 1, last = performance.now(); cv.style.height = h + 'px'; rm.stop.push(() => on = 0);
  const size = () => { cv.width = cv.clientWidth * DPR; cv.height = h * DPR; }; size();
  if (input) cv.onpointermove = cv.onpointerdown = e => { const b = cv.getBoundingClientRect(); input((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height, e.type, b.width, b.height); };
  (function go(n) { if (!on || !cv.isConnected) return; requestAnimationFrame(go); const dt = Math.min(.04, (n - last) / 1000 || 0); last = n; if (cv.width !== (cv.clientWidth * DPR | 0)) size(); c.setTransform(DPR, 0, 0, DPR, 0, 0); if (step(c, cv.clientWidth, h, dt) === false) on = 0; })(last);
}
const A2 = (c, a, x, y, s, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); art[a](c); c.restore(); };
function catcher() {
  tale('הזיזי את הסל ותפסי סקווישי. לא לתפוס זבל!'); put('<canvas class="play"></canvas><div class="row" id="ct"><button class="b" id="st">להתחיל!</button></div>'); let bx = .5, run = 0, T = 25, sc = 0, sp = 0, it = [];
  $('#st').onclick = () => { sfx.good(); run = 1; $('#ct').innerHTML = ''; };
  game(clamp(innerHeight * .34, 230, 380), (c, w, h, dt) => {
    c.fillStyle = '#8fd9e4'; c.fillRect(0, 0, w, h); el(c, w * .2, 40, 50, 18, '#ffffffaa'); el(c, w * .75, 66, 64, 20, '#ffffffaa'); el(c, w * .3, h + 30, w * .5, 60, '#8fd87a'); el(c, w * .85, h + 34, w * .4, 60, '#7cc96a');
    if (run) { T -= dt; sp -= dt; if (sp < 0) { sp = R(.45, .8); it.push({ x: R(.08, .92), y: -30, v: R(120, 190), a: Math.random() < .2 ? 'trash' : pick(SQ).id }); } }
    for (const i of it) { i.y += i.v * dt; if (i.y > h - 66 && i.y < h - 20 && Math.abs(i.x - bx) * w < 58) { i.y = 9999; if (i.a === 'trash') { sc = Math.max(0, sc - 1); sfx.bad(); } else { sc++; sfx.pop(); } } A2(c, i.a, i.x * w, i.y, .52, Math.sin(i.y / 40) * .2); } it = it.filter(i => i.y < h + 40);
    const x = bx * w; pt2(c, x, h - 46); txt(c, `תפסת: ${sc}`, w - 66, 24, 22, INK); txt(c, `${Math.ceil(Math.max(0, T))}`, 32, 24, 26, INK);
    if (T <= 0) { const m = Math.min(12, Math.ceil(sc / 2)); tale(sc ? `תפסת ${cnt(sc, 'סקווישי', 'סקווישי')}! קיבלת ${shk(m)}.` : 'הפעם לא תפסת. ננסה שוב?'); if (m) pay(m); rm.happy = 2; $('#ct').innerHTML = '<button class="b" id="ag">עוד משחק</button>'; $('#ag').onclick = catcher; return false; }
  }, x => bx = clamp(x, .07, .93));
}
const pt2 = (c, x, y) => { c.save(); c.translate(x, y); grp(c, () => { pt(c, 'M-52 0H52L40 42H-40z', '#d99a55'); st(c, 'M-46 14H46M-43 28H43M-20 2l4 38M20 2l-4 38', '#b5763a', 3); rr(c, -56, -7, 112, 13, 6, '#f0bd7f'); }); c.restore(); };
function claw() {
  tale('כל ניסיון עולה 3 שקלים. עצרי את הזרוע מעל סקווישי!'); put('<canvas class="play"></canvas><div class="row"><button class="b" id="dr">להפעיל ב־3 ₪</button></div>');
  let st8 = 0, x = .5, d = 1, y = 0, got = null; const pr = shuf(SQ).slice(0, 6).map((s, i) => ({ id: withF(s.id), x: .14 + i * .144 })); const b = $('#dr');
  b.onclick = () => { if (!st8) { if (S.money < 3) { sfx.bad(); toast('צריך 3 ₪. משחק הזיכרון נותן כסף!', 1); return; } pay(-3); st8 = 1; sfx.good(); b.textContent = 'לתפוס!'; } else if (st8 === 1) { st8 = 2; b.disabled = true; tone(600, .8, 'sine', .08, 0, 200); } };
  game(clamp(innerHeight * .34, 230, 380), (c, w, h, dt) => {
    c.fillStyle = '#274b63'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) el(c, (i * 97) % w, (i * 53) % (h * .6), 3, 3, '#ffffff44'); rr(c, 0, 0, w, 22, 0, '#ffcb3c'); rr(c, 0, h - 26, w, 26, 0, '#ff8fb1');
    if (st8 === 1) { x += d * dt * .3; if (x > .9 || x < .1) { d *= -1; x = clamp(x, .1, .9); } }
    const bot = h - 98; if (st8 === 2) { y += dt * 190; if (y >= bot - 40) { y = bot - 40; const p = pr.filter(p => !p.g).sort((a, q) => Math.abs(a.x - x) - Math.abs(q.x - x))[0]; if (p && Math.abs(p.x - x) < .058) { got = p; p.g = 1; } st8 = 3; } }
    if (st8 === 3) { y -= dt * 150; if (y <= 0) { y = 0; st8 = 0; b.disabled = false; b.textContent = 'עוד פעם ב־3 ₪'; if (got) { const s = sq(got.id); addSq(got.id); sfx.win(); confetti(); rm.happy = 2; tale(`יש! זכית בסקווישי ${s.n}!`); const g = got; got = null; modal(`<h2>זכית ב${s.n}!</h2>${badge(s.id)}${sq3(s.id)}<br><div class="row"><button class="b" data-x>יש!</button></div>`); g.x = -1; if (pr.every(p => p.g)) claw(); } else { sfx.bad(); tale('אוי, כמעט! אפשר לנסות שוב.'); } } }
    for (const p of pr) if (!p.g) A2(c, p.id, p.x * w, h - 56, Math.min(.72, w / 700)); const X = x * w, Y = y + 58; ln(c, '#dfe6ee', 6, X, 18, X, Y - 16); if (got) A2(c, got.id, X, Y + 40, Math.min(.72, w / 700)); el(c, X, Y - 10, 16, 12, '#ff4f7f'); const o = st8 === 3 || got ? 6 : 16; st(c, `M${X - 8} ${Y - 6}L${X - 22 - o / 2} ${Y + 14}L${X - o} ${Y + 32}M${X + 8} ${Y - 6}L${X + 22 + o / 2} ${Y + 14}L${X + o} ${Y + 32}`, '#dfe6ee', 6);
    c.fillStyle = '#ffffff18'; c.beginPath(); c.moveTo(w * .1, 22); c.lineTo(w * .22, 22); c.lineTo(w * .08, h); c.lineTo(-w * .04, h); c.fill();
  });
}
