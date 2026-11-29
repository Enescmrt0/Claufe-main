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
// [0] girl survived lightning, changed science
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); cliffs2(ctx, t, cam, { ammo: true }); applyCam(ctx, cam, 1); ichthyo(ctx, 640, 1180, 640, 1); mary(ctx, { x: 260, y: G + 220, s: 620, hammer: -.3, basket: true, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin' } });
  label(ctx, 'STRUCK BY LIGHTNING', 540, 260, 96, t, wt(0, 'lightning') - .2, '#ffd23a', wt(0, 'change') - .2); label(ctx, 'CHANGED SCIENCE', 540, 260, 112, t, wt(0, 'change') - .2, '#ffffff');
} });
// [1] born 1799, Lyme Regis, England
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); cliffs2(ctx, t, cam); applyCam(ctx, cam, 1); mary(ctx, { x: 540, y: G + 220, s: 520, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'happy', mouth: 'smile' } });
  chapterTag(ctx, t, S(1) + .05, 'ENGLAND, 1799'); label(ctx, 'MARY ANNING', 540, 260, 140, t, wt(1, 'mary') - .2, '#ffffff', wt(1, 'lyme') - .2); label(ctx, 'LYME REGIS', 540, 260, 150, t, wt(1, 'lyme') - .2, '#9ad8ff');
} });
// [2] lightning hit the tree; three women died; Mary survived
SHOTS.push({ start: S(2), end: S(3), tr: 'cut', draw(ctx, lt, t) {
  const lz = wt(2, 'lightning'); const z = t > lz && t < lz + .5; const cam = camA(t, lt, { z: 1.02, dz: .03, shake: z ? 14 : 2 }); applyCam(ctx, cam, .08); drawSky(ctx, '#3a4454', '#7a8494', -400, 1300); applyCam(ctx, cam, 1); ctx.fillStyle = '#5a7a4a'; ctx.fillRect(-1000, 1000, 3100, 1200); line(ctx, -1000, 1000, 2100, 1000, 6);
  tree(ctx, 540, 1040, 700, t > lz); if (z) { bolt(ctx, 520, -200, 540, 560, 4, 20); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5 * (1 - (t - lz) / .5); ctx.fillStyle = '#f0f4ff'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); } if (t > lz) for (let i = 0; i < 3; i++) puff(ctx, 460 + i * 80, 500 - i * 40, 70, t, '#8a8a8a', i, .5);
  cradle(ctx, 540, 1180, 220); if (t > wt(2, 'mary') - .2) { burst(ctx, 500, 1080, 60, 8, '#ffd23a', 3); }
  label(ctx, 'LIGHTNING', 540, 260, 160, t, lz - .1, '#ffd23a', wt(2, 'mary') - .2); label(ctx, 'MARY SURVIVED', 540, 260, 130, t, wt(2, 'mary') - .2, '#4ad06a');
} });
// [3] poor family; hunted fossils on cliffs; sold to tourists
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(3, 'sold') - .15 ? 0 : 1;
  if (ph === 0) { cliffs2(ctx, t, cam, { ammo: true }); applyCam(ctx, cam, 1); mary(ctx, { x: 480, y: G + 220, s: 600, lean: .35, hammer: -1.0 + Math.abs(Math.sin(t * 6)) * 1.2, basket: true, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'squint', mouth: 'flat', look: [1, 1] } }); label(ctx, 'VERY POOR', 540, 260, 150, t, wt(3, 'very') - .2, '#9a9aa8', wt(3, 'hunted') - .1); label(ctx, 'FOSSIL HUNTING', 540, 260, 116, t, wt(3, 'hunted') - .1, '#ffd23a'); }
  else { stall(ctx, t, cam); applyCam(ctx, cam, 1); mary(ctx, { x: 420, y: G + 220, s: 560, arms: { L: [.3, -.1], R: [1.6, .2] }, face: { eyes: 'happy', mouth: 'smile', look: [1, 0] } }); gentleman(ctx, { x: 860, y: G + 220, s: 600, flip: -1, arms: { L: [.3, -.1], R: [1.4, .2] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 0] } }, 1); label(ctx, 'SOLD TO TOURISTS', 540, 260, 110, t, wt(3, 'sold') - .1, '#4ad06a'); }
} });
// [4] 1811: brother found a skull; Mary, 12, dug out the skeleton
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); cliffs2(ctx, t, cam); applyCam(ctx, cam, 1); const k = clamp((t - wt(4, 'dug') + .3) / 1.4); const skullOnly = t < wt(4, 'mary') - .2;
  ctx.save(); rrect(ctx, 160, 1080, 860, 220, 20); fillStroke(ctx, '#8a8a78', 6); ctx.restore(); ichthyo(ctx, 600, 1190, 760, skullOnly ? .02 : Math.max(.05, k)); if (skullOnly) { const b = { x: 300, y: G + 220, s: 600, cols: ['#4a5a7a', '#4a5a7a'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [1.6, .3] }, face: { eyes: 'wide', mouth: 'o', look: [1, 0] } }; drawStick(ctx, b); flatCap(ctx, b, '#3a3a3a'); } else mary(ctx, { x: 240, y: G + 220, s: 560, hammer: -1.0 + Math.abs(Math.sin(t * 6)) * 1.2, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'squint', mouth: 'teeth', look: [1, 1] } });
  chapterTag(ctx, t, S(4) + .05, '1811'); label(ctx, 'A STRANGE SKULL', 540, 260, 110, t, wt(4, 'strange') - .3, '#ffffff', wt(4, 'mary') - .2); label(ctx, 'MARY, AGE 12', 540, 260, 130, t, wt(4, 'mary') - .2, '#ffd23a');
} });
// [5] an ichthyosaur, giant sea reptile
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); applyCam(ctx, cam, .08); const g = ctx.createLinearGradient(0, -400, 0, 1900); g.addColorStop(0, '#3a8ac0'); g.addColorStop(1, '#0a2a4a'); ctx.fillStyle = g; ctx.fillRect(-1000, -800, 3100, 3000); applyCam(ctx, cam, 1); for (let i = 0; i < 20; i++) { const r = rng(i + 3); circle(ctx, r() * 1080, (r() * 2000 - t * 60) % 2000, 4 + r() * 6); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fill(); }
  ctx.save(); ctx.translate(540 + Math.sin(t) * 40, 860); ctx.beginPath(); ctx.moveTo(380, 0); ctx.quadraticCurveTo(200, -120, -200, -60); ctx.lineTo(-380, -140); ctx.lineTo(-330, 0); ctx.lineTo(-380, 120); ctx.lineTo(-200, 60); ctx.quadraticCurveTo(200, 120, 380, 0); ctx.closePath(); fillStroke(ctx, '#4a7a8a', 8); circle(ctx, 240, -20, 30); fillStroke(ctx, '#ffffff', 5); circle(ctx, 246, -20, 14); ctx.fillStyle = INK; ctx.fill(); path(ctx, [[0, -90], [60, -170], [80, -80]]); fillStroke(ctx, '#4a7a8a', 6); ctx.restore();
  label(ctx, 'ICHTHYOSAUR', 540, 260, 140, t, wt(5, 'ichthyosaur') - .2, '#ffd23a', wt(5, 'giant') - .2); label(ctx, 'A SEA REPTILE', 540, 260, 130, t, wt(5, 'giant') - .2, '#9ad8ff');
} });
// [6] first complete plesiosaur
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); cliffs2(ctx, t, cam); applyCam(ctx, cam, 1); plesio(ctx, 600, 1180, 900, t); mary(ctx, { x: 200, y: G + 220, s: 520, arms: { L: [.3, -.1], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin', look: [1, 0] } });
  chapterTag(ctx, t, S(6) + .05, '1823'); label(ctx, 'PLESIOSAUR', 540, 260, 150, t, wt(6, 'plesiosaur') - .3, '#ffd23a', wt(6, 'neck') - .2); label(ctx, 'NECK LIKE A SNAKE', 540, 260, 104, t, wt(6, 'neck') - .2, '#ffffff');
} });
// [7] flying reptile
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); cliffs2(ctx, t, cam, { top: '#9ac8ee' }); applyCam(ctx, cam, 1); ptero(ctx, 600, 680 + Math.sin(t * 2) * 30, 640, t); mary(ctx, { x: 260, y: G + 220, s: 520, arms: { L: [.3, -.1], R: [2.7, -.3] }, face: { eyes: 'wide', mouth: 'o', look: [1, -1] } });
  chapterTag(ctx, t, S(7) + .05, '1828'); label(ctx, 'A FLYING REPTILE', 540, 260, 108, t, wt(7, 'flying') - .2, '#ffd23a');
} });
// [8] scientists came from all over Europe
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); stall(ctx, t, cam); applyCam(ctx, cam, 1); mary(ctx, { x: 300, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'happy', mouth: 'smile', look: [1, 0] } }); for (let i = 0; i < 3; i++) gentleman(ctx, { x: 620 + i * 160, y: G + 220, s: 540, flip: -1, arms: { L: [.3, -.1], R: i === 1 ? { ik: [.35, -.45] } : [.3, -.1] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 0] } }, i);
  label(ctx, 'FROM ALL OVER EUROPE', 540, 260, 82, t, wt(8, 'europe') - .3, '#ffffff', wt(8, 'learn') - .2); label(ctx, 'TO LEARN FROM HER', 540, 260, 104, t, wt(8, 'learn') - .2, '#ffd23a');
} });
// [9] as a woman, not allowed in the Geological Society
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); socDoor(ctx, t, cam); applyCam(ctx, cam, 1); mary(ctx, { x: 280, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [1.5, .2] }, face: { eyes: 'half', mouth: 'frown', look: [1, 0] } }); gentleman(ctx, { x: 640, y: G + 220, s: 620, flip: -1, arms: { L: [.3, -.1], R: [2.0, .6] }, face: { eyes: 'squint', mouth: 'flat', look: [-1, 0] } }, 0);
  stamp(ctx, 540, 720, 'MEN ONLY', cue(t, wt(9, 'not') - .1, .25), '#e0392f', -.12); label(ctx, 'NOT ALLOWED', 540, 260, 150, t, wt(9, 'not') - .2, '#e0392f');
} });
// [10] men published her discoveries, left her name out
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#d8c8a8', '#a8946a'); applyCam(ctx, cam, 1); paperSci(ctx, 680, 820, 440, 1, cue(t, wt(10, 'left') - .2, .5)); gentleman(ctx, { x: 240, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'squint', mouth: 'smirk', look: [1, 0] } }, 1);
  label(ctx, 'PUBLISHED BY MEN', 540, 260, 108, t, wt(10, 'published') - .2, '#ffffff', wt(10, 'left') - .2); label(ctx, 'HER NAME? GONE', 540, 260, 116, t, wt(10, 'left') - .2, '#e0392f');
} });
// [11] remembered as one of the most important women in science
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); bgFlat(ctx, '#3a2a4a', '#1a1424'); applyCam(ctx, cam, 1); for (let i = 0; i < 12; i++) { ctx.save(); ctx.globalAlpha = .08; ctx.translate(540, 820); ctx.rotate(i / 12 * TAU + t * .2); path(ctx, [[0, 0], [-90, -1400], [90, -1400]]); ctx.fillStyle = '#ffd23a'; ctx.fill(); ctx.restore(); } portrait(ctx, 540, 820, 440, t); ammonite(ctx, 200, 1180, 70); ammonite(ctx, 880, 1180, 70);
  label(ctx, 'TODAY', 540, 260, 160, t, wt(11, 'today') - .2, '#ffffff', wt(11, 'important') - .2); label(ctx, 'A SCIENCE LEGEND', 540, 260, 110, t, wt(11, 'important') - .2, '#ffd23a');
} });
