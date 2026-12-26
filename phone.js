// הטלפון: מצלמה, גלריה, שיחות לחברות ומכירת סקווישי
const PHP = 200, PHK = KEY + 'Ph', PHMAX = 12; let shots = []; try { shots = JSON.parse(localStorage.getItem(PHK)) || []; } catch (e) {}
const saveSh = () => { try { localStorage.setItem(PHK, JSON.stringify(shots)); return true; } catch (e) { return false; } };
art.phoneI = c => grp(c, () => { rr(c, -25, -46, 50, 92, 11, '#ff8fb8'); rr(c, -19, -36, 38, 68, 5, '#bfeaff'); if (!SIL) { el(c, 0, 39, 4, 4, '#ffffff'); A2(c, 'heart', 0, -2, .28); } }, 3.4);
art.camI = c => grp(c, () => { rr(c, -16, -34, 32, 18, 6, '#6f6a86'); rr(c, -42, -24, 84, 58, 12, '#8f8aa8'); el(c, 0, 5, 22, 22, '#ffffff'); el(c, 0, 5, 15, 15, '#4fb0e0'); el(c, -5, 0, 5, 5, '#ffffff'); el(c, 30, -13, 4, 4, '#ffcb3c'); }, 3.4);
art.galI = c => grp(c, () => { rr(c, -40, -34, 80, 68, 10, '#ffffff'); rr(c, -33, -27, 66, 54, 5, '#bfeaff'); pt(c, 'M-33 27L-10-4L6 14L18 2L33 18V27z', '#7ccf5f'); el(c, 17, -13, 7, 7, '#ffcb3c'); }, 3.4);
art.callI = c => grp(c, () => { rr(c, -40, -40, 80, 80, 24, '#5fc96b'); st(c, 'M-18-20Q-22 2-4 14Q10 24 20 18M-18-20l8-2l5 12M20 18l2-8l-12-5', '#ffffff', 9); }, 3.4);
art.sellI = c => grp(c, () => { rr(c, -40, -26, 80, 62, 12, '#ffcb3c'); st(c, 'M-18-26Q-18-44 0-44Q18-44 18-26', '#e8483f', 7); if (!SIL) { c.save(); c.translate(0, 8); c.scale(.42, .42); art.coin(c); c.restore(); } }, 3.4);
const FRD = [
  ['נועה', { skin: '#fbcba3', h: 'pony', hair: '#c65f2c', eye: '#4f9a45', out: 'dress', c1: '#7ccf5f', c2: '#ffcb3c', acc: 'flower', lash: 1, kid: 1 }], ['תמר', { skin: '#9c6240', h: 'curly', hair: '#2f2433', eye: '#5a3425', out: 'star', c1: '#a77ad6', c2: '#4fb0e0', acc: 'none', lash: 1, kid: 1 }],
  ['מיקה', { skin: '#ffe0c7', h: 'pig', hair: '#e8b04a', eye: '#3f86c9', out: 'skirt', c1: '#ffcb3c', c2: '#ff6f9c', acc: 'glass', lash: 1, kid: 1 }], ['שירה', { skin: '#eab083', h: 'bob', hair: '#5a3425', eye: '#5a3425', out: 'over', c1: '#ffffff', c2: '#3fc1ae', acc: 'bow', lash: 1, kid: 1 }],
  ['ליה', { skin: '#c98a5b', h: 'long', hair: '#2f2433', eye: '#5a3425', out: 'pants', c1: '#ff8b4a', c2: '#4b4058', acc: 'cap', lash: 1, kid: 1 }],
];
const DOING = ['אני מכינה סליים ירוק, והידיים שלי דביקות!', 'אני קוראת ספר על דינוזאור. הוא ממש מצחיק!', 'אני אוכלת גלידה עם אמא.', 'אני מציירת חתול עם כנפיים.', 'אני מסדרת את האוסף שלי. יש לי סקווישי זהב!', 'אני מלמדת את הכלב שלי לשבת.'];
const JOKE = ['מה אמר הקיר לקיר השני? ניפגש בפינה!', 'למה ספר החשבון עצוב? כי יש לו המון בעיות!', 'איזה כוכב לא זורח בלילה? כוכב ים!', 'מה עושה פרה על הירח? היא מסתכלת על כדור הארץ ואומרת מו!', 'איזה מפתח לא פותח שום דלת? מפתח של שיר!'];

const sellV = id => { const b = Math.max(1, Math.floor(sq(id).p * .3)), f = finOf(id); return f ? b * [2, 4, 12][FIN[f][3]] : b; };
function phone() {
  if (!S.phone) { sfx.tap(); speak('בטלפון אפשר לצלם תמונות, להתקשר לחברות ולמכור סקווישי.'); return modal(`<h2>טלפון חדש!</h2>${ic('phoneI', 130, 'mid')}<p>בטלפון אפשר לצלם תמונות, להתקשר לחברות ולמכור סקווישי.</p><div class="row"><button class="b" id="phb">לקנות ב־${PHP} ₪</button><button class="b w" data-x>לא עכשיו</button></div>`, m => m.querySelector('#phb').onclick = () => { if (cant(PHP)) return; pay(-PHP); S.phone = 1; save(); sfx.win(); confetti(); phone(); }); }
  sfx.tap(); modal('<div class="phone"><div class="scr" id="scr"></div><div class="row"><button class="b w" id="phh">מסך הבית</button><button class="b" data-x>לסגור</button></div></div>', m => { m.firstChild.classList.add('phc'); m.querySelector('[data-x]').addEventListener('click', hush); $('#phh').onclick = () => { sfx.tap(); hush(); phHome(); }; phHome(); });
}
const scr = html => { const e = $('#scr'); e.innerHTML = html; e.scrollTop = 0; hyd(e); return e; };
function phHome() {
  const e = scr(`<div class="apps">${[['camI', 'מצלמה'], ['galI', 'התמונות שלי'], ['callI', 'להתקשר'], ['sellI', 'למכור סקווישי']].map((a, i) => `<button data-a1="${i}">${ic(a[0], 84)}${a[1]}</button>`).join('')}</div>`);
  e.querySelectorAll('[data-a1]').forEach(b => b.onclick = () => { sfx.tap(); [phCam, phGal, phCall, phSell][b.dataset.a1](); });
}

// ===== מצלמה =====
const PFR = ['בלי', 'לבבות', 'כוכבים', 'סקווישי'], PBG = [['#ffc2dc', '#fff3b8'], ['#8fd9f4', '#dff6ff'], ['#c9b3ec', '#ffd0ea'], ['#26306a', '#7b5bc0']];
function phFrame(c, f) { const a = ['', 'heart', 'star', 'cat'][f]; if (!a) return; c.strokeStyle = ['', '#ff8fb8', '#ffcb3c', '#8fd8c8'][f]; c.lineWidth = 16; c.strokeRect(8, 8, 284, 284); for (const [x, y, r] of [[30, 30, -.3], [270, 30, .3], [30, 270, .2], [270, 270, -.2], [150, 18, 0], [150, 282, 0]]) A2(c, a, x, y, .42, r); }
function phCam() {
  let mode = 'self', pose = 0, bg = 0, fr = 1, flash = 0; const e = scr('<canvas id="pc" class="pc"></canvas><div class="fins" id="po"></div><div class="row"><button class="shut" id="psh" aria-label="לצלם"></button></div>');
  const cvs = $('#pc'), c = cvs.getContext('2d'); cvs.width = cvs.height = 600; speak('מחייכים! לוחצים על הכפתור הגדול כדי לצלם.');
  const draw = t => { c.setTransform(2, 0, 0, 2, 0, 0);
    if (mode === 'city') { const k = cam.k * DPR, s = Math.min(430 * k, cv.width, cv.height), x = clamp((PL.x - cam.x) * k - s / 2, 0, cv.width - s), y = clamp((PL.y - 105 - cam.y) * k - s / 2, 0, cv.height - s); c.drawImage(cv, x, y, s, s, 0, 0, 300, 300); }
    else { const g = c.createLinearGradient(0, 0, 0, 300); PBG[bg].forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.fillRect(0, 0, 300, 300); for (let i = 0; i < 14; i++) el(c, (i * 83 + 20) % 300, (i * 57 + 12) % 300, 3 + i % 4 * 2, 3 + i % 4 * 2, '#ffffff77');
      if (S.pet) A2(c, S.pet, 58, 222, 1.15, Math.sin(t * 2) * .05); c.save(); c.translate(S.pet ? 172 : 150, 372); c.rotate([0, .07, -.07, 0][pose]); c.scale(2.05, 2.05); drawPerson(c, S.look, { sh: 0, idle: pose === 1 ? t : 0, wave: pose === 1, dx: [0, 0, .9, -.9][pose], blink: pose === 3 }); c.restore(); }
    phFrame(c, fr); if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, 300, 300); flash -= .05; } };
  const opts = () => { $('#po').innerHTML = [[mode === 'self' ? 'סלפי' : 'תמונה ברחוב', () => mode = mode === 'self' ? 'city' : 'self'], ...(mode === 'self' ? [['תנוחה', () => pose = (pose + 1) % 4], ['רקע', () => bg = (bg + 1) % 4]] : []), [`מסגרת: ${PFR[fr]}`, () => fr = (fr + 1) % 4]].map((o, i) => `<button data-o1="${i}">${o[0]}</button>`).join(''); $('#po').querySelectorAll('button').forEach((b, i) => b.onclick = () => { sfx.tap(); if (i === 0) mode = mode === 'self' ? 'city' : 'self'; else if (b.textContent === 'תנוחה') pose = (pose + 1) % 4; else if (b.textContent === 'רקע') bg = (bg + 1) % 4; else fr = (fr + 1) % 4; opts(); }); };
  opts(); const t0 = performance.now(); (function go() { if (!cvs.isConnected || $('#modal').hidden) return; requestAnimationFrame(go); draw((performance.now() - t0) / 1000); })();
  $('#psh').onclick = () => { if (shots.length >= PHMAX) { sfx.bad(); return toast('הטלפון מלא. אפשר למחוק תמונה ישנה.', 1); } flash = 0; draw((performance.now() - t0) / 1000); const o = document.createElement('canvas'); o.width = o.height = 360; o.getContext('2d').drawImage(cvs, 0, 0, 360, 360); shots.unshift(o.toDataURL('image/jpeg', .8)); if (!saveSh()) { shots.shift(); sfx.bad(); return toast('אין מקום לשמור את התמונה במכשיר'); } tone(1400, .05, 'square', .08); tone(900, .06, 'square', .08, .07); flash = 1; toast('התמונה נשמרה!', 1); };
}
function phGal() {
  const e = scr(shots.length ? `<p class="big">${cnt(shots.length, 'תמונה', 'תמונות', 'f')}</p><div class="gal">${shots.map((s, i) => `<button data-g1="${i}"><img src="${s}" alt="תמונה ${i + 1}"></button>`).join('')}</div>` : '<p class="big">עוד אין תמונות. מצלמים במצלמה!</p>');
  e.querySelectorAll('[data-g1]').forEach(b => b.onclick = () => { sfx.tap(); const i = +b.dataset.g1, x = scr(`<img class="pc" src="${shots[i]}" alt="תמונה"><div class="row"><button class="b w" id="gb">חזרה</button><button class="b w" id="gd">למחוק</button></div>`); $('#gb').onclick = () => { sfx.tap(); phGal(); }; $('#gd').onclick = v => { if (!v.target.dataset.s) { v.target.dataset.s = 1; v.target.textContent = 'בטוח? למחוק'; return; } shots.splice(i, 1); saveSh(); sfx.pop(); phGal(); }; });
}

// ===== שיחות =====
function phCall() {
  const e = scr(`<p class="big">למי מתקשרים?</p><div class="g">${FRD.map((f, i) => `<button class="it" data-f1="${i}">${pic(f[1], 84, 1)}${f[0]}</button>`).join('')}</div>`);
  e.querySelectorAll('[data-f1]').forEach(b => b.onclick = () => { const [n, look] = FRD[b.dataset.f1]; const x = scr(`<div class="call ring">${pic(look, 150, 1)}<h3>${n}</h3><p>מצלצל...</p></div>`), el0 = x.firstChild; for (const w of [0, .22, 1.1, 1.32]) tone(740, .18, 'sine', .12, w, 880); setTimeout(() => el0.isConnected && !$('#modal').hidden && talk1(n, look, pick([`היי ${S.name}! איזה כיף שהתקשרת!`, `${S.name}! בדיוק חשבתי עלייך!`, `שלום ${S.name}! מה שלומך?`])), 2000); });
}
function talk1(n, look, say) {
  sfx.good(); const e = scr(`<div class="call">${pic(look, 130, 1)}<h3>${n}</h3><p class="big">${esc(say)}</p></div><div class="ans">${['מה את עושה?', 'ספרי לי בדיחה!', 'בואי אליי הביתה!', 'להתראות!'].map((t, i) => `<button class="b w" data-q1="${i}">${t}</button>`).join('')}</div>`); speak(say);
  e.querySelectorAll('[data-q1]').forEach(b => b.onclick = () => { const i = +b.dataset.q1; if (i === 0) return talk1(n, look, pick(DOING.filter(x => x !== say))); if (i === 1) return talk1(n, look, pick(JOKE.filter(x => x !== say)));
    if (i === 3) { sfx.tap(); hush(); speak(`להתראות ${S.name}!`); return phHome(); }
    sfx.win(); speak('יש! אני כבר באה!'); $('#modal').hidden = true; $('#modal').innerHTML = ''; curtain(() => { openRoom('home'); tab(RM.home.tabs.findIndex(t => t[0] === 'לשחק בחדר')); $('[data-h=party]').click(); HA.fr[0] = look; hush(); tale(`דינג דונג! ${n} הגיעה!`); }); });
}

// ===== מכירה =====
function phSell() {
  const L = Object.keys(S.col).sort((a, b) => (S.col[b] > 1) - (S.col[a] > 1) || sellV(a) - sellV(b)); if (!L.length) return scr('<p class="big">אין לך סקווישי למכור.</p>');
  const e = scr(`<p class="big">איזה סקווישי למכור?</p><div class="g">${L.map(id => `<button class="it" data-s1="${id}">${S.col[id] > 1 ? `<span class="n">${S.col[id]}</span>` : ''}${ic(id, 66)}${sq(id).n}<small>${ic('coin', 18)}${sellV(id)}</small></button>`).join('')}</div>`);
  e.querySelectorAll('[data-s1]').forEach(b => b.onclick = () => { sfx.tap(); const id = b.dataset.s1, s = sq(id), v = sellV(id), last = S.col[id] === 1; speak(`למכור סקווישי ${s.n} ב־${v} שקלים?`);
    scr(`<div class="call">${ic(id, 130)}<h3>${s.n}</h3>${badge(id)}<p class="big">למכור ב־${v} ₪?</p>${last ? '<p>זה היחיד שיש לך מהסוג הזה.</p>' : `<p>יש לך ${S.col[id]} כאלה.</p>`}</div><div class="row"><button class="b" id="s1y">למכור</button><button class="b w" id="s1n">להשאיר אצלי</button></div>`);
    $('#s1n').onclick = () => { sfx.tap(); phSell(); }; $('#s1y').onclick = () => { if (!S.col[id]) return; if (--S.col[id] < 1) delete S.col[id]; pay(v); toast(`הסקווישי נמכר! קיבלת ${shk(v)}.`, 1); phSell(); }; });
}
$('#bPh').onclick = phone;
