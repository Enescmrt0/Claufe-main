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
const AK = [[S(6) + .5, 30], [S(7), 4000], [wt(7, 'feet') + .3, 16000], [S(9), 16000], [S(10), 300]];
const alt = t => { if (t <= AK[0][0]) return 30; for (let i = 1; i < AK.length; i++) if (t < AK[i][0]) return lerp(AK[i - 1][1], AK[i][1], (t - AK[i - 1][0]) / (AK[i][0] - AK[i - 1][0])); return 300; };
// [0] 1982: lawn chair to 16,000 ft
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); skyHigh(ctx, t, cam, { k: .5, rise: 200 }); applyCam(ctx, cam, 1); flyer(ctx, 540, 1150 + Math.sin(t * 1.5) * 20, 560, t, { larry: { shades: true, face: { eyes: 'wide', mouth: 'grin' } } }); airliner(ctx, lerp(1300, -300, clamp(t / 4.5)), 380, 360, -1); altMeter(ctx, lerp(0, 16000, clamp(t / 4.2)));
  chapterTag(ctx, t, .05, '1982'); label(ctx, 'A LAWN CHAIR', 540, 260, 130, t, wt(0, 'lawn') - .2, '#ffffff', wt(0, '16000') - .2); label(ctx, '16,000 FEET', 540, 260, 140, t, wt(0, '16000') - .2, '#ffd23a');
} });
// [1] Larry Walters dreamed of flying; eyesight too bad
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(1, 'but') - .1 ? 0 : 1; backyard(ctx, t, cam); applyCam(ctx, cam, 1);
  if (ph === 0) { larry(ctx, { x: 400, y: G + 220, s: 700, arms: { L: [.3, -.1], R: [2.7, -.3] }, face: { eyes: 'happy', mouth: 'smile', look: [1, -1] } }); airliner(ctx, lerp(-200, 1200, clamp((t - S(1)) / 3)), 400, 300); for (let i = 0; i < 3; i++) drawHeart(ctx, 620 + i * 60, 620 - ((t * 60 + i * 40) % 120), 30); label(ctx, 'LARRY WALTERS', 540, 260, 124, t, wt(1, 'larry') - .2, '#ffffff', wt(1, 'dreamed') - .1); label(ctx, 'DREAMED OF FLYING', 540, 260, 100, t, wt(1, 'dreamed') - .1, '#9ad8ff'); }
  else { larry(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'squint', mouth: 'frown' } }); specs(ctx, { x: 540, y: G + 220, s: 760 }); stamp(ctx, 540, 620, 'NO PILOT', cue(t, wt(1, 'pilot') - .2, .25), '#e0392f', -.1); label(ctx, 'BAD EYESIGHT', 540, 260, 130, t, wt(1, 'eyesight') - .2, '#e0392f'); }
} });
// [2] 45 weather balloons with helium
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); backyard(ctx, t, cam); applyCam(ctx, cam, 1); const n = Math.round(45 * clamp((t - wt(2, '45') + .3) / 2.0)); balloons(ctx, 540, 1100, 700, t, n, 0); larry(ctx, { x: 240, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [2.2, .3] }, face: { eyes: 'happy', mouth: 'grin', look: [1, -1] } });
  text(ctx, `${n}`, 860, 1380, 90, '#ffd23a', INK, 10); label(ctx, '45 BALLOONS', 540, 260, 140, t, wt(2, '45') - .2, '#ffffff', wt(2, 'helium') - .2); label(ctx, 'HELIUM', 540, 260, 160, t, wt(2, 'helium') - .2, '#9ad8ff');
} });
// [3] tied to an aluminum lawn chair, girlfriend's backyard, LA
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); backyard(ctx, t, cam); applyCam(ctx, cam, 1); balloons(ctx, 540, 960, 760, t, 45, 0); lawnChair(ctx, 540, 1080, 420); line(ctx, 540, 1100, 540, 1180, 6, '#8a6a3a'); rrect(ctx, 470, 1170, 140, 40, 6); fillStroke(ctx, '#5a5a5a', 5);
  label(ctx, 'A LAWN CHAIR', 540, 260, 140, t, wt(3, 'aluminum') - .3, '#ffffff', wt(3, 'los') - .1); label(ctx, 'LOS ANGELES', 540, 260, 140, t, wt(3, 'los') - .1, '#ffd23a');
} });
// [4] packed sandwiches, radio, camera, pellet gun
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#f0dca8', '#d8b878'); applyCam(ctx, cam, 1); const items = [['sandwich', wt(4, 'sandwiches')], ['radio', wt(4, 'radio')], ['camera', wt(4, 'camera')], ['gun', wt(4, 'pellet')]];
  items.forEach(([k, at], i) => { const kk = backOut(cue(t, at - .2, .35)); if (kk > 0) { ctx.save(); ctx.translate(260 + (i % 2) * 560, 620 + Math.floor(i / 2) * 440); ctx.scale(kk, kk); circle(ctx, 0, 0, 170); fillStroke(ctx, '#ffffff', 7); itemIcon(ctx, k, 0, 0, 200); ctx.restore(); } });
  label(ctx, 'PACKING LIST', 540, 260, 130, t, S(4) + .05, '#ffffff', wt(4, 'pellet') - .2); label(ctx, 'A PELLET GUN', 540, 260, 130, t, wt(4, 'pellet') - .2, '#e0392f');
} });
// [5] plan: float 30 ft, pop balloons to come down
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); backyard(ctx, t, cam); applyCam(ctx, cam, 1); const y = 1020 - 220 * Math.min(1, clamp((t - S(5)) / 1.5)); flyer(ctx, 540, y, 420, t, { rope: 1080 - y + 60, larry: { face: { eyes: 'happy', mouth: 'grin' } } });
  line(ctx, 860, 1000, 860, y, 6, '#ffffff'); text(ctx, '30 FT', 860, y - 40, 54, '#ffffff', INK, 8); if (t > wt(5, 'pop') - .2) { burst(ctx, 480, y - 640, 50, 8, '#ffffff', 2); }
  label(ctx, 'THE PLAN: 30 FT', 540, 260, 112, t, wt(5, 'plan') - .2, '#4ad06a', wt(5, 'pop') - .2); label(ctx, 'POP TO LAND', 540, 260, 130, t, wt(5, 'pop') - .2, '#ffffff');
} });
// [6] rope snapped; shot up
SHOTS.push({ start: S(6), end: S(7), tr: 'cut', draw(ctx, lt, t) {
  const sn = wt(6, 'snapped'); const k = clamp((t - sn) / 1.6); const cam = camA(t, lt, { z: 1.02, dz: .03, shake: t > sn && t < sn + .5 ? 12 : 2 }); backyard(ctx, t, cam); applyCam(ctx, cam, 1);
  const y = 800 - k * k * 1600; flyer(ctx, 540, y, 420, t, { rope: t < sn ? 1080 - y + 60 : 120, larry: { arms: { L: [2.8, -1.2], R: [2.8, -1.2] }, face: { eyes: 'wide', mouth: 'o' } } }); if (t > sn && t < sn + .4) burst(ctx, 560, 1000, 70, 8, '#ffd23a', 3); if (t > sn) { line(ctx, 560, 1000, 520, 1080, 6, '#8a6a3a'); }
  label(ctx, 'SNAP!', 540, 260, 170, t, sn - .1, '#e0392f', wt(6, 'shot') - .1); label(ctx, 'WHOOSH', 540, 260, 160, t, wt(6, 'shot') - .1, '#ffd23a');
} });
// [7] 16,000 ft; freezing; too scared to shoot
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); skyHigh(ctx, t, cam, { k: clamp((alt(t) - 3000) / 13000), rise: 900 * (alt(t) < 15000 ? 1 : .1) }); applyCam(ctx, cam, 1); const cold = t > wt(7, 'freezing') - .2;
  flyer(ctx, 540, 1160, 560, t, { gun: t > wt(7, 'scared') - .3, larry: { cold, arms: cold ? { L: [1.4, -1.6], R: [1.4, -1.6] } : { L: [2.8, -1.2], R: [2.8, -1.2] }, face: { eyes: 'wide', mouth: cold ? 'teeth' : 'o' } } }); altMeter(ctx, alt(t)); if (cold) { text(ctx, '-20°C', 200, 620, 70, '#9ad8ff', INK, 10); }
  label(ctx, '16,000 FT', 540, 260, 150, t, wt(7, '16000') - .3, '#ffd23a', wt(7, 'freezing') - .2); label(ctx, 'FREEZING', 540, 260, 150, t, wt(7, 'freezing') - .2, '#9ad8ff', wt(7, 'scared') - .2); label(ctx, 'TOO SCARED', 540, 260, 150, t, wt(7, 'scared') - .2, '#ffffff');
} });
// [8] drifted into LAX flight path; pilots report a man in a lawn chair
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(8, 'airline') - .15 ? 0 : 1;
  if (ph === 0) { skyHigh(ctx, t, cam, { k: .9 }); applyCam(ctx, cam, 1); flyer(ctx, 380, 1180, 480, t, { larry: { face: { eyes: 'wide', mouth: 'o', look: [1, 0] } } }); airliner(ctx, lerp(1400, 500, clamp((t - S(8)) / 3.5)), 560, 520, -1); altMeter(ctx, alt(t)); label(ctx, 'LAX FLIGHT PATH', 540, 260, 110, t, wt(8, 'flight') - .2, '#e0392f'); }
  else { cockpit(ctx, t, cam); applyCam(ctx, cam, 1); ctx.save(); ctx.beginPath(); ctx.moveTo(80, 300); ctx.lineTo(1000, 300); ctx.lineTo(940, 820); ctx.lineTo(140, 820); ctx.closePath(); ctx.clip(); flyer(ctx, 740, 800, 300, t, { larry: { arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin' } } }); ctx.restore(); const pil = { x: 260, y: G + 300, s: 640, cols: ['#2a3a5a', '#2a3a5a'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [1.6, -.4] }, face: { eyes: 'wide', mouth: 'o', look: [1, -1] } }; drawStick(ctx, pil); officerCap(ctx, pil, '#2a3a5a'); rrect(ctx, 400, 880, 520, 110, 24); fillStroke(ctx, '#ffffff', 6); text(ctx, '"A MAN IN A LAWN CHAIR!"', 660, 936, 34, '#2a2a3a', INK, 0); label(ctx, 'PILOTS REPORT', 540, 260, 124, t, wt(8, 'airline') - .1, '#ffffff'); }
} });
// [9] shot balloons, came down slowly
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); skyHigh(ctx, t, cam, { k: clamp((alt(t) - 3000) / 13000), rise: -300 }); applyCam(ctx, cam, 1); const sh = wt(9, 'shot'); const pop = Math.min(10, Math.max(0, Math.floor((t - sh) * 6)));
  flyer(ctx, 540, 1160, 560, t, { popped: pop, gun: true, larry: { arms: { L: [1.4, -.4], R: [2.6, -.4] }, face: { eyes: 'squint', mouth: 'teeth' } } }); if (t > sh && t < sh + 1.6 && Math.sin(t * 20) > .5) burst(ctx, 480 + Math.sin(t * 9) * 120, 500, 50, 8, '#ffffff', 2); altMeter(ctx, alt(t));
  label(ctx, 'POP POP POP', 540, 260, 140, t, sh - .1, '#ffffff', wt(9, 'slowly') - .1); label(ctx, 'GOING DOWN', 540, 260, 140, t, wt(9, 'slowly') - .1, '#4ad06a');
} });
// [10] ropes caught power lines; blackout
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const out = t > wt(10, 'knocked') - .1; const cam = camA(t, lt, { z: 1.02, dz: .03, shake: out && t < wt(10, 'knocked') + .5 ? 12 : 2 }); powerLines(ctx, t, cam, { dark: out }); applyCam(ctx, cam, 1); flyer(ctx, 540, 600, 300, t, { popped: 20, rope: 160, larry: { face: { eyes: 'wide', mouth: 'o' } } }); if (t > wt(10, 'caught') - .1 && t < wt(10, 'knocked') + .6) { for (let i = 0; i < 3; i++) bolt2(ctx, 520 + i * 40, 500, t); }
  label(ctx, 'POWER LINES', 540, 260, 140, t, wt(10, 'power') - .2, '#ffd23a', wt(10, 'knocked') - .1); label(ctx, 'BLACKOUT', 540, 260, 160, t, wt(10, 'knocked') - .1, '#9a9aa8');
} });
function bolt2(ctx, x, y, t) { if (Math.sin(t * 30 + x) < 0) return; ctx.beginPath(); ctx.moveTo(x, y); for (let i = 1; i < 5; i++) ctx.lineTo(x + (Math.sin(t * 40 + i * 3 + x) * 30), y + i * 25); ctx.lineWidth = 6; ctx.strokeStyle = '#fff6a0'; ctx.stroke(); }
// [11] arrested, fined $1,500; "a man can't just sit around"
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const ph = t < wt(11, 'asked') - .1 ? 0 : 1;
  if (ph === 0) { powerLines(ctx, t, cam, { dark: true }); applyCam(ctx, cam, 1); police(ctx, { x: 760, y: G + 220, s: 620, flip: -1, arms: { L: [.3, -.1], R: [1.6, .3] }, face: { eyes: 'squint', mouth: 'flat', look: [-1, 0] } }); larry(ctx, { x: 340, y: G + 220, s: 620, shades: true, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'normal', mouth: 'smirk' } }); ticket(ctx, 760, 640, 300, backOut(cue(t, wt(11, 'fined') - .2, .4))); label(ctx, 'ARRESTED', 540, 260, 150, t, wt(11, 'arrested') - .2, '#e0392f'); }
  else { backyard(ctx, t, cam); applyCam(ctx, cam, 1); lawnChair(ctx, 640, 1100, 420); larry(ctx, { x: 420, y: G + 220, s: 680, shades: true, arms: { L: [.3, -.1], R: [2.4, .4] }, face: { eyes: 'normal', mouth: 'grin' } }); rrect(ctx, 200, 440, 680, 160, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, '"A MAN CAN\'T JUST', 540, 500, 44, '#2a2a3a', INK, 0); text(ctx, 'SIT AROUND."', 540, 556, 44, '#2a2a3a', INK, 0); label(ctx, 'WHY?', 540, 260, 160, t, wt(11, 'why') - .3, '#ffd23a'); }
} });
