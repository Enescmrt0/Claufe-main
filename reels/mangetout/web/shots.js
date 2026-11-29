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
const munch = (t, a = 0) => ({ eyes: 'happy', mouth: Math.sin(t * 14) > 0 ? 'o' : 'grin' });
// [0] one man ate an entire airplane
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); hangar(ctx, t, cam); applyCam(ctx, cam, 1); cessna(ctx, 640, 1000, 760, { eaten: clamp(t / 2.2) * .55 }); scraps(ctx, 300, G + 160, 10, 140); lotito(ctx, { x: 260, y: G + 220, s: 640, t, chew: true, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: munch(t) });
  label(ctx, 'HE ATE A PLANE', 540, 260, 124, t, wt(0, 'ate') - .2, '#ffd23a');
} });
// [1] Michel Lotito, born 1950; at 9 ate glass and metal
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(1, 'at') - .1 ? 0 : 1;
  if (ph === 0) { stageBG(ctx, t, cam); applyCam(ctx, cam, 1); lotito(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); chapterTag(ctx, t, S(1) + .05, 'FRANCE, 1950'); label(ctx, 'MICHEL LOTITO', 540, 260, 124, t, wt(1, 'michel') - .2, '#ffffff'); }
  else { bgFlat(ctx, '#e8d8b0', '#c8b088'); applyCam(ctx, cam, 1); const kid = { x: 420, y: G + 220, s: 440, cols: ['#4a8ad8', '#4a8ad8'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: munch(t) }; drawStick(ctx, kid); curlyHair(ctx, kid); ctx.save(); ctx.translate(560, G + 220 - 440 * .72); ctx.rotate(.4); path(ctx, [[-20, -40], [30, -30], [10, 40]]); fillStroke(ctx, 'rgba(200,230,255,.8)', 5); ctx.restore(); scraps(ctx, 760, G + 160, 8, 120, 7); label(ctx, 'AGE 9', 540, 260, 160, t, wt(1, '9') - .2, '#ffffff', wt(1, 'glass') - .1); label(ctx, 'GLASS & METAL', 540, 260, 126, t, wt(1, 'glass') - .1, '#9ad8ff'); }
} });
// [2] rare condition, thick stomach lining
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#d8e8e8', '#a8c0c0'); applyCam(ctx, cam, 1); const d = { x: 260, y: G + 220, s: 620, cols: ['#f6f6f0', '#f6f6f0'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'wide', mouth: 'o', look: [1, 0] } }; drawStick(ctx, d); specs(ctx, d);
  ctx.save(); ctx.translate(720, 820); ctx.beginPath(); ctx.moveTo(-60, -260); ctx.quadraticCurveTo(-40, -120, -150, -40); ctx.quadraticCurveTo(-240, 120, -40, 200); ctx.quadraticCurveTo(160, 240, 170, 60); ctx.quadraticCurveTo(180, -120, 20, -200); ctx.lineTo(20, -260); ctx.closePath(); fillStroke(ctx, '#f0a0a8', 10); ctx.lineWidth = 30 * (t > wt(2, 'thick') - .2 ? 1 : .3); ctx.strokeStyle = '#c86a7a'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); scraps(ctx, 0, 80, 8, 120, 9); ctx.restore();
  label(ctx, 'RARE CONDITION', 540, 260, 116, t, wt(2, 'rare') - .2, '#ffffff', wt(2, 'thick') - .2); label(ctx, 'THICK STOMACH', 540, 260, 124, t, wt(2, 'thick') - .2, '#e86a8a');
} });
// [3] stage show: Monsieur Mangetout
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); stageBG(ctx, t, cam, { crowd: true }); applyCam(ctx, cam, 1); lotito(ctx, { x: 540, y: G + 220, s: 740, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); rrect(ctx, 240, 470, 600, 130, 16); fillStroke(ctx, '#ffd23a', 7); text(ctx, 'MONSIEUR', 540, 510, 46, '#a81a2a', INK, 0); text(ctx, 'MANGETOUT', 540, 566, 58, '#a81a2a', INK, 0);
  label(ctx, 'A STAGE SHOW', 540, 260, 130, t, wt(3, 'stage') - .2, '#ffffff', wt(3, 'mister') - .2); label(ctx, '"MR. EATS EVERYTHING"', 540, 260, 86, t, wt(3, 'mister') - .2, '#ffd23a');
} });
// [4] cut into tiny pieces; mineral oil, water
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); stageBG(ctx, t, cam); applyCam(ctx, cam, 1); rrect(ctx, 520, G - 60, 460, 30, 6); fillStroke(ctx, '#8a5a32', 6); line(ctx, 560, G - 30, 560, G + 200, 12, '#6a4a2a'); line(ctx, 940, G - 30, 940, G + 200, 12, '#6a4a2a'); scraps(ctx, 650, G - 70, 14, 120, 11); oilBottle(ctx, 820, G - 60, 220); glassW2(ctx, 920, G - 60, 140);
  const sw = t > wt(4, 'swallow') - .2; lotito(ctx, { x: 300, y: G + 220, s: 680, t, chew: sw, arms: sw ? { L: [.3, -.1], R: [1.9, -.9] } : { L: [.3, -.1], R: [1.5, .2] }, face: sw ? munch(t) : { eyes: 'squint', mouth: 'flat', look: [1, 0] } });
  label(ctx, 'TINY PIECES', 540, 260, 140, t, wt(4, 'tiny') - .2, '#ffffff', wt(4, 'mineral') - .2); label(ctx, 'OIL + WATER', 540, 260, 140, t, wt(4, 'mineral') - .2, '#ffd23a');
} });
// [5] up to 1 kg a day
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#3a3a4a', '#1a1a24'); applyCam(ctx, cam, 1); ctx.save(); ctx.translate(540, 900); path(ctx, [[-180, 200], [180, 200], [120, -140], [-120, -140]]); fillStroke(ctx, '#5a5a62', 9); circle(ctx, 0, -180, 50); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); text(ctx, '1 KG', 0, 60, 110, '#ffffff', INK, 0); ctx.restore();
  label(ctx, 'EVERY DAY', 540, 260, 160, t, wt(5, 'every') - .2, '#ffd23a');
} });
// [6] 18 bicycles, 15 carts, 7 TVs
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); stageBG(ctx, t, cam); applyCam(ctx, cam, 1); const st = [wt(6, '18'), wt(6, '15'), wt(6, '7')]; const i = Math.max(0, st.filter(x => t > x - .15).length - 1);
  if (i === 0) for (let k = 0; k < 6; k++) bicycle(ctx, 240 + (k % 3) * 300, 820 + Math.floor(k / 3) * 300, 240, k * .2); else if (i === 1) for (let k = 0; k < 6; k++) cart(ctx, 220 + (k % 3) * 320, 900 + Math.floor(k / 3) * 300, 260, 0); else for (let k = 0; k < 6; k++) tv(ctx, 240 + (k % 3) * 300, 920 + Math.floor(k / 3) * 300, 220, (k - 2) * .05);
  lotito(ctx, { x: 540, y: G + 260, s: 420, t, chew: true, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: munch(t) });
  label(ctx, '18 BICYCLES', 540, 260, 140, t, st[0] - .15, '#4ad06a', st[1] - .15); label(ctx, '15 SHOPPING CARTS', 540, 260, 100, t, st[1] - .15, '#ffffff', st[2] - .15); label(ctx, '7 TVs', 540, 260, 160, t, st[2] - .15, '#9ad8ff');
} });
// [7] even a coffin, handles and all
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#3a2a3a', '#1a101a'); applyCam(ctx, cam, 1); coffin(ctx, 720, 860, 620, .15); lotito(ctx, { x: 300, y: G + 220, s: 680, t, chew: true, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: munch(t) });
  label(ctx, 'A COFFIN', 540, 260, 160, t, wt(7, 'coffin') - .2, '#ffffff', wt(7, 'handles') - .2); label(ctx, 'HANDLES TOO', 540, 260, 140, t, wt(7, 'handles') - .2, '#ffd23a');
} });
// [8] 1978: biggest meal, a Cessna
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); hangar(ctx, t, cam); applyCam(ctx, cam, 1); cessna(ctx, 600, 1000, 900, {}); lotito(ctx, { x: 200, y: G + 220, s: 560, arms: { L: [.3, -.1], R: [1.0, .6] }, face: { eyes: 'happy', mouth: 'grin', look: [1, 0] } }); ctx.save(); line(ctx, 140, 830, 120, 760, 6, '#c8ccd4'); line(ctx, 260, 830, 290, 760, 6, '#c8ccd4'); ctx.restore();
  chapterTag(ctx, t, S(8) + .05, '1978'); label(ctx, 'BIGGEST MEAL', 540, 260, 130, t, wt(8, 'biggest') - .2, '#ffffff', wt(8, 'cessna') - .2); label(ctx, 'A CESSNA 150', 540, 260, 130, t, wt(8, 'cessna') - .2, '#ffd23a');
} });
// [9] piece by piece, two years
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); hangar(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - S(9)) / (S(10) - S(9) - .3)); cessna(ctx, 640, 1000, 760, { eaten: k }); scraps(ctx, 640, G + 160, 18, 260, 5); lotito(ctx, { x: 240, y: G + 220, s: 620, t, chew: true, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: munch(t) });
  const months = Math.round(k * 24); text(ctx, `MONTH ${months}`, 760, 560, 64, '#ffffff', INK, 10); label(ctx, 'PIECE BY PIECE', 540, 260, 120, t, wt(9, 'piece') - .2, '#ffffff', wt(9, '2') - .2); label(ctx, '2 YEARS', 540, 260, 160, t, wt(9, '2') - .2, '#ffd23a');
} });
// [10] bananas and eggs made him sick
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#e8f0c8', '#c8d898'); applyCam(ctx, cam, 1); banana(ctx, 680, 820, 220); egg(ctx, 880, 860, 160); lotito(ctx, { x: 320, y: G + 220, s: 700, lean: -.1, cols: ['#c8322c', '#c8322c'], arms: { L: [2.6, -.4], R: [2.6, -.4] }, face: { eyes: 'squint', mouth: 'frown', look: [1, 0] } }); ctx.save(); ctx.globalAlpha = .55; circle(ctx, 320, G + 220 - 700 * .765, 125); ctx.fillStyle = '#8ad06a'; ctx.fill(); ctx.restore();
  label(ctx, 'BANANAS? EGGS?', 540, 260, 120, t, wt(10, 'bananas') - .3, '#ffd23a', wt(10, 'sick') - .2); label(ctx, 'TOO SOFT. SICK.', 540, 260, 120, t, wt(10, 'sick') - .2, '#4ad06a');
} });
// [11] 9 tonnes; ate the Guinness plaque too
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const ph = t < wt(11, 'guinness') - .15 ? 0 : 1; stageBG(ctx, t, cam, { crowd: ph === 0 }); applyCam(ctx, cam, 1);
  if (ph === 0) { scraps(ctx, 540, G + 120, 60, 420, 13); text(ctx, '≈ 9 TONNES', 540, 700, 110, '#ffd23a', INK, 12); lotito(ctx, { x: 540, y: G + 220, s: 520, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); label(ctx, 'IN TOTAL', 540, 260, 160, t, wt(11, 'total') - .2, '#ffffff'); }
  else { const b = cue(t, wt(11, 'ate', 1) - .2, .8); plaque(ctx, 720, 760, 420, b); lotito(ctx, { x: 300, y: G + 220, s: 680, t, chew: b > 0, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: b > 0 ? munch(t) : { eyes: 'happy', mouth: 'grin' } }); label(ctx, 'GUINNESS PLAQUE', 540, 260, 112, t, wt(11, 'guinness') - .1, '#ffd23a', wt(11, 'ate', 1) - .2); label(ctx, 'ATE IT TOO', 540, 260, 150, t, wt(11, 'ate', 1) - .2, '#ffffff'); }
} });
