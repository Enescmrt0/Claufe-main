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
// [0] 1876: it rained meat in Kentucky
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); meatRain(ctx, t, 26, 600, 60); crouch(ctx, { x: 340, y: G + 220, s: 640, arms: { L: [2.8, -1.2], R: [2.8, -1.2] }, face: { eyes: 'wide', mouth: 'o', look: [0, -1] } });
  chapterTag(ctx, t, .05, 'KENTUCKY, 1876'); label(ctx, 'IT RAINED MEAT', 540, 260, 120, t, wt(0, 'rained') - .2, '#ffffff');
} });
// [1] Mrs Crouch making soap on a sunny day
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); kettle(ctx, 640, G + 140, 300, t); crouch(ctx, { x: 360, y: G + 220, s: 640, arms: { L: [.3, -.1], R: { ik: [.45, -.35] } }, face: { eyes: 'happy', mouth: 'smile', look: [1, 0] } }); line(ctx, 470, 860, 640, 1060, 12, '#8a6a42');
  label(ctx, 'MRS. CROUCH', 540, 260, 140, t, wt(1, 'mrs') - .2, '#ffffff', wt(1, 'making') - .1); label(ctx, 'MAKING SOAP', 540, 260, 140, t, wt(1, 'making') - .1, '#ffd23a', wt(1, 'clear') - .1); label(ctx, 'CLEAR & SUNNY', 540, 260, 124, t, wt(1, 'clear') - .1, '#9ad8ff');
} });
// [2] suddenly meat falls
SHOTS.push({ start: S(2), end: S(3), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .04 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); const k = cue(t, wt(2, 'pieces') - .2, .5); kettle(ctx, 640, G + 140, 300, t); if (k > 0) meatRain(ctx, t, Math.floor(22 * k), 500, 56);
  crouch(ctx, { x: 360, y: G + 220, s: 640, arms: k > 0 ? { L: [2.8, -1.2], R: [2.8, -1.2] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: k > 0 ? 'wide' : 'normal', mouth: k > 0 ? 'o' : 'smile', look: [0, -1] } }); if (k > 0) qmark(ctx, 480, 560, 100);
  label(ctx, 'SUDDENLY...', 540, 260, 140, t, wt(2, 'suddenly') - .2, '#ffffff', wt(2, 'meat') - .2); label(ctx, 'MEAT!', 540, 260, 170, t, wt(2, 'meat') - .2, '#e0566a');
} });
// [3] big flakes, 3-4 inches, landing around her
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(3, 'landing') - .15 ? 0 : 1;
  if (ph === 0) { bgFlat(ctx, '#9ad8ff', '#e8f6ff'); applyCam(ctx, cam, 1); meatFlake(ctx, 540, 820, 420, Math.sin(t) * .1); ctx.save(); line(ctx, 330, 1100, 750, 1100, 8, '#ffffff'); for (const x of [330, 750]) line(ctx, x, 1070, x, 1130, 8, '#ffffff'); ctx.restore(); text(ctx, '3-4 INCHES', 540, 1170, 64, '#ffd23a', INK, 10); label(ctx, 'BIG FLAKES', 540, 260, 150, t, wt(3, 'big') - .2, '#ffffff'); }
  else { farm(ctx, t, cam, { house: false }); applyCam(ctx, cam, 1); groundMeat(ctx, 24, 1000, 1500, 50, clamp((t - wt(3, 'landing')) / 1.0)); meatRain(ctx, t, 18, 600, 50); crouch(ctx, { x: 540, y: G + 220, s: 640, arms: { L: [2.8, -1.4], R: [2.8, -1.4] }, face: { eyes: 'wide', mouth: 'o' }, sweat: true }); label(ctx, 'ALL AROUND HER', 540, 260, 120, t, wt(3, 'landing') - .1, '#e0566a'); }
} });
// [4] several minutes; a strip ~100 yards long
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.0, dz: .02, y: 900 }); farm(ctx, t, cam, { fence: false }); applyCam(ctx, cam, 1); groundMeat(ctx, 40, 1000, 1400, 36, 1); meatRain(ctx, t, 14, 500, 40);
  const mins = Math.min(5, 1 + Math.floor((t - wt(4, 'several')) * 2)); if (t > wt(4, 'several') - .2) text(ctx, `${mins} MIN`, 860, 500, 70, '#ffffff', INK, 10);
  tape(ctx, 120, 960, 1480, clamp((t - wt(4, 'strip')) / 1.2), '~100 YARDS'); label(ctx, 'SEVERAL MINUTES', 540, 260, 110, t, wt(4, 'several') - .2, '#ffffff', wt(4, 'strip') - .2); label(ctx, '100 YARDS', 540, 260, 150, t, wt(4, '100') - .3, '#ffd23a');
} });
// [5] not a single cloud: meat out of the blue
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.0 + lt * .04, dz: 0, y: 700 }); applyCam(ctx, cam, .08); drawSky(ctx, '#3a96e8', '#bfe4fa', -600, 1500); applyCam(ctx, cam, .12); drawSun(ctx, 820, 300, 80, t, 1); applyCam(ctx, cam, 1); meatRain(ctx, t, 20, 400, 60);
  if (t < wt(5, 'just') - .1) { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = .7; drawCloud(ctx, 200 + i * 300, 560, 80, i); ctx.restore(); line(ctx, 130 + i * 300, 500, 270 + i * 300, 620, 14, '#e0392f'); line(ctx, 270 + i * 300, 500, 130 + i * 300, 620, 14, '#e0392f'); } label(ctx, 'NO CLOUDS', 540, 260, 150, t, wt(5, 'single') - .3, '#ffffff'); }
  else label(ctx, 'OUT OF THE BLUE', 540, 260, 114, t, wt(5, 'just') - .1, '#e0566a');
} });
// [6] two local men tasted it
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); farm(ctx, t, cam, { house: false }); applyCam(ctx, cam, 1); groundMeat(ctx, 14, 1050, 1450, 44, 1); const ch = t > wt(6, 'taste') - .1;
  for (let i = 0; i < 2; i++) { const x = 340 + i * 400; farmer(ctx, { x, y: G + 220, s: 620, flip: i ? -1 : 1, arms: { L: [.3, -.1], R: ch ? [1.9, -.9] : [1.4, .2] }, face: ch ? { eyes: 'closed', mouth: 'o' } : { eyes: 'squint', mouth: 'smirk', look: [i ? -1 : 1, 0] } }, i); meatFlake(ctx, x + (i ? -1 : 1) * (ch ? 60 : 150), ch ? G + 220 - 620 * .74 : G + 220 - 620 * .55, 60, 0); }
  label(ctx, 'OF COURSE...', 540, 260, 140, t, wt(6, 'of') - .2, '#ffffff', wt(6, 'taste') - .1); label(ctx, 'THEY TASTED IT', 540, 260, 120, t, wt(6, 'taste') - .1, '#ffd23a');
} });
// [7] mutton vs venison
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#f0e0b8', '#d8c090'); applyCam(ctx, cam, 1); const a = t > wt(7, 'mutton') - .2, b = t > wt(7, 'venison') - .2;
  farmer(ctx, { x: 260, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin', look: [1, 0] } }, 0); farmer(ctx, { x: 820, y: G + 220, s: 600, flip: -1, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'squint', mouth: 'smirk', look: [-1, 0] } }, 1);
  if (a) { rrect(ctx, 80, 440, 400, 280, 30); fillStroke(ctx, '#ffffff', 6); sheepIcon(ctx, 280, 560, 260); text(ctx, 'MUTTON', 280, 680, 46, '#3a3a3a', INK, 0); } if (b) { rrect(ctx, 600, 440, 400, 280, 30); fillStroke(ctx, '#ffffff', 6); deerIcon(ctx, 760, 600, 260); text(ctx, 'VENISON', 800, 680, 46, '#3a3a3a', INK, 0); }
  label(ctx, 'MUTTON?', 540, 260, 150, t, wt(7, 'mutton') - .2, '#ffffff', wt(7, 'venison') - .2); label(ctx, 'VENISON?', 540, 260, 150, t, wt(7, 'venison') - .2, '#ffd23a');
} });
// [8] newspapers: Kentucky Meat Shower
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#d8c8a8', '#a8946a'); applyCam(ctx, cam, 1); paperUS(ctx, 540, 860, 820, 620, backOut(cue(t, wt(8, 'newspapers') - .2, .5))); label(ctx, 'THE KENTUCKY', 540, 260, 130, t, wt(8, 'kentucky') - .3, '#ffffff', wt(8, 'shower') - .2); label(ctx, 'MEAT SHOWER', 540, 260, 140, t, wt(8, 'shower') - .2, '#e0566a');
} });
// [9] scientists: lung tissue, muscle, cartilage
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); lab(ctx, t, cam); applyCam(ctx, cam, 1); microscope(ctx, 700, G - 120, 380); rrect(ctx, 520, G - 120, 460, 40, 6); fillStroke(ctx, '#8a6a42', 6); scientistM(ctx, { x: 340, y: G + 220, s: 680, arms: { L: [.3, -.1], R: { ik: [.45, -.42] } }, face: { eyes: 'squint', mouth: 'flat', look: [1, 0] } });
  const items = [['LUNG', wt(9, 'lung')], ['MUSCLE', wt(9, 'muscle')], ['CARTILAGE', wt(9, 'cartilage')]]; items.forEach(([s, at], i) => { if (t > at - .2) { rrect(ctx, 600, 420 + i * 120, 400, 90, 14); fillStroke(ctx, '#ffffff', 6); text(ctx, '✓ ' + s, 800, 466 + i * 120, 50, '#3a3a3a', INK, 0); } });
  label(ctx, 'SCIENTISTS', 540, 260, 150, t, wt(9, 'scientists') - .2, '#ffffff');
} });
// [10] vultures overhead threw up all at once
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); const sick = cue(t, wt(10, 'threw') - .2, .3);
  for (let i = 0; i < 7; i++) { const r = rng(i + 2); vulture(ctx, ((r() * 1300 + t * 80) % 1300) - 100, 360 + r() * 300, 170, t + i, 1, sick); }
  if (t < wt(10, 'a', 0) - .1) qmark(ctx, 540, 820, 160, '#ffd23a'); if (sick > 0) meatRain(ctx, t, 16, 500, 44);
  label(ctx, 'EXPLANATION?', 540, 260, 130, t, wt(10, 'most') - .2, '#ffffff', wt(10, 'vultures') - .2); label(ctx, 'VULTURES', 540, 260, 150, t, wt(10, 'vultures') - .2, '#ffd23a', wt(10, 'threw') - .2); label(ctx, 'THREW UP', 540, 260, 150, t, wt(10, 'threw') - .2, '#e0566a');
} });
// [11] scared vultures vomit to get lighter and fly away faster
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); applyCam(ctx, cam, .08); drawSky(ctx, '#5aaeee', '#e8f4f8', -400, 1900); applyCam(ctx, cam, 1); const k = cue(t, wt(11, 'vomit') - .2, .3), fly = clamp((t - wt(11, 'fly')) / 1.0);
  vulture(ctx, 540 + fly * 300, 860 - fly * 500, 520, t * (1 + fly * 2), 1, k * (1 - fly)); if (t < wt(11, 'vomit')) { text(ctx, '!', 700, 600, 140, '#e0392f', INK, 10); }
  if (k > 0) { for (let i = 0; i < 4; i++) meatFlake(ctx, 640 + i * 30, 1000 + ((t - wt(11, 'vomit')) * 600 + i * 120) % 700, 50, i); }
  label(ctx, 'SCARED', 540, 260, 150, t, wt(11, 'scared') - .3, '#ffffff', wt(11, 'lighter') - .2); label(ctx, 'LIGHTER = FASTER', 540, 260, 110, t, wt(11, 'lighter') - .2, '#4ad06a');
} });
