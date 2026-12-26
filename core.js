// מצב המשחק, שמירה, צלילים, חלונות ויצירת דמות
const $ = s => document.querySelector(s), R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const KEY = 'squishCity1';
const S = { made: false, name: 'כרמל', money: 20, hearts: 0, gift: 0, col: {}, own: [], pets: [], pet: null, sets: [], lego: null, food: { bread: 2, milk: 1, applf: 1 }, groLv: 0, wal: 0, x: 1150, y: 635, voice: true, snd: true, tips: {},
  look: { skin: '#fbcba3', hs: 'long', h: 'long', hair: '#5a3425', eye: '#5a3425', out: 'dress', c1: '#ff6f9c', c2: '#4fb0e0', shoe: '#ffffff', acc: 'bow', lash: 1 } };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { const l = { ...S.look, ...o.look }; Object.assign(S, o); S.look = l; } } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
window.claude?.hot?.snapshot?.(() => S);

// צלילים
let AC;
function au() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC?.state === 'suspended') AC.resume().catch(() => {}); return AC; }
function tone(f, d = .15, type = 'sine', v = .16, when = 0, f2) {
  if (!S.snd || !au()) return; const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + when;
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02);
}
const sfx = {
  tap: () => tone(520, .07, 'triangle', .1), coin: () => { tone(988, .09, 'square', .05); tone(1319, .28, 'square', .05, .08); },
  good: () => [523, 659, 784].forEach((f, i) => tone(f, .2, 'triangle', .14, i * .09)), win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .24, 'triangle', .14, i * .11)),
  bad: () => tone(230, .22, 'sine', .14, 0, 170), sq: () => tone(420, .2, 'sine', .2, 0, 140), un: () => tone(180, .4, 'sine', .1, 0, 460), pop: () => tone(700, .08, 'sine', .2, 0, 1300), horn: () => { tone(392, .12, 'square', .03); tone(392, .16, 'square', .03, .17); }, bite: () => { tone(300, .06, 'sawtooth', .07, 0, 90); tone(260, .06, 'sawtooth', .06, .09, 80); }
};
// מנגינת רקע שקטה
const MEL = [523, 0, 659, 784, 0, 659, 587, 0, 523, 0, 440, 523, 0, 587, 0, 0, 494, 0, 587, 784, 0, 659, 587, 0, 523, 659, 523, 392, 0, 0, 0, 0]; let mi = 0;
setInterval(() => { if (!S.snd || !AC || AC.state !== 'running' || document.hidden || !S.made) return; const f = MEL[mi % 32]; if (f) tone(f, .3, 'triangle', .022); if (mi % 4 === 0) tone([131, 165, 110, 147, 98, 123, 131, 98][(mi / 4 | 0) % 8], .5, 'sine', .035); mi++; }, 270);

// הקראה בעברית (אם יש קול עברי במכשיר)
const hebs = () => speechSynthesis.getVoices().filter(v => /^(he|iw)/i.test(v.lang)); let heb = null; const loadV = () => { try { const a = hebs(); heb = a.find(v => v.name === S.vn) || a.find(v => /premium|enhanced|natural|משופר/i.test(v.name)) || a[0] || heb; } catch (e) {} }; loadV();
try { speechSynthesis.addEventListener('voiceschanged', loadV); } catch (e) {}
// "סקווישי" כמו squishy באנגלית: סְקְ־וִּי־שִׁי עם צליל W. קולות שונים קוראים אחרת, ולכן אפשר לבחור בהגדרות
const SAY = ['סְקוּאִישִׁי', 'squishy', 'סקואישי', 'סקוּוִישִי'];
function speak(s, force) { if (!heb || (!S.voice && !force)) return; try { speechSynthesis.cancel(); const t = (S.nik === false ? sayH(s) : nikud(sayH(s))).replace(/([א-ת]?)סקווישי/g, (_, p) => (p === 'ה' ? 'הַ' : p === 'ב' ? 'בְּ' : p) + (p && S.say === 1 ? '־' : '') + SAY[S.say ?? 0]), u = new SpeechSynthesisUtterance(t); u.voice = heb; u.lang = 'he-IL'; u.rate = .9; u.pitch = 1.15; speechSynthesis.speak(u); } catch (e) {} }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };

// קוד שמירה: מעביר את ההתקדמות למכשיר אחר, או לאייקון חדש במסך הבית
const packS = () => { const b = new TextEncoder().encode(JSON.stringify(S)); let s = ''; for (const x of b) s += String.fromCharCode(x); return 'SQ1.' + btoa(s); };
const readS = t => { try { t = t.replace(/\s/g, ''); if (!t.startsWith('SQ1.')) return null; const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(4)), x => x.charCodeAt(0)))); return o && o.made && typeof o.money === 'number' && o.look && o.col ? o : null; } catch (e) { return null; } };
function saveCode() {
  sfx.tap(); modal(`<h2>קוד שמירה</h2><p>מעתיקים את הקוד כאן, ומדביקים אותו במשחק במקום החדש. ככה הכול עובר: הכסף, האוסף והחדר.</p><div class="row"><button class="b" id="c1">להעתיק את הקוד</button></div><p style="margin-top:18px">יש לך קוד? מדביקים אותו כאן:</p><textarea id="c2" dir="ltr" aria-label="קוד שמירה" rows="3" autocomplete="off" spellcheck="false"></textarea><br><div class="row"><button class="b y" id="c3">לטעון את הקוד</button><button class="b w" data-x>לסגור</button></div>`, m => {
    const t = m.querySelector('#c2');
    m.querySelector('#c1').onclick = async () => { save(); const k = packS(); try { await navigator.clipboard.writeText(k); toast('הקוד הועתק!'); } catch (e) { t.value = k; t.focus(); t.select(); let ok = 0; try { ok = document.execCommand('copy'); } catch (_) {} toast(ok ? 'הקוד הועתק!' : 'מעתיקים את הקוד מהתיבה'); } };
    m.querySelector('#c3').onclick = () => { const o = readS(t.value); if (!o) { sfx.bad(); return toast('הקוד לא תקין. כדאי להעתיק אותו שוב במלואו'); } try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { return toast('לא הצלחנו לשמור במכשיר הזה'); } location.reload(); };
  });
}
// פרסים
function hud() { $('#money').textContent = S.money; $('#hearts').textContent = S.hearts; }
function fly(html, x = innerWidth / 2, y = innerHeight * .45) { const d = document.createElement('div'); d.innerHTML = html; d.style.left = x - 40 + 'px'; d.style.top = y + 'px'; $('#fx').append(d); hyd(d); setTimeout(() => d.remove(), 1500); }
function confetti() { for (let i = 0; i < 50; i++) { const d = document.createElement('i'); d.style.cssText = `left:50%;top:40%;background:${pick(COL)[0]};--x:${R(-46, 46)}vw;--y:${R(-30, 60)}vh`; $('#fx').append(d); setTimeout(() => d.remove(), 1800); } }
function pay(n) { S.money += n; hud(); save(); roomMoney(); if (n > 0) { sfx.coin(); fly(`<span dir="ltr">+${n}</span>${ic('coin', 36)}`); } }
function roomMoney() { const e = $('#rm'); if (e) e.textContent = S.money; }
function love(n = 1) { S.hearts += n; hud(); save(); fly(`<span dir="ltr">+${n}</span>${ic('heartI', 36)}`, innerWidth / 2 + 90); }
function gift() { // מתנה על כל 5 לבבות
  const g = Math.floor(S.hearts / 5); if (g <= S.gift) return; S.gift = g;
  const s = pick(SQ.filter(s => !S.col[s.id]).concat(SQ.every(s => S.col[s.id]) ? SQ : [])); addSq(s.id); confetti(); sfx.win();
  modal(`<h2>מתנה מהעיר!</h2><p>עזרת להרבה אנשים, אז קיבלת סקווישי ${s.n}!</p>${sq3(s.id)}<br><div class="row"><button class="b" data-x>איזה כיף!</button></div>`); speak(`עזרת להרבה אנשים, אז קיבלת סקווישי ${s.n}!`);
}
function addSq(id) { S.col[id] = (S.col[id] || 0) + 1; save(); }
let tT; function toast(s, talk) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 3200); if (talk) speak(s); }
function curtain(fn) { const c = $('#curtain'); c.classList.add('on'); setTimeout(() => { fn(); setTimeout(() => c.classList.remove('on'), 120); }, 320); }

// שיחה: opts = [[טקסט, פונקציה, מחלקה]]
function dialog(look, name, text, opts = [['בסדר']]) {
  const d = $('#dlg'); text = text.replace(/\{שם\}/g, S.name); d.hidden = false;
  d.innerHTML = `<div class="sheet" role="dialog">${typeof look === 'string' ? ic(look, 104) : pic(look, 104, 1)}<div><h3>${esc(name)}</h3><p>${esc(text)}</p>${heb ? '<button class="ear">להקריא שוב</button>' : ''}</div><div class="o">${opts.map((o, i) => `<button class="b ${o[2] || (i ? 'w' : '')}" data-i="${i}">${esc(o[0])}</button>`).join('')}</div></div>`; hyd(d);
  speak(text); d.querySelector('.ear')?.addEventListener('click', () => speak(text, 1));
  d.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sfx.tap(); hush(); d.hidden = true; opts[b.dataset.i][1]?.(); });
}
function modal(html, on) {
  const m = $('#modal'); m.hidden = false; m.innerHTML = `<div class="card" role="dialog">${html}</div>`; hyd(m); squish(m); m.querySelectorAll('.box3').forEach(b => SQ3.upgrade(b, b.dataset.id).then(s => { if (s) m.querySelectorAll('.tools').forEach(t => t.hidden = false); })); m.querySelectorAll('[data-t3]').forEach(b => b.onclick = () => SQ3.cur?.act(b.dataset.t3));
  m.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { sfx.tap(); m.hidden = true; m.innerHTML = ''; }); on?.(m);
}
const busy = () => !$('#room').hidden || !$('#make').hidden || !$('#dlg').hidden || !$('#modal').hidden;

// סקווישי שאפשר למעוך
const sqBig = (id, s = 220) => ic(id, s, 'sq');
const sq3 = (id, big) => `<div class="box3 ${big ? 'big3' : ''}" data-id="${id}">${ic(id, 190, 'sq')}</div><div class="row tools" hidden>${[['press', 'למעוך'], ['pull', 'למתוח'], ['twist', 'לסחוט']].map(t => `<button class="b y" data-t3="${t[0]}">${t[1]}</button>`).join('')}</div>`;
function squish(root) {
  root.querySelectorAll('.sq').forEach(e => {
    if (e.dataset.q) return; e.dataset.q = 1; let sx, sy;
    e.onpointerdown = v => { v.preventDefault(); try { e.setPointerCapture(v.pointerId); } catch (_) {} sx = v.clientX; sy = v.clientY; e.classList.add('p'); sfx.sq(); };
    e.onpointermove = v => { if (!e.classList.contains('p')) return; const x = clamp((v.clientX - sx) / 160, -.6, .6), y = clamp((v.clientY - sy) / 260, -.75, .25); e.style.transform = `skewX(${-x * 32}deg) scale(${1.28 + y * .7 + Math.abs(x) * .2},${.58 - y * .9})`; };
    e.onpointerup = e.onpointercancel = () => { if (!e.classList.contains('p')) return; e.classList.remove('p'); e.style.transform = ''; sfx.un(); };
  });
}
const colGrid = () => `<div class="g">${SQ.map(s => { const n = S.col[s.id]; return `<button class="it ${n ? '' : 'no'}" ${n ? `data-sq="${s.id}"` : 'disabled'}>${n > 1 ? `<span class="n">${n}</span>` : ''}${ic(s.id, 72)}${n ? s.n : '?'}</button>`; }).join('')}</div>`;
const colN = () => SQ.filter(s => S.col[s.id]).length;
function colBind(root) { root.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => { const s = sq(b.dataset.sq); speak(s.n); modal(`<h2>${s.n}</h2><p>לוחצים, מושכים ומועכים. גוררים את הרקע כדי לסובב.</p>${sq3(s.id, 1)}<div class="row"><button class="b" data-x>סיימתי</button></div>`); }); }
$('#bCol').onclick = () => { sfx.tap(); modal(`<h2>האוסף שלי</h2><p>יש לך ${colN()} מתוך ${SQ.length} סקווישי</p>${colGrid()}<br><div class="row"><button class="b" data-x>לסגור</button></div>`, colBind); };
$('#bSet').onclick = function set() {
  sfx.tap(); modal(`<h2>קול והגדרות</h2><p>${heb ? 'אפשר לשמוע את המשחק מקריא את הטקסט.' : 'במכשיר הזה אין קול בעברית, אז המשחק לא יכול להקריא.'}</p><div class="row"><button class="b w" id="v1">צלילים: ${S.snd ? 'פועלים' : 'כבויים'}</button>${heb ? `<button class="b w" id="v2">הקראה: ${S.voice ? 'פועלת' : 'כבויה'}</button>` : ''}</div>${heb ? `<p style="margin-top:18px">איך הקול קורא יותר נכון? לוחצים ושומעים:</p><div class="row">${['עם ניקוד', 'בלי ניקוד'].map((n, i) => `<button class="b ${(S.nik === false) === !!i ? 'y' : 'w'}" data-nik="${i}">${n}</button>`).join('')}</div>${hebs().length > 1 ? `<p style="margin-top:18px">איזה קול נעים יותר?</p><div class="row">${hebs().map(v => `<button class="b ${v === heb ? 'y' : 'w'}" data-vn="${esc(v.name)}">${esc(v.name.replace(/^(Microsoft|Google) /, '').slice(0, 22))}</button>`).join('')}</div>` : ''}<p style="margin-top:18px">איך הכי נכון לומר סקווישי? לוחצים, שומעים ובוחרים:</p><div class="row">${SAY.map((_, i) => `<button class="b ${(S.say ?? 0) === i ? 'y' : 'w'}" data-say="${i}">קול ${i + 1}</button>`).join('')}</div>` : ''}<br><div class="row"><button class="b" data-x>לסגור</button><button class="b w" id="v5">קוד שמירה</button><button class="b w" id="v3">משחק חדש</button></div>`, m => {
    m.querySelector('#v1').onclick = () => { S.snd = !S.snd; save(); set(); }; const b = m.querySelector('#v2'); if (b) b.onclick = () => { S.voice = !S.voice; hush(); save(); set(); };
    const one = (k, f) => m.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => { f(b.dataset[k]); save(); m.querySelectorAll(`[data-${k}]`).forEach(q => q.className = 'b ' + (q === b ? 'y' : 'w')); speak('חיים צריך עזרה! זוכרים את הסדר, ואז מסדרים לבד.', 1); }); one('nik', v => S.nik = v === '0'); one('vn', v => { S.vn = v; loadV(); });
    m.querySelectorAll('[data-say]').forEach(b => b.onclick = () => { S.say = +b.dataset.say; save(); m.querySelectorAll('[data-say]').forEach(q => q.className = 'b ' + (q === b ? 'y' : 'w')); speak('סקווישי! אני אוהבת סקווישי.', 1); });
    m.querySelector('#v5').onclick = saveCode;
    m.querySelector('#v3').onclick = () => modal(`<h2>להתחיל מהתחלה?</h2><p>הכסף, הלבבות והאוסף יימחקו.</p><div class="row"><button class="b" data-x>לא, להמשיך לשחק</button><button class="b w" id="v4">כן, למחוק הכול</button></div>`, m => m.querySelector('#v4').onclick = () => {
      Object.assign(S, { made: false, money: 20, hearts: 0, gift: 0, col: {}, own: [], pets: [], pet: null, sets: [], lego: null, food: { bread: 2, milk: 1, applf: 1 }, groLv: 0, wal: 0, paint: null, rm: { wall: '#c9b3ec', rug: '#ffe9a8', bed: '#ff8fb1', own: [], put: {} }, x: 1150, y: 635, tips: {} }); loadPaint(); if (ACC.find(a => a[0] === S.look.acc)?.[2]) S.look.acc = 'bow'; save(); m.hidden = true; hud(); resetCity(); maker(1);
    });
  });
};

// יצירת דמות / החלפת בגדים. mode: 1 חדש, 2 ארון בבית, 3 חנות בגדים
function maker(mode, done) {
  const m = $('#make'), L = S.look; m.hidden = false;
  const accs = ACC.filter(a => !a[2] || S.own.includes(a[0]) || mode === 3);
  const cols = (k, a) => `<div class="sw">${a.map(([v, n]) => `<button data-k="${k}" data-v="${v}" aria-label="${n}" title="${n}" style="background:${v}"></button>`).join('')}</div>`;
  const th = (k, a) => `<div class="sw">${a.map(([v, n, p]) => `<button class="t" data-k="${k}" data-v="${v}"><span data-th></span>${n}${p && !S.own.includes(v) ? `<br><b>${p} ₪</b>` : ''}</button>`).join('')}</div>`;
  m.innerHTML = `<div class="me"><canvas></canvas><h1>${mode === 1 ? 'עיר הסקווישי' : mode === 2 ? 'הארון שלי' : 'חנות הבגדים'}</h1></div><div class="opts">
  ${mode === 1 ? `<h2><label for="nm">איך קוראים לדמות?</label></h2><input id="nm" maxlength="12" autocomplete="off">` : ''}
  ${mode === 3 ? `<h2>יש לך <span id="mk">${S.money}</span> ₪. דברים מיוחדים:</h2>` : '<h2>תוספת</h2>'}${th('acc', accs)}
  <h2>שיער</h2>${th('h', HAIR)}<h2>צבע שיער</h2>${cols('hair', HCOL)}
  <h2>בגדים</h2>${th('out', OUT)}<h2>צבע למעלה</h2>${cols('c1', COL)}<h2>צבע למטה</h2>${cols('c2', COL)}<h2>נעליים</h2>${cols('shoe', COL)}
  <h2>עור</h2>${cols('skin', SKIN)}<h2>עיניים</h2>${cols('eye', ECOL)}
  <div class="go"><button class="b" id="ok">${mode === 1 ? 'יוצאים לעיר!' : 'מוכנה!'}</button>${mode === 1 ? '<button class="b y" id="rnd">הפתעה</button>' : ''}</div></div>`;
  const nm = $('#nm'); if (nm) nm.value = S.name;
  const thumbs = () => { m.querySelectorAll('[data-th]').forEach(e => { const b = e.parentNode; e.innerHTML = pic({ ...L, [b.dataset.k]: b.dataset.v }, 66, b.dataset.k !== 'out' && b.dataset.v !== 'wings'); }); hyd(m); mark(); };
  const mark = () => m.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', L[b.dataset.k] === b.dataset.v));
  m.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k, v = b.dataset.v;
    if (k === 'acc') { const a = ACC.find(a => a[0] === v); if (a[2] && !S.own.includes(v)) { if (S.money < a[2]) { sfx.bad(); toast(`${miss(a[2] - S.money)}. אפשר להרוויח בעזרה לאנשים!`, 1); return; } S.own.push(v); pay(-a[2]); sfx.win(); $('#mk').textContent = S.money; b.querySelector('b')?.remove(); b.querySelector('br')?.remove(); } }
    sfx.pop(); L[k] = v; hop = 1; save(); thumbs();
  });
  if ($('#rnd')) $('#rnd').onclick = () => { sfx.pop(); L.skin = pick(SKIN)[0]; L.h = pick(HAIR)[0]; L.hair = pick(HCOL)[0]; L.eye = pick(ECOL)[0]; L.out = pick(OUT)[0]; L.c1 = pick(COL)[0]; L.c2 = pick(COL)[0]; L.shoe = pick(COL)[0]; L.acc = pick(ACC.filter(a => !a[2]))[0]; hop = 1; thumbs(); };
  let hop = 0, on = 1; const cv = m.querySelector('.me canvas'), t0 = performance.now(); let last = t0;
  (function loop(n) {
    if (!on) return; requestAnimationFrame(loop); const w = cv.clientWidth, h = cv.clientHeight, dt = Math.min(.05, (n - last) / 1000 || 0); last = n; if (!w) return;
    if (cv.width !== (w * DPR | 0) || cv.height !== (h * DPR | 0)) { cv.width = w * DPR; cv.height = h * DPR; }
    const c = cv.getContext('2d'), t = (n - t0) / 1000; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.fillStyle = '#8fd9e4'; c.fillRect(0, 0, w, h);
    const k = Math.min(w / 230, h / 250); c.translate(w / 2, h - 34 * k); c.scale(k, k);
    el(c, -90, -60, 60, 60, '#7cc7a8'); el(c, 60, -50, 90, 60, '#8ad3ae'); el(c, 170, -60, 70, 70, '#7cc7a8'); el(c, -120, 30, 190, 80, '#8fce62'); el(c, 130, 34, 200, 74, '#a5da70'); el(c, 0, 1, 74, 15, '#bfe685'); for (const [x, y, s] of [[-78, -132, .44], [80, -126, .36], [88, -84, .34]]) { c.save(); c.translate(x, y + Math.sin(t * 2 + x) * 4); c.scale(s, s); art.star(c); c.restore(); }
    c.save(); c.translate(-88, -18); c.scale(.62, .62); art.bunny(c); c.restore(); c.save(); c.translate(90, -14); c.scale(.62, .62); art.donut(c); c.restore();
    hop = Math.max(0, hop - dt * 2.4); c.translate(0, -Math.sin(hop * Math.PI) * 26); drawPerson(c, L, { idle: t, t, blink: t % 3.4 < .13, wave: t % 6 < 1.6, dx: Math.sin(t * .7) * .5 });
  })(t0);
  $('#ok').onclick = () => { if (nm) S.name = nm.value.trim() || 'כרמל'; au(); sfx.win(); curtain(() => { on = 0; m.hidden = true; m.innerHTML = ''; const first = !S.made; S.made = true; save(); $('#hud').hidden = false; done?.(); if (first) intro(); }); };
  thumbs(); m.querySelector('.opts').scrollTop = 0;
}
// אנשים אקראיים
const randLook = kid => { const b = Math.random() < .5; return { skin: pick(SKIN)[0], h: b ? pick(['short', 'short', 'curly']) : pick(['long', 'pony', 'bob', 'bun', 'curly', 'pig']), hair: pick(HCOL.slice(0, 5))[0], eye: pick(ECOL)[0], out: b ? pick(['pants', 'star']) : pick(['dress', 'skirt', 'pants', 'over']), c1: pick(COL)[0], c2: pick(COL.slice(0, 7))[0], shoe: pick(COL)[0], acc: pick(['none', 'none', 'none', 'glass', b ? 'cap' : 'bow']), lash: !b, kid, mus: b && !kid && Math.random() < .3 ? '#5a3425' : 0 }; };
