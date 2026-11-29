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
// [0] 1978: put his head in a particle accelerator and lived
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); tunnel(ctx, t, cam, { beam: 1 }); applyCam(ctx, cam, 1); bugorski(ctx, { x: 560, y: G + 220, s: 620, lean: .35, arms: { L: [.3, -.1], R: [1.2, .3] }, face: { eyes: 'wide', mouth: 'o' } }); beamLine(ctx, -100, 960, 520, 960, t); beamLine(ctx, 620, 1000, 1200, 1100, t);
  chapterTag(ctx, t, .05, 'USSR, 1978'); label(ctx, 'HEAD IN THE BEAM', 540, 260, 106, t, wt(0, 'head') - .2, '#9ad8ff', wt(0, 'lived') - .2); label(ctx, '...AND LIVED', 540, 260, 140, t, wt(0, 'lived') - .2, '#4ad06a');
} });
// [1] Anatoly Bugorski, biggest accelerator in the USSR
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); controlRoom(ctx, t, cam); applyCam(ctx, cam, 1); bugorski(ctx, { x: 540, y: G + 220, s: 720, arms: { L: [.3, -.1], R: [2.2, .4] }, face: { eyes: 'happy', mouth: 'smile' } });
  label(ctx, 'ANATOLY BUGORSKI', 540, 260, 100, t, wt(1, 'anatoly') - .2, '#ffffff', wt(1, 'biggest') - .1); label(ctx, 'U-70 ACCELERATOR', 540, 260, 106, t, wt(1, 'biggest') - .1, '#ffd23a');
} });
// [2] machine broken; he leaned in to check
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); tunnel(ctx, t, cam); applyCam(ctx, cam, 1); const k = cue(t, wt(2, 'leaned') - .1, .8); bugorski(ctx, { x: 520, y: G + 220, s: 640, lean: .45 * k, arms: { L: [.3, -.1], R: [1.3, .2] }, face: { eyes: 'squint', mouth: 'flat', look: [1, 0] } }); if (t < wt(2, 'leaned')) { text(ctx, '⚠', 860, 700, 120, '#ffd23a', INK, 8); }
  label(ctx, 'BROKEN MACHINE', 540, 260, 116, t, wt(2, 'broken') - .2, '#ffd23a', wt(2, 'leaned') - .1); label(ctx, 'HE LEANED IN', 540, 260, 130, t, wt(2, 'leaned') - .1, '#ffffff');
} });
// [3] safety failed; beam still on
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); controlRoom(ctx, t, cam, { fail: true }); applyCam(ctx, cam, 1); rrect(ctx, 290, 860, 500, 200, 16); fillStroke(ctx, '#1a1a22', 7); text(ctx, 'SAFETY: OFF', 540, 920, 54, '#ff3a2a', INK, 0); text(ctx, t > wt(3, 'beam') - .2 ? 'BEAM: ON' : 'BEAM: ...', 540, 1000, 54, '#4ad0ff', INK, 0);
  label(ctx, 'SAFETY FAILED', 540, 260, 124, t, wt(3, 'safety') - .2, '#e0392f', wt(3, 'beam') - .2); label(ctx, 'BEAM STILL ON', 540, 260, 124, t, wt(3, 'beam') - .2, '#9ad8ff');
} });
// [4] protons near light speed through back of head, out of nose
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#1a2030', '#0a0e18'); applyCam(ctx, cam, 1); const k = clamp((t - wt(4, 'went') + .2) / 1.6);
  headX(ctx, 540, 860, 260, t, k); if (t < wt(4, 'went')) { text(ctx, '~ SPEED OF LIGHT', 540, 1490, 56, '#9ad8ff', INK, 8); beamLine(ctx, -100, 600, lerp(-100, 300, clamp((t - S(4)) / 1.5)), lerp(600, 690, clamp((t - S(4)) / 1.5)), t); }
  label(ctx, 'PROTON BEAM', 540, 260, 140, t, wt(4, 'beam') - .2, '#9ad8ff', wt(4, 'back') - .2); label(ctx, 'IN THE BACK...', 540, 260, 130, t, wt(4, 'back') - .2, '#ffffff', wt(4, 'nose') - .2); label(ctx, '...OUT THE NOSE', 540, 260, 124, t, wt(4, 'nose') - .2, '#ffd23a');
} });
// [5] flash brighter than a thousand suns; no pain
SHOTS.push({ start: S(5), end: S(6), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const f = cue(t, wt(5, 'flash') - .1, .2) * (1 - clamp((t - wt(5, 'suns') - .3) / .6)); tunnel(ctx, t, cam); applyCam(ctx, cam, 1); bugorski(ctx, { x: 540, y: G + 220, s: 700, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: f > .3 ? 'closed' : 'normal', mouth: f > .3 ? 'o' : 'smile' } }); sunsFlash(ctx, f);
  if (t > wt(5, 'no') - .2) { text(ctx, 'PAIN: 0', 820, 620, 70, '#4ad06a', INK, 10); }
  label(ctx, '1,000 SUNS', 540, 260, 150, t, wt(5, 'flash') - .1, '#ffb43a', wt(5, 'no') - .2); label(ctx, 'NO PAIN', 540, 260, 160, t, wt(5, 'no') - .2, '#4ad06a');
} });
// [6] left side of face swelled up like a balloon
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05 + lt * .03, dz: 0, y: 880 }); bgFlat(ctx, '#e8d8c8', '#c8b098'); applyCam(ctx, cam, 1); const k = clamp((t - wt(6, 'swelled') + .2) / 1.0); bugorski(ctx, { x: 540, y: G + 420, s: 1100, swell: k * 1.2, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: 'flat' } });
  label(ctx, 'LEFT SIDE SWELLS', 540, 260, 104, t, wt(6, 'left') - .2, '#e0392f');
} });
// [7] skin peeled along the path of the beam
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05, dz: .02, y: 880 }); bgFlat(ctx, '#e8d8c8', '#c8b098'); applyCam(ctx, cam, 1); const d = 1 + Math.floor(clamp((t - S(7)) / 2.2) * 4); bugorski(ctx, { x: 540, y: G + 420, s: 1100, swell: .9, mark: cue(t, wt(7, 'peeled') - .2, .8), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'frown' } });
  text(ctx, `DAY ${d}`, 860, 560, 64, '#ffffff', INK, 10); label(ctx, 'THE BEAM PATH', 540, 260, 124, t, wt(7, 'path') - .3, '#e0392f');
} });
// [8] hundreds of times deadly dose; doctors expected death
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(8, 'doctors') - .15 ? 0 : 1;
  if (ph === 0) { bgFlat(ctx, '#2a2a34', '#121218'); applyCam(ctx, cam, 1); radSign(ctx, 540, 560, 110); doseBars(ctx, clamp((t - wt(8, 'hundreds') + .2) / 1.4), t); label(ctx, 'HUNDREDS OF TIMES', 540, 260, 96, t, wt(8, 'hundreds') - .2, '#ffd23a'); }
  else { hospital(ctx, t, cam); applyCam(ctx, cam, 1); hospBed(ctx, 420, G + 60, 520); bugorski(ctx, { x: 640, y: G - 150, s: 420, lean: -1.5, shadow: false, swell: .8, mark: 1, arms: { L: [.5, -.3], R: [.5, -.3] }, face: { eyes: 'closed', mouth: 'flat' }, glasses: false }); for (let i = 0; i < 2; i++) doctor(ctx, { x: 760 + i * 170, y: G + 220, s: 560, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'frown', look: [-1, 0] } }); label(ctx, 'EXPECTED TO DIE', 540, 260, 110, t, wt(8, 'doctors') - .1, '#9a9aa8'); }
} });
// [9] but he did not die
SHOTS.push({ start: S(9), end: S(10), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .04 }); hospital(ctx, t, cam); applyCam(ctx, cam, 1); hospBed(ctx, 420, G + 60, 520); bugorski(ctx, { x: 420, y: G - 100, s: 560, swell: .7, mark: 1, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' }, shadow: false }); for (let i = 0; i < 2; i++) doctor(ctx, { x: 760 + i * 170, y: G + 220, s: 560, flip: -1, arms: { L: [2.8, -1.4], R: [2.8, -1.4] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 0] } });
  label(ctx, 'HE LIVED', 540, 260, 160, t, wt(9, 'not') - .3, '#4ad06a');
} });
// [10] lost left-ear hearing; left face stopped moving
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#4a5a6a', '#2a3440'); applyCam(ctx, cam, 1); const ph = t < wt(10, 'and') - .1 ? 0 : 1;
  if (ph === 0) { earX(ctx, 540, 820, 360); label(ctx, 'LEFT EAR: DEAF', 540, 260, 116, t, wt(10, 'lost') - .2, '#ffffff'); }
  else { bugorski(ctx, { x: 540, y: G + 420, s: 1100, mark: .6, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', eyesL: 'normal', eyesR: 'half', mouth: 'smirk' } }); label(ctx, 'HALF FACE FROZEN', 540, 260, 104, t, wt(10, 'face') - .3, '#9ad8ff'); }
} });
// [11] mind still worked; back to work; finished PhD
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); controlRoom(ctx, t, cam); applyCam(ctx, cam, 1); const phd = t > wt(11, 'phd') - .4; bugorski(ctx, { x: 340, y: G + 220, s: 680, mark: .5, arms: phd ? { L: [.3, -.1], R: [2.6, .2] } : { L: [.3, -.1], R: [1.4, .2] }, face: { eyes: 'happy', mouth: 'smile' } });
  if (phd) diploma(ctx, 760, 820, 380, backOut(cue(t, wt(11, 'phd') - .4, .4))); else { ctx.save(); ctx.translate(760, 760); circle(ctx, 0, 0, 120); fillStroke(ctx, '#f0b8c0', 7); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-60 + i * 40, (i % 2) * 30 - 10, 40, 0, Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = '#c88898'; ctx.stroke(); } ctx.restore(); text(ctx, '✓', 900, 640, 90, '#4ad06a', INK, 8); }
  label(ctx, 'MIND: OK', 540, 260, 160, t, wt(11, 'mind') - .2, '#4ad06a', wt(11, 'phd') - .4); label(ctx, 'FINISHED HIS PHD', 540, 260, 106, t, wt(11, 'phd') - .4, '#ffd23a');
} });
