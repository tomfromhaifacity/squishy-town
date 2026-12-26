// סקווישי נדירים: לכל דגם יש גם גרסאות מחומר מיוחד. מזהה מלא: "cat.gold"
// מפתח: [שם בלשונית, סיומת לשם, סיכוי של 1 ל־, דרגה]
const FIN = {
  glit: ['נצנצים', 'עם נצנצים', 8, 0], gel: ['בועות ג׳ל', 'עם בועות ג׳ל', 10, 0], glow: ['זוהרים בחושך', 'שזוהר בחושך', 15, 0],
  silver: ['כסף', 'מכסף', 25, 1], rain: ['קשת', 'בצבעי הקשת', 40, 1], gold: ['זהב', 'מזהב', 100, 2], gal: ['חלל', 'מהחלל', 150, 2], dia: ['יהלום', 'מיהלום', 300, 2],
};
const TIER = ['נדיר', 'נדיר מאוד', 'נדיר מאוד מאוד'], FEM = ['panda', 'frog', 'ice', 'pizza', 'shroom'], BOXP = 12;
const finOf = id => id.split('.')[1], rollF = (r = Math.random()) => { for (const k of Object.keys(FIN).reverse()) { r -= 1 / FIN[k][2]; if (r < 0) return k; } return ''; };
const withF = (id, f = rollF()) => f ? id + '.' + f : id;
function rareSq(id) { const [b, f] = id.split('.'), s = SQ.find(s => s.id === b); return { ...s, id, f, n: `${s.n} ${f === 'glow' && FEM.includes(b) ? 'שזוהרת בחושך' : FIN[f][1]}` }; }
const badge = id => { const f = finOf(id); return f ? `<p><span class="tier t${FIN[f][3]}">${TIER[FIN[f][3]]} · 1 ל־${FIN[f][2]}</span></p>` : ''; };
const allN = () => Object.keys(S.col).length, TOT = SQ.length * (Object.keys(FIN).length + 1);
const bestSq = () => Object.keys(S.col).sort((a, b) => (FIN[finOf(b)]?.[2] || 0) - (FIN[finOf(a)]?.[2] || 0));

// ===== ציור =====
const rareCv = new Map();
function rareArt(b, f) {
  const key = b + f; let cv = rareCv.get(key); if (cv) return cv; if (rareCv.size > 60) rareCv.clear();
  const Z = 330, U = 3, mk = () => { const c = document.createElement('canvas'); c.width = c.height = Z; return c; }, base = mk(), bc = base.getContext('2d'); bc.scale(U, U); bc.translate(55, 55); art[b](bc);
  cv = mk(); const c = cv.getContext('2d'), op = (o, s, a = 1) => { c.globalCompositeOperation = o; c.globalAlpha = a; c.fillStyle = s; c.fillRect(0, 0, Z, Z); c.globalAlpha = 1; }, gr = (...s) => { const g = c.createLinearGradient(0, 0, Z, Z); s.forEach((x, i) => g.addColorStop(i / (s.length - 1), x)); return g; };
  c.drawImage(base, 0, 0); let n = 7; const rr1 = () => (n = n * 16807 % 2147483647) / 2147483647, seed = () => { for (let i = 0; i < 5; i++) rr1(); }; seed();
  const star = (x, y, r, s) => { c.fillStyle = s; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .28 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }, dots = (k, r0, r1, cs) => { for (let i = 0; i < k; i++) { c.fillStyle = cs[i % cs.length]; c.beginPath(); c.arc(rr1() * Z, rr1() * Z, r0 + rr1() * (r1 - r0), 0, 7); c.fill(); } }, SH = gr('#ffffff00', '#ffffff00', '#ffffffcc', '#ffffff00', '#ffffff00', '#ffffff88', '#ffffff00', '#ffffff00');
  if (f === 'gold') { op('multiply', '#dcdcdc'); op('color', '#f2b01e'); op('soft-light', gr('#ffffff', '#8a5a00', '#ffffff', '#8a5a00')); op('source-over', SH, .75); }
  if (f === 'silver') { op('multiply', '#d6d6d6'); op('color', '#8f9cae'); op('soft-light', gr('#ffffff', '#30343c', '#ffffff', '#30343c')); op('source-over', SH, .8); }
  if (f === 'rain') { op('multiply', '#d2d2d2'); op('color', gr('#ff5a7a', '#ff9d3c', '#ffe14a', '#58d06a', '#4aa8ff', '#a56bff', '#ff6fc8')); op('source-over', SH, .35); }
  if (f === 'gal') { op('multiply', gr('#8d7be8', '#c36bd6', '#5f7be8')); op('color', gr('#5a49d8', '#c04fd0', '#3f6fe0')); c.globalCompositeOperation = 'source-over'; dots(70, .8, 2.4, ['#ffffff', '#ffe9a8', '#bfe4ff']); star(95, 190, 15, '#ffffff'); star(235, 110, 12, '#ffe9a8'); star(225, 235, 13, '#ffffff'); }
  if (f === 'dia') { op('multiply', '#dfeaf2'); op('color', '#7fd0ee'); op('soft-light', '#ffffff', .7); c.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 26; i++) { const x = rr1() * Z, y = rr1() * Z; c.fillStyle = i % 2 ? '#ffffff' : '#3b8fc0'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 70 * (rr1() - .3), y + 60 * rr1()); c.lineTo(x - 50 * rr1(), y + 70 * rr1()); c.fill(); } op('source-over', SH, .8); star(100, 110, 18, '#ffffff'); star(230, 215, 15, '#ffffff'); }
  if (f === 'glit') { c.globalCompositeOperation = 'source-over'; c.globalAlpha = .85; dots(230, 1.2, 3.4, ['#ffffff', '#fff2a8', '#ffc4ea', '#bff4ff', '#ffffff']); c.globalAlpha = 1; star(90, 120, 15, '#ffffff'); star(240, 180, 17, '#fff6c0'); star(150, 250, 13, '#ffffff'); }
  if (f === 'gel') { op('soft-light', gr('#ffffff', '#7fe8ff', '#ffffff')); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 26; i++) { const x = rr1() * Z, y = rr1() * Z, r = 6 + rr1() * 13; c.fillStyle = '#ffffff55'; c.strokeStyle = '#ffffffcc'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .24, 0, 7); c.fill(); } }
  if (f === 'glow') { op('multiply', '#e4e4e4'); op('color', '#86e85a', .8); op('soft-light', '#eaffc0', .7); }
  // רק בתוך הצורה, והפנים נשארות ברורות
  c.globalCompositeOperation = 'destination-in'; c.drawImage(base, 0, 0); c.globalCompositeOperation = 'source-over';
  if (f === 'glow') { const g = mk(), x = g.getContext('2d'); x.shadowColor = '#9dff5a'; x.shadowBlur = 30; x.drawImage(cv, 0, 0); x.drawImage(cv, 0, 0); cv = g; }
  rareCv.set(key, cv); return cv;
}
for (const s of SQ) for (const f in FIN) art[s.id + '.' + f] = c => c.drawImage(rareArt(s.id, f), -55, -55, 110, 110);

// ===== האוסף =====
function colUI(root, f = '') {
  const cnt1 = f => SQ.filter(s => S.col[withF(s.id, f)]).length;
  root.innerHTML = `<div class="fins">${['', ...Object.keys(FIN)].map(k => `<button class="${k === f ? 'on' : ''}" data-fin="${k}">${k ? FIN[k][0] : 'רגילים'} <b>${cnt1(k)}</b></button>`).join('')}</div>${f ? badge('x.' + f) : ''}<div class="g">${SQ.map(s => { const id = withF(s.id, f), n = S.col[id]; return `<button class="it ${n ? '' : 'no'}" ${n ? `data-sq="${id}"` : 'disabled'}>${n > 1 ? `<span class="n">${n}</span>` : ''}${ic(n ? id : s.id, 72)}${n ? s.n : '?'}</button>`; }).join('')}</div>`; hyd(root);
  root.querySelectorAll('[data-fin]').forEach(b => b.onclick = () => { sfx.tap(); colUI(root, b.dataset.fin); });
  root.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => { const s = sq(b.dataset.sq); speak(s.n); modal(`<h2>${s.n}</h2>${badge(s.id)}<p>לוחצים, מושכים ומועכים. גוררים את הרקע כדי לסובב.</p>${sq3(s.id, 1)}<div class="row"><button class="b" data-x>סיימתי</button></div>`); });
}

// ===== קופסת הפתעה =====
art.mbox = c => grp(c, () => { rr(c, -36, -12, 72, 52, 7, '#ff7fb3'); rr(c, -42, -28, 84, 22, 7, '#ff9fca'); rr(c, -8, -28, 16, 68, 2, '#ffe14a'); el(c, -15, -36, 15, 10, '#ffe14a'); el(c, 15, -36, 15, 10, '#ffe14a'); el(c, 0, -33, 7, 7, '#ffc21a'); txt(c, '?', 23, 20, 28, '#ffffff'); txt(c, '?', -23, 20, 28, '#ffffff'); }, 3.4);
function boxShop() {
  tale('מה מסתתר בקופסה? אולי סקווישי נדיר!');
  put(`<div class="mbox" id="mb">${ic('mbox', 150)}</div><div class="row"><button class="b" id="op">לפתוח קופסה ב־${BOXP} ₪</button></div><p class="big">מה הסיכוי למצוא סקווישי נדיר?</p><div class="g odds">${Object.keys(FIN).map(k => `<div class="it">${ic('cat.' + k, 66)}${FIN[k][0]}<span class="tier t${FIN[k][3]}">1 ל־${FIN[k][2]}</span></div>`).join('')}</div><p class="lvl">סקווישי נדירים מופיעים גם במכונת הבובות ובמתנות מהעיר</p>`);
  const b = $('#op'); b.onclick = () => {
    if (S.money < BOXP) { sfx.bad(); toast(`${miss(BOXP - S.money)}. אפשר לעזור למוכר ולהרוויח!`, 1); return; }
    pay(-BOXP); const id = withF(pick(SQ).id), fresh = !S.col[id]; addSq(id); b.disabled = true; $('#mb').classList.add('sh'); sfx.tap(); tone(300, .9, 'sine', .07, 0, 900);
    later(() => { b.disabled = false; $('#mb').classList.remove('sh'); showWin(id, fresh); }, 1000);
  };
}
function showWin(id, fresh) {
  const s = sq(id), f = finOf(id); sfx.win(); confetti(); if (f && FIN[f][3]) { setTimeout(confetti, 350); setTimeout(() => sfx.win(), 600); } if (rm) rm.happy = 2;
  modal(`<h2>${s.n}!</h2>${badge(id)}<p>${fresh ? 'חדש באוסף שלך!' : `כבר יש לך כזה. עכשיו יש לך ${S.col[id]}.`}</p>${sq3(id)}<br><div class="row"><button class="b" data-x>יש!</button></div>`);
  speak(f ? `וואו! מצאת סקווישי ${TIER[FIN[f][3]]}! ${s.n}!` : `יש! קיבלת סקווישי ${s.n}!`);
}
RM.squishy.tabs.push(['קופסת הפתעה', boxShop]);
