// Tulip Mania (1630s) — cizgi-short story (~37.5 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "field"], [161, "tulip"], [194, "striped"], [302, "chart"], [362, "house"], [497, "dug"], [595, "haarlem"], [766, "nobody"], [821, "crash"], [874, "refuse"], [941, "mania"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const HX = 60, AX = -60, DX = 120; // scale/house, auction room, dirt-field deal
let R = {};

function stripeTex(E, a, b) {
  const c = document.createElement("canvas"); c.width = 128; c.height = 128; const g = c.getContext("2d");
  g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.fillStyle = b; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(i * 20, 128); g.quadraticCurveTo(i * 20 + 8, 50, i * 20 + 4, 0); g.lineTo(i * 20 + 10, 0); g.quadraticCurveTo(i * 20 + 16, 50, i * 20 + 10, 128); g.fill(); }
  const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t;
}
function tulip(E, parent, pos, col, s = 1, mat = null) {
  const g = E.group(parent, pos);
  E.cyl(0.015 * s, 0.018 * s, 0.55 * s, E.mat("#4f8f34"), [0, 0, 0], { parent: g, seg: 6 });
  const lf = E.sphere(0.06 * s, E.mat("#5fa040"), [0.04 * s, 0.15 * s, 0], { parent: g, scale: [0.5, 2.6, 0.25] }); lf.rotation.z = -0.35;
  const cup = E.sphere(0.075 * s, mat || E.mat(col), [0, 0.6 * s, 0], { parent: g, scale: [1, 1.35, 1] });
  for (let i = 0; i < 3; i++) { const p = E.cone(0.035 * s, 0.07 * s, mat || E.mat(col), [Math.cos(i * 2.1) * 0.04 * s, 0.68 * s, Math.sin(i * 2.1) * 0.04 * s], { parent: g, seg: 5 }); }
  return g;
}
function windmill(E, pos, s = 1) {
  const g = E.group(null, pos);
  E.cyl(1.0 * s, 1.6 * s, 6 * s, E.mat("#8a5a3a", { map: E.T.planks("#8a5a3a", 6) }), [0, 0, 0], { parent: g, seg: 8 });
  E.cone(1.3 * s, 1.6 * s, E.mat("#5a3a2a"), [0, 6 * s, 0], { parent: g, seg: 8 });
  const hub = E.group(g, [0, 5.6 * s, 1.25 * s]);
  for (let i = 0; i < 4; i++) { const b = E.group(hub, [0, 0, 0]); b.rotation.z = (i * Math.PI) / 2; E.box(0.12 * s, 3.6 * s, 0.05 * s, E.mat("#4a3020"), [0, 0, 0], { parent: b }); E.box(0.7 * s, 2.8 * s, 0.03 * s, E.mat("#efe6d0"), [0.4 * s, 0.7 * s, 0], { parent: b }); }
  return hub;
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#7fb05a"), 600, 0.2, [0, -0.02, 0]);
  S.hills({ z: -110, col: "#8ab860" }); S.clouds({ n: 6, z: -130, y: 45 });
  // ---- tulip field (x = 0) ----
  const cols = ["#e8343e", "#ffd23a", "#e86aa8", "#ff8a2a", "#f4f1ea", "#a84ad8"];
  for (let r = 0; r < 8; r++) { E.box(26, 0.06, 0.9, E.mat("#7a5a3a", { map: T.dirt ? T.dirt("#7a5a3a") : null }), [0, 0, -3 - r * 1.3]); for (let i = 0; i < 26; i++) tulip(E, null, [-12.5 + i + (r % 2) * 0.5, 0.05, -3 - r * 1.3 + ((i * 7) % 3) * 0.12], cols[r % 6], 1.2); }
  R.mills = [windmill(E, [-9, 0, -20], 1.2), windmill(E, [8, 0, -26], 1.0), windmill(E, [-2, 0, -34], 0.9)];
  // hero striped tulip on a velvet pedestal (x = 30)
  const PX = 30;
  E.box(1.0, 1.0, 1.0, E.mat("#6a1a2a", { map: T.carpet ? T.carpet("#6a1a2a") : null }), [PX, 0, -2]);
  E.box(1.1, 0.08, 1.1, E.mat("#e3b85a"), [PX, 1.0, -2]);
  R.hero = tulip(E, null, [PX, 1.08, -2], "#fff", 2.2, E.mat("#ffffff", { map: stripeTex(E, "#fbf3ea", "#d8283a") }));
  E.box(12, 8, 0.3, E.flat("#2b1a3a"), [PX, 0, -6]);
  // ---- scale: bulb vs canal house (x = HX) ----
  E.box(30, 14, 0.3, E.flat("#ffd86a"), [HX, 0, -8]);
  E.cone(0.6, 1.4, E.mat("#6b4428"), [HX, 0, -2], { seg: 3 });
  R.beam = E.group(null, [HX, 1.45, -2]);
  E.box(6.0, 0.14, 0.6, E.mat("#8a5a2e", { map: T.wood("#8a5a2e") }), [0, -0.07, 0], { parent: R.beam });
  E.sphere(0.22, E.mat("#c8a070"), [-2.4, 0.2, 0], { parent: R.beam, scale: [1, 1.15, 1] }); E.cone(0.08, 0.25, E.mat("#8ab860"), [-2.4, 0.42, 0], { parent: R.beam, seg: 6 });
  S.building(0, 0, { w: 2.2, d: 1.6, floors: 3, fh: 1.0, wall: "#a8482e", roof: "#3a2a2a", brick: true, cols: 2, chimney: false, parent: E.group(R.beam, [1.7, 0, 0]) });
  // ---- dirt field deal (x = DX) ----
  E.box(14, 0.08, 8, E.mat("#7a5a3a", { map: T.dirt ? T.dirt("#7a5a3a") : null }), [DX, 0, -3]);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 10; i++) E.sphere(0.18, E.mat("#6a4a2e"), [DX - 4.5 + i, 0.02, -2.5 - r * 1.2], { scale: [1.4, 0.4, 1] });
  E.label(T.sign("FUTURE TULIPS", { bg: "#f4ecd8", fg: "#3a2a1a", size: 100 }), 1.6, 0.45, [DX + 2.2, 1.4, -2.4]); E.box(0.08, 1.2, 0.08, E.mat("#5a3a22"), [DX + 2.2, 0, -2.45]);
  // ---- auction room, Haarlem (x = AX) ----
  S.room({ x: AX, w: 10, d: 8, h: 4.2, wall: T.wallpaper("#6a2a2a", "#5a2222", "diamond"), floor: T.planks("#7a5232"), window: true, door: false });
  E.box(1.4, 1.2, 0.8, E.mat("#5a3a22", { map: T.wood("#5a3a22") }), [AX, 0, -3.0]);
  E.label(T.sign("TULIP AUCTION", { bg: "#e8dcc0", fg: "#3a2a1a", size: 110, sub: "HAARLEM · 1637" }), 2.0, 0.6, [AX, 3.1, -3.95]);
  R.chairs = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) S.chair(AX - 2.4 + i * 1.2, -0.4 + r * 1.4, { col: "#3a5a3a", rot: Math.PI });
  for (let i = 0; i < 4; i++) tulip(E, null, [AX - 0.45 + i * 0.3, 1.2, -3.0], cols[i], 0.6);
  // ---- characters ----
  E.actor("m1", { shirt: "#f4f1ea", jacket: "#1e1e24", pants: "#1e1e24", hat: "tophat", hatCol: "#1e1e24", moustache: "#5a3a22", seed: 3, skin: "#f6dcc0" });
  E.actor("m2", { shirt: "#f4f1ea", jacket: "#5a2a4a", pants: "#2b2633", hat: "beret", hatCol: "#2b2633", beard: "#8a6a3a", seed: 7, skin: "#f3d6b8" });
  E.actor("w1", { dress: "#2f5aa8", hair: "bun", hairCol: "#c8a060", seed: 11, skin: "#fbe6d0" });
  E.actor("w2", { dress: "#c8862e", hair: "long", hairCol: "#5a3a22", seed: 15, skin: "#f3d6b8" });
  E.actor("auc", { shirt: "#f4f1ea", jacket: "#3a2a5a", pants: "#2b2633", hat: "bowler", hatCol: "#2b2633", moustache: "#2a1d16", build: "stout", seed: 19, skin: "#e9c3a0" });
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
// price chart: rises (up 0..1), then crashes (down 0..1)
const chart = (up, down, label) => (g, w, h) => {
  const k = w / 1080, x0 = 140 * k, x1 = 940 * k, y0 = 1180 * k, y1 = 360 * k;
  g.save(); g.fillStyle = "rgba(250,244,228,.97)"; g.strokeStyle = "#221c22"; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(90 * k, 260 * k, 900 * k, 1000 * k, 40 * k); g.fill(); g.stroke();
  g.lineWidth = 6 * k; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
  const pts = []; const N = 40;
  for (let i = 0; i <= N; i++) { const u = i / N; let v = Math.pow(u, 3.2); pts.push([u, v]); }
  const nUp = Math.floor(N * up);
  g.lineWidth = 14 * k; g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = "#2f9a4a"; g.beginPath();
  for (let i = 0; i <= nUp; i++) { const [u, v] = pts[i]; const X = x0 + 30 * k + u * (x1 - x0 - 140 * k), Y = y0 - 30 * k - v * (y0 - y1 - 60 * k); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }
  g.stroke();
  if (down > 0) { const Xt = x0 + 30 * k + (x1 - x0 - 140 * k), Yt = y1 + 30 * k; g.strokeStyle = "#d8283a"; g.beginPath(); g.moveTo(Xt, Yt); g.lineTo(Xt + 60 * k * down, Yt + (y0 - y1 - 70 * k) * down); g.stroke(); }
  if (nUp > 0 && !down) { const [u, v] = pts[nUp]; const X = x0 + 30 * k + u * (x1 - x0 - 140 * k), Y = y0 - 30 * k - v * (y0 - y1 - 60 * k); g.fillStyle = "#2f9a4a"; g.beginPath(); g.arc(X, Y, 18 * k, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.font = `900 ${44 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#3a2a1a"; g.textAlign = "center"; g.fillText("TULIP PRICES", w / 2, 330 * k);
  g.restore();
  if (label) label(g, w, h);
};
// soap bubble with a tulip, pops at the end
const bubble = (f) => (g, w, h) => {
  const k = w / 1080, cx = w / 2, cy = 860 * k, pop = 1082;
  g.save();
  if (f < pop) { const r = (300 + 20 * Math.sin(f / 9)) * k * Math.min(1, (f - 941) / 20); g.fillStyle = "rgba(200,230,255,.25)"; g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 8 * k; g.beginPath(); g.arc(cx, cy, Math.max(1, r), 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.ellipse(cx - r * 0.4, cy - r * 0.45, r * 0.18, r * 0.09, -0.6, 0, Math.PI * 2); g.fill();
    // tulip drawing inside
    g.strokeStyle = "#3f7a2a"; g.lineWidth = 10 * k; g.beginPath(); g.moveTo(cx, cy + 110 * k); g.lineTo(cx, cy - 10 * k); g.stroke();
    g.fillStyle = "#d8283a"; g.strokeStyle = "#221c22"; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(cx - 60 * k, cy - 80 * k); g.lineTo(cx - 30 * k, cy - 40 * k); g.lineTo(cx, cy - 90 * k); g.lineTo(cx + 30 * k, cy - 40 * k); g.lineTo(cx + 60 * k, cy - 80 * k); g.quadraticCurveTo(cx + 60 * k, cy, cx, cy); g.quadraticCurveTo(cx - 60 * k, cy, cx - 60 * k, cy - 80 * k); g.fill(); g.stroke();
  } else { const p = Math.min(1, (f - pop) / 10); g.strokeStyle = `rgba(255,255,255,${1 - p})`; g.lineWidth = 8 * k; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = 200 * k + p * 140 * k; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * (r0 + 50 * k), cy + Math.sin(a) * (r0 + 50 * k)); g.stroke(); } if (p < 1) bigText("POP!", 860, "#ffffff", 1 + p * 0.5, 120)(g, w, h); }
  g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  R.mills.forEach((m, i) => (m.rotation.z = -f * 0.02 * (1 + i * 0.2)));
  const PX = 30;

  switch (sh.name) {
    case "field": {
      A.push({ id: "w1", pos: [-1.2, 0, -1.4], st: st(1, { face: f > 100 ? "wow" : "happy", arms: f > 100 ? "cheer" : "point", look: -0.2 }) });
      A.push({ id: "m1", pos: [1.0, 0, -1.2], st: st(2, { face: f > 100 ? "laugh" : "happy", arms: f > 100 ? "up" : "hip", look: 0.2 }) });
      if (f > 110) FX.push({ kind: "hearts", pos: [-1.2, 2.3, -1.4], size: 0.5, t: (f - 110) / 30 }, { kind: "hearts", pos: [1.0, 2.3, -1.2], size: 0.5, t: (f - 110) / 30 + 0.4 });
      cam = E.camAt(f, [{ f: 0, pos: [0, 3.5, 9], look: [0, 2.5, -10], fov: 52 }, { f: 160, pos: [0, 2.0, 4.2], look: [0, 1.4, -2], fov: 50 }]);
      overlay = nameCard("The Netherlands", "1630s"); dof = { focus: [0, 1.2, -1.3], amount: 2 };
      break;
    }
    case "tulip": {
      cam = E.camAt(f, [{ f: 161, pos: [0.5, 0.9, -1.4], look: [0.5, 0.75, -3], fov: 42 }, { f: 193, pos: [0.5, 0.85, -1.8], look: [0.5, 0.75, -3], fov: 40 }]);
      FX.push({ kind: "sparkle", pos: [0.5, 1.0, -2.9], size: 0.4, t: t / 20 });
      dof = { focus: [0.5, 0.75, -3], amount: 7 };
      overlay = bigText("TULIPS!", 360, "#ff6a8a", X.back(X.span(f, 162, 172)), 110);
      break;
    }
    case "striped": {
      light = "interior";
      R.hero.rotation.y = f / 50;
      A.push({ id: "m2", pos: [PX - 1.4, 0, -1.0], st: st(3, { face: f > 226 ? "wow" : "think", arms: f > 226 ? "up" : "chin", look: 0.6 }) });
      A.push({ id: "w2", pos: [PX + 1.4, 0, -1.0], st: st(4, { face: f > 226 ? "wow" : "happy", arms: "point", look: -0.6 }) });
      FX.push({ kind: "sparkle", pos: [PX, 2.6, -1.9], size: 0.7, t: t / 25 }, { kind: "stars", pos: [PX, 3.0, -1.9], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 194, pos: [PX, 2.4, 2.6], look: [PX, 2.1, -2], fov: 46 }, { f: 301, pos: [PX, 2.4, 1.6], look: [PX, 2.2, -2], fov: 44 }]);
      overlay = nameCard("Semper Augustus", "the rarest striped tulip"); dof = { focus: [PX, 2, -2], amount: 4 };
      break;
    }
    case "chart": {
      cam = { pos: [0, 2, 4.2], look: [0, 1.4, -2], fov: 50 };
      overlay = chart(X.smooth(X.span(f, 302, 355)), 0, f > 331 ? bigText("UP! UP! UP!", 450, "#2f9a4a", X.back(X.span(f, 331, 341)), 70) : null);
      break;
    }
    case "house": {
      const tilt = f < 451 ? -0.18 * X.smooth(X.span(f, 362, 400)) : -0.18 + 0.18 * X.back(X.span(f, 451, 470));
      R.beam.rotation.z = tilt;
      cam = E.camAt(f, [{ f: 362, pos: [HX + 0.4, 2.6, 13.5], look: [HX + 0.4, 2.0, -2], fov: 50 }, { f: 496, pos: [HX + 0.4, 2.5, 12.2], look: [HX + 0.4, 2.0, -2], fov: 50 }]);
      overlay = f >= 451 ? bigText("1 BULB = 1 HOUSE", 330, "#ffe066", X.back(X.span(f, 451, 463)), 76) : null;
      break;
    }
    case "dug": {
      A.push({ id: "m1", pos: [DX - 0.8, 0, -1.2], st: st(2, { face: "sly", arms: "present", look: 0.6, prop: { kind: "paper", hand: "R" } }) });
      A.push({ id: "m2", pos: [DX + 0.8, 0, -1.2], st: st(3, { face: "grin", arms: "reach", look: -0.6, prop: { kind: "coin", hand: "L" } }) });
      if (f >= 554) FX.push({ kind: "question", pos: [DX, 2.4, -1.6], size: 0.6 * X.back(X.span(f, 554, 566)) });
      FX.push({ kind: "money", pos: [DX, 2.0, -1.2], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 497, pos: [DX, 2.2, 4.4], look: [DX, 1.2, -2], fov: 50 }, { f: 594, pos: [DX + 0.3, 2.0, 3.6], look: [DX + 0.3, 1.2, -2], fov: 48 }]);
      overlay = nameCard("Bulbs still in the ground", "sold on paper"); dof = { focus: [DX, 1.2, -1.2], amount: 3 };
      break;
    }
    case "haarlem": {
      light = "interior";
      A.push({ id: "auc", pos: [AX + 0.9, 0, -2.6], st: st(5, { face: "happy", arms: f % 60 < 30 ? "up" : "point", look: 0 }) });
      cam = E.camAt(f, [{ f: 595, pos: [AX, 3.6, 5.0], look: [AX + 0.3, 1.4, -2.6], fov: 52 }, { f: 765, pos: [AX + 0.3, 3.2, 3.6], look: [AX + 0.5, 1.5, -2.6], fov: 50 }]);
      overlay = nameCard("Haarlem", "February 1637"); dof = { focus: [AX + 0.6, 1.4, -2.6], amount: 3 };
      break;
    }
    case "nobody": {
      light = "interior";
      A.push({ id: "auc", pos: [AX + 0.9, 0, -2.6], st: st(5, { face: "nervous", arms: "shrug", look: 0, sweat: true }) });
      FX.push({ kind: "question", pos: [AX + 0.9, 2.5, -2.6], size: 0.5 }, { kind: "sweat", pos: [AX + 1.1, 2.0, -2.5], size: 0.4, t: t / 20 });
      cam = E.camAt(f, [{ f: 766, pos: [AX - 1.0, 2.0, 2.6], look: [AX, 1.0, -1.5], fov: 54 }, { f: 820, pos: [AX - 0.8, 2.1, 3.2], look: [AX, 1.0, -1.5], fov: 56 }]);
      overlay = bigText("NOBODY CAME", 330, "#ffffff", X.back(X.span(f, 768, 780)), 80);
      break;
    }
    case "crash": {
      cam = { pos: [0, 2, 4.2], look: [0, 1.4, -2], fov: 50 };
      const s = E.shake(f, 842, 0.06, 14); cam.pos = cam.pos.map((v, i) => v + s[i]);
      flash = Math.max(0, 1 - Math.abs(f - 842) / 6) * 0.6;
      overlay = chart(1, X.smooth(X.span(f, 830, 850)), f >= 842 ? bigText("CRASH!", 470, "#d8283a", X.back(X.span(f, 842, 852)), 110) : null);
      break;
    }
    case "refuse": {
      A.push({ id: "m2", pos: [DX - 0.8, 0, -1.2], st: st(3, { face: "angry", arms: "point", look: 0.6, prop: { kind: "paper", hand: "R" } }) });
      A.push({ id: "m1", pos: [DX + 0.8, 0, -1.2], st: st(2, { face: f > 900 ? "smug" : "nervous", arms: "cross", look: -0.6 }) });
      if (f >= 910) FX.push({ kind: "cross", pos: [DX + 0.8, 2.4, -1.2], size: 0.6 * X.back(X.span(f, 910, 920)) }, { kind: "anger", pos: [DX - 0.8, 2.3, -1.2], size: 0.4, t: (f - 910) / 20 });
      cam = E.camAt(f, [{ f: 874, pos: [DX, 2.0, 3.8], look: [DX, 1.3, -1.5], fov: 48 }, { f: 940, pos: [DX, 1.9, 3.2], look: [DX, 1.3, -1.5], fov: 46 }]);
      overlay = f >= 905 ? bigText("NOT PAYING!", 330, "#ff8a8a", X.back(X.span(f, 905, 915)), 80) : null; dof = { focus: [DX, 1.2, -1.2], amount: 3 };
      break;
    }
    case "mania": {
      light = ["day", "golden", X.span(f, 941, 1120)];
      cam = E.camAt(f, [{ f: 941, pos: [0, 1.6, 2.0], look: [0, 1.2, -6], fov: 52 }, { f: 1130, pos: [0, 4.0, 8.0], look: [0, 2.6, -14], fov: 52 }]);
      overlay = both(bubble(f), f >= 958 ? bigText("TULIP MANIA", 330, "#ff6a8a", X.back(X.span(f, 958, 970)), 110) : null, f >= 1032 ? nameCard("One of the first", "market bubbles in history") : null);
      if (f >= 1082) flash = Math.max(0, 1 - (f - 1082) / 6) * 0.5;
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
