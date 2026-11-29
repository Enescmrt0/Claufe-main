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
const HK = [[S(2), 0], [S(3), 4], [S(4), 30], [S(5), 80], [S(7), 150], [S(8), 236], [wt(9, '264'), 264]];
const hrs = t => { if (t <= HK[0][0]) return 0; for (let i = 1; i < HK.length; i++) if (t < HK[i][0]) return Math.round(lerp(HK[i - 1][1], HK[i][1], (t - HK[i - 1][0]) / (HK[i][0] - HK[i - 1][0]))); return 264; };
const tiredAt = t => clamp(hrs(t) / 120) * 1.5;
// [0] 1964: 17-year-old awake 11 days
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); room60(ctx, t, cam, { night: true }); applyCam(ctx, cam, 1); bigClock(ctx, 820, 760, 140, t * 6); randy(ctx, { x: 380, y: G + 220, s: 720, t, tired: 1.5, arms: { L: [.5, -.3], R: [.5, -.3] }, face: { eyes: 'wide', mouth: 'flat' } });
  chapterTag(ctx, t, .05, '1964'); label(ctx, 'AGE 17', 540, 260, 150, t, wt(0, '17') - .2, '#ffffff', wt(0, '11') - .2); label(ctx, '11 DAYS AWAKE', 540, 260, 124, t, wt(0, '11') - .2, '#ffd23a');
} });
// [1] Randy Gardner, high school, San Diego, science fair
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); room60(ctx, t, cam); applyCam(ctx, cam, 1); randy(ctx, { x: 560, y: G + 220, s: 720, t, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'grin' } });
  label(ctx, 'RANDY GARDNER', 540, 260, 124, t, wt(1, 'randy') - .2, '#ffffff', wt(1, 'san') - .1); label(ctx, 'SAN DIEGO', 540, 260, 150, t, wt(1, 'san') - .1, '#9ad8ff', wt(1, 'science') - .1); label(ctx, 'SCIENCE FAIR', 540, 260, 140, t, wt(1, 'science') - .1, '#ffd23a');
} });
// [2] idea: break the record for staying awake
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); room60(ctx, t, cam); applyCam(ctx, cam, 1); randy(ctx, { x: 380, y: G + 220, s: 700, t, arms: { L: [.3, -.1], R: [2.8, -.2] }, face: { eyes: 'wide', mouth: 'grin' } }); drawBulb(ctx, 420, 520, 1.3, 1);
  ctx.save(); ctx.translate(780, 900); const s = 1 + .05 * Math.sin(t * 6); ctx.scale(s, s); text(ctx, 'WORLD', 0, -60, 70, '#ffd23a', INK, 10); text(ctx, 'RECORD', 0, 20, 70, '#ffd23a', INK, 10); ctx.restore(); hourCounter(ctx, 0, 1480);
  label(ctx, 'HIS IDEA?', 540, 260, 150, t, wt(2, 'his') - .2, '#ffffff', wt(2, 'break') - .1); label(ctx, 'NO SLEEP RECORD', 540, 260, 112, t, wt(2, 'break') - .1, '#ffd23a');
} });
// [3] friends took turns watching him
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const night = Math.sin(t * 2.2) > 0; const cam = camA(t, lt, { z: 1.02, dz: .03 }); room60(ctx, t, cam, { night }); applyCam(ctx, cam, 1); randy(ctx, { x: 540, y: G + 220, s: 640, t, tired: tiredAt(t), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'flat' } });
  friend(ctx, { x: 200, y: G + 220, s: 560, arms: { L: [.3, -.1], R: [1.6, -.2] }, face: { eyes: 'squint', mouth: 'flat', look: [1, 0] } }, 0); friend(ctx, { x: 880, y: G + 220, s: 560, flip: -1, arms: { L: [.3, -.1], R: [1.9, .4] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 0] } }, 1);
  hourCounter(ctx, hrs(t)); label(ctx, 'FRIENDS ON WATCH', 540, 260, 104, t, wt(3, 'friends') - .2, '#ffffff', wt(3, 'never') - .1); label(ctx, 'NO DOZING!', 540, 260, 140, t, wt(3, 'never') - .1, '#e0392f');
} });
// [4] day 2: can't focus eyes
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.1, dz: .03, y: 860 }); room60(ctx, t, cam); applyCam(ctx, cam, 1); const b = 6 + 4 * Math.sin(t * 3); ctx.save(); ctx.filter = `blur(${b}px)`; rrect(ctx, 560, 700, 380, 300, 8); fillStroke(ctx, '#f6f1e8', 6); for (let i = 0; i < 5; i++) line(ctx, 600, 760 + i * 46, 900, 760 + i * 46, 6, '#6a6a7a'); ctx.restore();
  randy(ctx, { x: 340, y: G + 220, s: 700, t, tired: .8, arms: { L: [.3, -.1], R: [1.5, -.3] }, face: { eyes: 'squint', mouth: 'flat', look: [1, 0] } }); hourCounter(ctx, hrs(t));
  label(ctx, 'DAY 2', 540, 260, 160, t, wt(4, 'day') - .2, '#ffffff', wt(4, 'focus') - .2); label(ctx, "CAN'T FOCUS", 540, 260, 140, t, wt(4, 'focus') - .2, '#ffd23a');
} });
// [5] day 4: hallucinations, street sign is a person
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); streetNight(ctx, t, cam); applyCam(ctx, cam, 1); const k = cue(t, wt(5, 'street') - .2, .6); streetSign(ctx, 760, G + 160, 640, k, t);
  randy(ctx, { x: 320, y: G + 220, s: 640, t, tired: 1.4, arms: { L: [.3, -.1], R: [1.4, -.2] }, face: { eyes: 'wide', mouth: k > .5 ? 'grin' : 'o', look: [1, 0] } }); if (k > .5) { rrect(ctx, 180, 520, 320, 120, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, 'HI BUDDY!', 340, 580, 46, '#2a2a3a', INK, 0); }
  hourCounter(ctx, hrs(t)); label(ctx, 'DAY 4', 540, 260, 160, t, wt(5, 'day') - .2, '#ffffff', wt(5, 'seeing') - .1); label(ctx, 'SEEING THINGS', 540, 260, 130, t, wt(5, 'seeing') - .1, '#c88aff');
} });
// [6] believed he was a famous football player
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#4a8a3a', '#2a5a22'); applyCam(ctx, cam, 1); for (let i = 0; i < 7; i++) line(ctx, -100, 600 + i * 160, 1200, 600 + i * 160, 6, 'rgba(255,255,255,.5)');
  const o = { x: 540, y: G + 220, s: 760, t, tired: 1.2, arms: { L: [.3, -.1], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' } }; randy(ctx, o); footballGear(ctx, o); ctx.save(); ctx.translate(800, 560); ctx.rotate(t * 3); ctx.beginPath(); ctx.ellipse(0, 0, 70, 42, 0, 0, TAU); fillStroke(ctx, '#8a4a2a', 7); line(ctx, -30, 0, 30, 0, 5, '#ffffff'); ctx.restore();
  hourCounter(ctx, hrs(t)); label(ctx, 'A FOOTBALL STAR?', 540, 260, 106, t, wt(6, 'famous') - .3, '#ffd23a');
} });
// [7] Stanford sleep scientist came
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); room60(ctx, t, cam); applyCam(ctx, cam, 1); dement(ctx, { x: 760, y: G + 220, s: 660, flip: -1, arms: { L: [.3, -.1], R: { ik: [.35, -.35] } }, face: { eyes: 'normal', mouth: 'smile', look: [-1, 0] } }); ctx.save(); ctx.translate(640, 920); ctx.rotate(-.1); rrect(ctx, -60, -80, 120, 160, 6); fillStroke(ctx, '#c8a878', 5); for (let i = 0; i < 4; i++) line(ctx, -40, -50 + i * 32, 40, -50 + i * 32, 4); ctx.restore();
  randy(ctx, { x: 300, y: G + 220, s: 620, t, tired: tiredAt(t), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'flat', look: [1, 0] } }); hourCounter(ctx, hrs(t));
  label(ctx, 'SLEEP SCIENTIST', 540, 260, 110, t, wt(7, 'sleep') - .2, '#ffffff', wt(7, 'stanford') - .1); label(ctx, 'FROM STANFORD', 540, 260, 124, t, wt(7, 'stanford') - .1, '#c8322c');
} });
// [8] last night: pinball, Randy won every game
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#2a1a3a', '#120a1e'); applyCam(ctx, cam, 1); const win = t > wt(8, 'won') - .2; pinball(ctx, 540, G + 200, 600, t, win);
  randy(ctx, { x: 240, y: G + 220, s: 600, t, tired: 1.5, arms: win ? { L: [2.6, .3], R: [2.6, .3] } : { L: { ik: [.4, -.2] }, R: { ik: [.45, -.2] } }, face: { eyes: win ? 'happy' : 'squint', mouth: win ? 'grin' : 'teeth' } }); dement(ctx, { x: 860, y: G + 220, s: 600, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: win ? 'wide' : 'normal', mouth: win ? 'o' : 'smile', look: [-1, 0] } });
  hourCounter(ctx, hrs(t)); label(ctx, 'PINBALL', 540, 260, 160, t, wt(8, 'pinball') - .2, '#c88aff', wt(8, 'won') - .2); label(ctx, 'RANDY WINS', 540, 260, 140, t, wt(8, 'won') - .2, '#4ad06a');
} });
// [9] 264 hours: press conference, spoke perfectly
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); pressRoom(ctx, t, cam); applyCam(ctx, cam, 1); randy(ctx, { x: 540, y: 1000, s: 520, t, tired: 1.5, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'normal', mouth: 'smile' } }); rrect(ctx, 200, 980, 680, 260, 8); fillStroke(ctx, '#6a4a2a', 8); for (let i = 0; i < 5; i++) { circle(ctx, 440 + i * 40, 820, 22); fillStroke(ctx, '#2a2a2a', 5); }
  hourCounter(ctx, hrs(t)); label(ctx, '264 HOURS', 540, 260, 150, t, wt(9, '264') - .2, '#e0392f', wt(9, 'press') - .1); label(ctx, 'PRESS CONFERENCE', 540, 260, 100, t, wt(9, 'press') - .1, '#ffffff');
} });
// [10] slept almost 15 hours
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); room60(ctx, t, cam, { night: true }); applyCam(ctx, cam, 1); bed(ctx, 560, G + 40, 640); randy(ctx, { x: 820, y: G - 100, s: 460, lean: -1.5, shadow: false, arms: { L: [.5, -.3], R: [.5, -.3] }, face: { eyes: 'closed', mouth: 'o' } }); rrect(ctx, 300, G - 210, 520, 110, 30); fillStroke(ctx, '#7ab0e0', 6); drawZs(ctx, 360, 760, t, 1.6, '#ffffff'); bigClock(ctx, 860, 620, 110, t * 14);
  label(ctx, 'SLEEP: 15 HOURS', 540, 260, 110, t, wt(10, 'slept') - .2, '#9ad8ff');
} });
// [11] Guinness stopped accepting sleep records
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); bgFlat(ctx, '#2a2a3a', '#14141e'); applyCam(ctx, cam, 1); guinnessBook(ctx, 540, 860, 640, cue(t, wt(11, 'stopped') - .2, .3));
  label(ctx, 'LONGER CLAIMS', 540, 260, 124, t, wt(11, 'others') - .2, '#ffffff', wt(11, 'guinness') - .1); label(ctx, 'TOO DANGEROUS', 540, 260, 124, t, wt(11, 'guinness') - .1, '#e0392f');
} });
