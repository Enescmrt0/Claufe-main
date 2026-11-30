// The Melted Chocolate Bar (1945) — cizgi-short story (~32 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "lab"], [122, "weird"], [182, "choc"], [264, "calm"], [362, "popcorn"], [509, "egg"], [655, "found"], [742, "oven"], [821, "piano"], [886, "today"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const SX = 60, KX = -60; // showroom (oven + scale), kitchen
const TOP = 1.18;
let R = {};

function radar(E, pos) {
  const { T } = E, g = E.group(null, pos), met = E.mat("#7d8796", { map: T.metal("#7d8796") });
  E.box(1.6, 2.2, 1.1, met, [0, 0, 0], { parent: g });
  E.box(1.62, 0.12, 1.12, E.mat("#4a5260"), [0, 2.2, 0], { parent: g });
  for (let i = 0; i < 3; i++) { E.cyl(0.13, 0.13, 0.04, E.mat("#f4f1ea"), [-0.45 + i * 0.45, 1.6, 0.56], { parent: g, rot: [Math.PI / 2, 0, 0], center: true }); E.box(0.02, 0.1, 0.02, E.mat("#c8262e"), [-0.45 + i * 0.45, 1.58, 0.59], { parent: g }); }
  R.lamps = []; for (let i = 0; i < 4; i++) R.lamps.push(E.sphere(0.05, E.mat("#ff4a3a", { emissive: "#ff4a3a", glow: 1.2 }), [-0.5 + i * 0.33, 1.15, 0.56], { parent: g }));
  E.label(T.sign("DANGER · RADAR", { bg: "#ffd23a", fg: "#221c22", size: 110, border: "#221c22" }), 1.2, 0.3, [0, 0.75, 0.56], { parent: g });
  const tube = E.cyl(0.22, 0.22, 0.9, E.mat("#b87333"), [0, 2.32, 0], { parent: g, seg: 16 });
  R.glow = E.sphere(0.16, E.mat("#ff9a3a", { emissive: "#ff7a1a", glow: 1.6 }), [0, 3.3, 0], { parent: g });
  const dish = E.sphere(0.6, E.mat("#9aa4b2", { side: E.THREE.DoubleSide }), [0.9, 2.9, 0], { parent: g, scale: [0.35, 1, 1] }); dish.rotation.z = 0.3;
  return g;
}
function microwave(E, parent, pos, s = 1, label = "") {
  const { T } = E, g = E.group(parent, pos);
  E.box(1.0 * s, 0.6 * s, 0.6 * s, E.mat("#e8e8ec"), [0, 0, 0], { parent: g });
  E.plane(0.62 * s, 0.44 * s, E.mat("#2b3540"), [-0.12 * s, 0.3 * s, 0.301 * s], { parent: g, center: true });
  E.plane(0.2 * s, 0.1 * s, E.flat("#7aff8a"), [0.36 * s, 0.44 * s, 0.302 * s], { parent: g });
  for (let i = 0; i < 3; i++) E.plane(0.12 * s, 0.05 * s, E.mat("#9aa4b2"), [0.36 * s, (0.3 - i * 0.08) * s, 0.302 * s], { parent: g });
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- lab ----
  S.room({ x: 0, w: 10, d: 7, h: 4.2, wall: T.wallpaper("#cfd8de", "#c2ccd4", "stripe"), floor: T.tiles ? T.tiles("#d8d4c8") : T.planks("#9a7a5a"), floorRep: 0.5, window: true, door: false });
  radar(E, [-1.6, 0, -2.4]);
  S.counter(1.6, -2.6, { w: 3.4, col: "#5a6470", top: "#3a3a3a" });
  // popcorn bowl + kernels
  R.bowl = E.group(null, [0.9, TOP, -2.4]);
  E.sphere(0.24, E.mat("#c8262e", { side: THREE.DoubleSide }), [0, 0.12, 0], { parent: R.bowl, scale: [1, 0.55, 1] });
  for (let i = 0; i < 10; i++) E.sphere(0.035, E.mat("#e8c050"), [-0.1 + (i % 4) * 0.06, 0.2, -0.06 + Math.floor(i / 4) * 0.06], { parent: R.bowl });
  R.pops = []; for (let i = 0; i < 40; i++) { const m = E.sphere(0.07, E.mat("#fffbea"), [0, 0, 0], { scale: [1, 0.85, 1] }); m.visible = false; R.pops.push(m); }
  // egg
  R.egg = E.sphere(0.09, E.mat("#fbf6ea"), [2.1, TOP + 0.11, -2.4], { scale: [0.8, 1.05, 0.8] });
  R.yolk = []; for (let i = 0; i < 26; i++) { const m = E.sphere(i % 3 ? 0.05 : 0.07, E.mat(i % 3 ? "#ffd23a" : "#fffbea")); m.visible = false; R.yolk.push(m); }
  E.label(T.sign("LAB 1945", { bg: "#2b3a5a", fg: "#f4e2b0", size: 110 }), 1.4, 0.4, [1.6, 3.2, -3.48]);
  // ---- showroom: giant first oven + balance ----
  E.box(40, 14, 0.3, E.flat("#ffcf5a"), [SX, 0, -6]); E.ground(T.planks("#b9824f"), 40, 0.2, [SX, -0.01, 0]);
  R.big = E.group(null, [SX - 1.2, 0, -1.6]);
  E.box(1.1, 2.35, 0.9, E.mat("#9aa4b2", { map: T.metal("#9aa4b2") }), [0, 0, 0], { parent: R.big });
  E.plane(0.7, 0.55, E.mat("#2b3540"), [0, 1.5, 0.451], { parent: R.big }); for (let i = 0; i < 3; i++) E.plane(0.12, 0.12, E.mat("#f4f1ea"), [-0.3 + i * 0.3, 0.75, 0.452], { parent: R.big });
  E.label(T.sign("MICROWAVE 1947", { bg: "#2b3a5a", fg: "#ffd23a", size: 100 }), 0.95, 0.25, [0, 2.0, 0.453], { parent: R.big });
  // balance scale (at SX + 6)
  const BX = SX + 6;
  E.cone(0.6, 1.4, E.mat("#6b4428"), [BX, 0, -1.6], { seg: 3 });
  R.beam = E.group(null, [BX, 1.45, -1.6]);
  E.box(5.2, 0.14, 0.5, E.mat("#8a5a2e", { map: T.wood("#8a5a2e") }), [0, -0.07, 0], { parent: R.beam });
  const ov2 = E.group(R.beam, [-2.0, 0, 0]); E.box(1.1, 2.05, 0.9, E.mat("#9aa4b2", { map: T.metal("#9aa4b2") }), [0, 0, 0], { parent: ov2 }); E.plane(0.7, 0.55, E.mat("#2b3540"), [0, 1.3, 0.451], { parent: ov2 });
  const pn = E.group(R.beam, [1.9, 0, 0]);
  E.box(1.6, 0.9, 0.7, E.mat("#1a1a20"), [0, 0.5, 0], { parent: pn }); E.box(1.6, 0.6, 0.18, E.mat("#1a1a20"), [0, 1.4, -0.26], { parent: pn });
  E.box(1.5, 0.05, 0.25, E.mat("#ffffff"), [0, 1.4, 0.1], { parent: pn }); for (let i = 0; i < 10; i++) E.box(0.05, 0.03, 0.14, E.mat("#1a1a20"), [-0.66 + i * 0.15, 1.45, 0.06], { parent: pn });
  for (const x of [-0.7, 0.7]) E.box(0.1, 0.5, 0.1, E.mat("#1a1a20"), [x, 0, 0.2], { parent: pn });
  // ---- kitchen ----
  S.room({ x: KX, w: 9, d: 7, h: 3.6, wall: T.tiles ? T.tiles("#f4f1ea") : T.wallpaper("#f4f1ea", "#e8e4d8"), floor: T.planks("#c9a46a"), window: true, door: false });
  S.counter(KX, -2.6, { w: 5, col: "#5a9ab8", top: "#f4f1ea" });
  R.mw = microwave(E, null, [KX + 0.4, TOP, -2.6]);
  E.box(1.2, 0.8, 0.5, E.mat("#5a9ab8"), [KX - 1.4, 2.1, -3.2]);
  // ---- characters ----
  E.actor("ps", { shirt: "#f4f1ea", jacket: "#5a6a8a", tie: "#c8262e", pants: "#3a3a48", hair: "part", hairCol: "#5a4a3a", seed: 3, skin: "#f6dcc0" });
  E.actor("co", { shirt: "#e8e0f0", jacket: "#8a6a4a", tie: "#2f5aa8", pants: "#3a3a48", glasses: true, hair: "short", hairCol: "#2a1d16", moustache: "#2a1d16", seed: 9, skin: "#e9c3a0" });
  E.actor("kid", { shirt: "#e86a8a", pants: "#3f6fb5", hair: "spiky", hairCol: "#a8742e", build: "kid", seed: 15, skin: "#f8e0c8" });
  E.actor("mom", { shirt: "#5d7a3a", pants: "#3a3a48", hair: "long", hairCol: "#3a2a20", seed: 19, skin: "#c98f66" });
}

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const both = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
const bigText = (txt, y, col, sc = 1, size = 84) => (g, w, h) => { const k = w / 1080; g.save(); g.translate(w / 2, y * k); g.scale(sc, sc); g.font = `900 ${size * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 16 * k; g.strokeStyle = "#221c22"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); };
// melting chocolate bar inset
const choc = (f) => (g, w, h) => {
  const k = w / 1080, m = Math.min(1, Math.max(0, (f - 200) / 50)), x0 = 240 * k, y0 = 300 * k, bw = 600 * k, bh = 300 * k;
  g.save(); g.fillStyle = "rgba(255,240,200,.95)"; g.strokeStyle = "#221c22"; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(150 * k, 220 * k, 780 * k, 560 * k, 40 * k); g.fill(); g.stroke();
  // wrapper
  g.fillStyle = "#c8262e"; g.beginPath(); g.roundRect(x0 + bw * 0.45, y0, bw * 0.55, bh, 16 * k); g.fill(); g.stroke();
  g.fillStyle = "#fff"; g.font = `900 ${44 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CHOCO", x0 + bw * 0.72, y0 + bh / 2);
  // chocolate with sagging bottom + drips
  g.fillStyle = "#6a3a1e"; g.beginPath(); g.moveTo(x0, y0 + 10 * k); g.lineTo(x0 + bw * 0.46, y0); g.lineTo(x0 + bw * 0.46, y0 + bh);
  for (let i = 0; i <= 10; i++) { const xx = x0 + bw * 0.46 * (1 - i / 10), sag = m * 40 * k * Math.sin((i / 10) * Math.PI); g.lineTo(xx, y0 + bh + sag); }
  g.closePath(); g.fill(); g.stroke();
  if (m < 0.5) { g.strokeStyle = "#4a2410"; g.lineWidth = 5 * k; for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(x0 + i * bw * 0.15, y0 + 20 * k); g.lineTo(x0 + i * bw * 0.15, y0 + bh - 20 * k); g.stroke(); } g.beginPath(); g.moveTo(x0 + 10 * k, y0 + bh / 2); g.lineTo(x0 + bw * 0.44, y0 + bh / 2); g.stroke(); }
  g.fillStyle = "#6a3a1e"; g.strokeStyle = "#221c22"; g.lineWidth = 6 * k;
  for (const [dx, len] of [[0.08, 1], [0.22, 1.6], [0.36, 0.8]]) { const L = m * 150 * k * len, xx = x0 + bw * dx; if (L < 2) continue; g.beginPath(); g.moveTo(xx - 16 * k, y0 + bh); g.lineTo(xx - 12 * k, y0 + bh + L); g.arc(xx, y0 + bh + L, 14 * k, Math.PI, 0, true); g.lineTo(xx + 16 * k, y0 + bh); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
  if (m > 0.6) bigText("MELTED!", 700, "#ffe066", Math.min(1, (m - 0.6) * 4))(g, w, h);
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  R.lamps.forEach((l, i) => (l.visible = Math.floor(f / 8 + i) % 2 === 0));
  R.glow.scale.setScalar(1 + 0.2 * Math.sin(f / 4));
  // popcorn physics
  R.pops.forEach((p, i) => { const t0 = 446 + (i % 20) * 1.6, tt = (f - t0) / 30; if (f < t0 || f > 520 || sh.name !== "popcorn") { p.visible = false; return; } p.visible = true; const a = i * 2.39, v = 1.4 + (i % 5) * 0.25; const x = 0.9 + Math.cos(a) * v * tt * 0.8, z = -2.4 + Math.sin(a) * v * tt * 0.6 + 0.4 * tt, y = TOP + 0.25 + 3.2 * tt - 4.9 * tt * tt; p.position.set(x, Math.max(0.05, y), z); });
  // egg physics
  const boom = 590;
  R.egg.visible = f < boom; R.yolk.forEach((p, i) => { const tt = (f - boom) / 30; if (f < boom || sh.name !== "egg") { p.visible = false; return; } p.visible = true; const a = i * 2.39, v = 1.0 + (i % 4) * 0.4; p.position.set(2.1 + Math.cos(a) * v * tt * 0.9, Math.max(0.05, TOP + 0.15 + (1.2 + (i % 3) * 0.6) * tt - 4.9 * tt * tt), -2.4 + Math.sin(a) * v * tt * 0.5 + 1.2 * tt); });
  const waves = (x, y, z) => FX.push({ kind: "lines", pos: [x, y, z], size: 0.5, t: (f % 10) / 10 });

  switch (sh.name) {
    case "lab": {
      A.push({ id: "ps", pos: [-0.3, 0, -1.6], st: st(1, { face: "happy", arms: "hip", look: -0.5 }) });
      waves(-1.0, 3.1, -2.2);
      cam = E.camAt(f, [{ f: 0, pos: [0.2, 2.2, 5.2], look: [-0.8, 1.6, -2], fov: 54 }, { f: 121, pos: [0.0, 2.0, 4.2], look: [-0.7, 1.5, -2], fov: 52 }]);
      overlay = nameCard("1945", "a radar lab, USA"); dof = { focus: [-0.5, 1.4, -1.8], amount: 3 };
      break;
    }
    case "weird": {
      A.push({ id: "ps", pos: [-0.3, 0, -1.6], st: st(1, { face: f < 158 ? "neutral" : "think", arms: f < 158 ? "hip" : "chin", look: 0.3 }) });
      if (f >= 158) FX.push({ kind: "question", pos: [-0.1, 2.3, -1.6], size: 0.5 * X.back(X.span(f, 158, 170)) });
      cam = E.camAt(f, [{ f: 122, pos: [0.2, 1.8, 2.6], look: [-0.3, 1.5, -1.6], fov: 48 }, { f: 181, pos: [0.1, 1.75, 2.0], look: [-0.3, 1.5, -1.6], fov: 46 }]);
      dof = { focus: [-0.3, 1.4, -1.6], amount: 5 };
      break;
    }
    case "choc": {
      A.push({ id: "ps", pos: [-0.3, 0, -1.6], st: st(1, { face: f < 238 ? "nervous" : "shock", arms: f < 238 ? "hang" : "up", look: 0, sweat: f >= 238 }) });
      cam = { pos: [-0.3, 1.2, 1.6], look: [-0.3, 1.0, -1.6], fov: 48 };
      overlay = choc(f); dof = { focus: [-0.3, 1, -1.6], amount: 3 };
      break;
    }
    case "calm": {
      const cur = f >= 326;
      A.push({ id: "ps", pos: [-0.3, 0, -1.6], st: st(1, { face: cur ? "sly" : "neutral", arms: cur ? "chin" : "cross", look: cur ? -0.4 : 0 }) });
      if (cur) FX.push({ kind: "idea", pos: [-0.1, 2.4, -1.6], size: 0.55, t: (f - 326) / 20 });
      cam = E.camAt(f, [{ f: 264, pos: [-0.3, 1.7, 2.6], look: [-0.3, 1.45, -1.6], fov: 46 }, { f: 361, pos: [-0.4, 1.7, 1.9], look: [-0.5, 1.5, -1.6], fov: 44 }]);
      overlay = nameCard("Percy Spencer", "engineer"); dof = { focus: [-0.3, 1.4, -1.6], amount: 5 };
      break;
    }
    case "popcorn": {
      const pop = f >= 446;
      A.push({ id: "ps", pos: [0.3, 0, -1.5], st: st(1, { face: pop ? "laugh" : "think", arms: pop ? "cheer" : "point", look: 0.6 }) });
      waves(-0.5, 2.0, -2.2);
      if (pop) FX.push({ kind: "burst", pos: [0.9, TOP + 0.5, -2.3], size: 0.6, t: X.span(f, 446, 460) });
      cam = E.camAt(f, [{ f: 362, pos: [0.9, 2.0, 2.4], look: [0.6, 1.2, -2.2], fov: 48 }, { f: 445, pos: [0.85, 1.95, 2.0], look: [0.6, 1.2, -2.2], fov: 46 }, { f: 460, pos: [0.6, 2.2, 2.6], look: [0.6, 1.4, -2.0], fov: 52 }, { f: 508, pos: [0.6, 2.2, 2.4], look: [0.6, 1.4, -2.0], fov: 52 }]);
      if (pop) flash = Math.max(0, 1 - Math.abs(f - 448) / 5) * 0.5;
      dof = { focus: [0.8, TOP, -2.2], amount: 4 };
      break;
    }
    case "egg": {
      const hit = f >= boom;
      A.push({ id: "co", pos: [2.7, 0, -1.45], tint: hit ? "#fff0a0" : null, st: st(2, { face: hit ? "shock" : "wow", arms: hit ? "up" : "hip", look: -0.3 }) });
      A.push({ id: "ps", pos: [0.8, 0, -1.4], st: st(1, { face: hit ? "laugh" : "sly", arms: hit ? "point" : "hip", look: 0.6 }) });
      if (hit) FX.push({ kind: "burst", pos: [2.3, 1.2, -1.4], size: 0.9, t: X.span(f, boom, boom + 14), opt: { text: "SPLAT" } }, { kind: "stars", pos: [2.7, 2.3, -1.45], size: 0.6, t: (f - boom) / 30 });
      if (f < boom) FX.push({ kind: "exclaim", pos: [2.1, TOP + 0.5, -2.3], size: 0.3 * X.back(X.span(f, 560, 570)) });
      flash = hit ? Math.max(0, 1 - (f - boom) / 6) * 0.7 : 0;
      cam = E.camAt(f, [{ f: 509, pos: [1.6, 1.9, 1.6], look: [2.3, 1.3, -2.0], fov: 46 }, { f: 585, pos: [1.7, 1.85, 1.2], look: [2.3, 1.3, -2.0], fov: 46 }, { f: 600, pos: [2.1, 1.9, 3.0], look: [2.1, 1.4, -1.8], fov: 52 }, { f: 654, pos: [2.1, 1.9, 2.7], look: [2.1, 1.4, -1.8], fov: 50 }]);
      if (f >= boom) { const s = E.shake(f, boom, 0.05, 12); cam.pos = cam.pos.map((v, i) => v + s[i]); }
      overlay = f >= 554 ? nameCard("Legend says...", "the egg test") : null; dof = { focus: [2.0, 1.3, -1.9], amount: 4 };
      break;
    }
    case "found": {
      A.push({ id: "ps", pos: [-0.3, 0, -1.6], st: st(1, { face: "wow", arms: "cheer", look: 0 }) });
      FX.push({ kind: "idea", pos: [-0.25, 2.5, -1.6], size: 0.6, t: t / 20 }, { kind: "sparkle", pos: [-0.3, 2.0, -1.4], size: 0.8, t: t / 25 });
      flash = Math.max(0, 1 - Math.abs(f - 680) / 6) * 0.6;
      cam = E.camAt(f, [{ f: 655, pos: [-0.3, 1.8, 2.8], look: [-0.3, 1.6, -1.6], fov: 48 }, { f: 741, pos: [-0.3, 1.8, 2.2], look: [-0.3, 1.6, -1.6], fov: 46 }]);
      overlay = f >= 679 ? bigText("MICROWAVE COOKING!", 330, "#ffe066", X.back(X.span(f, 679, 691)), 74) : null; dof = { focus: [-0.3, 1.5, -1.6], amount: 5 };
      break;
    }
    case "oven": {
      light = "day";
      A.push({ id: "ps", pos: [SX + 0.1, 0, -1.4], st: st(1, { face: f >= 790 ? "wow" : "happy", arms: "point", look: -0.8 }) });
      if (f >= 795) FX.push({ kind: "exclaim", pos: [SX - 1.2, 2.5, -1.4], size: 0.5 * X.back(X.span(f, 795, 805)) });
      cam = E.camAt(f, [{ f: 742, pos: [SX - 0.5, 1.6, 4.6], look: [SX - 0.5, 1.2, -1.5], fov: 50 }, { f: 820, pos: [SX - 0.5, 1.5, 3.8], look: [SX - 0.5, 1.2, -1.5], fov: 48 }]);
      overlay = nameCard("The first microwave", "about 1.8 m tall"); dof = { focus: [SX - 0.5, 1.1, -1.5], amount: 3 };
      break;
    }
    case "piano": {
      light = "day";
      const BX = SX + 6, tilt = 0.12 * Math.cos(t / 6) * Math.exp(-t / 25);
      R.beam.rotation.z = tilt;
      cam = E.camAt(f, [{ f: 821, pos: [BX, 2.6, 13.0], look: [BX, 1.6, -1.6], fov: 50 }, { f: 885, pos: [BX, 2.5, 12.0], look: [BX, 1.6, -1.6], fov: 50 }]);
      overlay = f >= 840 ? bigText("ABOUT 340 KG", 330, "#ffe066", X.back(X.span(f, 840, 852))) : null;
      break;
    }
    case "today": {
      light = "day";
      A.push({ id: "kid", pos: [KX - 0.6, 0, -1.4], st: st(3, { face: "laugh", arms: "cheer", look: 0.5 }) });
      A.push({ id: "mom", pos: [KX + 1.25, 0, -1.6], st: st(4, { face: "happy", arms: "present", look: -0.6 }) });
      if (f >= 935) FX.push({ kind: "sparkle", pos: [KX + 0.4, TOP + 0.8, -2.4], size: 0.6, t: (f - 935) / 25 }, { kind: "burst", pos: [KX + 0.4, TOP + 1.1, -2.4], size: 0.6, t: X.span(f, 940, 954), opt: { text: "DING" } });
      cam = E.camAt(f, [{ f: 886, pos: [KX + 0.4, 1.9, 3.6], look: [KX + 0.4, 1.3, -2.0], fov: 50 }, { f: 970, pos: [KX + 0.4, 1.8, 2.8], look: [KX + 0.4, 1.3, -2.0], fov: 48 }]);
      overlay = nameCard("Today", "in almost every kitchen"); dof = { focus: [KX + 0.4, 1.3, -2], amount: 3 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
