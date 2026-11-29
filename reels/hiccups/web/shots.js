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
const HC = [[S(3), 0], [S(5), 40], [S(6), 400], [S(7), 6e5], [S(8), 3e7], [S(9), 1.5e8], [wt(9, 'million') + .3, 4.3e8]];
const hics = t => { if (t <= HC[0][0]) return 0; for (let i = 1; i < HC.length; i++) if (t < HC[i][0]) return lerp(HC[i - 1][1], HC[i][1], (t - HC[i - 1][0]) / (HC[i][0] - HC[i - 1][0])); return 4.3e8; };
// [0] hiccups for 68 years
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); const h = t * 4.2; osborne(ctx, { x: 420, y: G + 220, s: 720, hic: h, arms: { L: [.3, -.1], R: [1.4, -.6] }, face: { eyes: Math.sin(h) > .7 ? 'wide' : 'half', mouth: Math.sin(h) > .7 ? 'o' : 'flat' } }); hicLoop(ctx, t, 680, 620, .67, 90);
  label(ctx, 'HICCUPS', 540, 260, 160, t, wt(0, 'hiccups') - .2, '#ffffff', wt(0, '68') - .2); label(ctx, 'FOR 68 YEARS', 540, 260, 130, t, wt(0, '68') - .2, '#ffd23a');
} });
// [1] 1922, Charles Osborne, Iowa farmer
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); osborne(ctx, { x: 420, y: G + 220, s: 720, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'smile' } }); pig(ctx, 820, G + 160, 300, t, -1);
  chapterTag(ctx, t, S(1) + .05, 'IOWA, 1922'); label(ctx, 'CHARLES OSBORNE', 540, 260, 104, t, wt(1, 'charles') - .2, '#ffffff', wt(1, 'farmer') - .1); label(ctx, 'IOWA FARMER', 540, 260, 140, t, wt(1, 'farmer') - .1, '#ffd23a');
} });
// [2] lifting a heavy hog
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03, shake: t > wt(2, 'something') ? 3 : 1 }); farm(ctx, t, cam, { house: false }); applyCam(ctx, cam, 1); const k = cue(t, wt(2, 'lifting') - .1, .8); pig(ctx, 540, G + 120 - k * 360, 420, t, 1); osborne(ctx, { x: 540, y: G + 220, s: 680, lean: Math.sin(t * 8) * .03, arms: { L: [2.7, -.6], R: [2.7, -.6] }, face: { eyes: 'squint', mouth: 'teeth' }, sweat: true });
  label(ctx, 'A HEAVY HOG', 540, 260, 140, t, wt(2, 'heavy') - .2, '#f2b8c0', wt(2, 'something') - .1); label(ctx, 'THEN...', 540, 260, 160, t, wt(2, 'something') - .1, '#ffffff');
} });
// [3] he started to hiccup
SHOTS.push({ start: S(3), end: S(4), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.12, dz: .04, y: 860 }); farm(ctx, t, cam, { house: false }); applyCam(ctx, cam, 1); const h0 = wt(3, 'hiccup'); const h = t > h0 ? Math.PI / 2 + (t - h0) * 3 : 0; osborne(ctx, { x: 540, y: G + 300, s: 900, hic: h, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: 'o' } }); if (t > h0) hicPop(ctx, 780, 560, (t - h0) / .9, 110);
  label(ctx, 'HIC!', 540, 260, 170, t, h0 - .1, '#ffd23a');
} });
// [4] and he did not stop
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05, dz: .03 }); farm(ctx, t, cam, { house: false }); applyCam(ctx, cam, 1); const h = t * 6; osborne(ctx, { x: 540, y: G + 220, s: 760, hic: h, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'flat' } }); for (let i = 0; i < 3; i++) hicLoop(ctx, t + i * .4, 260 + i * 280, 620 + (i % 2) * 120, .9, 70);
  label(ctx, "DIDN'T STOP", 540, 260, 150, t, wt(4, 'stop') - .3, '#e0392f');
} });
// [5] 40 times a minute
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#3a4a5a', '#1e2834'); applyCam(ctx, cam, 1); circle(ctx, 540, 820, 260); fillStroke(ctx, '#f6f1e8', 9); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, 540 + Math.cos(a) * 210, 820 + Math.sin(a) * 210, 540 + Math.cos(a) * 240, 820 + Math.sin(a) * 240, 7); } const a = (t - S(5)) * TAU / 6; line(ctx, 540, 820, 540 + Math.sin(a) * 220, 820 - Math.cos(a) * 220, 8, '#e0392f'); circle(ctx, 540, 820, 14); ctx.fillStyle = INK; ctx.fill();
  for (let i = 0; i < 4; i++) hicLoop(ctx, t + i * .37, 200 + i * 230, 1180, 1.5, 54); hicCounter(ctx, hics(t)); label(ctx, '40 PER MINUTE', 540, 260, 124, t, wt(5, '40') - .2, '#ffd23a');
} });
// [6] tried everything: breath, water upside down, scared; nothing worked
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); const st = [wt(6, 'holding'), wt(6, 'drinking'), wt(6, 'getting'), wt(6, 'nothing')]; const i = Math.max(0, st.filter(x => t > x - .15).length - 1); const h = t * 4.2;
  if (i === 0) { osborne(ctx, { x: 540, y: G + 220, s: 720, hic: h, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'closed', mouth: 'flat' } }); ctx.save(); ctx.globalAlpha = .6; circle(ctx, 540, G + 220 - 720 * .765, 150); ctx.fillStyle = '#c84a6a'; ctx.fill(); ctx.restore(); label(ctx, 'HOLD BREATH', 540, 260, 140, t, st[0] - .15, '#ffffff'); }
  else if (i === 1) { ctx.save(); ctx.translate(540, 760); ctx.rotate(Math.PI); osborne(ctx, { x: 0, y: 0, s: 540, hic: h, shadow: false, arms: { L: [1.6, -.4], R: [1.6, -.4] }, face: { eyes: 'wide', mouth: 'o' } }); ctx.restore(); glassW(ctx, 680, 1120, 140, 2.6); label(ctx, 'WATER UPSIDE DOWN', 540, 260, 92, t, st[1] - .15, '#9ad8ff'); }
  else if (i === 2) { osborne(ctx, { x: 360, y: G + 220, s: 680, hic: h, arms: { L: [2.8, -1.4], R: [2.8, -1.4] }, face: { eyes: 'wide', mouth: 'o' } }); kid(ctx, { x: 780, y: G + 220, s: 560, flip: -1, arms: { L: [2.6, .2], R: [2.6, .2] }, face: { eyes: 'squint', mouth: 'teeth', look: [-1, 0] } }, 0); rrect(ctx, 640, 520, 300, 140, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, 'BOO!', 790, 590, 80, '#e0392f', INK, 0); label(ctx, 'GETTING SCARED', 540, 260, 116, t, st[2] - .15, '#ffffff'); }
  else { osborne(ctx, { x: 540, y: G + 220, s: 720, hic: h, arms: { L: [.5, -.4], R: [.5, -.4] }, face: { eyes: 'half', mouth: 'frown' } }); hicLoop(ctx, t, 780, 620, .9, 90); stamp(ctx, 540, 620, 'FAILED', cue(t, st[3], .2), '#e0392f', -.12); label(ctx, 'NOTHING WORKED', 540, 260, 116, t, st[3] - .15, '#e0392f'); }
  if (i > 0) hicCounter(ctx, hics(t), 1500);
} });
// [7] so he lived with it
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); farm(ctx, t, cam); applyCam(ctx, cam, 1); const h = t * 4.2; osborne(ctx, { x: 460, y: G + 220, s: 720, hic: h, arms: { L: [.3, -.1], R: [1.0, .5] }, face: { eyes: 'happy', mouth: 'smile' } }); pig(ctx, 820, G + 160, 260, t, -1); hicLoop(ctx, t, 700, 620, .67, 70); hicCounter(ctx, hics(t));
  label(ctx, 'HE JUST LIVED', 540, 260, 130, t, wt(7, 'simply') - .3, '#4ad06a');
} });
// [8] married twice, 8 children, hiccuping all the way
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(8, 'and') - .1 ? 0 : 1; const h = t * 4.2;
  if (ph === 0) { bgFlat(ctx, '#f8e0e8', '#e8b8c8'); applyCam(ctx, cam, 1); weddingArch(ctx, 540, G + 220, 760); osborne(ctx, { x: 420, y: G + 220, s: 640, hic: h, arms: { L: [.3, -.1], R: [1.2, .6] }, face: { eyes: 'happy', mouth: 'grin' } }); bride(ctx, { x: 660, y: G + 220, s: 600, flip: -1, arms: { L: [.3, -.1], R: [1.2, .6] }, face: { eyes: 'happy', mouth: 'smile', look: [-1, 0] } }); hicLoop(ctx, t, 300, 600, .67, 60); label(ctx, 'MARRIED TWICE', 540, 260, 126, t, wt(8, 'married') - .2, '#ff8ab0'); }
  else { farm(ctx, t, cam); applyCam(ctx, cam, 1); osborne(ctx, { x: 160, y: G + 220, s: 620, hic: h, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); for (let i = 0; i < 8; i++) kid(ctx, { x: 330 + i * 92, y: G + 220 - (i % 2) * 30, s: 280 + (i % 3) * 40, arms: { L: [2.4, .2], R: [2.4, .2] }, face: { eyes: 'happy', mouth: 'grin' } }, i); hicLoop(ctx, t, 220, 660, .67, 60); label(ctx, '8 KIDS', 540, 260, 160, t, wt(8, '8') - .2, '#ffd23a'); }
  hicCounter(ctx, hics(t), 1500);
} });
// [9] ~430 million hiccups
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .04, dz: 0 }); bgFlat(ctx, '#2a2a3a', '#14141e'); applyCam(ctx, cam, 1); for (let i = 0; i < 18; i++) { const r = rng(i + 3); hicPop(ctx, 100 + r() * 880, 500 + r() * 900, ((t * (.5 + r()) + r()) % 1) * 1.2, 40 + r() * 40, ['#ffffff', '#ffd23a', '#9ad8ff'][i % 3]); }
  hicCounter(ctx, hics(t), 860); label(ctx, '430 MILLION', 540, 260, 140, t, wt(9, '430') - .2, '#ffd23a');
} });
// [10] Guinness: longest hiccups in history
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#3a4a7a', '#1a2448'); applyCam(ctx, cam, 1); guinnessBook(ctx, 700, 820, 520, 0); osborne(ctx, { x: 300, y: G + 220, s: 640, old: true, hic: t * 3, arms: { L: [.3, -.1], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); hicLoop(ctx, t, 300, 560, .5, 60);
  label(ctx, 'GUINNESS RECORD', 540, 260, 116, t, wt(10, 'guinness') - .2, '#ffd23a', wt(10, 'longest') - .2); label(ctx, 'LONGEST EVER', 540, 260, 136, t, wt(10, 'longest') - .2, '#ffffff');
} });
// [11] 1990: they suddenly stopped; no one knows why
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); farm(ctx, t, cam, { top: '#e8a868', bot: '#f8e0c0' }); applyCam(ctx, cam, 1); const st = t > wt(11, 'stopped') - .1; osborne(ctx, { x: 420, y: G + 220, s: 720, old: true, hic: st ? 0 : t * 4.2, arms: st ? { L: [.3, -.1], R: [.3, -.1] } : { L: [.3, -.1], R: [1.4, -.4] }, face: { eyes: st ? 'wide' : 'half', mouth: st ? 'o' : 'flat' } });
  calendarY(ctx, 840, 820, 220, '1990'); if (!st) hicLoop(ctx, t, 640, 620, .67, 70); else { text(ctx, '...', 660, 600, 100, '#ffffff', INK, 10); qmark(ctx, 260, 560, 110); }
  label(ctx, '1990', 540, 260, 160, t, wt(11, '1990') - .2, '#ffffff', wt(11, 'stopped') - .1); label(ctx, 'SILENCE', 540, 260, 160, t, wt(11, 'stopped') - .1, '#4ad06a', wt(11, 'no') - .1); label(ctx, 'NOBODY KNOWS WHY', 540, 260, 96, t, wt(11, 'no') - .1, '#ffd23a');
} });
