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
const nMis = t => t > wt(4, 'five') - .1 ? 5 : t > wt(4, 'another') - .1 ? 2 : t > wt(4, 'one') - .1 ? 1 : 0;
// [0] 1983: one man may have saved the world by doing nothing
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bunker(ctx, t, cam, { alarm: true, banner: 'LAUNCH', missiles: 5 }); applyCam(ctx, cam, 1); petrov(ctx, { x: 540, y: G + 220, s: 640, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } });
  chapterTag(ctx, t, .05, 'USSR, 1983'); label(ctx, 'SAVED THE WORLD', 540, 260, 114, t, wt(0, 'saved') - .2, '#ffffff', wt(0, 'doing') - .1); label(ctx, 'BY DOING NOTHING', 540, 260, 108, t, wt(0, 'doing') - .1, '#ffd23a');
} });
// [1] Stanislav Petrov, duty officer, secret bunker near Moscow
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); bunker(ctx, t, cam, {}); applyCam(ctx, cam, 1); console2(ctx, 540, G + 40, 760, t); petrov(ctx, { x: 540, y: G + 220, s: 720, arms: { L: [.3, -.1], R: [2.2, .3] }, face: { eyes: 'normal', mouth: 'smile' } });
  label(ctx, 'STANISLAV PETROV', 540, 260, 104, t, wt(1, 'stanislav') - .2, '#ffffff', wt(1, 'secret') - .1); label(ctx, 'SECRET BUNKER', 540, 260, 124, t, wt(1, 'secret') - .1, '#e0392f');
} });
// [2] job: watch for American missiles
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.04, dz: .03, y: 860 }); bunker(ctx, t, cam, {}); applyCam(ctx, cam, 1); petrov(ctx, { x: 300, y: G + 220, s: 560, arms: { L: [.3, -.1], R: [1.6, -.4] }, face: { eyes: 'squint', mouth: 'flat', look: [1, -1] } }); satellite(ctx, 820, 1000, 200, t);
  label(ctx, 'WATCH FOR MISSILES', 540, 260, 96, t, wt(2, 'watch') - .2, '#ffffff');
} });
// [3] after midnight: alarms, screen says LAUNCH
SHOTS.push({ start: S(3), end: S(4), tr: 'cut', draw(ctx, lt, t) {
  const al = t > wt(3, 'alarms') - .1; const cam = camA(t, lt, { z: 1.03, dz: .04, shake: al ? 6 : 1 }); bunker(ctx, t, cam, { alarm: al, banner: t > wt(3, 'launch') - .2 ? 'LAUNCH' : null }); applyCam(ctx, cam, 1); petrov(ctx, { x: 540, y: G + 260, s: 520, arms: al ? { L: [2.8, -1.2], R: [2.8, -1.2] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: al ? 'wide' : 'half', mouth: al ? 'o' : 'flat' } });
  chapterTag(ctx, t, S(3) + .05, '26 SEPT 1983, 00:15'); label(ctx, 'AFTER MIDNIGHT', 540, 260, 116, t, wt(3, 'just') - .2, '#ffffff', wt(3, 'alarms') - .1); label(ctx, 'ALARM!', 540, 260, 170, t, wt(3, 'alarms') - .1, '#e0392f');
} });
// [4] one missile, another, five
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.04, dz: .03, y: 820, shake: 4 }); const n = nMis(t); bunker(ctx, t, cam, { alarm: true, banner: 'LAUNCH', missiles: n, mk: .6 + .4 * Math.sin(t) }); applyCam(ctx, cam, 1); bigNum(ctx, `${n}`, 900, 1080, 150, n ? 1 : 0, '#ff3a2a');
  label(ctx, '1 MISSILE', 540, 260, 150, t, wt(4, 'one') - .1, '#ffffff', wt(4, 'another') - .1); label(ctx, '2 MISSILES', 540, 260, 150, t, wt(4, 'another') - .1, '#ffd23a', wt(4, 'five') - .1); label(ctx, '5 MISSILES', 540, 260, 150, t, wt(4, 'five') - .1, '#e0392f');
} });
// [5] rules: report; counter-attack
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bunker(ctx, t, cam, { alarm: true, banner: 'LAUNCH', missiles: 5 }); applyCam(ctx, cam, 1); redPhone(ctx, 760, G - 40, 260, 1); rrect(ctx, 600, G - 40, 320, 260, 8); fillStroke(ctx, '#5a5a52', 7); petrov(ctx, { x: 330, y: G + 220, s: 620, sweat: true, arms: { L: [.3, -.1], R: [1.3, -.2] }, face: { eyes: 'wide', mouth: 'flat', look: [1, 0] } });
  label(ctx, 'THE RULES', 540, 260, 150, t, wt(5, 'rules') - .2, '#ffffff', wt(5, 'report') - .1); label(ctx, 'REPORT IT', 540, 260, 150, t, wt(5, 'report') - .1, '#ffd23a', wt(5, 'counter') - .3); label(ctx, 'COUNTER ATTACK', 540, 260, 116, t, wt(5, 'counter') - .3, '#e0392f');
} });
// [6] everyone looking at him
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05 + lt * .05, dz: 0, shake: 2 }); bunker(ctx, t, cam, { alarm: true, banner: 'LAUNCH' }); applyCam(ctx, cam, 1); for (let i = 0; i < 4; i++) { const x = [120, 300, 780, 960][i]; officerR(ctx, { x, y: G + 240, s: 460, flip: x > 540 ? -1 : 1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: 'o', look: [x > 540 ? -1 : 1, 0] } }, i); } petrov(ctx, { x: 540, y: G + 220, s: 660, sweat: true, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: 'flat' } });
  label(ctx, 'ALL EYES ON HIM', 540, 260, 112, t, wt(6, 'everyone') - .2, '#ffffff');
} });
// [7] something felt wrong: why only five? it'd be hundreds
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(7, 'it', 0) - .1 ? 0 : 1; bgFlat(ctx, '#1a2030', '#0a0e18'); applyCam(ctx, cam, 1);
  if (ph === 0) { petrov(ctx, { x: 360, y: G + 220, s: 700, arms: { L: [.3, -.1], R: [2.4, -1.9] }, face: { eyes: 'squint', mouth: 'flat' } }); qmark(ctx, 600, 560, 140); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(700 + (i % 3) * 110, 800 + Math.floor(i / 3) * 140); ctx.rotate(-.6); rrect(ctx, -10, -50, 20, 100, 10); fillStroke(ctx, '#ff3a2a', 5); ctx.restore(); } label(ctx, 'ONLY FIVE?', 540, 260, 150, t, wt(7, 'only') - .3, '#ffd23a'); }
  else { for (let i = 0; i < 120; i++) { const x = 100 + (i % 12) * 80, y = 520 + Math.floor(i / 12) * 80; if (cue(t, wt(7, 'hundreds') - .4 + i * .004, .1) <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(-.6); rrect(ctx, -6, -24, 12, 48, 6); ctx.fillStyle = '#ff3a2a'; ctx.fill(); ctx.restore(); } label(ctx, 'A REAL ATTACK = HUNDREDS', 540, 260, 74, t, wt(7, 'it', 0) - .1, '#e0392f'); }
} });
// [8] ground radar showed nothing
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#1a2a22', '#0a1410'); applyCam(ctx, cam, 1); radarScope(ctx, 540, 840, 340, t); text(ctx, 'NOTHING', 540, 1500, 90, '#3ad07a', INK, 10);
  label(ctx, 'GROUND RADAR', 540, 260, 130, t, wt(8, 'ground') - .2, '#ffffff', wt(8, 'nothing') - .1); label(ctx, 'NOTHING THERE', 540, 260, 124, t, wt(8, 'nothing') - .1, '#3ad07a');
} });
// [9] false alarm; waited; if wrong, minutes
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03 + lt * .03, dz: 0 }); bunker(ctx, t, cam, { alarm: t < wt(9, 'false') + .5, banner: t > wt(9, 'false') - .2 ? 'FALSE ALARM' : 'LAUNCH' }); applyCam(ctx, cam, 1); const w = t > wt(9, 'waited') - .2; redPhone(ctx, 820, G - 40, 240); rrect(ctx, 680, G - 40, 300, 260, 8); fillStroke(ctx, '#5a5a52', 7);
  petrov(ctx, { x: 340, y: G + 220, s: 640, sweat: w, arms: w ? { L: [.3, -.1], R: [.3, -.1] } : { L: [.3, -.1], R: [1.7, -.2] }, face: { eyes: w ? 'wide' : 'squint', mouth: 'flat', look: [1, 0] } }); if (w) clockFace(ctx, 820, 640, 110, (t - wt(9, 'waited')) * 6);
  label(ctx, 'FALSE ALARM', 540, 260, 140, t, wt(9, 'false') - .2, '#3ad07a', wt(9, 'waited') - .2); label(ctx, 'HE WAITED...', 540, 260, 140, t, wt(9, 'waited') - .2, '#ffffff');
} });
// [10] nothing happened; sunlight on clouds
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(10, 'the') - .1 ? 0 : 1;
  if (ph === 0) { bunker(ctx, t, cam, { banner: 'ALL CLEAR' }); applyCam(ctx, cam, 1); petrov(ctx, { x: 540, y: G + 220, s: 680, arms: { L: [.5, -.4], R: [.5, -.4] }, face: { eyes: 'closed', mouth: 'smile' } }); label(ctx, 'NOTHING HAPPENED', 540, 260, 104, t, wt(10, 'nothing') - .2, '#3ad07a'); }
  else { earthOrbit(ctx, t, cam, { glint: t > wt(10, 'sunlight') - .2 }); applyCam(ctx, cam, 1); satellite(ctx, 540, 560, 220, t); drawSun(ctx, 160, 400, 70, t, 1); label(ctx, 'SUNLIGHT ON CLOUDS', 540, 260, 98, t, wt(10, 'sunlight') - .2, '#ffd23a'); }
} });
// [11] no medal; world found out years later; trusted his gut
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const ph = t < wt(11, 'the') - .1 ? 0 : 1;
  if (ph === 0) { bgFlat(ctx, '#3a3a44', '#1a1a22'); applyCam(ctx, cam, 1); medalX(ctx, 540, 840, 400, cue(t, wt(11, 'no') - .1, .3)); label(ctx, 'NO MEDAL', 540, 260, 160, t, wt(11, 'no') - .2, '#e0392f'); }
  else { earthOrbit(ctx, t, cam); applyCam(ctx, cam, 1); petrov(ctx, { x: 540, y: 1000, s: 520, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'smile' } }); label(ctx, 'YEARS LATER', 540, 260, 140, t, wt(11, 'years') - .2, '#ffffff', wt(11, 'trusted') - .2); label(ctx, 'HE TRUSTED HIS GUT', 540, 260, 100, t, wt(11, 'trusted') - .2, '#ffd23a'); }
} });
