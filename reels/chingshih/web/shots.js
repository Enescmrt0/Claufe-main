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
// [0] most successful pirate in history was a woman
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); seaScene(ctx, t, cam); applyCam(ctx, cam, 1); for (let i = 0; i < 3; i++) junk(ctx, 160 + i * 380, 900 + i * 20, 300, t + i); chingShih(ctx, { x: 540, y: G + 220, s: 740, sword: 'up', arms: { L: [.3, -.1], R: [2.6, .3] }, face: { eyes: 'squint', mouth: 'smirk' } });
  label(ctx, 'GREATEST PIRATE', 540, 260, 110, t, wt(0, 'successful') - .2, '#ffffff', wt(0, 'woman') - .2); label(ctx, 'A WOMAN', 540, 260, 160, t, wt(0, 'woman') - .2, '#e0392f');
} });
// [1] Ching Shih, poor, southern China, ~1775
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); village(ctx, t, cam); applyCam(ctx, cam, 1); chingShih(ctx, { x: 540, y: G + 220, s: 680, cols: ['#8a7a5a', '#8a7a5a'], arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } });
  chapterTag(ctx, t, S(1) + .05, 'CHINA, ~1775'); label(ctx, 'CHING SHIH', 540, 260, 150, t, wt(1, 'ching') - .2, '#e0392f', wt(1, 'poor') - .1); label(ctx, 'BORN POOR', 540, 260, 150, t, wt(1, 'poor') - .1, '#ffffff');
} });
// [2] 1801: married pirate captain Zheng Yi
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); seaScene(ctx, t, cam, { top: '#d8786a', bot: '#f8d8b0' }); applyCam(ctx, cam, 1); junk(ctx, 540, 920, 640, t, {}); zhengYi(ctx, { x: 360, y: G + 220, s: 660, arms: { L: [.3, -.1], R: [1.2, .6] }, face: { eyes: 'squint', mouth: 'smirk', look: [1, 0] } }); chingShih(ctx, { x: 700, y: G + 220, s: 640, flip: -1, arms: { L: [.3, -.1], R: [1.2, .6] }, face: { eyes: 'happy', mouth: 'smile', look: [-1, 0] } }); drawHeart(ctx, 540, 640, 60);
  chapterTag(ctx, t, S(2) + .05, '1801'); label(ctx, 'ZHENG YI', 540, 260, 150, t, wt(2, 'zheng') - .2, '#ffffff'); label(ctx, 'A PIRATE CAPTAIN', 540, 260, 110, t, wt(2, 'powerful') - .2, '#ffd23a', wt(2, 'zheng') - .2);
} });
// [3] massive pirate alliance
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.0 + lt * .02, dz: 0 }); seaScene(ctx, t, cam); applyCam(ctx, cam, 1); const n = Math.floor(8 + clamp((t - S(3)) / 2) * 30); fleetDots(ctx, n, t);
  label(ctx, 'A PIRATE ALLIANCE', 540, 260, 104, t, wt(3, 'massive') - .3, '#e0392f');
} });
// [4] he died 1807; she took control
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(4, 'instead') - .15 ? 0 : 1; seaScene(ctx, t, cam, { top: ph ? '#b83a3a' : '#5a6a7a', bot: ph ? '#e8a868' : '#a8b0b8', sun: ph === 1 }); applyCam(ctx, cam, 1);
  if (ph === 0) { junk(ctx, 540, 940, 560, t); for (let i = 0; i < 3; i++) pirateM(ctx, { x: 240 + i * 300, y: G + 220, s: 480, flip: i === 2 ? -1 : 1, arms: { L: [.3, -.1], R: [1.5, .3] }, face: { eyes: 'squint', mouth: 'smirk', look: [i === 2 ? -1 : 1, 0] } }, i); chapterTag(ctx, t, S(4) + .05, '1807'); label(ctx, 'HE DIED', 540, 260, 160, t, wt(4, 'died') - .2, '#9a9aa8', wt(4, 'everyone') - .1); label(ctx, '"STEP ASIDE"', 540, 260, 140, t, wt(4, 'step') - .3, '#ffffff'); }
  else { junk(ctx, 540, 940, 560, t); chingShih(ctx, { x: 540, y: G + 220, s: 760, sword: 'up', arms: { L: [.3, -.1], R: [2.7, -.2] }, face: { eyes: 'squint', mouth: 'teeth' } }); label(ctx, 'SHE TOOK CONTROL', 540, 260, 108, t, wt(4, 'instead') - .1, '#e0392f'); }
} });
// [5] strict rules: disobey, lose your head
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#5a2a2a', '#2a1414'); applyCam(ctx, cam, 1); scrollRules(ctx, 540, 780, 900, 560, ['THE CODE', '1. OBEY ORDERS', '', '', ''], backOut(cue(t, wt(5, 'wrote') - .2, .4))); if (t > wt(5, 'lost') - .2) { stamp(ctx, 540, 860, 'OR LOSE YOUR HEAD', 1, '#e0392f', -.1); }
  label(ctx, 'STRICT RULES', 540, 260, 140, t, wt(5, 'strict') - .2, '#ffd23a');
} });
// [6] don't steal from villagers; harm a captive = execution
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#5a2a2a', '#2a1414'); applyCam(ctx, cam, 1); const r3 = t > wt(6, 'harm') - .2; scrollRules(ctx, 540, 800, 940, 520, ['THE CODE', '1. OBEY ORDERS', '2. NEVER ROB', 'FRIENDLY VILLAGES', r3 ? '3. HARM A CAPTIVE = DEATH' : ''], 1);
  label(ctx, 'PROTECT THE VILLAGES', 540, 260, 88, t, wt(6, 'steal') - .2, '#ffffff', wt(6, 'harm') - .2); label(ctx, 'OR BE EXECUTED', 540, 260, 116, t, wt(6, 'harm') - .2, '#e0392f');
} });
// [7] Red Flag Fleet: 1,000+ ships, tens of thousands
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.0 + lt * .03, dz: 0 }); seaScene(ctx, t, cam); applyCam(ctx, cam, 1); fleetDots(ctx, 70, t); bigNum(ctx, '1,000+ SHIPS', 540, 560, 100, cue(t, wt(7, 'thousand') - .2, .3), '#ffffff');
  label(ctx, 'RED FLAG FLEET', 540, 260, 120, t, wt(7, 'red') - .2, '#e0392f', wt(7, 'tens') - .2); label(ctx, 'TENS OF THOUSANDS', 540, 260, 98, t, wt(7, 'tens') - .2, '#ffd23a');
} });
// [8] Chinese navy attacked again and again; she won, captured ships
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03, shake: 5 }); seaScene(ctx, t, cam, { smoke: true, top: '#8a6a5a', bot: '#d8b898' }); applyCam(ctx, cam, 1); const win = t > wt(8, 'kept') - .2;
  junk(ctx, 280, 980, 480, t, { fire: (Math.sin(t * 6) > .5) ? 1 : 0 }); junk(ctx, 800, 1000, 460, t, { flip: true, sail: win && t > wt(8, 'captured') - .1 ? '#b81e2e' : '#e8c030', flag: '#e8c030', fire: (Math.sin(t * 6 + 2) > .6) ? 1 : 0 });
  label(ctx, 'CHINESE NAVY', 540, 260, 130, t, wt(8, 'chinese') - .2, '#e8c030', wt(8, 'kept') - .2); label(ctx, 'SHE KEPT WINNING', 540, 260, 108, t, wt(8, 'kept') - .2, '#e0392f', wt(8, 'captured') - .1); label(ctx, 'SHIPS CAPTURED', 540, 260, 116, t, wt(8, 'captured') - .1, '#ffffff');
} });
// [9] 1810: emperor gave up, offered peace
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#c8322c', '#7a1a1a'); applyCam(ctx, cam, 1); for (let i = 0; i < 2; i++) { rrect(ctx, 100 + i * 760, 300, 120, 940, 10); fillStroke(ctx, '#a81a1a', 7); } emperor(ctx, { x: 540, y: G + 220, s: 720, arms: { L: [.5, -.4], R: [2.0, .5] }, face: { eyes: 'half', mouth: 'frown' } });
  chapterTag(ctx, t, S(9) + .05, '1810'); label(ctx, 'THE EMPEROR', 540, 260, 140, t, wt(9, 'emperor') - .2, '#e8c030', wt(9, 'offered') - .1); label(ctx, 'OFFERS PEACE', 540, 260, 140, t, wt(9, 'offered') - .1, '#ffffff');
} });
// [10] negotiated: pirates pardoned, she kept her fortune
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#e8d0a0', '#c8a870'); applyCam(ctx, cam, 1); qingOfficer(ctx, { x: 820, y: G + 220, s: 620, flip: -1, arms: { L: [.3, -.1], R: [1.5, .4] }, face: { eyes: 'half', mouth: 'flat', look: [-1, 0] } }); chingShih(ctx, { x: 300, y: G + 220, s: 680, arms: { L: [.3, -.1], R: [1.5, .4] }, face: { eyes: 'squint', mouth: 'smirk', look: [1, 0] } }); if (t > wt(10, 'kept') - .2) chest(ctx, 540, G + 180, 260, 1);
  stamp(ctx, 540, 620, 'PARDONED', cue(t, wt(10, 'pardoned') - .1, .25), '#4ad06a', -.1); label(ctx, 'THE DEAL', 540, 260, 160, t, wt(10, 'negotiated') - .2, '#ffffff', wt(10, 'kept') - .2); label(ctx, 'KEPT HER FORTUNE', 540, 260, 104, t, wt(10, 'kept') - .2, '#ffd23a');
} });
// [11] gambling house; died peacefully at 68; undefeated
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); gamblingHall(ctx, t, cam); applyCam(ctx, cam, 1); chingShih(ctx, { x: 320, y: G + 220, s: 700, cols: ['#8a1a3a', '#8a1a3a'], arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'smirk' } });
  stamp(ctx, 700, 700, 'UNDEFEATED', cue(t, wt(11, 'undefeated') - .1, .25), '#ffd23a', -.12); label(ctx, 'A GAMBLING HOUSE', 540, 260, 106, t, wt(11, 'gambling') - .2, '#ffd23a', wt(11, 'died') - .2); label(ctx, 'DIED AT 68', 540, 260, 150, t, wt(11, 'died') - .2, '#ffffff');
} });
