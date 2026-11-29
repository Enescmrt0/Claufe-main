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
// [0] 1888: a stray dog walked into a post office and never left
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); postOffice(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - wt(0, 'walked') + .2) / 1.6); owney(ctx, lerp(-150, 520, k), G + 180, 360, { t, walk: k < 1, wag: k >= 1, eyes: k >= 1 ? 'happy' : 'normal' }); for (let i = 0; i < 3; i++) mailBag(ctx, 760 + i * 90, G + 180, 200, (i - 1) * .1);
  chapterTag(ctx, t, .05, 'NEW YORK, 1888'); label(ctx, 'A STRAY DOG', 540, 260, 140, t, wt(0, 'stray') - .2, '#ffffff', wt(0, 'never') - .1); label(ctx, 'NEVER LEFT', 540, 260, 150, t, wt(0, 'never') - .1, '#ffd23a');
} });
// [1] named Owney; slept on the mail bags
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); postOffice(ctx, t, cam); applyCam(ctx, cam, 1); const sl = t > wt(1, 'sleep') - .2;
  if (!sl) { for (let i = 0; i < 2; i++) clerk(ctx, { x: 260 + i * 560, y: G + 220, s: 600, flip: i ? -1 : 1, arms: { L: [.3, -.1], R: [1.4, .4] }, face: { eyes: 'happy', mouth: 'grin', look: [i ? -1 : 1, 0] } }, i); owney(ctx, 540, G + 200, 420, { sit: true, t, wag: true, eyes: 'happy', mouth: 'open' }); }
  else { for (let i = 0; i < 4; i++) mailBag(ctx, 300 + i * 160, G + 180, 280, (i - 1.5) * .25); owney(ctx, 540, G - 50, 300, { sit: true, t, eyes: 'closed' }); drawZs(ctx, 640, 820, t, 1.2, '#ffffff'); }
  label(ctx, 'OWNEY', 540, 260, 170, t, wt(1, 'owney') - .3, '#ffd23a', wt(1, 'sleep') - .2); label(ctx, 'BED: MAIL BAGS', 540, 260, 124, t, wt(1, 'sleep') - .2, '#ffffff');
} });
// [2] he loved the bags; jumped on the train
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(2, 'so') - .1 ? 0 : 1;
  if (ph === 0) { postOffice(ctx, t, cam); applyCam(ctx, cam, 1); mailBag(ctx, 640, G + 180, 380, .1); owney(ctx, 420, G + 180, 380, { t, wag: true, eyes: 'happy', mouth: 'open' }); for (let i = 0; i < 3; i++) drawHeart(ctx, 560 + i * 60, 760 - ((t * 60 + i * 40) % 120), 30); label(ctx, 'HE LOVED THE BAGS', 540, 260, 92, t, wt(2, 'loved') - .2, '#ff8ab0'); }
  else { countryside(ctx, t, cam, {}); applyCam(ctx, cam, 1); const k = clamp((t - wt(2, 'jumped') + .1) / .6); mailTrain(ctx, 560, 1150, 900, t); if (k < 1) owney(ctx, lerp(940, 800, k), 1250 - Math.sin(k * Math.PI) * 220 - k * 160, 140, { t, walk: true }); else owney(ctx, 800, 1090, 140, { sit: true, t, wag: true, eyes: 'happy' }); label(ctx, 'ALL ABOARD', 540, 260, 150, t, wt(2, 'jumped') - .3, '#ffd23a'); }
} });
// [3] did it again and again
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .02 }); countryside(ctx, t, cam, { top: ['#7ab8e8', '#e8a868', '#3a4a7a'][Math.floor((t - S(3)) * 1.5) % 3] }); applyCam(ctx, cam, 1); mailTrain(ctx, 540, 1150, 900, t, 1);
  label(ctx, 'AGAIN', 540, 260, 170, t, wt(3, 'again') - .2, '#ffffff', wt(3, 'again', 1) - .2); label(ctx, 'AND AGAIN', 540, 260, 160, t, wt(3, 'again', 1) - .2, '#ffd23a');
} });
// [4] clerks all over America passed him train to train
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(4, 'passing') - .1 ? 0 : 1;
  if (ph === 0) { mailCar(ctx, t, cam); applyCam(ctx, cam, 1); for (let i = 0; i < 2; i++) clerk(ctx, { x: 240 + i * 600, y: G + 220, s: 600, flip: i ? -1 : 1, arms: { L: [.3, -.1], R: [1.6, .6] }, face: { eyes: 'happy', mouth: 'smile', look: [i ? -1 : 1, 0] } }, i); owney(ctx, 540, G + 180, 320, { sit: true, t, wag: true, eyes: 'happy', tags: .3 }); label(ctx, 'CLERKS EVERYWHERE', 540, 260, 90, t, wt(4, 'clerks') - .2, '#ffffff'); }
  else { usMap2(ctx, t, cam, clamp((t - wt(4, 'passing') + .2) / 1.8) * .5); applyCam(ctx, cam, 1); label(ctx, 'TRAIN TO TRAIN', 540, 260, 130, t, wt(4, 'passing') - .1, '#ffd23a'); }
} });
// [5] every place added a tag to his collar
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.08 + lt * .04, dz: 0, y: 880 }); bgFlat(ctx, '#e8d8b0', '#c8b080'); applyCam(ctx, cam, 1); const n = clamp((t - wt(5, 'added') + .3) / 2.2); owney(ctx, 540, G + 260, 760, { sit: true, t, tags: n, eyes: 'happy', wag: true }); const towns = ['CHICAGO', 'DENVER', 'BOSTON', 'OMAHA']; towns.forEach((s, i) => { if (n > i / 4) bigTag(ctx, 180 + i * 240, 520 + (i % 2) * 90, 90, s.slice(0, 3), backOut(clamp((n - i / 4) * 4)), ['#d8b040', '#b8bcc4', '#c87a3a', '#d8b040'][i]); });
  label(ctx, 'A TAG FOR EACH STOP', 540, 260, 84, t, wt(5, 'tag') - .3, '#ffd23a');
} });
// [6] tags too heavy: Postmaster General gave him a harness
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); postOffice(ctx, t, cam); applyCam(ctx, cam, 1); const h = t > wt(6, 'harness') - .2; owney(ctx, 600, G + 180, 440, { t, tags: 1, harness: h ? 1 : 0, eyes: h ? 'happy' : 'closed', mouth: h ? 'open' : '', wag: h }); if (!h) { ctx.save(); ctx.translate(600 + 440 * .34, G + 180 - 440 * .6 + 70); for (let i = 0; i < 6; i++) { circle(ctx, i * 18 - 40, 30 + i * 6, 16); fillStroke(ctx, '#d8b040', 4); } ctx.restore(); sweat(ctx, 760, 820, 30); }
  const pm = { x: 240, y: G + 220, s: 640, cols: ['#2a2a32', '#2a2a32'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [1.5, .3] }, face: { eyes: 'happy', mouth: 'smile', look: [1, 0] } }; drawStick(ctx, pm); topHat(ctx, pm); moustache(ctx, pm);
  label(ctx, 'TOO HEAVY', 540, 260, 160, t, wt(6, 'heavy') - .3, '#e0392f', wt(6, 'postmaster') - .1); label(ctx, 'A SPECIAL HARNESS', 540, 260, 104, t, wt(6, 'harness') - .2, '#ffd23a');
} });
// [7] trains crashed often; no train with Owney was ever wrecked
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(7, 'but') - .1 ? 0 : 1; countryside(ctx, t, cam, { top: ph ? '#7ab8e8' : '#7a6a6a', bot: ph ? '#f0ecd8' : '#c8b8a8' }); applyCam(ctx, cam, 1);
  if (ph === 0) { crash(ctx, 540, 1100, 600, .6 + .4 * Math.sin(t * 2)); label(ctx, 'CRASHES WERE COMMON', 540, 260, 78, t, wt(7, 'crashed') - .2, '#e0392f'); }
  else { mailTrain(ctx, 540, 1150, 900, t, 1); stamp(ctx, 540, 640, 'NEVER WRECKED', cue(t, wt(7, 'wrecked') - .1, .25), '#4ad06a', -.1); label(ctx, 'WITH OWNEY ON BOARD', 540, 260, 80, t, wt(7, 'owney') - .3, '#ffffff'); }
} });
// [8] good luck charm
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03 + lt * .03, dz: 0 }); bgFlat(ctx, '#3a8a4a', '#1a4a24'); applyCam(ctx, cam, 1); for (let i = 0; i < 6; i++) { const a = t + i * TAU / 6; clover(ctx, 540 + Math.cos(a) * 360, 820 + Math.sin(a) * 220, 70); } owney(ctx, 540, G + 180, 520, { sit: true, t, tags: 1, harness: 1, eyes: 'happy', mouth: 'open', wag: true });
  label(ctx, 'GOOD LUCK CHARM', 540, 260, 100, t, wt(8, 'good') - .3, '#4ad06a');
} });
// [9] 1895: around the world in about 4 months
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const k = clamp((t - wt(9, 'went')) / (S(10) - wt(9, 'went') - .3)); globeRoute(ctx, t, cam, k); applyCam(ctx, cam, 1); if (t > wt(9, 'steamship') - .3) steamship(ctx, 820, 1380, 260, t); bigNum(ctx, '~4 MONTHS', 540, 1460, 90, cue(t, wt(9, '4') - .2, .3), '#ffd23a');
  chapterTag(ctx, t, S(9) + .05, '1895'); label(ctx, 'AROUND THE WORLD', 540, 260, 96, t, wt(9, 'around') - .2, '#ffffff');
} });
// [10] 1,000+ tags and medals
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); bgFlat(ctx, '#e8d8b0', '#c8b080'); applyCam(ctx, cam, 1); const n = Math.floor(60 * clamp((t - S(10)) / 2)); for (let i = 0; i < n; i++) { const r = rng(i + 3); bigTag(ctx, 80 + r() * 920, 480 + r() * 860, 40 + r() * 20, '', 1, ['#d8b040', '#b8bcc4', '#c87a3a'][i % 3]); } owney(ctx, 540, G + 180, 440, { sit: true, t, tags: 1, harness: 1, eyes: 'happy', mouth: 'open' });
  label(ctx, '1,000+ TAGS', 540, 260, 150, t, wt(10, '1000') - .3, '#ffd23a');
} });
// [11] today at the Smithsonian
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); museumOwney(ctx, t, cam); applyCam(ctx, cam, 1);
  chapterTag(ctx, t, S(11) + .05, 'TODAY'); label(ctx, 'THE SMITHSONIAN', 540, 260, 116, t, wt(11, 'smithsonians') - .3, '#ffffff', wt(11, 'still') - .2); label(ctx, 'STILL WEARING THEM', 540, 260, 100, t, wt(11, 'still') - .2, '#ffd23a');
} });
