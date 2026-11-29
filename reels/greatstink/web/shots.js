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
// [0] 1858: London smelled so bad Parliament had to act
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); thames(ctx, t, cam, { parl: true, stink: 1 }); applyCam(ctx, cam, 1); victorian(ctx, { x: 300, y: G + 220, s: 600, hanky: true, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: { eyes: 'squint', mouth: 'flat' } }, 0);
  chapterTag(ctx, t, .05, 'LONDON, 1858'); label(ctx, 'LONDON STANK', 540, 260, 130, t, wt(0, 'smelled') - .2, '#8ab83a', wt(0, 'parliament') - .1); label(ctx, 'PARLIAMENT ACTS', 540, 260, 116, t, wt(0, 'parliament') - .1, '#ffffff');
} });
// [1] centuries of waste straight into the Thames
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); thames(ctx, t, cam, {}); applyCam(ctx, cam, 1); for (let i = 0; i < 4; i++) drainPipe(ctx, 100 + i * 280, 880, 90, true, t + i);
  label(ctx, 'STRAIGHT INTO', 540, 260, 130, t, wt(1, 'waste') - .3, '#ffffff', wt(1, 'thames') - .2); label(ctx, 'THE THAMES', 540, 260, 150, t, wt(1, 'thames') - .2, '#8ab83a');
} });
// [2] toilets, factories, slaughterhouses -> same river people drank
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(2, 'people') - .15 ? 0 : 1;
  if (ph === 0) { thames(ctx, t, cam, {}); applyCam(ctx, cam, 1); const st = [wt(2, 'toilets'), wt(2, 'factories'), wt(2, 'slaughterhouses')]; if (t > st[0] - .2) outhouse(ctx, 200, 860, 260); if (t > st[1] - .2) factoryI(ctx, 540, 860, 300); if (t > st[2] - .2) { rrect(ctx, 760, 640, 260, 220, 4); fillStroke(ctx, '#a84a3a', 6); text(ctx, 'BUTCHER', 890, 700, 34, '#ffffff', INK, 0); } for (let i = 0; i < 3; i++) drainPipe(ctx, 200 + i * 340, 900, 70, true, t + i); label(ctx, 'TOILETS', 540, 260, 150, t, st[0] - .2, '#ffffff', st[1] - .2); label(ctx, 'FACTORIES', 540, 260, 150, t, st[1] - .2, '#ffffff', st[2] - .2); label(ctx, 'SLAUGHTERHOUSES', 540, 260, 110, t, st[2] - .2, '#e0392f'); }
  else { thames(ctx, t, cam, {}); applyCam(ctx, cam, 1); for (let i = 0; i < 2; i++) poorLondon(ctx, { x: 300 + i * 420, y: G + 200, s: 560, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: { eyes: 'normal', mouth: 'o' } }, i); for (let i = 0; i < 2; i++) { rrect(ctx, 400 + i * 420, G - 150, 60, 80, 8); fillStroke(ctx, MUCK, 5); } label(ctx, 'THEIR DRINKING WATER', 540, 260, 92, t, wt(2, 'drank') - .3, '#e0392f'); }
} });
// [3] summer of 1858, one of the hottest
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); thames(ctx, t, cam, { sun: true, top: '#e8a858', bot: '#f8d898' }); applyCam(ctx, cam, 1); hotThermo(ctx, 860, 1100, 520, clamp((t - wt(3, 'hottest') + .6) / 1.0)); for (let i = 0; i < 6; i++) { const q = (t * .6 + i / 6) % 1; ctx.save(); ctx.globalAlpha = .4 * (1 - q); ctx.beginPath(); for (let j = 0; j < 8; j++) ctx.lineTo(100 + i * 110 + Math.sin(j + t * 4) * 10, 900 - q * 200 - j * 20); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
  chapterTag(ctx, t, S(3) + .05, 'SUMMER 1858'); label(ctx, 'SUMMER 1858', 540, 260, 140, t, wt(3, 'summer') - .2, '#ffffff', wt(3, 'hottest') - .2); label(ctx, 'RECORD HEAT', 540, 260, 140, t, wt(3, 'hottest') - .2, '#e0392f');
} });
// [4] Thames baked: the Great Stink
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03, shake: 2 }); thames(ctx, t, cam, { sun: true, stink: 1 + .5 * cue(t, wt(4, 'smell') - .2, .6), top: '#c8a868', bot: '#e8d0a0' }); applyCam(ctx, cam, 1); for (let i = 0; i < 3; i++) poorLondon(ctx, { x: 200 + i * 340, y: G + 200, s: 520, lean: -.1, arms: { L: [1.9, -.9], R: [1.9, -.9] }, face: { eyes: 'closed', mouth: 'teeth' } }, i);
  label(ctx, 'THE THAMES BAKED', 540, 260, 108, t, wt(4, 'thames') - .2, '#ffffff', wt(4, 'great') - .2); label(ctx, 'THE GREAT STINK', 540, 260, 116, t, wt(4, 'great') - .2, '#8ab83a');
} });
// [5] brand new Houses of Parliament right on the river
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.0 + lt * .03, dz: 0, y: 880 }); applyCam(ctx, cam, .08); drawSky(ctx, '#c8b888', '#f0e0b0', -400, 1300); applyCam(ctx, cam, 1); parliament(ctx, 600, 980, 1.4); ctx.fillStyle = '#7a6a5a'; ctx.fillRect(-1000, 980, 3100, 40); const g = ctx.createLinearGradient(0, 1020, 0, 2000); g.addColorStop(0, MUCK); g.addColorStop(1, MUCKD); ctx.fillStyle = g; ctx.fillRect(-1000, 1020, 3100, 1300); stinkLines(ctx, t, 1, 0, 1080, 1100);
  label(ctx, 'RIGHT ON THE RIVER', 540, 260, 100, t, wt(5, 'right') - .2, '#ffffff', wt(5, 'houses') - .2); label(ctx, 'PARLIAMENT', 540, 260, 150, t, wt(5, 'houses') - .2, '#ffd23a');
} });
// [6] curtains soaked in chemicals; didn't work
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const wet = t > wt(6, 'soaked') - .2, fail = t > wt(6, 'it', 0) - .1; parlInside(ctx, t, cam, { curtain: true, wet, stink: fail ? 1 : .3 }); applyCam(ctx, cam, 1); for (let i = 0; i < 2; i++) victorian(ctx, { x: 300 + i * 440, y: G + 220, s: 600, flip: i ? -1 : 1, hanky: fail, arms: fail ? { L: [.3, -.1], R: [1.9, -.9] } : { L: [.3, -.1], R: [2.2, .4] }, face: fail ? { eyes: 'closed', mouth: 'teeth' } : { eyes: 'normal', mouth: 'smirk' } }, i);
  label(ctx, 'SOAKED CURTAINS', 540, 260, 116, t, wt(6, 'soaked') - .2, '#ffffff', wt(6, 'it', 0) - .1); label(ctx, "DIDN'T WORK", 540, 260, 150, t, wt(6, 'it', 0) - .1, '#e0392f');
} });
// [7] politicians fled holding handkerchiefs
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); thames(ctx, t, cam, { parl: true, stink: 1.2 }); applyCam(ctx, cam, 1); const k = clamp((t - wt(7, 'fled') + .2) / 2.0); for (let i = 0; i < 4; i++) victorian(ctx, { x: lerp(500 + i * 90, -200 + i * 250, k) + 200, y: G + 220 + (i % 2) * 30, s: 500, flip: -1, hanky: true, lean: -.2, legs: { L: [.1 + Math.sin(t * 9 + i) * .5, -.15], R: [.1 - Math.sin(t * 9 + i) * .5, -.15] }, arms: { L: [2.6, -.4], R: [1.9, -.9] }, face: { eyes: 'closed', mouth: 'flat' } }, i);
  label(ctx, 'THEY FLED', 540, 260, 160, t, wt(7, 'fled') - .2, '#ffffff', wt(7, 'handkerchiefs') - .2); label(ctx, 'HANDKERCHIEFS', 540, 260, 126, t, wt(7, 'handkerchiefs') - .2, '#ffd23a');
} });
// [8] law passed in 18 days
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#2a4a2a', '#142414'); applyCam(ctx, cam, 1); lawDoc(ctx, 540, 820, 480, backOut(cue(t, wt(8, 'passed') - .2, .5))); const d = Math.min(18, Math.floor((t - S(8)) * 9) + 1); text(ctx, `DAY ${d}`, 860, 520, 64, '#ffffff', INK, 10);
  label(ctx, 'JUST 18 DAYS', 540, 260, 140, t, wt(8, '18') - .2, '#ffd23a', wt(8, 'passed') - .1); label(ctx, 'NEW LAW', 540, 260, 160, t, wt(8, 'passed') - .1, '#4ad06a');
} });
// [9] Joseph Bazalgette built a huge sewer network
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(9, 'built') - .15 ? 0 : t < wt(9, 'to') - .15 ? 1 : 2;
  if (ph === 0) { bgFlat(ctx, '#d8c8a8', '#a8946a'); applyCam(ctx, cam, 1); bazalgette(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [.3, -.1], R: [2.2, .3] }, face: { eyes: 'normal', mouth: 'smile' } }); label(ctx, 'JOSEPH BAZALGETTE', 540, 260, 96, t, wt(9, 'joseph') - .3, '#ffffff'); }
  else if (ph === 1) { sewerTunnel(ctx, t, cam); applyCam(ctx, cam, 1); bazalgette(ctx, { x: 540, y: 1060, s: 420, arms: { L: [.3, -.1], R: [2.2, .3] }, face: { eyes: 'happy', mouth: 'smile' } }); label(ctx, 'HUGE SEWERS', 540, 260, 150, t, wt(9, 'huge') - .2, '#ffd23a'); }
  else { sewerMap(ctx, t, cam, clamp((t - wt(9, 'to') + .2) / 1.4)); applyCam(ctx, cam, 1); label(ctx, 'AWAY FROM THE CITY', 540, 260, 100, t, wt(9, 'far') - .3, '#ffffff'); }
} });
// [10] cholera outbreaks that killed tens of thousands ended
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#3a4a3a', '#1a241a'); applyCam(ctx, cam, 1); const end = cue(t, wt(10, 'ended') - .2, .6); for (let i = 0; i < 9; i++) { const r = rng(i + 4); germ(ctx, 160 + r() * 760, 560 + r() * 700, 50 + r() * 30, t * (r() - .5) * 2, 1 - end); } if (end > 0) { stamp(ctx, 540, 860, 'CHOLERA: GONE', end, '#4ad06a', -.12); }
  label(ctx, 'CHOLERA', 540, 260, 160, t, wt(10, 'cholera') - .2, '#8ab83a', wt(10, 'tens') - .2); label(ctx, 'TENS OF THOUSANDS', 540, 260, 98, t, wt(10, 'tens') - .2, '#e0392f', wt(10, 'ended') - .2); label(ctx, 'FINALLY ENDED', 540, 260, 124, t, wt(10, 'ended') - .2, '#4ad06a');
} });
// [11] most sewers still working today
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); thames(ctx, t, cam, { parl: true, clean: true, top: '#6ab4ec', bot: '#e8f2f6' }); applyCam(ctx, cam, 1); ctx.save(); ctx.globalAlpha = .9; rrect(ctx, 120, 1180, 840, 260, 20); fillStroke(ctx, '#3a2a22', 7); ctx.beginPath(); ctx.ellipse(540, 1320, 300, 90, 0, 0, TAU); ctx.fillStyle = '#5a3a2a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); text(ctx, 'STILL WORKING', 540, 1490, 56, '#4ad06a', INK, 10);
  label(ctx, 'STILL THERE TODAY', 540, 260, 106, t, wt(11, 'still') - .3, '#ffd23a');
} });
