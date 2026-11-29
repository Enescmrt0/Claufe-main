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
// [0] 1917: two girls fooled the creator of Sherlock Holmes
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); glen(ctx, t, cam, { magic: true }); applyCam(ctx, cam, 1); girl(ctx, { x: 360, y: G + 180, s: 640, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: { eyes: 'squint', mouth: 'smirk' } }, 0); girl(ctx, { x: 640, y: G + 180, s: 440, flip: -1, arms: { L: [.3, -.1], R: [1.9, -.9] }, face: { eyes: 'happy', mouth: 'grin' } }, 1); if (t > wt(0, 'sherlock') - .3) deerstalker(ctx, 860, 640, 200); for (let i = 0; i < 3; i++) fairy(ctx, 420 + i * 140, 620, 90, t, i);
  chapterTag(ctx, t, .05, 'ENGLAND, 1917'); label(ctx, 'TWO GIRLS', 540, 260, 150, t, wt(0, 'two') - .2, '#ffffff', wt(0, 'fooled') - .1); label(ctx, 'FOOLED SHERLOCK', 540, 260, 116, t, wt(0, 'fooled') - .1, '#ffd23a');
} });
// [1] Elsie 16, Frances 9, Cottingley
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .02, dz: 0 }); glen(ctx, t, cam); applyCam(ctx, cam, 1); const e = t > wt(1, 'elsie') - .2, f = t > wt(1, 'frances') - .2; if (e) { girl(ctx, { x: 340, y: G + 200, s: 660, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'smile' } }, 0); text(ctx, 'ELSIE, 16', 340, 520, 50, '#ffffff', INK, 8); } if (f) { girl(ctx, { x: 740, y: G + 200, s: 460, flip: -1, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'grin' } }, 1); text(ctx, 'FRANCES, 9', 740, 660, 50, '#ffffff', INK, 8); }
  label(ctx, 'COTTINGLEY', 540, 260, 160, t, wt(1, 'cottingley') - .3, '#ffd23a');
} });
// [2] Frances came home wet; playing with fairies
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(2, 'she', 0) - .1 ? 0 : 1;
  if (ph === 0) { parlor(ctx, t, cam); applyCam(ctx, cam, 1); const o = { x: 380, y: G + 220, s: 520, arms: { L: [.5, -.4], R: [.5, -.4] }, face: { eyes: 'squint', mouth: 'smirk' } }; girl(ctx, o, 1); for (let i = 0; i < 6; i++) { const q = (t * 1.5 + i / 6) % 1; circle(ctx, 300 + i * 30, G + 220 - 300 + q * 300, 8); ctx.fillStyle = '#6aa8d0'; ctx.fill(); } motherW(ctx, { x: 760, y: G + 220, s: 640, flip: -1, arms: { L: [.3, -.1], R: [2.0, .6] }, face: { eyes: 'squint', mouth: 'frown', look: [-1, 0] } }); label(ctx, 'SOAKING WET', 540, 260, 150, t, wt(2, 'wet') - .2, '#9ad8ff'); }
  else { glen(ctx, t, cam, { magic: true }); applyCam(ctx, cam, 1); girl(ctx, { x: 420, y: G + 200, s: 500, arms: { L: [2.4, .3], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'grin' } }, 1); for (let i = 0; i < 4; i++) fairy(ctx, 560 + (i % 2) * 140, 700 + Math.floor(i / 2) * 140, 110, t, i); label(ctx, '"THE FAIRIES"', 540, 260, 150, t, wt(2, 'fairies') - .3, '#f8b8c8'); }
} });
// [3] Elsie borrowed father's camera
SHOTS.push({ start: S(3), end: S(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); glen(ctx, t, cam); applyCam(ctx, cam, 1); camera(ctx, 700, 860, 280, (Math.sin(t * 3) > .95) ? 1 : 0); girl(ctx, { x: 360, y: G + 200, s: 640, arms: { L: [.3, -.1], R: [1.4, .1] }, face: { eyes: 'squint', mouth: 'smirk', look: [1, 0] } }, 0);
  label(ctx, "FATHER'S CAMERA", 540, 260, 116, t, wt(3, 'camera') - .3, '#ffffff', wt(3, 'prove') - .2); label(ctx, 'TO PROVE IT', 540, 260, 140, t, wt(3, 'prove') - .2, '#ffd23a');
} });
// [4] photo developed: fairies dancing in front of Frances
SHOTS.push({ start: S(4), end: S(5), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); bgFlat(ctx, '#3a1a1a', '#1a0a0a'); applyCam(ctx, cam, 1); const k = clamp((t - wt(4, 'developed')) / 1.6); ctx.save(); ctx.globalAlpha = .3 + .7 * k; photo(ctx, 540, 820, 780, t, {}); ctx.restore();
  label(ctx, 'THE PHOTO', 540, 260, 160, t, wt(4, 'photo') - .2, '#ffffff', wt(4, 'tiny') - .2); label(ctx, 'DANCING FAIRIES', 540, 260, 116, t, wt(4, 'tiny') - .2, '#f8b8c8');
} });
// [5] father: a trick; mother not so sure
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); parlor(ctx, t, cam); applyCam(ctx, cam, 1); const m = t > wt(5, 'but') - .1; photo(ctx, 540, 640, 300, t, { k: 1 }); fatherW(ctx, { x: 260, y: G + 220, s: 640, arms: { L: [.3, -.1], R: [2.0, .5] }, face: m ? { eyes: 'squint', mouth: 'flat', look: [1, 0] } : { eyes: 'squint', mouth: 'smirk', look: [1, 0] } }); motherW(ctx, { x: 820, y: G + 220, s: 620, flip: -1, arms: { L: [.3, -.1], R: [1.2, .4] }, face: m ? { eyes: 'wide', mouth: 'o', look: [-1, 0] } : { eyes: 'normal', mouth: 'flat', look: [-1, 0] } });
  label(ctx, '"A TRICK."', 540, 260, 150, t, wt(5, 'trick') - .3, '#ffffff', wt(5, 'but') - .1); label(ctx, 'MOTHER: NOT SURE', 540, 260, 106, t, wt(5, 'but') - .1, '#ffd23a');
} });
// [6] photos reached Sir Arthur Conan Doyle
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); parlor(ctx, t, cam, { top: '#5a3a3a', bot: '#2a1a1a' }); applyCam(ctx, cam, 1); doyle(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [.3, -.1], R: { ik: [.4, -.45] } }, face: { eyes: 'wide', mouth: 'o' } }); photo(ctx, 760, 700, 260, t, { rot: .1 }); deerstalker(ctx, 220, 560, 200);
  label(ctx, 'ARTHUR CONAN DOYLE', 540, 260, 94, t, wt(6, 'sir') - .2, '#ffffff', wt(6, 'sherlock') - .2); label(ctx, 'SHERLOCK\'S AUTHOR', 540, 260, 104, t, wt(6, 'sherlock') - .2, '#ffd23a');
} });
// [7] Doyle believed in spirits; convinced fairies were real
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); bgFlat(ctx, '#2a2a4a', '#14142a'); applyCam(ctx, cam, 1); for (let i = 0; i < 5; i++) { const a = t * .8 + i * TAU / 5; ctx.save(); ctx.globalAlpha = .4; circle(ctx, 540 + Math.cos(a) * 320, 720 + Math.sin(a) * 160, 50); ctx.fillStyle = '#c8d8ff'; ctx.fill(); ctx.restore(); } doyle(ctx, { x: 540, y: G + 220, s: 760, arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'happy', mouth: 'grin' } }); if (t > wt(7, 'convinced') - .2) for (let i = 0; i < 4; i++) fairy(ctx, 260 + i * 180, 560, 90, t, i);
  label(ctx, 'BELIEVED IN SPIRITS', 540, 260, 98, t, wt(7, 'believed') - .2, '#c8d8ff', wt(7, 'convinced') - .1); label(ctx, '"THEY\'RE REAL!"', 540, 260, 140, t, wt(7, 'convinced') - .1, '#ffd23a');
} });
// [8] 1920: published in a famous magazine as proof
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02, dz: .03 }); bgFlat(ctx, '#e8dcc0', '#c8b890'); applyCam(ctx, cam, 1); strandMag(ctx, 540, 820, 560, backOut(cue(t, wt(8, 'published') - .2, .5)));
  chapterTag(ctx, t, S(8) + .05, '1920'); label(ctx, 'PUBLISHED', 540, 260, 160, t, wt(8, 'published') - .2, '#ffffff', wt(8, 'proof') - .2); label(ctx, 'AS PROOF', 540, 260, 160, t, wt(8, 'proof') - .2, '#ffd23a');
} });
// [9] 60+ years of secret
SHOTS.push({ start: S(9), end: S(10), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); parlor(ctx, t, cam); applyCam(ctx, cam, 1); const yr = Math.round(1920 + 63 * clamp((t - S(9)) / (S(10) - S(9) - .3))); girl(ctx, { x: 360, y: G + 220, s: 600, arms: { L: [.3, -.1], R: [1.9, -1.0] }, face: { eyes: 'squint', mouth: 'flat' } }, 0); girl(ctx, { x: 700, y: G + 220, s: 560, flip: -1, arms: { L: [.3, -.1], R: [1.9, -1.0] }, face: { eyes: 'squint', mouth: 'flat' } }, 1); text(ctx, 'SHH...', 540, 600, 80, '#ffffff', INK, 10); text(ctx, `${yr}`, 860, 460, 70, '#ffd23a', INK, 10);
  label(ctx, '60+ YEARS', 540, 260, 160, t, wt(9, '60') - .2, '#ffffff');
} });
// [10] 1983 confession: paper cutouts, hat pins
SHOTS.push({ start: S(10), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.03, dz: .03 }); const ph = t < wt(10, 'fairies') - .3 ? 0 : 1;
  if (ph === 0) { parlor(ctx, t, cam); applyCam(ctx, cam, 1); girl(ctx, { x: 360, y: G + 220, s: 600, old: true, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'happy', mouth: 'smirk' } }, 0); girl(ctx, { x: 720, y: G + 220, s: 580, flip: -1, old: true, arms: { L: [.3, -.1], R: [2.0, .3] }, face: { eyes: 'happy', mouth: 'grin' } }, 1); chapterTag(ctx, t, S(10) + .05, '1983'); label(ctx, 'THEY CONFESSED', 540, 260, 124, t, wt(10, 'confessed') - .2, '#ffffff'); }
  else { glen(ctx, t, cam); applyCam(ctx, cam, 1); oldBook(ctx, 300, 820, 400); for (let i = 0; i < 3; i++) cutout(ctx, 620 + i * 140, 860 + (i % 2) * 40, 130, (i - 1) * .1); label(ctx, 'PAPER CUTOUTS', 540, 260, 130, t, wt(10, 'paper') - .2, '#ffd23a', wt(10, 'hat') - .2); label(ctx, '+ HAT PINS', 540, 260, 150, t, wt(10, 'hat') - .2, '#ffffff'); }
} });
// [11] Frances insisted one photo was real
SHOTS.push({ start: S(11), end: S(12), tr: 'cut', draw(ctx, lt, t) {
  const cam = camA(t, lt, { z: 1.02 + lt * .03, dz: 0 }); glen(ctx, t, cam, { magic: true, top: '#e8a868', bot: '#f8e0c0' }); applyCam(ctx, cam, 1); girl(ctx, { x: 340, y: G + 220, s: 580, old: true, arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'squint', mouth: 'smirk' } }, 1); photo(ctx, 740, 760, 360, t, { rot: .06 }); ctx.save(); ctx.globalAlpha = .5 + .5 * Math.sin(t * 3); fairy(ctx, 860, 520, 80, t, 2); ctx.restore();
  label(ctx, 'BUT ONE WAS REAL?', 540, 260, 108, t, wt(11, 'one') - .3, '#f8b8c8');
} });
