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
// [0] 1991: hikers found a body; a 5,000-year-old murder
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); alps(ctx, t, cam, { ice: true }); applyCam(ctx, cam, 1); frozenBody(ctx, 540, 1180, 640, t); hiker(ctx, { x: 160, y: G + 220, s: 520, arms: { L: [.3, -.1], R: [1.6, -.2] }, face: { eyes: 'wide', mouth: 'o', look: [1, 1] } }, 0); hiker(ctx, { x: 920, y: G + 220, s: 500, flip: -1, arms: { L: [2.8, -1.2], R: [2.8, -1.2] }, face: { eyes: 'wide', mouth: 'o', look: [-1, 1] } }, 1);
  chapterTag(ctx, t, .05, 'THE ALPS, 1991'); label(ctx, 'A BODY IN THE ICE', 540, 260, 104, t, wt(0, 'body') - .2, '#ffffff', wt(0, 'murder') - .1); label(ctx, '5,000-YEAR MURDER', 540, 260, 98, t, wt(0, 'murder') - .1, '#e0392f');
} });
// [1] brown shape in melting ice, Austria-Italy border
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.05 + lt * .04, dz: 0, y: 1000 }); alps(ctx, t, cam, { ice: true }); applyCam(ctx, cam, 1); frozenBody(ctx, 540, 1180, 640, t); for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; circle(ctx, 300 + i * 90, 1120 + q * 100, 8); ctx.fillStyle = 'rgba(120,180,220,.7)'; ctx.fill(); }
  label(ctx, 'MELTING ICE', 540, 260, 150, t, wt(1, 'melting') - .3, '#9ad8ff', wt(1, 'border') - .2); label(ctx, 'AUSTRIA | ITALY', 540, 260, 120, t, wt(1, 'border') - .2, '#ffffff');
} });
// [2] thought it was a recent climber
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); alps(ctx, t, cam); applyCam(ctx, cam, 1); frozenBody(ctx, 640, 1180, 500, t); const r = { x: 300, y: G + 220, s: 600, cols: ['#e0392f', '#e0392f'], hat: 'none', belt: true, arms: { L: [.3, -.1], R: [1.5, .3] }, face: { eyes: 'half', mouth: 'flat', look: [1, 1] } }; drawStick(ctx, r); hardhat(ctx, r); rrect(ctx, 560, 520, 400, 130, 30); fillStroke(ctx, '#ffffff', 6); text(ctx, 'A CLIMBER. RECENT.', 760, 586, 40, '#2a2a3a', INK, 0);
  label(ctx, 'A RECENT CLIMBER?', 540, 260, 108, t, wt(2, 'mountain') - .3, '#ffffff');
} });
// [3] then they looked at what he carried
SHOTS.push({ start: S(3), end: S(4), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.06 + lt * .06, dz: 0 }); alps(ctx, t, cam); applyCam(ctx, cam, 1); frozenBody(ctx, 540, 1180, 640, t); qmark(ctx, 540, 760, 160);
  label(ctx, 'WHAT HE CARRIED', 540, 260, 116, t, wt(3, 'looked') - .2, '#ffd23a');
} });
// [4] copper axe, bow, arrows, fire kit, grass shoes
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#e8dcc0', '#c8b890'); applyCam(ctx, cam, 1); const items = [['axe', wt(4, 'copper'), 'COPPER AXE'], ['bow', wt(4, 'bow'), 'BOW'], ['arrows', wt(4, 'arrows'), 'ARROWS'], ['fire', wt(4, 'kit'), 'FIRE KIT'], ['shoe', wt(4, 'shoes'), 'GRASS SHOES']];
  items.forEach(([k, at, lab], i) => { const kk = backOut(cue(t, at - .2, .35)); if (kk <= 0) return; const x = i < 3 ? 200 + i * 340 : 360 + (i - 3) * 360, y = i < 3 ? 640 : 1060; ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); circle(ctx, 0, 0, 150); fillStroke(ctx, '#f6f1e8', 7); if (k === 'axe') copperAxe(ctx, 0, 20, 220, .3); else if (k === 'bow') bowA(ctx, 0, 0, 220); else if (k === 'arrows') arrows(ctx, 0, 0, 220); else if (k === 'fire') fireKit(ctx, 0, 60, 220); else grassShoe(ctx, 0, 30, 220); ctx.restore(); text(ctx, lab, x, y + 190, 38, '#3a2a1a', INK, 0); });
  label(ctx, 'HIS GEAR', 540, 260, 160, t, S(4) + .05, '#ffffff');
} });
// [5] died ~5,300 years ago
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); labRoom(ctx, t, cam); applyCam(ctx, cam, 1); dateMeter(ctx, 540, 640, 760, clamp((t - wt(5, 'tested')) / 1.8)); const sci = { x: 300, y: G + 220, s: 620, cols: ['#f6f6f0', '#f6f6f0'], hat: 'none', belt: false, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'wide', mouth: 'o' } }; drawStick(ctx, sci); specs(ctx, sci); frozenBody(ctx, 760, 1160, 380, t);
  label(ctx, '5,300 YEARS OLD', 540, 260, 116, t, wt(5, '5300') - .3, '#4ad06a');
} });
// [6] named Ötzi after the mountains
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); alps(ctx, t, cam, { top: '#4a8ad8' }); applyCam(ctx, cam, 1); otziAlive(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [.3, -.1], R: [1.5, .2] }, face: { eyes: 'normal', mouth: 'flat' } }); rrect(ctx, 260, 480, 560, 100, 10); fillStroke(ctx, '#3a2a1a', 6); text(ctx, 'ÖTZTAL ALPS', 540, 532, 52, '#e8dcc0', INK, 0);
  label(ctx, 'ÖTZI', 540, 260, 170, t, wt(6, 'named') - .2, '#ffd23a');
} });
// [7] 60+ tattoos; last meal: ibex and grain
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(7, 'they') - .1 ? 0 : 1; bgFlat(ctx, '#e8dcc0', '#c8b890'); applyCam(ctx, cam, 1);
  if (ph === 0) { otziAlive(ctx, { x: 540, y: G + 220, s: 760, tattoo: true, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }); for (let i = 0; i < 12; i++) { const r = rng(i + 5); const x = 400 + r() * 280, y = 760 + r() * 480; for (let k = 0; k < 3; k++) line(ctx, x, y + k * 12, x + 30, y + k * 12, 5, '#1a2a4a'); } label(ctx, '60+ TATTOOS', 540, 260, 150, t, wt(7, '60') - .2, '#2a4a8a'); }
  else { ibex(ctx, 360, 900, 420); grain(ctx, 800, 1100, 360); grain(ctx, 860, 1110, 340); text(ctx, '+', 600, 920, 120, '#3a2a1a', INK, 0); label(ctx, 'HIS LAST MEAL', 540, 260, 140, t, wt(7, 'last') - .2, '#ffffff'); }
} });
// [8] for 10 years, thought he froze to death
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); alps(ctx, t, cam, { top: '#6a7a8e', bot: '#c8d0d8' }); applyCam(ctx, cam, 1); for (let i = 0; i < 40; i++) { const r = rng(i + 3); circle(ctx, (r() * 1200) % 1200 - 60, (r() * 2000 + t * 200) % 2000 - 100, 5); ctx.fillStyle = '#ffffff'; ctx.fill(); } otziAlive(ctx, { x: 540, y: G + 220, s: 680, lean: .1, arms: { L: [1.4, -1.6], R: [1.4, -1.6] }, face: { eyes: 'half', mouth: 'teeth' } }); text(ctx, '?', 820, 620, 140, '#ffd23a', INK, 10);
  label(ctx, '10 YEARS', 540, 260, 160, t, wt(8, '10') - .2, '#ffffff', wt(8, 'frozen') - .2); label(ctx, 'FROZE TO DEATH?', 540, 260, 116, t, wt(8, 'frozen') - .2, '#9ad8ff');
} });
// [9] X-ray: arrowhead in left shoulder
SHOTS.push({ start: S(9), end: S(10), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#1a2030', '#0a0e18'); applyCam(ctx, cam, 1); xray(ctx, 540, 840, 760, 820, t, cue(t, wt(9, 'arrowhead') - .2, .4));
  chapterTag(ctx, t, S(9) + .05, '2001'); label(ctx, 'AN X-RAY', 540, 260, 160, t, wt(9, 'xray') - .2, '#9ad8ff', wt(9, 'arrowhead') - .2); label(ctx, 'AN ARROWHEAD', 540, 260, 118, t, wt(9, 'arrowhead') - .2, '#e0392f');
} });
// [10] shot from behind; bled to death
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const sh = wt(10, 'shot'); const cam = camA(t, lt, { z: 1.02, dz: .03, shake: t > sh && t < sh + .4 ? 10 : 2 }); alps(ctx, t, cam, { top: '#d8786a', bot: '#f0c8a0' }); applyCam(ctx, cam, 1); const hit = t > sh + .25;
  shadowArcher(ctx, 140, G + 220, 560, 1); if (t > sh - .1) { const k = clamp((t - sh + .1) / .35); line(ctx, lerp(320, 640, k), 880, lerp(320, 640, k) + 80, 880, 6, '#8a6a42'); }
  otziAlive(ctx, { x: 600, y: G + 220, s: 600, flip: 1, lean: hit ? .2 + clamp((t - sh - .25) / 1.5) * .7 : 0, arms: hit ? { L: [2.6, -.4], R: [1.0, .6] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: hit ? 'closed' : 'normal', mouth: hit ? 'o' : 'flat' } });
  label(ctx, 'FROM BEHIND', 540, 260, 150, t, wt(10, 'behind') - .3, '#e0392f');
} });
// [11] museum in Italy; nobody will ever know who killed him
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); museumCold(ctx, t, cam); applyCam(ctx, cam, 1); if (t > wt(11, 'nobody') - .2) { ctx.save(); ctx.globalAlpha = cue(t, wt(11, 'nobody') - .2, .6) * .9; shadowArcher(ctx, 860, 640, 300, -1); ctx.restore(); qmark(ctx, 860, 420, 100); }
  label(ctx, 'A MUSEUM IN ITALY', 540, 260, 106, t, wt(11, 'museum') - .3, '#ffffff', wt(11, 'nobody') - .2); label(ctx, 'THE KILLER? UNKNOWN', 540, 260, 96, t, wt(11, 'nobody') - .2, '#e0392f');
} });
