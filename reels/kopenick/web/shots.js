const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 3) => shake(t * .35, a, 1, 2);
const LN = []; WORDS.forEach(w => { const m = LN[w.line] || (LN[w.line] = { s: w.s, e: w.e }); m.e = w.e; });
const NL = LN.length;
const S = i => i <= 0 ? 0 : i >= NL ? LN[NL - 1].e + 0.9 : LN[i].s - .08;
const norm = w => w.toLowerCase().replace(/[^a-z0-9%]/g, '');
const wt = (line, word, nth = 0) => { const ws = WORDS.filter(w => w.line === line && norm(w.w).startsWith(word)); return ws.length ? ws[Math.min(nth, ws.length - 1)].s : LN[line].s; };
const cue = (t, at, d = .2) => clamp((t - at) / d);
const camA = (t, lt, o = {}) => { const hh = handheld(t, o.shake == null ? 3 : o.shake); return { x: (o.x || 540) + hh[0], y: (o.y || 960) + hh[1], z: (o.z || 1.02) + (o.dz == null ? .012 : o.dz) * lt, r: o.r || 0 }; };
const SHOTS = [];
const march = (t, i = 0) => ({ L: [.1 + Math.sin(t * 7 + i) * .35, -.15], R: [.1 - Math.sin(t * 7 + i) * .35, -.15] });
// [0] 1906: shoemaker took over a town with a costume
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); rathaus(ctx, t, cam); applyCam(ctx, cam, 1); for (let i = 0; i < 4; i++) soldierK(ctx, { x: 520 + i * 140, y: G + 220, s: 440, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); voigt(ctx, { x: 260, y: G + 220, s: 640, uniform: true, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'squint', mouth: 'smirk' } });
  chapterTag(ctx, t, .05, 'GERMANY, 1906'); label(ctx, 'A SHOEMAKER', 540, 260, 140, t, wt(0, 'shoemaker') - .2, '#ffffff', wt(0, 'costume') - .2); label(ctx, '+ A COSTUME', 540, 260, 140, t, wt(0, 'costume') - .2, '#ffd23a');
} });
// [1] Wilhelm Voigt, 57, poor, prison
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const pr = t > wt(1, 'prison') - .3; berlin(ctx, t, cam); applyCam(ctx, cam, 1); voigt(ctx, { x: 540, y: G + 220, s: 720, arms: { L: [.5, -.4], R: [.5, -.4] }, face: { eyes: 'half', mouth: 'flat' } }); if (pr) { for (let x = 220; x <= 860; x += 90) line(ctx, x, 420, x, 1260, 16, '#3a3a42'); line(ctx, 180, 420, 900, 420, 18, '#3a3a42'); }
  label(ctx, 'WILHELM VOIGT', 540, 260, 124, t, wt(1, 'wilhelm') - .2, '#ffffff', wt(1, '57') - .1); label(ctx, 'AGE 57, POOR', 540, 260, 130, t, wt(1, '57') - .1, '#ffd23a', wt(1, 'prison') - .3); label(ctx, 'YEARS IN PRISON', 540, 260, 116, t, wt(1, 'prison') - .3, '#9a9aa8');
} });
// [2] needed a passport; government said no
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); office(ctx, t, cam); applyCam(ctx, cam, 1); passportDoc(ctx, 760, 760, 300, cue(t, wt(2, 'no') - .2, .25)); voigt(ctx, { x: 300, y: G + 220, s: 680, arms: { L: [.3, -.1], R: [1.5, .2] }, face: { eyes: t > wt(2, 'no') ? 'wide' : 'normal', mouth: t > wt(2, 'no') ? 'o' : 'smile', look: [1, 0] } });
  label(ctx, 'A PASSPORT', 540, 260, 150, t, wt(2, 'passport') - .2, '#ffffff', wt(2, 'no') - .2); label(ctx, 'NO.', 540, 260, 170, t, wt(2, 'no') - .2, '#e0392f');
} });
// [3] second-hand shops: captain's uniform
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); shop(ctx, t, cam); applyCam(ctx, cam, 1); const k = t > wt(3, 'captains') - .2; voigt(ctx, { x: 360, y: G + 220, s: 700, uniform: k, arms: k ? { L: [.3, -.1], R: [2.4, .3] } : { L: [.3, -.1], R: [1.6, -.3] }, face: { eyes: k ? 'happy' : 'squint', mouth: k ? 'grin' : 'flat', look: [1, 0] } }); if (k) burst(ctx, 360, 600, 80 * (1 - cue(t, wt(3, 'captains'), .5)), 10, '#ffd23a', 3);
  label(ctx, 'SECOND HAND', 540, 260, 140, t, wt(3, 'second') - .2, '#ffffff', wt(3, 'captains') - .2); label(ctx, "CAPTAIN'S UNIFORM", 540, 260, 100, t, wt(3, 'captains') - .2, '#ffd23a');
} });
// [4] people obeyed a uniform without question
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); berlin(ctx, t, cam); applyCam(ctx, cam, 1); voigt(ctx, { x: 540, y: G + 220, s: 700, uniform: true, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); for (let i = 0; i < 4; i++) { const x = [120, 280, 800, 960][i], o = { x, y: G + 240, s: 440, flip: x > 540 ? -1 : 1, cols: [['#6a5a8a', '#6a5a8a'], ['#5a6a4a', '#5a6a4a'], ['#8a5a4a', '#8a5a4a'], ['#4a5a7a', '#4a5a7a']][i], hat: 'none', belt: false, lean: x > 540 ? .2 : -.2, arms: { L: [.3, -.1], R: [2.4, -.3] }, face: { eyes: 'closed', mouth: 'flat' } }; drawStick(ctx, o); bowler(ctx, o); }
  label(ctx, 'OBEY THE UNIFORM', 540, 260, 108, t, wt(4, 'obeyed') - .2, '#ffd23a');
} });
// [5] ordered real soldiers to follow him
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); berlin(ctx, t, cam); applyCam(ctx, cam, 1); const o = t > wt(5, 'ordered') - .2; voigt(ctx, { x: 260, y: G + 220, s: 660, uniform: true, arms: o ? { L: [.3, -.1], R: [1.7, -.2] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'squint', mouth: o ? 'teeth' : 'flat', look: [1, 0] } });
  for (let i = 0; i < 4; i++) soldierK(ctx, { x: 560 + i * 130, y: G + 220, s: 460, flip: -1, arms: o ? { L: [.3, -.1], R: [2.4, -1.0] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: o ? 'wide' : 'normal', mouth: 'flat', look: [-1, 0] } });
  if (o) { rrect(ctx, 140, 500, 360, 120, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, 'FOLLOW ME!', 320, 562, 50, '#2a2a3a', INK, 0); }
  label(ctx, 'REAL SOLDIERS', 540, 260, 130, t, wt(5, 'real') - .2, '#9ad8ff', wt(5, 'ordered') - .2); label(ctx, 'FOLLOW ME', 540, 260, 150, t, wt(5, 'ordered') - .2, '#ffd23a');
} });
// [6] they did; train to Köpenick; marched into town hall
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(6, 'marched') - .15 ? 0 : 1;
  if (ph === 0) { berlin(ctx, t, cam); applyCam(ctx, cam, 1); trainK(ctx, lerp(540, -400, clamp((t - wt(6, 'train')) / 2)), 1060, 900, t); label(ctx, 'THEY OBEYED', 540, 260, 140, t, wt(6, 'they') - .2, '#ffffff', wt(6, 'train') - .2); label(ctx, 'TO KÖPENICK', 540, 260, 140, t, wt(6, 'train') - .2, '#ffd23a'); }
  else { rathaus(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - wt(6, 'marched')) / 1.6); for (let i = 0; i < 4; i++) soldierK(ctx, { x: lerp(-100 - i * 120, 360 - i * 120, k) + 300, y: G + 220, s: 440, legs: march(t, i), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); voigt(ctx, { x: lerp(100, 700, k), y: G + 220, s: 600, uniform: true, legs: march(t), arms: { L: [.3, -.1], R: [1.6, -.4] }, face: { eyes: 'squint', mouth: 'smirk' } }); label(ctx, 'TOWN HALL', 540, 260, 150, t, wt(6, 'town', 1) - .3, '#ffffff'); }
} });
// [7] arrested the mayor; took ~4,000 marks; wrote a receipt
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); office(ctx, t, cam); applyCam(ctx, cam, 1); const st = [wt(7, 'arrested'), wt(7, 'took'), wt(7, 'wrote')]; const i = Math.max(0, st.filter(x => t > x - .15).length - 1);
  if (i === 0) { mayor(ctx, { x: 640, y: G + 220, s: 640, flip: -1, arms: { L: [2.8, -1.2], R: [2.8, -1.2] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 0] } }); soldierK(ctx, { x: 880, y: G + 220, s: 600, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); voigt(ctx, { x: 300, y: G + 220, s: 660, uniform: true, arms: { L: [.3, -.1], R: [1.8, -.2] }, face: { eyes: 'squint', mouth: 'teeth', look: [1, 0] } }); label(ctx, 'MAYOR ARRESTED', 540, 260, 116, t, st[0] - .15, '#e0392f'); }
  else { cashBox(ctx, 700, G - 80, 320); rrect(ctx, 500, G - 80, 420, 30, 6); fillStroke(ctx, '#6a4a2a', 6); voigt(ctx, { x: 300, y: G + 220, s: 660, uniform: true, arms: { L: [.3, -.1], R: [1.6, .3] }, face: { eyes: 'happy', mouth: 'grin', look: [1, 0] } }); if (i === 2) receipt(ctx, 740, 620, 280, backOut(cue(t, st[2] - .15, .4))); label(ctx, '4,000 MARKS', 540, 260, 140, t, st[1] - .15, '#4ad06a', st[2] - .15); label(ctx, '+ A RECEIPT', 540, 260, 140, t, st[2] - .15, '#ffffff'); }
} });
// [8] one problem: town hall did not issue passports
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05 + lt * .03, dz: 0 }); office(ctx, t, cam); applyCam(ctx, cam, 1); const k = t > wt(8, 'passports') - .2; voigt(ctx, { x: 540, y: G + 220, s: 760, uniform: true, arms: k ? { L: [2.6, -.4], R: [2.6, -.4] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: k ? 'wide' : 'normal', mouth: k ? 'o' : 'flat' } }); if (k) { passportDoc(ctx, 850, 700, 180, 0); line(ctx, 740, 560, 960, 840, 18, '#e0392f'); line(ctx, 960, 560, 740, 840, 18, '#e0392f'); }
  label(ctx, 'ONE PROBLEM', 540, 260, 140, t, wt(8, 'one') - .2, '#ffffff', wt(8, 'passports') - .2); label(ctx, 'NO PASSPORTS HERE', 540, 260, 100, t, wt(8, 'passports') - .2, '#e0392f');
} });
// [9] sent mayor to Berlin, changed clothes, vanished
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); rathaus(ctx, t, cam); applyCam(ctx, cam, 1); const ch = t > wt(9, 'changed') - .1, gone = cue(t, wt(9, 'disappeared'), .8);
  if (!ch) { mayor(ctx, { x: lerp(500, 1200, clamp((t - wt(9, 'sent')) / 2)), y: G + 220, s: 520, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'frown' } }); soldierK(ctx, { x: lerp(680, 1380, clamp((t - wt(9, 'sent')) / 2)), y: G + 220, s: 520, legs: march(t), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); label(ctx, 'MAYOR TO BERLIN', 540, 260, 110, t, wt(9, 'sent') - .2, '#ffffff'); }
  else { ctx.save(); ctx.globalAlpha = 1 - gone; voigt(ctx, { x: 540, y: G + 220, s: 660, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'smirk' } }); ctx.restore(); if (gone > 0) for (let i = 0; i < 4; i++) puff(ctx, 460 + i * 60, G - 120 - i * 40, 80, t, '#e8e4d8', i, gone * (1 - gone) * 3); label(ctx, 'CHANGED CLOTHES', 540, 260, 110, t, wt(9, 'changed') - .1, '#ffd23a', wt(9, 'disappeared') - .1); label(ctx, 'VANISHED', 540, 260, 160, t, wt(9, 'disappeared') - .1, '#ffffff'); }
} });
// [10] caught 10 days later; Germany and the Kaiser laughing
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(10, 'but') - .1 ? 0 : 1;
  if (ph === 0) { berlin(ctx, t, cam); applyCam(ctx, cam, 1); voigt(ctx, { x: 400, y: G + 220, s: 640, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'half', mouth: 'flat' } }); const p = { x: 720, y: G + 220, s: 640, flip: -1, cols: ['#2a3a5a', '#2a3a5a'], hat: 'none', belt: true, arms: { L: [.3, -.1], R: [1.6, .1] }, face: { eyes: 'squint', mouth: 'smirk', look: [-1, 0] } }; drawStick(ctx, p); pickel(ctx, p, '#1a2a4a'); label(ctx, 'CAUGHT: 10 DAYS', 540, 260, 110, t, wt(10, 'caught') - .2, '#ffffff'); }
  else { bgFlat(ctx, '#d8c898', '#a8946a'); applyCam(ctx, cam, 1); const kz = t > wt(10, 'kaiser') - .3; if (kz) { kaiser(ctx, { x: 540, y: G + 220, s: 760, lean: Math.sin(t * 10) * .05, arms: { L: [1.8, .9], R: [1.8, .9] }, face: { eyes: 'happy', mouth: 'grin' } }); laughFX(ctx, 540, 520, t, 1.3); } else { for (let i = 0; i < 5; i++) { const o = { x: 120 + i * 210, y: G + 220, s: 440, cols: [['#6a5a8a', '#6a5a8a'], ['#5a6a4a', '#5a6a4a'], ['#8a5a4a', '#8a5a4a'], ['#4a5a7a', '#4a5a7a'], ['#7a6a4a', '#7a6a4a']][i], hat: 'none', belt: false, lean: Math.sin(t * 10 + i) * .08, arms: { L: [1.8, .9], R: [1.8, .9] }, face: { eyes: 'happy', mouth: 'grin' } }; drawStick(ctx, o); bowler(ctx, o); } laughFX(ctx, 540, 600, t); } label(ctx, 'GERMANY LAUGHED', 540, 260, 110, t, wt(10, 'laughing') - .3, '#ffd23a', wt(10, 'kaiser') - .3); label(ctx, 'EVEN THE KAISER', 540, 260, 110, t, wt(10, 'kaiser') - .3, '#ffffff'); }
} });
// [11] pardoned; famous; sold autographs as the Captain
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); berlin(ctx, t, cam, { top: '#8ac0e8' }); applyCam(ctx, cam, 1); voigt(ctx, { x: 340, y: G + 220, s: 680, uniform: true, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); for (let i = 0; i < 3; i++) postcard(ctx, 760 + (i - 1) * 60, 640 + i * 150, 300, (i - 1) * .12);
  stamp(ctx, 540, 520, 'PARDONED', cue(t, wt(11, 'pardoned') - .1, .25), '#4ad06a', -.1); label(ctx, 'FAMOUS', 540, 260, 160, t, wt(11, 'famous') - .2, '#ffd23a', wt(11, 'autographs') - .2); label(ctx, 'AUTOGRAPHS', 540, 260, 140, t, wt(11, 'autographs') - .2, '#ffffff');
} });
