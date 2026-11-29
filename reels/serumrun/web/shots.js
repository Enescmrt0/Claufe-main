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
// [0] 1925: survival depended on sled dogs
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03, shake: 3 }); snowland(ctx, t, cam, { storm: .5 }); applyCam(ctx, cam, 1); team(ctx, 400, G + 120, 400, t, 5);
  chapterTag(ctx, t, .05, 'ALASKA, 1925'); label(ctx, 'SLED DOGS', 540, 260, 150, t, wt(0, 'sled') - .3, '#ffffff');
} });
// [1] Nome cut off; children sick with diphtheria
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(1, 'then') - .1 ? 0 : 1;
  if (ph === 0) { nomeTown(ctx, t, cam); applyCam(ctx, cam, 1); blizzard(ctx, t, .4); label(ctx, 'CUT OFF', 540, 260, 160, t, wt(1, 'cut') - .2, '#9ad8ff'); }
  else { sickRoom(ctx, t, cam); applyCam(ctx, cam, 1); const kid = { x: 560, y: 1000, s: 360, lean: -1.4, shadow: false, cols: ['#e8dcc8', '#e8dcc8'], hat: 'none', belt: false, arms: { L: [.5, -.3], R: [.5, -.3] }, face: { eyes: 'half', mouth: 'frown' } }; drawStick(ctx, kid); rrect(ctx, 220, 980, 400, 90, 30); fillStroke(ctx, '#e8dcc8', 6); parka(ctx, { x: 880, y: G + 220, s: 560, flip: -1, arms: { L: [.3, -.1], R: [1.4, .4] }, face: { eyes: 'half', mouth: 'frown', look: [-1, 0] } }, '#5a6a8a'); label(ctx, 'DIPHTHERIA', 540, 260, 150, t, wt(1, 'diphtheria') - .3, '#e0392f'); }
} });
// [2] needed medicine; nearest ~1,000 miles away
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(2, 'the', 1) - .1 ? 0 : 1;
  if (ph === 0) { bgFlat(ctx, '#2a3a4a', '#121a24'); applyCam(ctx, cam, 1); vial(ctx, 540, 1000, 420, backOut(cue(t, wt(2, 'medicine') - .2, .4))); label(ctx, 'MEDICINE. FAST.', 540, 260, 124, t, wt(2, 'medicine') - .2, '#ffd23a'); }
  else { alaskaMap(ctx, t, cam, {}); applyCam(ctx, cam, 1); ctx.save(); ctx.setLineDash([14, 10]); line(ctx, 220, 760, 700, 1120, 6, '#ffd23a'); ctx.restore(); text(ctx, '~1,000 MILES', 520, 980, 56, '#ffd23a', INK, 10); label(ctx, '1,000 MILES AWAY', 540, 260, 108, t, wt(2, '1000') - .2, '#ffffff'); }
} });
// [3] planes can't fly; train as far as tracks went
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); const ph = t < wt(3, 'so') - .1 ? 0 : 1;
  if (ph === 0) { snowland(ctx, t, cam, { storm: .4 }); applyCam(ctx, cam, 1); plane(ctx, 540, 1080, 700); stamp(ctx, 540, 720, 'GROUNDED', cue(t, wt(3, 'not') - .1, .25), '#e0392f', -.1); label(ctx, 'NO PLANES', 540, 260, 150, t, wt(3, 'planes') - .2, '#ffffff'); }
  else { alaskaMap(ctx, t, cam, { train: clamp((t - wt(3, 'train') + .3) / 1.4) }); applyCam(ctx, cam, 1); label(ctx, 'BY TRAIN', 540, 260, 150, t, wt(3, 'train') - .3, '#ffffff', wt(3, 'tracks') - .2); label(ctx, 'END OF THE TRACKS', 540, 260, 104, t, wt(3, 'tracks') - .2, '#ffd23a'); }
} });
// [4] 20 dog sled teams, relay across Alaska
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); alaskaMap(ctx, t, cam, { train: 1, dogs: clamp((t - wt(4, 'relay') + .5) / 2.0) * .6 }); applyCam(ctx, cam, 1); bigNum(ctx, '20 TEAMS', 540, 1400, 100, cue(t, wt(4, '20') - .2, .3), '#ffffff');
  label(ctx, 'A DOG SLED RELAY', 540, 260, 108, t, wt(4, 'relay') - .4, '#e0392f');
} });
// [5] -50 degrees; blizzards
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03, shake: 4 }); snowland(ctx, t, cam, { night: true, storm: t > wt(5, 'blizzards') - .2 ? 1.2 : .3 }); applyCam(ctx, cam, 1); team(ctx, 400, G + 120, 400, t, 5, { coat: '#5a6a8a' }); text(ctx, '-50°F', 820, 620, 90, '#9ad8ff', INK, 12);
  label(ctx, '50 BELOW ZERO', 540, 260, 130, t, wt(5, 'fifty') - .2, '#9ad8ff', wt(5, 'blizzards') - .2); label(ctx, 'BLIZZARDS', 540, 260, 150, t, wt(5, 'blizzards') - .2, '#ffffff');
} });
// [6] longest, most dangerous run: Togo
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.04 + lt * .03, dz: 0 }); snowland(ctx, t, cam); applyCam(ctx, cam, 1); sledDog(ctx, 540, G + 160, 520, 0, 1, '#4a3a2a'); ctx.save(); ctx.globalAlpha = .25; ctx.beginPath(); ctx.moveTo(480, -200); ctx.lineTo(620, -200); ctx.lineTo(820, 1300); ctx.lineTo(260, 1300); ctx.closePath(); ctx.fillStyle = '#fff6c8'; ctx.fill(); ctx.restore();
  label(ctx, 'MOST DANGEROUS RUN', 540, 260, 96, t, wt(6, 'longest') - .2, '#ffffff', wt(6, 'togo') - .2); label(ctx, 'TOGO', 540, 260, 170, t, wt(6, 'togo') - .2, '#ffd23a');
} });
// [7] across a frozen sea; ice could break
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03, shake: t > wt(7, 'break') ? 6 : 2 }); seaIce(ctx, t, cam, cue(t, wt(7, 'break') - .2, 1.2)); applyCam(ctx, cam, 1); team(ctx, lerp(-100, 380, clamp((t - S(7)) / 3)), 1180, 380, t, 5, { lead: '#4a3a2a', coat: '#5a4a3a' });
  label(ctx, 'A FROZEN SEA', 540, 260, 140, t, wt(7, 'frozen') - .2, '#9ad8ff', wt(7, 'break') - .2); label(ctx, 'ICE CRACKING', 540, 260, 140, t, wt(7, 'break') - .2, '#e0392f');
} });
// [8] Togo ran 260+ miles; most teams ~30
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#2a3a4a', '#121a24'); applyCam(ctx, cam, 1); const H = 760, base = 1200; const k1 = clamp((t - wt(8, '260') + .3) / 1.0), k2 = clamp((t - wt(8, '30') + .3) / .6);
  rrect(ctx, 220, base - H * k1, 220, H * k1, 10); fillStroke(ctx, '#ffd23a', 7); text(ctx, 'TOGO', 330, base + 60, 52, '#ffd23a', INK, 8); if (k1 > .9) text(ctx, '260+ MI', 330, base - H - 50, 56, '#ffffff', INK, 10); rrect(ctx, 640, base - H * .12 * k2, 220, H * .12 * k2, 10); fillStroke(ctx, '#9ab0c8', 7); text(ctx, 'OTHERS', 750, base + 60, 52, '#9ab0c8', INK, 8); if (k2 > .9) text(ctx, '~30 MI', 750, base - H * .12 - 50, 56, '#ffffff', INK, 10);
  label(ctx, '260+ MILES', 540, 260, 150, t, wt(8, '260') - .3, '#ffd23a');
} });
// [9] last team, Balto, into Nome
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); nomeTown(ctx, t, cam); applyCam(ctx, cam, 1); team(ctx, lerp(-200, 380, clamp((t - S(9)) / 3)), G + 120, 380, t, 5, { lead: '#1e1e22', coat: '#3a4a3a' });
  label(ctx, 'BALTO', 540, 260, 170, t, wt(9, 'balto') - .2, '#ffffff', wt(9, 'nome') - .3); label(ctx, 'INTO NOME', 540, 260, 150, t, wt(9, 'nome') - .3, '#4ad06a');
} });
// [10] 674 miles in 5.5 days; town saved
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); alaskaMap(ctx, t, cam, { train: 1, dogs: 1 }); applyCam(ctx, cam, 1); bigNum(ctx, '674 MILES', 540, 980, 100, cue(t, wt(10, '674') - .2, .3), '#ffffff'); bigNum(ctx, '5.5 DAYS', 540, 1400, 100, cue(t, wt(10, 'five') - .2, .3), '#ffd23a');
  label(ctx, 'TOWN SAVED', 540, 260, 150, t, wt(10, 'saved') - .3, '#4ad06a');
} });
// [11] Balto got a statue; real hero Togo
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); const ph = t < wt(11, 'but') - .1 ? 0 : 1;
  if (ph === 0) { applyCam(ctx, cam, .08); drawSky(ctx, '#8ac0e8', '#eef4f0', -400, 1300); applyCam(ctx, cam, 1); ctx.fillStyle = '#6aa04a'; ctx.fillRect(-1000, 1000, 3100, 1200); line(ctx, -1000, 1000, 2100, 1000, 6); statueBalto(ctx, 540, 1240, 760); label(ctx, 'STATUE IN NEW YORK', 540, 260, 100, t, wt(11, 'statue') - .2, '#ffffff'); }
  else { snowland(ctx, t, cam, { top: '#e8a868', bot: '#f8e0c0' }); applyCam(ctx, cam, 1); sledDog(ctx, 540, G + 160, 560, 0, 1, '#4a3a2a'); for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * TAU / 5; star5(ctx, 540 + Math.cos(a) * 340, 760 + Math.sin(a) * 140, 30, 0, '#ffd23a'); } label(ctx, 'THE REAL HERO: TOGO', 540, 260, 96, t, wt(11, 'real') - .3, '#ffd23a'); }
} });
