// The War of the Bucket (1325) — cizgi-short story (~34 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "clash"], [110, "prize"], [204, "rivals"], [290, "legend"], [446, "truth"], [475, "armies"], [602, "won"], [657, "chase"], [758, "grab"], [861, "never"], [915, "museum"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [1025])[0], t: f - SHOTS[i][0] }; };

const BX = 200, MX = -200, TX = 400; // battlefield, museum, two-cities view; town well at x = 0
let R = {};

function bucket(E, parent, pos, s = 1) {
  const g = E.group(parent, pos), wood = E.mat("#8a5a2e", { map: E.T.wood("#8a5a2e") }), band = E.mat("#5a5a62");
  E.cyl(0.2 * s, 0.16 * s, 0.34 * s, wood, [0, 0, 0], { parent: g, seg: 14 });
  for (const y of [0.05, 0.27]) E.cyl(0.205 * s - y * 0.12 * s, 0.205 * s - y * 0.12 * s, 0.03 * s, band, [0, y * s, 0], { parent: g, seg: 14 });
  const h = E.cyl(0.012 * s, 0.012 * s, 0.42 * s, band, [0, 0.34 * s, 0], { parent: g }); h.rotation.z = Math.PI / 2; h.position.set(0, 0.42 * s, 0);
  return g;
}
function well(E, pos) {
  const g = E.group(null, pos), st = E.mat("#a8a090", { map: E.T.stone("#a8a090") }), wd = E.mat("#6b4428");
  E.cyl(0.75, 0.8, 0.8, st, [0, 0, 0], { parent: g, seg: 16 }); E.cyl(0.62, 0.62, 0.02, E.flat("#14100c"), [0, 0.8, 0], { parent: g, seg: 16 });
  for (const x of [-0.7, 0.7]) E.box(0.1, 1.7, 0.1, wd, [x, 0.8, 0], { parent: g });
  E.box(1.7, 0.08, 0.12, wd, [0, 2.45, 0], { parent: g }); E.cone(1.2, 0.6, E.mat("#8a4a32"), [0, 2.5, 0], { parent: g, seg: 4 });
  return g;
}
function tower(E, x, z, h, col) { E.box(1.6, h, 1.6, E.mat(col, { map: E.T.brick(col) }), [x, 0, z]); E.box(1.9, 0.4, 1.9, E.mat("#6a4a3a"), [x, h, z]); }
function banner(E, x, y, z, text, bg, fg) { E.box(0.06, 3.2, 0.06, E.mat("#5a3a22"), [x, y - 3.2, z]); E.label(E.T.sign(text, { bg, fg, size: 140, border: "#2b2633" }), 1.5, 0.9, [x + 0.8, y - 0.6, z]); }

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#8ab860"), 900, 0.2, [100, -0.02, 0]);
  S.hills({ z: -90, col: "#86b05e" }); S.clouds({ n: 6, z: -120, y: 50 });
  // ---- town square with well (x = 0) ----
  E.box(14, 0.04, 10, E.mat("#cbbb9c", { map: T.cobble("#cbbb9c") }), [0, -0.02, -1]);
  S.building(-5.5, -7, { w: 6, d: 5, floors: 3, wall: "#e2b88a", roof: "#8a4a32", shutter: "#5a3a22" }); S.building(5.5, -7, { w: 6, d: 5, floors: 3, wall: "#d8a878", roof: "#7a4030", shutter: "#3f5f3a" });
  tower(E, 0, -11, 14, "#b8764a"); tower(E, 2.4, -12, 11, "#c4865a");
  R.well = well(E, [0, 0, -2]); R.wellBucket = bucket(E, null, [0, 1.3, -2]);
  E.label(T.sign("BOLOGNA", { bg: "#c8262e", fg: "#ffffff", size: 140 }), 1.6, 0.5, [-3.2, 2.8, -4.48]);
  // ---- battlefield (x = BX) ----
  const gate = E.group(null, [BX, 0, -40]), gw = E.mat("#b8764a", { map: T.brick("#b8764a") });
  E.box(30, 7, 2, gw, [0, 0, 0], { parent: gate }); E.plane(3.2, 4.6, E.flat("#1a120c"), [0, 2.3, 1.01], { parent: gate }); for (const x of [-4, 4]) E.box(3, 10, 3, gw, [x, 0, 0], { parent: gate });
  E.label(T.sign("BOLOGNA", { bg: "#c8262e", fg: "#ffffff", size: 140 }), 4, 1.1, [BX, 7.8, -38.9]);
  for (const [x, h] of [[-8, 18], [-3, 24], [6, 20], [10, 16]]) tower(E, BX + x, -46, h, "#c4865a");
  R.well2 = well(E, [BX + 2.6, 0, -30]); R.grabBucket = bucket(E, null, [BX + 2.6, 1.3, -30]);
  for (let i = 0; i < 8; i++) S.tree(BX - 20 + i * 6, -18 - (i % 2) * 4, { type: i % 2 ? "cypress" : "round", s: 1.1 });
  // ---- two cities view (x = TX) ----
  const W2 = E.mat("#d8b088", { map: T.brick("#d8b088") }), W3 = E.mat("#cfc0a0", { map: T.brick("#cfc0a0") });
  E.box(12, 4, 1.5, W2, [TX - 10, 0, -22]); for (let i = 0; i < 4; i++) tower(E, TX - 14 + i * 2.6, -24, 10 + (i % 2) * 6, "#c4865a");
  E.box(12, 4, 1.5, W3, [TX + 10, 0, -22]); for (let i = 0; i < 3; i++) tower(E, TX + 7 + i * 3, -24, 8 + (i % 2) * 3, "#b8a888");
  E.box(3, 18, 3, E.mat("#d8d0c0", { map: T.stone("#d8d0c0") }), [TX + 10, 0, -26]); E.cone(1.6, 4, E.mat("#8a8a92"), [TX + 10, 18, -26], { seg: 8 });
  banner(E, TX - 4.5, 5.5, -20, "BOLOGNA", "#c8262e", "#ffffff"); banner(E, TX + 3.5, 5.5, -20, "MODENA", "#2f5aa8", "#ffd23a");
  // ---- museum (x = MX) ----
  S.room({ x: MX, w: 8, d: 7, h: 4.4, wall: T.wallpaper("#5a3a4a", "#4e3240", "diamond"), floor: T.marble("#e8e0d0"), floorRep: 0.3, window: false, door: false });
  E.box(1.2, 1.0, 1.2, E.mat("#4a3a2e", { map: T.wood("#4a3a2e") }), [MX, 0, -1.6]);
  R.glass = E.box(1.0, 1.1, 1.0, E.mat("#bfe6ff", { transparent: true, opacity: 0.22 }), [MX, 1.0, -1.6]); R.glass.userData.noink = true; R.glass.castShadow = false;
  R.museBucket = bucket(E, null, [MX, 1.02, -1.6], 1.3);
  E.label(T.sign("LA SECCHIA RAPITA", { bg: "#e8dcc0", fg: "#3a2a1a", size: 110, sub: "THE STOLEN BUCKET · 1325" }), 1.6, 0.55, [MX, 2.9, -3.45]);
  for (const x of [-2.6, 2.6]) S.frame(MX + x, 2.2, -3.45, { w: 1.2, h: 0.9, kind: x < 0 ? "landscape" : "portrait" });
  // ---- characters ----
  const bol = { shirt: "#c8262e", pants: "#f4f1ea", hat: "helmet", hatCol: "#8a8a92" }, mod = { shirt: "#2f5aa8", pants: "#ffd23a", hat: "helmet", hatCol: "#b8bcc4" };
  for (let i = 0; i < 6; i++) E.actor("b" + i, { ...bol, moustache: i % 2 ? "#3a2a20" : null, seed: 10 + i * 3, skin: ["#f6dcc0", "#e9c3a0", "#f3d6b8"][i % 3] });
  for (let i = 0; i < 4; i++) E.actor("m" + i, { ...mod, moustache: i % 2 ? null : "#3a2a20", beard: i === 3 ? "#5a3a22" : null, seed: 40 + i * 3, skin: ["#f3d6b8", "#f6dcc0", "#e9c3a0"][i % 3] });
  E.actor("sneak1", { shirt: "#2b2633", pants: "#2b2633", hat: "cap", hatCol: "#2f5aa8", seed: 61, skin: "#f3d6b8" });
  E.actor("sneak2", { shirt: "#2b2633", pants: "#2b2633", hat: "cap", hatCol: "#2f5aa8", moustache: "#3a2a20", seed: 67, skin: "#e9c3a0" });
  E.actor("lordB", { shirt: "#c8262e", jacket: "#7a1a1e", hat: "crown", hatCol: "#e3b85a", beard: "#5a3a22", seed: 71, skin: "#f6dcc0", build: "stout" });
  E.actor("lordM", { shirt: "#2f5aa8", jacket: "#1e3a7a", hat: "crown", hatCol: "#e3b85a", moustache: "#2a1d16", seed: 75, skin: "#f3d6b8" });
  for (let i = 0; i < 3; i++) E.actor("v" + i, { shirt: ["#3f6fb5", "#8c3b4a", "#5d7a3a"][i], hair: i === 1 ? "long" : "short", dress: i === 1 ? "#8c3b4a" : null, glasses: i === 2, seed: 80 + i * 5, skin: ["#fbf5ea", "#f6dcc0", "#c98f66"][i] });
}

const nameCard = (title, sub) => (g, w, h, s) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const sepia = (label) => (g, w, h) => { g.save(); g.fillStyle = "rgba(120,80,30,.28)"; g.fillRect(0, 0, w, h); const r = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.7); r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, "rgba(40,20,5,.65)"); g.fillStyle = r; g.fillRect(0, 0, w, h); const k = w / 1080; g.font = `900 ${64 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.fillStyle = "#f6e6c0"; g.strokeStyle = "#3a2410"; g.lineWidth = 10 * k; g.strokeText(label, w / 2, 300 * k); g.fillText(label, w / 2, 300 * k); g.restore(); };

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.wellBucket.visible = true; R.wellBucket.position.set(0, 1.3, -2); R.grabBucket.visible = true; R.grabBucket.position.set(BX + 2.6, 1.3, -30);
  const army = (n, side, x0, z0, o = {}) => { for (let i = 0; i < n; i++) { const id = (side === "b" ? "b" : "m") + (i % (side === "b" ? 6 : 4)); A.push({ id, pos: [x0 + (i % 6) * 0.9 * (side === "b" ? -1 : 1) + (o.dx || 0), 0, z0 - Math.floor(i / 6) * 1.1 + (i % 2) * 0.3], st: st(100 + i, { legs: o.legs || "stand", phase: f / (o.legs === "run" ? 9 : 20) + i * 0.3, face: o.face ? o.face(i) : "angry", arms: o.arms ? o.arms(i) : "point", look: side === "b" ? 0.6 : -0.6 }), flip: side === "b" }); } };

  switch (sh.name) {
    case "clash": {
      light = "golden";
      const k = X.smooth(X.span(f, 0, 100));
      army(6, "b", BX - 1.0 + 0.6 * k, -2, { legs: "run", arms: () => "up" }); army(5, "m", BX + 1.0 - 0.6 * k, -2, { legs: "run", arms: () => "up" });
      FX.push({ kind: "dust", pos: [BX, 0.4, -2.4], size: 2.0, t: (f % 24) / 24 }, { kind: "burst", pos: [BX, 2.2, -2.2], size: 0.8, t: X.span(f, 60, 80) });
      cam = E.camAt(f, [{ f: 0, pos: [BX, 2.2, 7.5], look: [BX, 1.3, -2.5], fov: 52 }, { f: 109, pos: [BX, 2.0, 6.2], look: [BX, 1.3, -2.5], fov: 50 }]);
      const s = E.shake(f, 60, 0.06, 14); cam.pos = cam.pos.map((v, i) => v + s[i]);
      overlay = nameCard("Italy", "1325"); dof = { focus: [BX, 1.2, -2.2], amount: 5 }; focusPt = [BX, 0, -2];
      break;
    }
    case "prize": {
      light = "interior";
      R.museBucket.rotation.y = t / 40;
      cam = E.camAt(f, [{ f: 110, pos: [MX + 0.1, 1.45, 0.4], look: [MX, 1.2, -1.6], fov: 38 }, { f: 203, pos: [MX + 0.05, 1.35, -0.3], look: [MX, 1.2, -1.6], fov: 36 }]);
      FX.push({ kind: "sparkle", pos: [MX + 0.35, 1.6, -1.5], size: 0.5, t: t / 25 }, { kind: "stars", pos: [MX, 1.85, -1.5], size: 0.6, t: t / 30 });
      flash = flashIn(110, 5) * 0.6; dof = { focus: [MX, 1.2, -1.6], amount: 7 };
      break;
    }
    case "rivals": {
      A.push({ id: "lordB", pos: [TX - 0.8, 0, -1.2], st: st(1, { face: "angry", arms: "point", look: 0.8 }) });
      A.push({ id: "lordM", pos: [TX + 0.8, 0, -1.2], st: st(2, { face: "angry", arms: "cross", look: -0.8 }), flip: true });
      FX.push({ kind: "anger", pos: [TX - 0.6, 2.3, -1.1], size: 0.4, t: t / 20 }, { kind: "anger", pos: [TX + 1.0, 2.3, -1.1], size: 0.4, t: t / 20 + 0.5 }, { kind: "lines", pos: [TX, 1.6, -1.0], size: 0.4, t: (f % 10) / 10 });
      cam = E.camAt(f, [{ f: 204, pos: [TX, 2.4, 5.2], look: [TX, 2.4, -8], fov: 52 }, { f: 289, pos: [TX, 1.7, 3.4], look: [TX, 1.5, -1.2], fov: 46 }]);
      dof = { focus: [TX, 1.5, -1.2], amount: 4 }; focusPt = [TX, 0, -1];
      break;
    }
    case "legend": {
      light = ["night", "golden", 0.35];
      const lift = X.smooth(X.span(f, 381, 430));
      R.wellBucket.position.set(0.5 + 0.4 * lift, 1.3 + 0.6 * lift, -1.7 + 0.5 * lift);
      const x = X.keyed(f, [[290, -3.4], [370, -1.0]]);
      A.push({ id: "sneak1", pos: [x, 0, -0.4], st: st(3, { legs: f < 370 ? "walk" : "stand", phase: t / 26, face: "sly", arms: f >= 381 ? "reach" : "whisper", look: 0.6 }) });
      A.push({ id: "sneak2", pos: [x - 0.9, 0, -0.1], st: st(4, { legs: f < 370 ? "walk" : "stand", phase: t / 26 + 0.5, face: "nervous", arms: "whisper", look: 0.4, sweat: true }) });
      if (f >= 400) FX.push({ kind: "sparkle", pos: [0.9, 2.1, -1.2], size: 0.5, t: (f - 400) / 25 });
      cam = E.camAt(f, [{ f: 290, pos: [-1.6, 1.8, 5.0], look: [-1.4, 1.2, -1.0], fov: 50 }, { f: 445, pos: [-0.6, 1.8, 4.2], look: [-0.4, 1.3, -1.2], fov: 48 }]);
      overlay = sepia("LEGEND SAYS..."); dof = { focus: [-0.3, 1.2, -1.4], amount: 5 }; focusPt = [0, 0, -1.6];
      break;
    }
    case "truth": {
      light = "day"; flash = flashIn(446, 6);
      cam = E.camAt(f, [{ f: 446, pos: [0, 1.8, 3.2], look: [0, 1.3, -1.8], fov: 46 }]);
      FX.push({ kind: "question", pos: [0, 2.2, -1.2], size: 1.2 * X.back(X.span(f, 448, 460)) });
      break;
    }
    case "armies": {
      light = "day";
      const bigOnly = f < 520;
      army(18, "b", BX - 0.8, -1.6, { arms: (i) => (i % 3 ? "point" : "up"), face: () => "smug" });
      if (!bigOnly) army(4, "m", BX + 1.2, -1.6, { arms: () => "cross", face: () => "nervous" });
      cam = E.camAt(f, [{ f: 475, pos: [BX - 3.0, 3.4, 7.5], look: [BX - 3.0, 1.0, -3], fov: 52 }, { f: 520, pos: [BX - 0.8, 4.4, 11.5], look: [BX - 0.8, 1.0, -3], fov: 56 }, { f: 601, pos: [BX - 0.8, 4.2, 10.8], look: [BX - 0.8, 1.0, -3], fov: 56 }]);
      if (f >= 540) FX.push({ kind: "burst", pos: [BX - 3.0, 3.6, -2.0], size: 1.3, t: X.span(f, 540, 556), opt: { text: "x4" } });
      overlay = nameCard("Battle of Zappolino", "Bologna vs Modena"); dof = { focus: 7, amount: 3, range: 4 }; focusPt = [BX - 1, 0, -3];
      break;
    }
    case "won": {
      light = "golden";
      army(4, "m", BX - 0.9, -1.4, { arms: (i) => (i % 2 ? "cheer" : "up"), face: () => "laugh" });
      A.forEach((a, i) => { a.st.bob = 14 * Math.abs(Math.sin(f / 5 + i)); });
      FX.push({ kind: "stars", pos: [BX + 0.4, 2.8, -1.6], size: 1.2, t: t / 30 }, { kind: "burst", pos: [BX + 0.3, 3.0, -1.6], size: 0.9, t: X.span(f, 604, 620), opt: { text: "VICTORY!" } });
      cam = E.camAt(f, [{ f: 602, pos: [BX + 0.6, 1.6, 4.0], look: [BX + 0.6, 1.6, -1.6], fov: 46 }, { f: 656, pos: [BX + 0.6, 1.7, 3.4], look: [BX + 0.6, 1.7, -1.6], fov: 44 }]);
      dof = { focus: [BX + 0.6, 1.5, -1.6], amount: 5 };
      break;
    }
    case "chase": {
      light = "golden";
      const k = t / 100;
      for (let i = 0; i < 6; i++) A.push({ id: "b" + i, pos: [BX - 1.8 + (i % 3) * 1.2, 0, -10 - k * 14 - Math.floor(i / 3) * 1.5], st: st(110 + i, { legs: "run", phase: f / 8 + i * 0.3, face: "scared", arms: "up", look: 0 }), yaw: Math.PI });
      for (let i = 0; i < 4; i++) A.push({ id: "m" + i, pos: [BX - 1.2 + i * 1.0, 0, -5 - k * 14 - (i % 2) * 0.8], st: st(120 + i, { legs: "run", phase: f / 8 + i * 0.4, face: "angry", arms: "point", look: 0 }), yaw: Math.PI });
      cam = E.camAt(f, [{ f: 657, pos: [BX + 0.4, 2.8, 2.0], look: [BX, 1.4, -16], fov: 50 }, { f: 757, pos: [BX + 0.4, 3.4, -8.0], look: [BX, 2.2, -36], fov: 50 }]);
      FX.push({ kind: "dust", pos: [BX, 0.3, -8 - k * 14], size: 1.6, t: (f % 18) / 18 });
      dof = { focus: 10, amount: 3, range: 6 }; focusPt = [BX, 0, -14];
      break;
    }
    case "grab": {
      light = ["golden", "day", X.span(f, 758, 860)];
      const g = X.smooth(X.span(f, 800, 830));
      R.grabBucket.position.set(BX + 2.6 - 0.75 * g, 1.3 + 0.9 * g + 0.05 * Math.sin(f / 4) * g, -30 + 0.55 * g);
      A.push({ id: "m3", pos: [BX + 1.6, 0, -29.6], st: st(5, { face: g > 0.5 ? "laugh" : "sly", arms: g > 0.5 ? "cheer" : "reach", look: 0.6 }) });
      A.push({ id: "m1", pos: [BX + 0.6, 0, -29.2], st: st(6, { face: "grin", arms: "point", look: 0.7 }) });
      if (f >= 832) FX.push({ kind: "sparkle", pos: [BX + 1.9, 2.4, -29.3], size: 0.6, t: (f - 832) / 25 });
      cam = E.camAt(f, [{ f: 758, pos: [BX + 1.6, 1.7, -25.4], look: [BX + 2.0, 1.4, -30], fov: 46 }, { f: 860, pos: [BX + 1.7, 1.75, -26.4], look: [BX + 1.9, 1.6, -30], fov: 44 }]);
      dof = { focus: [BX + 1.8, 1.5, -29.6], amount: 6 }; focusPt = [BX + 2, 0, -30];
      break;
    }
    case "never": {
      light = "dramatic";
      R.grabBucket.visible = false;
      A.push({ id: "lordB", pos: [BX + 2.0, 0, -29.6], st: st(1, { face: "sad", arms: "facepalm", look: 0, sweat: true }) });
      FX.push({ kind: "cross", pos: [BX + 2.6, 1.3, -29.6], size: 0.8 * X.back(X.span(f, 866, 876)) });
      cam = E.camAt(f, [{ f: 861, pos: [BX + 1.8, 1.8, -24.6], look: [BX + 2.2, 1.4, -29.8], fov: 46 }, { f: 914, pos: [BX + 1.9, 1.8, -25.2], look: [BX + 2.2, 1.45, -29.8], fov: 44 }]);
      dof = { focus: [BX + 2.0, 1.4, -29.6], amount: 6 }; focusPt = [BX + 2, 0, -30];
      break;
    }
    case "museum": {
      light = "interior";
      R.museBucket.rotation.y = f / 60;
      for (let i = 0; i < 3; i++) A.push({ id: "v" + i, pos: [MX + [-1.7, 1.7, 2.6][i], 0, [-1.0, -0.8, -0.2][i]], st: st(30 + i, { face: ["wow", "happy", "think"][i], arms: ["point", "chin", "hang"][i], look: 0 }), yaw: Math.PI });
      FX.push({ kind: "sparkle", pos: [MX + 0.4, 1.7, -1.5], size: 0.5, t: t / 25 });
      cam = E.camAt(f, [{ f: 915, pos: [MX, 2.4, 4.2], look: [MX, 1.5, -1.6], fov: 50 }, { f: 1024, pos: [MX, 2.0, 2.2], look: [MX, 1.5, -1.6], fov: 46 }]);
      overlay = nameCard("Modena, today", "700 years later"); dof = { focus: [MX, 1.2, -1.6], amount: 4 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
