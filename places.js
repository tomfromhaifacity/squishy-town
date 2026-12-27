// מקומות חדשים: קולנוע, חנות לגו, לונה פארק, גלידריה וחנות חיות
const pup = (a, b) => c => { st(c, 'M22 28q18-4 16-20', a, 8); puff(c, E(0, 26, 24, 18), a); puff(c, E(0, -8, 27, 24), a); el(c, -26, -6, 8, 18, b, .3); el(c, 26, -6, 8, 18, b, -.3); face(c, 0, -10, .8); el(c, 0, -3, 5, 4, '#4a2a20'); };
const kit = (a, b) => c => { st(c, 'M22 34q24-2 18-32', b, 8); puff(c, E(0, 26, 24, 18), a); puff(c, 'M-25-10L-26-40L-6-28zM25-10L26-40L6-28z' + E(0, -8, 27, 22), a); st(c, 'M0-27v8M-8-25v5M8-25v5', b, 3); face(c, 0, -9, .8); };
const cone = (a, b) => c => { pt(c, 'M-24 6L0 49L24 6z', '#e9a95c'); st(c, 'M-15 10L6 38M0 8l12 20M15 10L-6 38M0 8l-12 20', '#c98538', 2); puff(c, E(0, -10, 32, 30) + E(-22, 9, 9, 8) + E(0, 12, 10, 9) + E(22, 9, 9, 8), a); for (const [x, y, r] of [[-12, -22, .5], [8, -30, 1.2], [16, -12, 2], [-18, -4, .2], [2, -10, .9]]) el(c, x, y, 4.5, 2, b, r); };
const NEWART = {
  pupW: pup('#fff6ea', '#8a5a40'), pupB: pup('#8a5a40', '#5f3a28'), kitO: kit('#ffb765', '#e08a35'), kitW: kit('#fff8f0', '#e8cdb8'),
  bunP(c) { el(c, 26, 32, 9, 8, '#ffffff'); puff(c, E(0, 27, 23, 17), '#f3e3d3'); puff(c, E(-11, -32, 7, 18) + E(11, -32, 7, 18) + E(0, -4, 25, 21), '#f3e3d3'); el(c, -11, -32, 3, 12, '#ff9dbd'); el(c, 11, -32, 3, 12, '#ff9dbd'); face(c, 0, -7, .8); },
  iceV: cone('#fff0c0', '#e8c060'), iceS: cone('#ff9fc0', '#e8447c'), iceC: cone('#9a6040', '#ffffff'), iceM: cone('#a5e8c8', '#6b3a26'), iceB: cone('#8fd0f5', '#ffe14f'),
  popc(c) { for (const [x, y, k] of [[-20, -16, '#fff3c0'], [-4, -26, '#fffbe8'], [14, -22, '#fff3c0'], [24, -10, '#fffbe8'], [4, -12, '#ffe9a0'], [-14, -34, '#fffbe8'], [8, -38, '#fff3c0']]) el(c, x, y, 12, 11, k); pt(c, 'M-34-10H34L24 44H-24z', '#fff8ea'); pt(c, 'M-34-10H-20L-14 44H-24zM-7-10H7L5 44H-5zM20-10H34L24 44H14z', '#e8483f'); },
  film(c) { rr(c, -40, -12, 80, 50, 6, '#4b4058'); rr(c, -32, 2, 64, 5, 2, '#fff'); rr(c, -32, 14, 44, 5, 2, '#fff'); c.save(); c.translate(-38, -14); c.rotate(-.2); rr(c, 0, -14, 80, 14, 4, '#ffffff'); if (!SIL) for (let i = 0; i < 4; i++) pt(c, `M${8 + i * 19}-14h9l-7 14h-9z`, '#4b4058'); c.restore(); pt(c, 'M-6 20l18 8l-18 8z', '#ffcb3c'); },
  brick(c) { for (const x of [-26, 0, 26]) rr(c, x - 9, -28, 18, 16, 4, '#ff7a5f'); rr(c, -42, -16, 84, 46, 6, '#e8483f'); rr(c, -42, 16, 84, 14, 6, '#c9352e'); rr(c, -34, -10, 30, 6, 3, '#ff9a88'); },
  balloon(c) { st(c, 'M0 20q-8 12 0 26', '#8a6a5a', 3); puff(c, E(0, -12, 28, 33) + 'M-6 26L0 18L6 26z', '#ff5f6d'); },
  wheel(c) { st(c, 'M-22 44L0-4L22 44', '#4f6f8f', 6); st(c, E(0, -6, 32), '#e8447c', 5); st(c, 'M-32-6H32M0-38V26M-22-28L22 16M22-28L-22 16', '#ffcb3c', 3); for (let i = 0; i < 8; i++) el(c, Math.cos(i * .785) * 33, -6 + Math.sin(i * .785) * 33, 7, 7, ['#ff5f6d', '#4fb0e0', '#7ccf5f', '#ffcb3c'][i % 4]); },
  wallet(c) { rr(c, 10, -30, 26, 40, 3, '#8fdb9a'); rr(c, -40, -20, 80, 54, 10, '#a9683a'); rr(c, -40, -20, 80, 18, 8, '#c4824a'); rr(c, 14, -2, 28, 18, 6, '#c4824a'); el(c, 24, 7, 4, 4, '#ffcb3c'); },
  bone(c) { puff(c, E(-30, -10, 11) + E(-30, 10, 11) + E(30, -10, 11) + E(30, 10, 11) + 'M-30-9H30V9H-30z', '#fff3dc'); },
  fish(c) { pt(c, 'M18 0L44-22V22z', '#3f8fd0'); puff(c, E(-6, 0, 34, 22), '#5cb8e8'); el(c, -22, -5, 4, 5, '#3a2218'); el(c, -23, -7, 1.5, 1.7, '#fff'); st(c, 'M-4-12q8 12 0 24', '#3f8fd0', 3); },
  carr(c) { pt(c, 'M-4-22L-18-44L0-34L6-48L10-32L24-40L8-20z', '#58b947'); puff(c, 'M-20-18Q0-30 20-18Q18 20 0 46Q-18 20-20-18z', '#ff9d3c'); st(c, 'M-12-4h10M4 8h8M-6 20h7', '#e07a1d', 3); },
  letter(c) { rr(c, -42, -28, 84, 56, 6, '#ffffff'); st(c, 'M-38-24L0 6L38-24', '#e2b48c', 4); el(c, 0, 8, 9, 9, '#ff4f7f'); },
  flow(c) { st(c, 'M0 44V0M0 30q-14-2-16-14M0 26q14-2 16-14', '#58a845', 6); for (let i = 0; i < 6; i++) el(c, Math.cos(i * 1.047) * 17, -16 + Math.sin(i * 1.047) * 17, 11, 11, '#ff8fc0'); el(c, 0, -16, 10, 10, '#ffcb3c'); },
  duckl(c) { puff(c, E(4, 16, 32, 22) + E(-12, -14, 22, 21), '#ffdf4f'); pt(c, 'M-32-14L-48-8L-32-3z', '#ff8b2b'); el(c, -18, -18, 4, 5, '#3a2218'); el(c, -19, -20, 1.5, 1.7, '#fff'); el(c, 12, 14, 14, 10, '#f5c62c'); },
  ball(c) { puff(c, E(0, 0, 38), '#ffffff'); pt(c, 'M0-38A38 38 0 0 1 33-19L0 0zM33 19A38 38 0 0 1 0 38L0 0zM-33 19A38 38 0 0 1-33-19L0 0z', '#ff5f6d'); el(c, 0, 0, 8, 8, '#ffcb3c'); },
};
for (const k in NEWART) art[k] = c => grp(c, () => NEWART[k](c), 3.4);
const PETS = [['pupW', 'כלב', 25, 'bone'], ['kitO', 'חתול', 25, 'fish'], ['bunP', 'ארנב', 20, 'carr'], ['pupB', 'כלב חום', 25, 'bone'], ['kitW', 'חתול לבן', 25, 'fish']];

Object.assign(SELL, {
  cinema: { n: 'רוני מהקולנוע', look: { skin: '#9c6240', h: 'short', hair: '#2f2433', eye: '#5a3425', out: 'pants', c1: '#e8483f', c2: '#4b4058', acc: 'cap' } },
  lego: { n: 'גילי מהלגו', look: { skin: '#fbcba3', h: 'pony', hair: '#e8b04a', eye: '#3f86c9', out: 'over', c1: '#ffcb3c', c2: '#e8483f', acc: 'none', lash: 1 } },
  ice: { n: 'לולה מהגלידריה', look: { skin: '#eab083', h: 'pig', hair: '#ff7fb0', eye: '#4f9a45', out: 'skirt', c1: '#ffffff', c2: '#8fd0f5', acc: 'bow', apron: '#ff8fb8', lash: 1 } },
  pets: { n: 'ד״ר נטע', look: { skin: '#c98a5b', h: 'bun', hair: '#5a3425', eye: '#5a3425', out: 'pants', c1: '#a5e8c8', c2: '#4fb0e0', acc: 'glass', lash: 1 } },
  luna: { n: 'ברק מהלונה פארק', look: { skin: '#ffe0c7', h: 'curly', hair: '#c65f2c', eye: '#4f9a45', out: 'star', c1: '#4fb0e0', c2: '#e8483f', acc: 'hat' } },
});
Object.assign(RM, {
  cinema: { t: 'הקולנוע', wall: '#7a2f3d', w2: '#8a3847', fl: '#4a2a3a', ct: '#ffcb3c', bg: '#fde3dc', tabs: [['לראות סרט', movies], ['לעזור לאנשים לשבת', seats], ['פופקורן', () => eatMenu([['popc', 'פופקורן', 4], ['juice', 'מיץ תפוזים', 4], ['cookie', 'עוגייה', 3]])]],
    deco(c, H, t, A) { rr(c, -H + 14, -236, Math.min(210, H - 10), 128, 8, '#ffffff'); const w = Math.min(210, H - 10); rr(c, -H + 22, -228, w - 16, 112, 6, '#8fd9e4'); A('cat', -H + 14 + w * .3, -160, .6); A('star', -H + 14 + w * .72, -186 + Math.sin(t * 2) * 6, .5); for (let i = 0; i * 74 < H; i++) { const x = 24 + i * 74; rr(c, x, -236, 58, 80, 6, '#ffcb3c'); rr(c, x + 6, -230, 46, 68, 4, COL[(i * 3 + 2) % 7][0]); A(['penguin', 'donut', 'unicorn', 'dino'][i % 4], x + 29, -196, .38); } } },
  lego: { t: 'חנות הלגו', wall: '#ffd84f', w2: '#ffe070', fl: '#8fc6e8', ct: '#e8483f', bg: '#fff3c4', tabs: [['לבנות לפי תמונה', legoJob], ['לבנות מה שבא לי', legoFree], ['לקנות לגו', legoShop]],
    deco(c, H, t, A, shelf) { for (let r = 0; r < 3; r++) for (let x = -H; x < H; x += 46) { rr(c, x + (r % 2) * 23, -300 + r * 22, 44, 21, 3, COL[((x + H) / 46 + r * 2 | 0) % 8][0]); } for (let i = 0; i * 80 < H - 60; i++) for (const s of [-1, 1]) { const x = s < 0 ? -H + 12 + i * 80 : 20 + i * 80, m = MODEL[(i * 2 + (s > 0 ? 1 : 0)) % MODEL.length]; rr(c, x - 4, -118, 78, 10, 4, '#fff8f1'); if (!SIL) drawModel(c, m.g, x + 5, -180, 10); } } },
  ice: { t: 'הגלידריה', wall: '#bfe8f5', w2: '#cdeff9', fl: '#ffd9e4', ct: '#ff8fb8', bg: '#e6f6fb', tabs: [['להכין גלידות', iceJob], ['לאכול גלידה', () => eatMenu([['iceV', 'גלידת וניל', 5], ['iceS', 'גלידת תות', 5], ['iceC', 'גלידת שוקולד', 5], ['iceM', 'גלידת מנטה', 5], ['iceB', 'גלידת מסטיק', 6]])]],
    deco(c, H, t, A, shelf, n) { shelf(-H + 8, -196, n, ['iceV', 'iceS', 'iceC', 'iceM', 'iceB'], .5); shelf(20, -170, n, ['iceB', 'cup', 'iceS', 'ice', 'iceC'], .46); for (let i = 0; i < 24; i++) el(c, -H + i * 44, -262 + Math.sin(i) * 8, 7, 7, COL[i % 5][0]); } },
  pets: { t: 'חנות החיות', wall: '#c4e8a8', w2: '#d0efb8', fl: '#f0cfa8', ct: '#5cbf8a', bg: '#eaf7dd', tabs: [['לטפל בחיות', petJob], ['לאמץ חבר', petShop]],
    deco(c, H, t, A) { const f = (x, a, i) => { rr(c, x, -206, 84, 90, 10, '#fff8f1'); rr(c, x + 7, -199, 70, 76, 7, '#a9e2f2'); A(a, x + 42, -152 - Math.abs(Math.sin(t * 2 + i)) * 5, .68); }; for (let i = 0; i * 94 < H - 50; i++) { f(-H + 10 + i * 94, ['pupB', 'bunP', 'kitW'][i % 3], i); f(26 + i * 94, ['kitO', 'pupW', 'bunP'][i % 3], i + 2); } } },
  luna: { t: 'לונה פארק', wall: '#6fc5f0', w2: '#7fcdf3', fl: '#f7dfb4', ct: '#ff8b4a', bg: '#dff3fd', tabs: [['גלגל ענק', wheel], ['רכבת הרים', coaster], ['לפוצץ בלונים', balloons]],
    deco(c, H, t, A) { A('wheel', -H * .45, -168, 1.7); pt(c, 'M40-72V-130L110-196L180-130V-72z', '#ffffff'); pt(c, 'M62-72V-150L86-172V-72zM134-72V-172L158-150V-72z', '#e8483f'); pt(c, 'M26-126L110-206L194-126Q110-146 26-126z', '#ffcb3c'); for (let i = 0; i < 4; i++) A('balloon', H - 40 - i * 34, -190 + Math.sin(t * 1.5 + i) * 7, .55); } },
});
RM.home.tabs.splice(1, 0, ['הלגו שלי', homeLego]);
const waitC = () => put('<p class="big">הנה בא לקוח...</p>');
const shake = b => { sfx.bad(); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); };
const cant = p => { if (S.money >= p) return false; sfx.bad(); toast(`${miss(p - S.money)}. אפשר להרוויח בעזרה לאנשים!`, 1); return true; };

// ===== קולנוע =====
// שחקן: [ציור, מ-x, מ-y, ל-x, ל-y, גודל, קפיצות, סיבוב]. המסך הוא ‎400x240
const MOV = [
  { n: 'הדונאט שרצה לעוף', a: 'donut', s: [
    ['day', 'היה היה דונאט קטן שחלם לעוף.', [['donut', -30, 185, 200, 185, .8, 14]]],
    ['day', 'הוא קפץ וקפץ, אבל תמיד נפל. בום!', [['donut', 200, 185, 200, 185, .8, 90], ['chick', 340, 190, 320, 190, .6, 6]]],
    ['day', 'האפרוח אמר: אולי נבקש עזרה?', [['donut', 160, 185, 160, 185, .8, 0], ['chick', 320, 190, 235, 190, .65, 10]]],
    ['day', 'והביא לו המון בלונים!', [['balloon', 420, 80, 130, 70, .8, 8], ['balloon', 450, 60, 165, 50, .8, 8], ['balloon', 480, 80, 200, 72, .8, 8], ['donut', 165, 185, 165, 180, .8, 0], ['chick', 470, 190, 250, 190, .65, 10]]],
    ['night', 'והדונאט עף גבוה, עד הכוכבים!', [['balloon', 160, 200, 170, 40, .8, 0], ['balloon', 200, 190, 210, 30, .8, 0], ['donut', 180, 280, 190, 115, .8, 0], ['star', 60, 60, 70, 55, .5, 8], ['star', 330, 80, 320, 75, .6, 8]]]] },
  { n: 'פינגווין הולך לים', a: 'penguin', s: [
    ['snow', 'לפינגווין היה קר מאוד.', [['penguin', 200, 180, 206, 180, .9, 3]]],
    ['snow', 'הוא אמר: אני נוסע לים!', [['penguin', 100, 180, 440, 180, .9, 16]]],
    ['sea', 'איזה חם פה! שלום, לווייתן!', [['whale', 440, 120, 290, 125, .9, 8], ['penguin', -40, 195, 110, 195, .8, 12]]],
    ['sea', 'הם אכלו גלידה ואבטיח.', [['whale', 290, 125, 290, 125, .9, 6], ['penguin', 110, 195, 110, 195, .8, 4], ['ice', 175, 190, 165, 185, .55, 4], ['melon', 235, 205, 225, 200, .55, 4]]],
    ['sea', 'ושחו יחד עד הערב. סוף!', [['whale', -60, 130, 330, 120, 1, 14], ['penguin', -60, 85, 330, 70, .6, 14], ['star', 60, 40, 60, 44, .4, 6]]]] },
  { n: 'החתול שתפס כוכב', a: 'cat', s: [
    ['night', 'בלילה אחד נפל כוכב מהשמיים.', [['star', 330, -30, 220, 185, .7, 0, 6]]],
    ['night', 'החתול מצא אותו. הכוכב היה עצוב.', [['star', 220, 185, 220, 185, .7, 0], ['cat', -40, 180, 125, 180, .85, 12]]],
    ['night', 'אל תדאג, אמר החתול. אני אחזיר אותך הביתה.', [['star', 220, 185, 200, 185, .7, 3], ['cat', 125, 180, 130, 180, .85, 3]]],
    ['space', 'החתול קרא לחד־קרן, והם עפו לחלל!', [['unicorn', -60, 200, 260, 110, 1.1, 10], ['cat', -70, 140, 250, 50, .65, 10], ['star', -20, 150, 310, 60, .5, 10]]],
    ['space', 'הכוכב חזר לחברים שלו. תודה, חתול!', [['star', 200, 80, 200, 70, .9, 8], ['star', 110, 60, 115, 60, .5, 10], ['star', 290, 65, 285, 65, .5, 10], ['cat', 200, 190, 200, 185, .8, 5], ['heart', 200, 260, 270, 150, .4, 4]]]] },
  { n: 'הדינוזאור האופה', a: 'dino', s: [
    ['day', 'לדינוזאור היה יום הולדת, אבל לא הייתה עוגה.', [['dino', 200, 180, 204, 180, 1, 4]]],
    ['room', 'אז הוא החליט לאפות לבד!', [['dino', 100, 180, 130, 180, 1, 10], ['berry', 400, 60, 240, 190, .5, 0, 5], ['cookie', 440, 20, 290, 195, .5, 0, 5]]],
    ['room', 'אוי, הקמח התפזר בכל מקום! אפצ׳י!', [['dino', 180, 180, 180, 180, 1, 40], ['cloud', 180, 190, 90, 80, .9, 0], ['cloud', 180, 190, 290, 70, .9, 0]]],
    ['room', 'החברים באו לנקות ולעזור.', [['bunny', 440, 185, 290, 185, .8, 14], ['bear', -40, 185, 80, 185, .8, 14], ['dino', 185, 180, 185, 180, 1, 5]]],
    ['room', 'וביחד הם אכלו עוגה ענקית. מזל טוב!', [['cake', 200, 300, 200, 165, 1.3, 0], ['bunny', 320, 185, 320, 185, .8, 14], ['bear', 60, 185, 60, 185, .8, 14], ['dino', 200, 85, 200, 80, .8, 6]]]] },
];
function movBg(c, k, t) {
  const F = (a, b, g) => { const q = c.createLinearGradient(0, 0, 0, 240); q.addColorStop(0, a); q.addColorStop(1, b); c.fillStyle = q; c.fillRect(0, 0, 400, 240); if (g) { el(c, 90, 250, 200, 50, g); el(c, 330, 256, 200, 54, mix(g, .15)); } };
  if (k === 'day') { F('#7fd0f0', '#dff5fb', '#8fce62'); el(c, 350, 40, 24, 24, '#ffe14f'); el(c, (t * 8) % 500 - 50, 50, 40, 13, '#ffffffcc'); }
  else if (k === 'sea') { F('#8fdcf5', '#dff8fb'); c.fillStyle = '#4fb8e0'; c.fillRect(0, 118, 400, 130); el(c, 100, 246, 230, 46, '#f7dfa4'); el(c, 350, 36, 24, 24, '#ffcb3c'); for (let i = 0; i < 6; i++) st(c, `M${i * 70 + 10} ${136 + (i % 2) * 18}q12-8 24 0`, '#ffffffaa', 3); }
  else if (k === 'snow') { F('#a9d4ee', '#e8f6fd', '#ffffff'); for (let i = 0; i < 30; i++) el(c, (i * 57 + Math.sin(t + i) * 10) % 400, (i * 41 + t * 34) % 240, 3, 3, '#ffffff'); }
  else if (k === 'room') { F('#ffe2ad', '#ffd08a'); c.fillStyle = '#c9804a'; c.fillRect(0, 206, 400, 40); rr(c, 30, 30, 80, 64, 8, '#fff'); rr(c, 36, 36, 68, 52, 6, '#a9e2f2'); }
  else { F(k === 'space' ? '#1f2350' : '#2f3a7a', k === 'space' ? '#4a3f8f' : '#6f7fc0', k === 'space' ? 0 : '#4f8f6a'); for (let i = 0; i < 34; i++) el(c, (i * 83) % 400, (i * 47) % 190, 1.6 + Math.sin(t * 3 + i) * .7, 1.6, '#fff6c0'); el(c, 60, 44, 22, 22, '#fff3c0'); }
}
function movies() {
  tale('איזה סרט תרצי לראות? כרטיס עולה 5 שקלים.');
  put(`<div class="g" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${MOV.map((m, i) => `<button class="it" data-v="${i}">${ic(m.a, 96)}${m.n}<small>${ic('coin', 20)}5</small></button>`).join('')}</div>`);
  pan().querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (cant(5)) return; pay(-5); hush(); play(MOV[b.dataset.v]); });
}
function play(m) {
  let i = 0, t = 0, last = performance.now(), T0 = 0, end = 0;
  modal(`<h2>${m.n}</h2><canvas id="mv" style="width:100%;aspect-ratio:5/3;border-radius:18px"></canvas><p class="big" id="mc" style="min-height:62px;margin-top:10px"></p><div class="row"><button class="b" id="mn">הלאה</button><button class="b w" id="mx">לצאת</button></div>`);
  const cv = $('#mv'), c = cv.getContext('2d'), sc = () => { t = 0; $('#mc').textContent = m.s[i][1]; speak(m.s[i][1]); sfx.good(); };
  const next = () => { if (i < m.s.length - 1) { i++; sc(); } else if (!end) { end = 1; $('#mc').textContent = 'סוף! איך היה הסרט?'; $('#mn').hidden = true; sfx.win(); confetti(); if (rm) rm.happy = 2; } };
  $('#mn').onclick = next; $('#mx').onclick = () => { hush(); $('#modal').hidden = true; $('#modal').innerHTML = ''; }; sc();
  (function go(n) { if (!cv.isConnected) return; requestAnimationFrame(go); const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; t += dt; T0 += dt; const w = cv.clientWidth * DPR | 0; if (cv.width !== w) { cv.width = w; cv.height = w * .6; } c.setTransform(w / 400, 0, 0, w / 400, 0, 0);
    movBg(c, m.s[i][0], T0); const k = Math.min(1, t / 3), e = k * k * (3 - 2 * k); for (const [a, x0, y0, x1, y1, s, hop = 0, rot = 0] of m.s[i][2]) A2(c, a, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e - Math.abs(Math.sin(T0 * (hop > 30 ? 3 : 5))) * hop, s, rot * (1 - e)); if (end) { c.fillStyle = '#3a2218aa'; c.fillRect(0, 0, 400, 240); txt(c, 'סוף', 200, 120, 70, '#fff3c0', 700); } if (t > 8 && !end) next(); })(last);
}
function seats() {
  waitC(); enter(() => {
    const r = 1 + (Math.random() * 4 | 0), s = 1 + (Math.random() * 6 | 0), full = new Set(); while (full.size < 8) { const a = 1 + (Math.random() * 4 | 0), b = 1 + (Math.random() * 6 | 0); if (a !== r || b !== s) full.add(a + '-' + b); }
    fresh(); tale(`שלום! בכרטיס שלי כתוב: שורה ${r}, כיסא ${s}. איפה זה?`);
    let h = '<span></span>' + [1, 2, 3, 4, 5, 6].map(i => `<b>${i}</b>`).join(''); for (let a = 1; a < 5; a++) { h += `<b>שורה ${a}</b>`; for (let b = 1; b < 7; b++) h += full.has(a + '-' + b) ? `<span class="seat f">${pic(randLook(1), 40, 1)}</span>` : `<button class="seat" data-z="${a}-${b}" aria-label="שורה ${a} כיסא ${b}"></button>`; }
    put(`<p class="big">שורה ${r}, כיסא ${s}</p><div class="hall">${h}</div>`);
    pan().querySelectorAll('[data-z]').forEach(b => b.onclick = () => { const [a, q] = b.dataset.z.split('-'); if (+a !== r || +q !== s) { shake(b); return oops(+a !== r ? `זאת שורה ${a}. בכרטיס כתוב: שורה ${r}.` : `זה כיסא ${q}. בכרטיס כתוב: כיסא ${s}.`, () => noDeal(was(`שורה ${r}, כיסא ${s}`), seats)); } sfx.good(); b.classList.add('ok'); tale(pick(['מצוין, תודה! הסרט מתחיל!', 'זה בדיוק הכיסא שלי, תודה!'])); pay(4); leave('popc', seats); });
  });
}

// ===== לגו =====
const LC = { r: '#e8483f', y: '#ffcb3c', b: '#3f86d8', g: '#58b947', w: '#ffffff', k: '#4b4058', o: '#ff8b4a', p: '#ff8fc0', n: '#a8683a' };
const LN = { r: 'אדום', y: 'צהוב', b: 'כחול', g: 'ירוק', w: 'לבן', k: 'שחור', o: 'כתום', p: 'ורוד', n: 'חום' };
const MODEL = [
  ['heart', 'לב', 10, '.rr.rr.|rrrrrrr|rrrrrrr|.rrrrr.|..rrr..|...r...'], ['house', 'בית', 12, '...r...|..rrr..|.rrrrr.|.yybyy.|.ynyyy.|.ynyyy.'], ['flow', 'פרח', 10, '..p.p..|.ppypp.|..ppp..|...g...|.g.g.g.|..ggg..'],
  ['car', 'מכונית', 14, '.......|..bbb..|.bwbwb.|bbbbbbb|bkbbbkb|.k...k.'], ['duck', 'ברווז', 12, '..yy...|.yky...|oyyy..y|..yyyyy|..yyyy.|...o.o.'], ['tree', 'עץ', 10, '..ggg..|.ggggg.|ggrgggg|.gggrg.|...n...|...n...'],
  ['fish', 'דג', 12, '.......|..ooo.o|.okoooo|.oowooo|..ooo.o|.......'], ['robot', 'רובוט', 18, '..bbb..|..yby..|r.bbb.r|rbbybbr|..bbb..|..k.k..'], ['rock', 'חללית', 22, '...r...|..www..|..wbw..|..www..|.rwwwr.|.r.y.r.'], ['castle', 'ארמון', 24, 'p.p.p.p|ppppppp|.pyypp.|.ppppp.|.ppnpp.|.ppnpp.'],
].map(([id, n, p, g]) => ({ id, n, p, g: g.split('|') }));
function cell(c, x, y, s, col, ghost) { if (!col) { c.fillStyle = '#dfe8c8'; c.fillRect(x + .5, y + .5, s - 1, s - 1); el(c, x + s / 2, y + s / 2, s * .26, s * .26, '#cdd9b2'); return; } rr(c, x + .4, y + .4, s - .8, s - .8, s * .12, mix(col, -.28)); rr(c, x + 1, y + 1, s - 2 - s * .06, s - 2 - s * .1, s * .1, col); el(c, x + s / 2 + s * .03, y + s / 2 + s * .05, s * .28, s * .28, mix(col, -.25)); el(c, x + s / 2, y + s / 2, s * .27, s * .27, mix(col, .25)); }
function drawModel(c, g, x, y, s, base) { g.forEach((r, j) => [...r].forEach((k, i) => (k !== '.' || base) && cell(c, x + i * s, y + j * s, s, LC[k]))); }
const mPic = (id, s = 84) => `<canvas data-mod="${id}" data-z="${s}"></canvas>`;
function mHyd(root = document) { root.querySelectorAll('[data-mod]').forEach(e => { const s = +e.dataset.z, m = MODEL.find(m => m.id === e.dataset.mod); e.width = s * DPR; e.height = s * 6 / 7 * DPR; e.style.width = s + 'px'; const c = e.getContext('2d'); c.scale(s * DPR / 7, s * DPR / 7); c.save(); c.scale(.1, .1); drawModel(c, m.g, 0, 0, 10); c.restore(); }); }
const swat = keys => `<div class="row lc">${keys.map(k => `<button data-c="${k}" style="background:${LC[k]}" aria-label="${LN[k]}" title="${LN[k]}"></button>`).join('')}<button data-c="." aria-label="למחוק" title="למחוק">${'✕'}</button></div>`;
function board(cv, g, w, h, get, ch) { // לוח בנייה: נגיעה או גרירה
  const c = cv.getContext('2d'), S0 = Math.min(cv.parentNode.clientWidth, w === 7 ? 350 : 560) / w | 0; cv.width = w * S0 * DPR; cv.height = h * S0 * DPR; cv.style.width = w * S0 + 'px'; cv.style.touchAction = 'none';
  const draw = () => { c.setTransform(DPR, 0, 0, DPR, 0, 0); drawModel(c, g.map(r => r.join('')), 0, 0, S0, 1); }; draw(); let dn = 0, tog = null;
  const hit = e => { const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * w | 0, y = (e.clientY - b.top) / b.height * h | 0; if (x < 0 || y < 0 || x >= w || y >= h) return; if (tog === null) tog = g[y][x] === get() ? '.' : get(); if (g[y][x] === tog) return; g[y][x] = tog; tone(260 + (h - y) * 40, .06, 'square', .05); draw(); ch?.(); };
  cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} dn = 1; tog = null; hit(e); }; cv.onpointermove = e => dn && hit(e); cv.onpointerup = cv.onpointercancel = () => dn = 0; return draw;
}
function colPick(root, first) { let cur = first; const m = () => root.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cur)); root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sfx.tap(); cur = b.dataset.c; m(); }); m(); return () => cur; }
function build(m, done) {
  const g = Array.from({ length: 6 }, () => Array(7).fill('.')), keys = [...new Set(m.g.join('').replace(/\./g, ''))]; let fin = 0;
  put(`<div class="bld"><div><p class="big">ככה זה נראה</p>${mPic(m.id, innerWidth < 640 ? 96 : 150)}</div><div><p class="big">בוחרים צבע ובונים</p><canvas id="lb" style="margin:auto"></canvas></div></div><br>${swat(keys)}<br><div class="row"><button class="b w" id="hp">רמז</button></div>`); mHyd(pan());
  const get = colPick(pan(), keys[0]), chk = () => { if (!fin && g.every((r, j) => r.join('') === m.g[j])) { fin = 1; $('#lb').style.pointerEvents = 'none'; $('#hp').disabled = true; sfx.win(); confetti(); done(); } }; const dr = board($('#lb'), g, 7, 6, get, chk);
  $('#hp').onclick = () => { for (let j = 5; j >= 0; j--) for (let i = 0; i < 7; i++) if (g[j][i] !== m.g[j][i]) { g[j][i] = m.g[j][i]; sfx.pop(); dr(); return chk(); } };
}
function legoJob() { waitC(); enter(() => { const m = pick(MODEL); tale(`שלום! אפשר לבנות לי ${m.n} מלגו?`); build(m, () => { tale(pick(['וואו, זה יצא מושלם!', 'את בונה ממש יפה! תודה!'])); pay(8); rm.cust.model = m.id; leave('brick', legoJob); }); }); }
function legoFree() {
  tale('אפשר לבנות כל מה שרוצים! זה יופיע על הקיר בבית.'); const g = (S.lego || Array(9).fill('.'.repeat(12))).map(r => [...r]);
  put(`<div><canvas id="lb" style="margin:auto"></canvas></div><br>${swat(Object.keys(LC))}<br><div class="row"><button class="b w" id="cl">לנקות את הלוח</button></div>`); const get = colPick(pan(), 'r'), keep = () => { S.lego = g.map(r => r.join('')); save(); }, dr = board($('#lb'), g, 12, 9, get, keep); $('#cl').onclick = () => { sfx.tap(); g.forEach(r => r.fill('.')); keep(); dr(); };
}
function legoShop() {
  tale('כל קופסה בונים לבד, ואז היא עוברת לבית שלך!'); put(`<div class="g" style="grid-template-columns:repeat(auto-fill,minmax(112px,1fr))">${MODEL.map(m => `<button class="it" data-g="${m.id}">${S.sets.includes(m.id) ? '<span class="n">שלי</span>' : ''}${mPic(m.id, 88)}${m.n}<small>${ic('coin', 20)}${m.p}</small></button>`).join('')}</div>`); mHyd(pan());
  pan().querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const m = MODEL.find(m => m.id === b.dataset.g); if (S.sets.includes(m.id)) { sfx.pop(); return toast('כבר יש לך את זה בבית'); } if (cant(m.p)) return; pay(-m.p); S.sets.push(m.id); save(); sfx.good(); tale(`קנית ${m.n}! עכשיו בונים.`); build(m, () => { tale(`סיימת לבנות ${m.n}! זה מחכה לך בבית.`); later(legoShop, 2600); }); });
}
function homeLego() { tale(S.sets.length ? 'כל מה שבנית מלגו!' : 'עוד אין לך לגו. בחנות הלגו אפשר לקנות ולבנות.'); put(`<p class="big">בנית ${S.sets.length} מתוך ${MODEL.length}</p><div class="g">${MODEL.map(m => S.sets.includes(m.id) ? `<div class="it">${mPic(m.id, 80)}${m.n}</div>` : `<div class="it no">${ic('brick', 72)}?</div>`).join('')}</div>`); mHyd(pan()); }

// ===== גלידריה =====
const FL = [['וניל', '#fff0c0'], ['תות', '#ff9fc0'], ['שוקולד', '#9a6040'], ['מנטה', '#a5e8c8'], ['מסטיק', '#8fd0f5'], ['לימון', '#ffe14f']];
function iceDraw(c, a, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); grp(c, () => { pt(c, 'M-26 0L0 74L26 0z', '#e9a95c'); st(c, 'M-17 6L6 44M0 4l12 26M17 6L-6 44M0 4l-12 26', '#c98538', 2.5); }, 3); a.forEach((f, i) => grp(c, () => puff(c, E(0, -14 - i * 34, 31, 26) + E(-20, 2 - i * 34, 9, 7) + E(0, 4 - i * 34, 10, 8) + E(20, 2 - i * 34, 9, 7), FL[f][1]), 3)); c.restore(); }
function iceJob() {
  waitC(); enter(() => {
    const need = Array.from({ length: pick([2, 3, 3, 4]) }, () => Math.random() * FL.length | 0), got = []; fresh(); tale(`אני רוצה גלידה: קודם ${need.map(i => FL[i][0]).join(', אחר כך ')}.`);
    put(`<div class="row" style="align-items:flex-end;gap:34px"><div><p class="big" style="margin:0">ההזמנה</p><canvas id="i1" style="width:110px;height:210px;margin:auto"></canvas></div><div><p class="big" style="margin:0">הגלידה שלך</p><canvas id="i2" style="width:110px;height:210px;margin:auto"></canvas></div></div><p class="big">מתחילים מלמטה!</p><div class="g" style="max-width:600px;margin:auto">${FL.map((f, i) => `<button class="it" data-i="${i}"><span class="scoop" style="background:${f[1]}"></span>${f[0]}</button>`).join('')}</div>`);
    const dr = (id, a) => { const e = $(id), c = e.getContext('2d'); e.width = 110 * DPR; e.height = 210 * DPR; c.scale(DPR, DPR); iceDraw(c, a, 55, 143, .86); }; dr('#i1', need); dr('#i2', got);
    pan().querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (got.length >= need.length) return; const i = +b.dataset.i; if (need[got.length] !== i) { shake(b); return oops(`עכשיו צריך ${FL[need[got.length]][0]}.`, () => noDeal(was(need.map(i => FL[i][0]).join(', אחר כך ')), iceJob)); } sfx.pop(); got.push(i); dr('#i2', got); if (got.length === need.length) { sfx.good(); tale(pick(THX)); pay(4 + (need.length > 2)); leave('ice', iceJob); } });
  });
}

// ===== חנות חיות =====
function petJob() {
  waitC(); enter(() => {
    const p = pick(PETS), nm = pick(['לוקי', 'שוקו', 'פיצי', 'במבה', 'נמש', 'קוקי']); tale(`זה ${nm}. הוא התלכלך בבוץ! אפשר לרחוץ אותו?`); const cl = 260;
    put(`<p class="big" id="ps">משפשפים עם האצבע עד שהבוץ יורד</p><canvas id="pc" style="width:${cl}px;height:${cl}px;margin:auto;touch-action:none;cursor:grab"></canvas><div id="pf"></div>`);
    const e = $('#pc'), c = e.getContext('2d'); e.width = e.height = cl * DPR; let clean = 0, t = 0, joy = 0, bub = [], last = performance.now(); const mud = Array.from({ length: 9 }, (_, i) => ({ x: 130 + Math.cos(i * 2.4) * (16 + i * 7), y: 146 + Math.sin(i * 2.4) * (14 + i * 7), r: R(15, 23), l: 1 }));
    e.onpointerdown = e.onpointermove = v => { if (clean || (v.type === 'pointermove' && v.pointerType === 'mouse' && !v.buttons)) return; const b = e.getBoundingClientRect(), x = v.clientX - b.left, y = v.clientY - b.top; for (const m of mud) if (m.l > 0 && Math.hypot(m.x - x, m.y - y) < m.r + 16) { m.l -= .09; if (Math.random() < .5) bub.push({ x: x + R(-14, 14), y, r: R(5, 13), l: 1 }); if (m.l <= 0) sfx.pop(); } if (mud.every(m => m.l <= 0)) { clean = 1; sfx.good(); food(); } };
    (function go(n) { if (!e.isConnected) return; requestAnimationFrame(go); const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; t += dt; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, cl, cl); el(c, 130, 236, 96, 16, '#5b342022'); A2(c, p[0], 130, 140 - Math.abs(Math.sin(t * 8)) * joy * 22, 2); for (const m of mud) if (m.l > 0) { c.globalAlpha = .35 + m.l * .55; el(c, m.x, m.y, m.r, m.r * .8, '#8a5a35'); el(c, m.x + m.r * .7, m.y + 6, m.r * .4, m.r * .35, '#8a5a35'); c.globalAlpha = 1; } bub = bub.filter(b => (b.l -= dt * 1.1) > 0); for (const b of bub) { b.y -= 40 * dt; el(c, b.x, b.y, b.r, b.r, '#ffffffcc'); el(c, b.x - b.r * .3, b.y - b.r * .3, b.r * .25, b.r * .25, '#8fd0f5aa'); } })(last);
    const food = () => { fresh(); tale(`איזה נקי! עכשיו ${nm} רעב. מה הוא אוכל?`); $('#ps').textContent = 'מה לתת לו לאכול?'; $('#pf').innerHTML = `<div class="g" style="max-width:420px;margin:auto">${[['bone', 'עצם'], ['fish', 'דג'], ['carr', 'גזר']].map(f => `<button class="it" data-f="${f[0]}">${ic(f[0], 70)}${f[1]}</button>`).join('')}</div>`; hyd($('#pf')); $('#pf').querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (joy) return; if (b.dataset.f !== p[3]) { b.disabled = true; shake(b); return oops('את זה הוא לא אוהב.', () => noDeal(was(`${nm} אוהב ${{ bone: 'עצם', fish: 'דג', carr: 'גזר' }[p[3]]}`, ic(p[3], 80)), petJob)); } joy = 1; sfx.bite(); b.classList.add('good'); tale(`${nm} שמח! תודה שטיפלת בו כל כך יפה.`); pay(7); leave(p[0], petJob); }); };
  });
}
function petShop() {
  tale(S.pet ? 'החבר שלך הולך איתך בעיר!' : 'מי ילך איתך הביתה? החיה תלך אחרייך בעיר.');
  put(`<div class="g" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">${PETS.map(p => { const o = S.pets.includes(p[0]); return `<button class="it ${S.pet === p[0] ? 'good' : ''}" data-a2="${p[0]}">${ic(p[0], 96)}${p[1]}<small>${S.pet === p[0] ? 'איתך עכשיו' : o ? 'לקחת איתי' : ic('coin', 20) + p[2]}</small></button>`; }).join('')}</div>${S.pet ? '<br><div class="row"><button class="b w" id="np">לטייל בלי חיה</button></div>' : ''}`);
  if ($('#np')) $('#np').onclick = () => { sfx.tap(); S.pet = null; save(); petShop(); };
  pan().querySelectorAll('[data-a2]').forEach(b => b.onclick = () => { const p = PETS.find(p => p[0] === b.dataset.a2); if (!S.pets.includes(p[0])) { if (cant(p[2])) return; pay(-p[2]); S.pets.push(p[0]); confetti(); sfx.win(); } else sfx.good(); S.pet = p[0]; PET.x = PL.x + 60; PET.y = PL.y; save(); petShop(); });
}

// ===== לונה פארק =====
const again = (f, s) => { const e = $('#ct'); if (!e) return; e.innerHTML = `<button class="b" id="ag">${s}</button>`; $('#ag').onclick = f; };
const ticket = (txt0, f) => { put(`<canvas class="play"></canvas><div class="row" id="ct"><button class="b" id="st">${txt0}</button></div>`); $('#st').onclick = () => { if (cant(3)) return; pay(-3); sfx.good(); $('#ct').innerHTML = ''; f(); }; };
const gh = () => clamp(innerHeight * .4, 250, 420);
function rider(c, x, y, s, up, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.beginPath(); c.rect(-90, -190, 180, 146); c.clip(); drawPerson(c, S.look, { idle: rm.t, sh: 0, wave: up, dx: .4, blink: rm.t % 3 < .1 }); c.restore(); }
function wheel() {
  tale('עולים גבוה ורואים את כל העיר! אפשר ללחוץ על הכוכבים.'); let run = 0, a = 0, n = 0; const ST = Array.from({ length: 9 }, (_, i) => ({ x: .08 + i * .105, y: R(.08, .5), g: 0 })); ticket('לעלות ב־3 ₪', () => run = 1);
  game(gh(), (c, w, h, dt) => {
    if (run) a += dt / 24; const up = Math.sin(Math.min(1, a) * Math.PI), nite = clamp(a * 1.8 - .4, 0, 1); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, nite < .3 ? '#7fd0f0' : nite < .7 ? '#8a7fd0' : '#2f3a7a'); g.addColorStop(1, nite < .3 ? '#dff5fb' : nite < .7 ? '#ffc09a' : '#8a7fc0'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const by = h * .82 + up * h * .28; el(c, w * .2, by - 20, w * .4, 70, '#7cc7a8'); el(c, w * .8, by - 10, w * .5, 80, '#8ed08a'); for (let i = 0; i < 16; i++) { const hh = 44 + (i * 37 % 60), x = i * w / 15 - 20; rr(c, x, by - hh, w / 17, hh + 200, 4, COL[(i * 3) % 7][0]); for (let j = 0; j < 3; j++) rr(c, x + w / 60, by - hh + 10 + j * 16, w / 60, 9, 2, nite > .5 ? '#ffe98a' : '#d3f2fa'); }
    if (run && up > .35) for (const s of ST) if (!s.g) A2(c, 'star', s.x * w, s.y * h + Math.sin(rm.t * 2 + s.x * 9) * 6, .4);
    const cx0 = w / 2, cy = h * .98, sw = Math.sin(rm.t * 1.3) * .06; ln(c, '#4f6f8f', 8, cx0 - 90, 0, cx0 + 90, 0); c.save(); c.translate(cx0, 0); c.rotate(sw); grp(c, () => ln(c, '#4f6f8f', 7, 0, 0, 0, h * .3)); grp(c, () => pt(c, `M-100 ${h * .42}Q0 ${h * .18} 100 ${h * .42}z`, '#ff5f6d')); grp(c, () => { ln(c, '#ffffff', 6, -84, h * .42, -84, cy - 80); ln(c, '#ffffff', 6, 84, h * .42, 84, cy - 80); }); const s = (h * .5) / 150; rider(c, S.pet ? -26 : 0, cy + 8, s, run && Math.sin(rm.t) > .2); if (S.pet) A2(c, S.pet, 48, cy - 84, .8); grp(c, () => { rr(c, -100, cy - 66, 200, 90, 18, '#ffcb3c'); rr(c, -100, cy - 66, 200, 16, 8, '#ff8b4a'); }); c.restore();
    if (a >= 1) { run = 0; a = 0; tale(n ? `איזה נוף! אספת ${cnt(n, 'כוכב', 'כוכבים')}.` : 'איזה נוף יפה! ירדנו.'); if (n) pay(n); rm.happy = 2; again(wheel, 'עוד סיבוב'); return false; }
  }, (x, y, k, w, h) => { if (k !== 'pointerdown' || !run || Math.sin(a * Math.PI) < .35) return; const s = ST.find(s => !s.g && Math.hypot((s.x - x) * w, (s.y - y) * h) < 46); if (s) { s.g = 1; n++; sfx.pop(); } });
}
function coaster() {
  tale('מחזיקים את האצבע כדי להרים ידיים ולתפוס כוכבים!'); let run = 0, X = 0, v = 60, T = 26, n = 0, up = 0, rel; const f = x => Math.sin(x / 170) * 62 + Math.sin(x / 83 + 1) * 24 + Math.sin(x / 410) * 26, ST = Array.from({ length: 40 }, (_, i) => ({ x: 900 + i * 330 })); ticket('לעלות ב־3 ₪', () => run = 1);
  rel = () => up = 0; addEventListener('pointerup', rel); rm.stop.push(() => removeEventListener('pointerup', rel));
  game(gh(), (c, w, h, dt) => {
    const k = h / 330, px = w * .32 / k, wide = w / k; if (run) { T -= dt; const sl = (f(X + px + 6) - f(X + px - 6)) / 12; v = clamp(v + sl * 420 * dt + (230 - v) * dt * .6, 130, 430); X += v * dt; }
    c.save(); c.scale(k, k); c.fillStyle = '#8fd9f5'; c.fillRect(0, 0, wide, 330); for (let i = -1; i < wide / 200 + 2; i++) { const o = (X * .2) % 200; el(c, i * 200 - o, 320, 130, 76, '#8ed08a'); el(c, i * 200 - o * .5 + 60, 50 + (i & 1) * 26, 44, 13, '#ffffffcc'); }
    const Yy = x => 215 + f(x); for (let i = Math.floor(X / 60); i < (X + wide) / 60 + 1; i++) ln(c, '#ffffff', 5, i * 60 - X, Yy(i * 60), i * 60 - X, 340); for (const [d, col, q] of [[0, '#5b3420', 13], [0, '#e8483f', 8]]) { c.beginPath(); for (let x = 0; x <= wide + 10; x += 10) c[x ? 'lineTo' : 'moveTo'](x, Yy(x + X) + d); c.strokeStyle = col; c.lineWidth = q; c.stroke(); }
    for (const s of ST) if (!s.g && s.x - X < wide + 40 && s.x - X > -40) { const y = Yy(s.x) - 122; A2(c, 'star', s.x - X, y, .44); if (Math.abs(s.x - X - px) < 26 && up && run) { s.g = 1; n++; sfx.pop(); } }
    const car = (x, col, who) => { const r = Math.atan2(Yy(x + X + 10) - Yy(x + X - 10), 20); c.save(); c.translate(x, Yy(x + X) - 8); c.rotate(r); if (who) { rider(c, 0, 6, .62, up); if (up) grp(c, () => { ln(c, S.look.skin, 7, -12, -38, -20, -92); ln(c, S.look.skin, 7, 12, -38, 20, -92); }); } else if (S.pet) A2(c, S.pet, 0, -42, .5); else A2(c, 'bear', 0, -42, .5); grp(c, () => { pt(c, 'M-34-34H28Q38-20 36-2H-34z', col); el(c, -20, 0, 7, 7, '#4b4058'); el(c, 20, 0, 7, 7, '#4b4058'); }); c.restore(); }; car(px - 80, '#4fb0e0'); car(px, '#ffcb3c', 1);
    txt(c, `כוכבים: ${n}`, wide - 66, 24, 22, INK); c.restore(); if (T <= 0) { const m = Math.min(8, n); tale(n ? `יוהו! תפסת ${cnt(n, 'כוכב', 'כוכבים')}!` : 'יוהו! איזו נסיעה!'); if (m) pay(m); rm.happy = 2; again(coaster, 'עוד סיבוב'); return false; }
  }, (x, y, k) => { if (k === 'pointerdown') { up = 1; if (run) tone(500, .3, 'sine', .08, 0, 900); } });
}
function balloons() {
  const CB = [['אדומים', '#ff5f6d'], ['כחולים', '#4f9fe8'], ['צהובים', '#ffcb3c'], ['ירוקים', '#6cc65a'], ['סגולים', '#b78be0']], tg = pick(CB); tale(`לפוצץ רק בלונים ${tg[0]}!`); let run = 0, T = 25, n = 0, sp = 0, bs = [], pp = [];
  put('<canvas class="play"></canvas><div class="row" id="ct"><button class="b" id="st">להתחיל!</button></div>'); $('#st').onclick = () => { run = 1; sfx.good(); $('#ct').innerHTML = `<p class="big">רק ${tg[0]}!</p>`; };
  game(gh(), (c, w, h, dt) => {
    c.fillStyle = '#bfeaf8'; c.fillRect(0, 0, w, h); el(c, w * .25, 50, 60, 16, '#ffffffcc'); el(c, w * .8, 90, 50, 14, '#ffffffcc'); for (let i = 0; i * 50 < w; i++) rr(c, i * 50, h - 20, 50, 20, 0, i % 2 ? '#e8483f' : '#fff8ea');
    if (run) { T -= dt; sp -= dt; if (sp < 0) { sp = R(.3, .55); bs.push({ x: R(.08, .92), y: h + 40, v: R(70, 130), k: Math.random() < .45 ? tg : pick(CB), s: R(0, 6) }); } }
    for (const b of bs) { b.y -= b.v * dt; b.px = b.x * w + Math.sin(rm.t * 2 + b.s) * 9; c.save(); c.translate(b.px, b.y); grp(c, () => { st(c, 'M0 26q-6 12 0 26', '#8a6a5a', 2); puff(c, E(0, 0, 26, 31) + 'M-6 36L0 28L6 36z', b.k[1]); }, 2.4); c.restore(); } bs = bs.filter(b => b.y > -60 && !b.g); for (const p of pp) { p.l -= dt * 3; for (let i = 0; i < 8; i++) el(c, p.x + Math.cos(i * .785) * (1 - p.l) * 50, p.y + Math.sin(i * .785) * (1 - p.l) * 50, 5, 5, p.c); } pp = pp.filter(p => p.l > 0);
    txt(c, `פוצצת: ${n}`, w - 66, 24, 22, INK); txt(c, `${Math.ceil(Math.max(0, T))}`, 32, 24, 26, INK); if (T <= 0) { const m = Math.min(10, Math.ceil(n / 2)); tale(n ? `פוצצת ${cnt(n, 'בלון', 'בלונים')}! קיבלת ${shk(m)}.` : 'הפעם לא הצלחת. ננסה שוב?'); if (m) pay(m); rm.happy = 2; again(balloons, 'עוד משחק'); return false; }
  }, (x, y, k, w, h) => { if (k !== 'pointerdown' || !run) return; const b = bs.filter(b => Math.hypot(b.px - x * w, b.y - y * h) < 42).pop(); if (!b) return; b.g = 1; pp.push({ x: b.px, y: b.y, l: 1, c: b.k[1] }); if (b.k === tg) { n++; sfx.pop(); } else { n = Math.max(0, n - 1); sfx.bad(); } });
}
