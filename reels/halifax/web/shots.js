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
const crowdHfx = (ctx, t, n, y, s, look = [0, 0], scared = 0) => { for (let i = 0; i < n; i++) { const o = { x: 80 + i * (920 / Math.max(1, n - 1)), y: y + (i % 2) * 30, s, cols: [['#5a4a3a', '#5a4a3a'], ['#3a4a5a', '#3a4a5a'], ['#6a3a3a', '#6a3a3a'], ['#4a5a3a', '#4a5a3a']][i % 4], hat: 'none', belt: false, arms: scared ? { L: [2.8, -1.2], R: [2.8, -1.2] } : { L: [.3, -.1], R: i % 2 ? [2.6, -.3] : [.3, -.1] }, face: { eyes: scared ? 'wide' : 'normal', mouth: 'o', look } }; drawStick(ctx, o); i % 2 ? flatCap(ctx, o, '#3a3a3a') : bowler(ctx, o); } };
// [0] 1917: one man's last message saved hundreds
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); stationHfx(ctx, t, cam, { glow: true, fire: true }); applyCam(ctx, cam, 1); rrect(ctx, 240, G - 80, 600, 40, 6); fillStroke(ctx, '#6a4a2a', 6); tKey(ctx, 640, G - 80, 260, Math.sin(t * 12) > 0 ? 1 : 0); coleman(ctx, { x: 360, y: G + 220, s: 640, arms: { L: [.3, -.1], R: { ik: [.45, -.25] } }, face: { eyes: 'squint', mouth: 'flat', look: [1, 0] } });
  chapterTag(ctx, t, .05, 'HALIFAX, 1917'); label(ctx, 'HIS LAST MESSAGE', 540, 260, 110, t, wt(0, 'last') - .2, '#ffffff', wt(0, 'saved') - .1); label(ctx, 'SAVED HUNDREDS', 540, 260, 116, t, wt(0, 'saved') - .1, '#4ad06a');
} });
// [1] winter morning, Halifax; two ships collided
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const c = wt(1, 'collided'); const cam = camA(t, lt, { z: 1.02, dz: .03, shake: t > c && t < c + .5 ? 10 : 2 }); harbour(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - S(1)) / Math.max(.5, c - S(1))); cargoShip(ctx, lerp(-100, 420, k), 980, 520, t, { name: 'MONT-BLANC', funnel: '#2a2a2a' }); cargoShip(ctx, lerp(1180, 680, k), 1000, 520, t, { flip: true, name: '', hull: '#3a3a52' }); if (t > c && t < c + .5) burst(ctx, 560, 940, 80, 8, '#ffd23a', 3);
  label(ctx, 'HALIFAX, CANADA', 540, 260, 116, t, wt(1, 'halifax') - .2, '#ffffff', wt(1, 'collided') - .2); label(ctx, 'COLLISION', 540, 260, 160, t, wt(1, 'collided') - .2, '#e0392f');
} });
// [2] Mont-Blanc packed with explosives
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#3a3a42', '#1a1a22'); applyCam(ctx, cam, 1); rrect(ctx, 140, 560, 800, 600, 14); fillStroke(ctx, '#5a4a3a', 8); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const x = 180 + c * 150, y = 600 + r * 135; rrect(ctx, x, y, 130, 115, 6); fillStroke(ctx, (r + c) % 2 ? '#8a6a3a' : '#7a7a4a', 5); text(ctx, (r + c) % 3 ? 'TNT' : '⚠', x + 65, y + 60, 40, '#ffd23a', INK, 0); }
  label(ctx, 'THE MONT-BLANC', 540, 260, 124, t, wt(2, 'mont') - .2, '#ffffff', wt(2, 'explosives') - .2); label(ctx, 'FULL OF EXPLOSIVES', 540, 260, 100, t, wt(2, 'explosives') - .2, '#e0392f');
} });
// [3] fire; crew abandoned ship; drifting to docks
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); harbour(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - wt(3, 'drifted')) / 1.6); cargoShip(ctx, lerp(500, 760, k), 990, 560, t, { name: 'MONT-BLANC', fire: 1 }); if (t > wt(3, 'abandoned') - .2) { const q = clamp((t - wt(3, 'abandoned')) / 2); ctx.save(); ctx.translate(lerp(380, 60, q), 1080); rrect(ctx, -90, -24, 180, 40, 12); fillStroke(ctx, '#e8dcc0', 5); for (let i = 0; i < 4; i++) { circle(ctx, -60 + i * 40, -40, 14); fillStroke(ctx, '#f6f1e8', 3); } ctx.restore(); }
  label(ctx, 'ON FIRE', 540, 260, 160, t, wt(3, 'caught') - .2, '#ff6a2a', wt(3, 'abandoned') - .2); label(ctx, 'CREW ABANDONS SHIP', 540, 260, 96, t, wt(3, 'abandoned') - .2, '#ffffff', wt(3, 'drifted') - .1); label(ctx, 'DRIFTING TO THE DOCKS', 540, 260, 88, t, wt(3, 'drifted') - .1, '#ffd23a');
} });
// [4] crowds gathered to watch; nobody knew
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); harbour(ctx, t, cam); applyCam(ctx, cam, 1); cargoShip(ctx, 600, 960, 520, t, { fire: 1 }); crowdHfx(ctx, t, 7, G + 250, 400, [0, -1]);
  label(ctx, 'CROWDS WATCHED', 540, 260, 116, t, wt(4, 'crowds') - .2, '#ffffff', wt(4, 'nobody') - .1); label(ctx, 'NOBODY KNEW', 540, 260, 140, t, wt(4, 'nobody') - .1, '#e0392f');
} });
// [5] Vince Coleman at the railway station; a sailor warned him
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); stationHfx(ctx, t, cam, { fire: true }); applyCam(ctx, cam, 1); const warn = t > wt(5, 'sailor') - .2; coleman(ctx, { x: 340, y: G + 220, s: 660, arms: { L: [.3, -.1], R: [.3, -.1] }, face: warn ? { eyes: 'wide', mouth: 'o', look: [1, 0] } : { eyes: 'normal', mouth: 'flat' } });
  if (warn) { const sl = { x: 780, y: G + 220, s: 620, flip: -1, cols: ['#2a3a5a', '#2a3a5a'], hat: 'none', belt: false, arms: { L: [2.6, .2], R: [1.8, -.2] }, face: { eyes: 'wide', mouth: 'teeth', look: [-1, 0] } }; drawStick(ctx, sl); drawSailorHat(ctx, sl); rrect(ctx, 560, 460, 460, 140, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, "IT'S GOING TO BLOW!", 790, 530, 40, '#e0392f', INK, 0); }
  label(ctx, 'VINCE COLEMAN', 540, 260, 124, t, wt(5, 'vince') - .2, '#ffffff', wt(5, 'sailor') - .2); label(ctx, 'A WARNING', 540, 260, 150, t, wt(5, 'sailor') - .2, '#e0392f');
} });
// [6] started to run; then remembered the incoming train
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(6, 'then') - .1 ? 0 : 1;
  if (ph === 0) { townHfx(ctx, t, cam); applyCam(ctx, cam, 1); coleman(ctx, { x: 300 + (t - S(6)) * 200, y: G + 220, s: 620, lean: .2, legs: { L: [.1 + Math.sin(t * 12) * .6, -.2], R: [.1 - Math.sin(t * 12) * .6, -.2] }, arms: { L: [1.2, -.6], R: [1.2, -.6] }, face: { eyes: 'wide', mouth: 'o' } }); label(ctx, 'HE RAN', 540, 260, 160, t, wt(6, 'run') - .3, '#ffffff'); }
  else { townHfx(ctx, t, cam); applyCam(ctx, cam, 1); trainK(ctx, lerp(1400, 640, clamp((t - wt(6, 'passenger') + .2) / 2.4)), 1180, 900, t); for (let i = 0; i < 5; i++) { circle(ctx, lerp(1400, 640, clamp((t - wt(6, 'passenger') + .2) / 2.4)) - 400 + i * 160, 1060, 20); fillStroke(ctx, '#f6f1e8', 4); } label(ctx, 'A PASSENGER TRAIN', 540, 260, 100, t, wt(6, 'passenger') - .2, '#ffd23a', wt(6, 'hundreds') - .2); label(ctx, 'HUNDREDS ON BOARD', 540, 260, 100, t, wt(6, 'hundreds') - .2, '#e0392f'); }
} });
// [7] went back to his telegraph; tapped a warning
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); stationHfx(ctx, t, cam, { fire: true, glow: true }); applyCam(ctx, cam, 1); rrect(ctx, 240, G - 80, 600, 40, 6); fillStroke(ctx, '#6a4a2a', 6); const tap = t > wt(7, 'tapped') - .1 && Math.sin(t * 14) > 0; tKey(ctx, 640, G - 80, 280, tap ? 1 : 0); coleman(ctx, { x: 360, y: G + 220, s: 640, arms: { L: [.3, -.1], R: { ik: [.45, -.25] } }, face: { eyes: 'squint', mouth: 'teeth', look: [1, 0] }, sweat: true });
  label(ctx, 'HE WENT BACK', 540, 260, 140, t, wt(7, 'went') - .2, '#ffffff', wt(7, 'tapped') - .1); label(ctx, '· · · — — —', 540, 260, 120, t, wt(7, 'tapped') - .1, '#ffd23a');
} });
// [8] the message
SHOTS.push({ start: S(8), end: S(9), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); bgFlat(ctx, '#2a2420', '#120e0c'); applyCam(ctx, cam, 1); const L = [['HOLD UP THE TRAIN.', wt(8, 'hold')], ['AMMUNITION SHIP', wt(8, 'ammunition')], ['AFIRE IN HARBOUR.', wt(8, 'afire')], ['GUESS THIS WILL BE', wt(8, 'guess')], ['MY LAST MESSAGE.', wt(8, 'last')], ['GOODBYE BOYS.', wt(8, 'goodbye')]];
  L.forEach(([s, a], i) => { const k = clamp((t - a + .1) / .5); if (k > 0) { const n = Math.floor(s.length * k); text(ctx, s.slice(0, n), 540, 500 + i * 130, 62, i === 5 ? '#ffd23a' : '#f6f1e8', INK, 10); } }); if (Math.sin(t * 14) > 0) { circle(ctx, 540, 1360, 12); ctx.fillStyle = '#ff3a2a'; ctx.fill(); }
} });
// [9] the ship exploded: biggest man-made explosion
SHOTS.push({ start: S(9), end: S(10), tr: 'cut', draw(ctx, lt, t) {
  const b = wt(9, 'exploded') - .1; const k = clamp((t - b) / 2.0); const cam = camA(t, lt, { z: 1.02, dz: .02, shake: t > b ? 22 * (1 - k) + 3 : 2 }); harbour(ctx, t, cam, { top: t > b ? '#c8986a' : '#a8b8c8', bot: t > b ? '#e8c8a0' : '#e8ecf0' }); applyCam(ctx, cam, 1);
  if (t < b) cargoShip(ctx, 600, 960, 520, t, { fire: 1 }); else { mushroom(ctx, 600, 980, 900, k, t); shock(ctx, 600, 960, k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.max(0, 1 - (t - b) / .5); ctx.fillStyle = '#fffbe8'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); }
  label(ctx, 'BOOM', 540, 260, 170, t, b, '#ff6a2a', wt(9, 'biggest') - .1); label(ctx, 'BIGGEST EVER', 540, 260, 140, t, wt(9, 'biggest') - .1, '#ffffff');
} });
// [10] ~2,000 died, including Coleman; train stopped in time
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const ph = t < wt(10, 'but') - .1 ? 0 : 1;
  if (ph === 0) { bgFlat(ctx, '#3a3a44', '#1a1a22'); applyCam(ctx, cam, 1); bigNum(ctx, '~2,000', 540, 760, 160, cue(t, wt(10, '2000') - .2, .3), '#ffffff'); ctx.save(); ctx.globalAlpha = cue(t, wt(10, 'vince') - .2, .6) * .8; coleman(ctx, { x: 540, y: G + 220, s: 420, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'closed', mouth: 'flat' } }); ctx.restore(); label(ctx, 'LIVES LOST', 540, 260, 150, t, wt(10, 'died') - .3, '#9a9aa8'); }
  else { townHfx(ctx, t, cam, { top: '#9a8a7a' }); applyCam(ctx, cam, 1); trainK(ctx, 560, 1180, 900, 0); for (let i = 0; i < 5; i++) { circle(ctx, 160 + i * 160, 1060, 20); fillStroke(ctx, '#f6f1e8', 4); } stamp(ctx, 540, 720, 'STOPPED', cue(t, wt(10, 'stopped') - .1, .25), '#4ad06a', -.1); label(ctx, 'THE TRAIN STOPPED', 540, 260, 104, t, wt(10, 'train') - .3, '#4ad06a'); }
} });
// [11] every year, a Christmas tree to Boston
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); townHfx(ctx, t, cam, { top: '#1a2a4a', bot: '#4a5a7a' }); applyCam(ctx, cam, 1); drawStars(ctx, t, 40, 3, 1); for (let i = 0; i < 40; i++) { const r = rng(i + 3); circle(ctx, (r() * 1200 + Math.sin(t + i) * 20) % 1200 - 60, (r() * 2000 + t * 100) % 2000 - 100, 5); ctx.fillStyle = '#ffffff'; ctx.fill(); } xmasTree2(ctx, 540, 1180, 600);
  label(ctx, 'EVERY YEAR', 540, 260, 150, t, wt(11, 'to') - .2, '#ffffff', wt(11, 'boston') - .2); label(ctx, 'A TREE FOR BOSTON', 540, 260, 104, t, wt(11, 'boston') - .2, '#4ad06a');
} });
