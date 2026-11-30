// Fleming's Messy Lab (1928) — cizgi-short story (~30 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "lab"], [38, "leave"], [146, "dishes"], [247, "back"], [365, "scope"], [523, "found"], [593, "factory"], [708, "ward"], [770, "crowd"], [830, "end"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const FX0 = 60, WX = -60, CX = 120; // factory, ward, crowd
const TOP = 1.18; // bench top height
let R = {};

function dish(E, parent, pos, agar = "#e8c860") {
  const g = E.group(parent, pos);
  E.cyl(0.2, 0.2, 0.035, E.mat("#cfe6ee", { transparent: true, opacity: 0.55 }), [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.18, 0.18, 0.02, E.mat(agar), [0, 0.005, 0], { parent: g, seg: 20 });
  return g;
}
function bottle(E, parent, pos, col = "#7ab8d8", s = 1) {
  const g = E.group(parent, pos);
  E.cyl(0.09 * s, 0.09 * s, 0.3 * s, E.mat(col, { transparent: true, opacity: 0.85 }), [0, 0, 0], { parent: g, seg: 12 });
  E.cyl(0.04 * s, 0.04 * s, 0.1 * s, E.mat(col), [0, 0.3 * s, 0], { parent: g, seg: 10 });
  E.cyl(0.045 * s, 0.045 * s, 0.04 * s, E.mat("#2b2633"), [0, 0.4 * s, 0], { parent: g, seg: 10 });
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- lab (x = 0) ----
  S.room({ x: 0, w: 9, d: 7, h: 3.8, wall: T.wallpaper("#d6dcc4", "#c8cfb2", "stripe"), floor: T.planks("#9a6a42"), floorRep: 0.4, window: true, door: false });
  S.counter(0, -2.7, { w: 5.2, col: "#6b4428", top: "#3a3a3a" });
  E.box(1.2, 1.15, 0.9, E.mat("#e8e8e8"), [3.3, 0, -2.7]); E.box(0.8, 0.12, 0.6, E.mat("#bfc8cc"), [3.3, 1.1, -2.7]);
  // microscope
  const ms = E.group(null, [1.6, TOP, -2.75]);
  E.box(0.35, 0.06, 0.3, E.mat("#2b2633"), [0, 0, 0], { parent: ms }); E.box(0.08, 0.5, 0.08, E.mat("#2b2633"), [0, 0.06, -0.1], { parent: ms });
  const tb = E.cyl(0.05, 0.05, 0.4, E.mat("#3a3a48"), [0, 0.3, 0.02], { parent: ms }); tb.rotation.x = 0.35;
  // shelves with bottles
  for (const y of [1.9, 2.5]) { E.box(4.6, 0.06, 0.35, E.mat("#6b4428"), [-0.4, y, -3.3]); for (let i = 0; i < 9; i++) bottle(E, null, [-2.4 + i * 0.5, y + 0.06, -3.3], ["#7ab8d8", "#d87a7a", "#8ad87a", "#d8c87a", "#b88ad8"][i % 5], 0.9); }
  // messy bench: dish stack, papers, bottles
  R.dishes = [];
  for (let s = 0; s < 3; s++) for (let k = 0; k < [6, 4, 5][s]; k++) R.dishes.push(dish(E, null, [-1.6 + s * 0.55 + (k % 2) * 0.03, TOP + k * 0.04, -2.6 + (k % 3) * 0.02]));
  R.moldDish = dish(E, null, [-0.3, TOP, -2.45]);
  R.mold = E.cyl(0.07, 0.07, 0.012, E.mat("#5a9a3a"), [-0.3, TOP + 0.027, -2.45], { seg: 14 });
  for (const [x, z, r] of [[-0.9, -2.4, 0.3], [0.5, -2.8, -0.2], [0.9, -2.5, 0.5]]) E.plane(0.5, 0.65, E.mat("#fbf8ef", { map: T.paper ? T.paper() : null }), [x, TOP + 0.012, z], { rot: [-Math.PI / 2, 0, r] });
  bottle(E, null, [0.2, TOP, -2.9], "#d87a7a"); bottle(E, null, [-2.2, TOP, -2.9], "#8ad87a");
  E.label(T.sign("ST MARY'S HOSPITAL · LAB", { bg: "#2b3a5a", fg: "#f4e2b0", size: 90 }), 2.4, 0.45, [-0.4, 3.2, -3.48]);
  // ---- factory (x = FX0) ----
  E.ground(T.cobble ? T.cobble("#b8b0a0") : null, 30, 0.2, [FX0, -0.01, 0]);
  E.box(30, 9, 0.4, E.mat("#b88a6a", { map: T.brick("#b88a6a") }), [FX0, 0, -8]);
  for (let i = 0; i < 4; i++) { E.cyl(1.0, 1.0, 4.2, E.mat("#c8ccd4", { map: T.metal ? T.metal("#c8ccd4") : null }), [FX0 - 4.5 + i * 3, 0, -5.5], { seg: 24 }); E.sphere(1.0, E.mat("#c8ccd4"), [FX0 - 4.5 + i * 3, 4.2, -5.5], { scale: [1, 0.4, 1] }); E.label(T.sign("PENICILLIN", { bg: "#f4f1ea", fg: "#2b3a5a", size: 90, border: "#2b3a5a" }), 1.5, 0.4, [FX0 - 4.5 + i * 3, 2.4, -4.48]); }
  E.box(12, 0.9, 1.0, E.mat("#3a3a48"), [FX0, 0, -1.8]); E.box(12, 0.05, 0.9, E.mat("#5a5a68"), [FX0, 0.9, -1.8]);
  R.belt = []; for (let i = 0; i < 16; i++) R.belt.push(bottle(E, null, [FX0 - 6 + i * 0.75, 0.95, -1.8], "#e8d8a0", 1.2));
  // ---- ward (x = WX) ----
  S.room({ x: WX, w: 9, d: 7, h: 3.6, wall: T.plaster ? T.plaster("#e8e2cc") : T.wallpaper("#e8e2cc", "#ded6bc"), floor: T.planks("#b9a07a"), window: true, door: false });
  for (const x of [-2.6, 0, 2.6]) { E.box(1.2, 0.6, 2.2, E.mat("#e8e8ec"), [WX + x, 0, -2.0]); E.box(1.2, 0.18, 2.2, E.mat("#ffffff"), [WX + x, 0.6, -2.0]); E.box(1.2, 1.1, 0.08, E.mat("#8a8a96"), [WX + x, 0, -3.1]); E.box(1.1, 0.06, 1.2, E.mat("#7a9a6a"), [WX + x, 0.78, -1.5]); }
  E.label(T.sign("1944", { bg: "#5d6a3a", fg: "#f4e2b0", size: 140 }), 1.0, 0.5, [WX + 3.3, 2.8, -3.48]);
  // ---- crowd backdrop (x = CX) ----
  E.box(30, 12, 0.3, E.flat("#ffd86a"), [CX, 0, -10]);
  // ---- characters ----
  E.actor("fl", { shirt: "#f4f1ea", jacket: "#f8f8f8", tie: "#2f5aa8", pants: "#5a5a68", hair: "part", hairCol: "#8a7a6a", seed: 5, skin: "#f6dcc0" });
  E.actor("flHat", { shirt: "#f4f1ea", jacket: "#6a5a48", tie: "#2f5aa8", pants: "#5a5a68", hat: "fedora", hatCol: "#4a3a2e", seed: 5, skin: "#f6dcc0" });
  E.actor("sci1", { shirt: "#dfe8f4", jacket: "#f8f8f8", pants: "#3a3a48", glasses: true, hair: "short", hairCol: "#2a1d16", seed: 21, skin: "#f3d6b8" });
  E.actor("sci2", { shirt: "#f4e0e0", jacket: "#f8f8f8", pants: "#3a3a48", hair: "bun", hairCol: "#6a3a22", dress: null, seed: 25, skin: "#e9c3a0" });
  E.actor("sold", { shirt: "#8a8a5a", pants: "#6a6a42", hair: "short", hairCol: "#3a2a20", seed: 31, skin: "#f3d6b8" });
  E.actor("sold2", { shirt: "#8a8a5a", pants: "#6a6a42", hair: "short", hairCol: "#a8742e", moustache: "#a8742e", seed: 35, skin: "#e9c3a0" });
  E.actor("nurse", { dress: "#f8f8f8", hat: "cap", hatCol: "#ffffff", hair: "bun", hairCol: "#3a2a20", seed: 41, skin: "#f6dcc0" });
  const cc = ["#3f6fb5", "#c8262e", "#5d7a3a", "#d8a040", "#8c3b4a", "#4a8aa0", "#e86a8a", "#6a4aa8"];
  for (let i = 0; i < 8; i++) E.actor("p" + i, { shirt: cc[i], dress: i % 3 === 1 ? cc[i] : null, hair: ["short", "long", "bun", "spiky", "part", "long", "short", "bun"][i], hairCol: ["#2a1d16", "#a8742e", "#5a3a22", "#1a1a1a", "#8a7a6a", "#3a2a20", "#c8a060", "#2a1d16"][i], build: i === 5 ? "kid" : "adult", glasses: i === 4, seed: 60 + i * 3, skin: ["#f3d6b8", "#e9c3a0", "#c98f66", "#8d5a3a", "#f6dcc0", "#fbe6d0", "#e9c3a0", "#6a4430"][i] });
}

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
// petri dish seen from above, mould grows, bacteria die in a ring around it
const dishView = (f) => (g, w, h) => {
  const k = w / 1080, cx = w / 2, cy = h * 0.42, R0 = w * 0.44;
  g.save(); g.fillStyle = "#1c2433"; g.fillRect(0, 0, w, h);
  const zs = 1 + (f - 365) * 0.0012; g.translate(cx, cy); g.rotate((f - 365) * 0.004); g.scale(zs, zs); g.translate(-cx, -cy);
  g.fillStyle = "#e8c860"; g.beginPath(); g.arc(cx, cy, R0, 0, Math.PI * 2); g.fill();
  g.lineWidth = 14 * k; g.strokeStyle = "#cfe6ee"; g.stroke(); g.lineWidth = 6 * k; g.strokeStyle = "#221c22"; g.beginPath(); g.arc(cx, cy, R0 + 8 * k, 0, Math.PI * 2); g.stroke();
  const grow = Math.min(1, Math.max(0, (f - 365) / 60)), kill = Math.min(1, Math.max(0, (f - 440) / 50));
  const mr = R0 * (0.1 + 0.22 * grow), clear = mr + R0 * 0.28 * kill;
  // bacteria colonies
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 170; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * R0 * 0.93, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, rr = (6 + rnd() * 9) * k;
    if (r < clear) continue; const edge = r < clear + 30 * k && kill > 0 ? 0.5 : 1;
    g.globalAlpha = edge; g.fillStyle = "#f4f1e0"; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); g.lineWidth = 2.5 * k; g.strokeStyle = "#a89a60"; g.stroke(); }
  g.globalAlpha = 1;
  if (kill > 0) { g.setLineDash([14 * k, 12 * k]); g.lineWidth = 5 * k; g.strokeStyle = "rgba(200,40,40,.8)"; g.beginPath(); g.arc(cx, cy, clear, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); }
  // fuzzy mould
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, r = mr * (0.75 + 0.25 * Math.sin(i * 2.7)); g.fillStyle = i % 2 ? "#4f8f34" : "#6fb04a"; g.beginPath(); g.arc(cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, mr * 0.45, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#e8f4d8"; for (let i = 0; i < 18; i++) { const a = i * 2.4, r = mr * 0.5 * ((i * 37) % 10) / 10; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5 * k, 0, Math.PI * 2); g.fill(); }
  g.lineWidth = 5 * k; g.strokeStyle = "#221c22"; g.beginPath(); g.arc(cx, cy, mr * 0.95, 0, Math.PI * 2); g.stroke();
  // labels
  const lab = (txt, x, y, col) => { g.font = `900 ${48 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 10 * k; g.strokeStyle = "#221c22"; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  if (grow > 0.3) lab("MOULD", cx, cy - mr - 20 * k, "#9fe07a");
  if (f < 440) lab("BACTERIA", cx, cy + R0 * 0.8, "#fff4c0");
  if (kill > 0.5) lab("DEAD ZONE", cx, cy + clear + 50 * k, "#ff8a8a");
  g.restore();
};

const both = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
const bigText = (txt, y, col, sc = 1) => (g, w, h) => { const k = w / 1080; g.save(); g.translate(w / 2, y * k); g.scale(sc, sc); g.font = `900 ${84 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 16 * k; g.strokeStyle = "#221c22"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); };

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  R.mold.visible = f >= 330; R.mold.scale.setScalar(f >= 330 ? 1 + Math.min(1, (f - 330) / 120) : 1);
  R.belt.forEach((b, i) => { b.position.x = FX0 - 6 + (((i * 0.75 + f * 0.03) % 12) + 12) % 12; });

  switch (sh.name) {
    case "lab": {
      A.push({ id: "flHat", pos: [-0.6, 0, -0.9], st: st(1, { face: "happy", arms: "wave", look: 0 }) });
      cam = E.camAt(f, [{ f: 0, pos: [0, 1.8, 4.6], look: [-0.3, 1.3, -1.5], fov: 52 }, { f: 37, pos: [0, 1.7, 4.2], look: [-0.3, 1.3, -1.5], fov: 50 }]);
      overlay = nameCard("London, 1928", "St Mary's Hospital"); dof = { focus: [-0.6, 1.2, -0.9], amount: 3 };
      break;
    }
    case "leave": {
      const x = X.keyed(f, [[38, -0.6], [100, 3.6]]);
      if (f < 100) A.push({ id: "flHat", pos: [x, 0, -0.9], st: st(1, { face: "happy", arms: "wave", legs: "walk", phase: t / 12, look: 0.8 }) });
      cam = E.camAt(f, [{ f: 38, pos: [-0.4, 1.8, 4.0], look: [-0.4, 1.3, -1.5], fov: 50 }, { f: 92, pos: [1.6, 1.8, 3.6], look: [2.4, 1.3, -1.5], fov: 50 }, { f: 108, pos: [0.0, 1.9, 3.0], look: [-0.6, 1.2, -2.6], fov: 48 }, { f: 145, pos: [-0.4, 1.9, 1.6], look: [-0.8, 1.2, -2.6], fov: 46 }]);
      if (f >= 108) FX.push({ kind: "dust", pos: [-1.2, TOP + 0.3, -2.5], size: 0.5, t: (f % 20) / 20 });
      dof = { focus: f < 100 ? [x, 1.2, -0.9] : [-0.8, TOP, -2.5], amount: 4 };
      break;
    }
    case "dishes": {
      cam = E.camAt(f, [{ f: 146, pos: [-0.9, TOP + 1.1, -0.6], look: [-1.0, TOP + 0.1, -2.6], fov: 44 }, { f: 246, pos: [-0.95, TOP + 0.9, -1.0], look: [-1.0, TOP + 0.1, -2.6], fov: 42 }]);
      FX.push({ kind: "dust", pos: [-1.1, TOP + 0.2, -2.5], size: 0.4, t: (f % 24) / 24 });
      if (f >= 180) FX.push({ kind: "question", pos: [-0.5, TOP + 0.6, -2.4], size: 0.25 * X.back(X.span(f, 180, 192)) });
      dof = { focus: [-1.1, TOP + 0.1, -2.6], amount: 7 };
      overlay = (g, w, h) => { const k = w / 1080; g.save(); g.font = `900 ${56 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 10 * k; g.strokeStyle = "#221c22"; g.strokeText("BACTERIA", w / 2, 380 * k); g.fillStyle = "#fff4c0"; g.fillText("BACTERIA", w / 2, 380 * k); g.restore(); };
      break;
    }
    case "back": {
      const x = X.keyed(f, [[247, 3.4], [290, 0.5]]);
      const close = f >= 312;
      A.push({ id: "fl", pos: [x, 0, -1.6], st: st(1, { face: close ? "think" : "happy", arms: close ? "chin" : "wave", legs: f < 290 ? "walk" : "stand", phase: t / 12, look: close ? -0.6 : -0.3 }) });
      if (close) FX.push({ kind: "question", pos: [0.5, 2.35, -1.6], size: 0.5 * X.back(X.span(f, 314, 326)) });
      cam = E.camAt(f, [{ f: 247, pos: [0.8, 1.8, 3.4], look: [0.8, 1.3, -1.8], fov: 50 }, { f: 311, pos: [0.4, 1.8, 2.8], look: [0.0, 1.3, -1.8], fov: 48 }, { f: 312, pos: [1.5, 1.9, 2.6], look: [0.0, 1.4, -2.0], fov: 46 }, { f: 364, pos: [1.3, 1.85, 2.1], look: [0.0, 1.4, -2.0], fov: 44 }]);
      dof = { focus: [0, 1.3, -1.6], amount: 4 };
      break;
    }
    case "scope": {
      cam = { pos: [-0.3, TOP + 0.8, -2.2], look: [-0.3, TOP, -2.45], fov: 40 };
      overlay = dishView(f);
      break;
    }
    case "found": {
      A.push({ id: "fl", pos: [0.2, 0, -1.6], st: st(1, { face: "wow", arms: "cheer", look: 0 }) });
      FX.push({ kind: "idea", pos: [0.25, 2.5, -1.6], size: 0.6, t: t / 20 }, { kind: "burst", pos: [0.2, 2.3, -1.4], size: 1.1, t: X.span(f, 530, 546) });
      flash = Math.max(0, 1 - Math.abs(f - 524) / 6) * 0.7;
      cam = E.camAt(f, [{ f: 523, pos: [0.2, 1.7, 2.6], look: [0.2, 1.6, -1.6], fov: 48 }, { f: 592, pos: [0.2, 1.7, 2.0], look: [0.2, 1.6, -1.6], fov: 46 }]);
      overlay = both(bigText("PENICILLIN!", 330, "#ffe066", X.back(X.span(f, 530, 542))), nameCard("Alexander Fleming", "1928")); dof = { focus: [0.2, 1.5, -1.6], amount: 5 };
      break;
    }
    case "factory": {
      light = "day";
      A.push({ id: "sci1", pos: [FX0 - 1.4, 0, -0.6], st: st(3, { face: "happy", arms: "present", look: 0.6 }) });
      A.push({ id: "sci2", pos: [FX0 + 1.4, 0, -0.6], st: st(4, { face: "grin", arms: "hold", look: -0.6, prop: { kind: "paper", hand: "R" } }) });
      if (f >= 650) FX.push({ kind: "burst", pos: [FX0, 3.4, -1.5], size: 1.0, t: X.span(f, 650, 666) });
      cam = E.camAt(f, [{ f: 593, pos: [FX0, 2.6, 5.5], look: [FX0, 1.8, -3], fov: 54 }, { f: 707, pos: [FX0, 2.2, 4.4], look: [FX0, 1.6, -3], fov: 52 }]);
      overlay = both(f >= 650 ? bigText("MASS PRODUCED", 330, "#ffe066", X.back(X.span(f, 650, 662))) : null, nameCard("1940s", "Florey, Chain & team")); dof = { focus: [FX0, 1, -1], amount: 3 };
      break;
    }
    case "ward": {
      A.push({ id: "sold", pos: [WX, 0.75, -2.0], st: st(5, { face: f < 735 ? "sad" : "happy", arms: f < 735 ? "hang" : "cheer", legs: "sit", look: 0.5 }) });
      A.push({ id: "nurse", pos: [WX + 0.9, 0, -0.8], st: st(6, { face: "happy", arms: "hold", look: -0.6, prop: { kind: "cup", hand: "R", opt: { col: "#e8d8a0" } } }) });
      A.push({ id: "sold2", pos: [WX - 2.6, 0.75, -2.0], st: st(7, { face: "happy", arms: "wave", legs: "sit", look: 0.4 }) });
      if (f >= 735) FX.push({ kind: "hearts", pos: [WX, 2.6, -2.0], size: 0.6, t: (f - 735) / 30 });
      cam = E.camAt(f, [{ f: 708, pos: [WX - 0.4, 2.0, 3.6], look: [WX - 0.4, 1.3, -2], fov: 52 }, { f: 769, pos: [WX - 0.2, 1.9, 2.8], look: [WX - 0.1, 1.3, -2], fov: 48 }]);
      overlay = nameCard("World War Two", "soldiers saved"); dof = { focus: [WX, 1.2, -1.8], amount: 4 };
      break;
    }
    case "crowd": {
      light = "day";
      for (let i = 0; i < 16; i++) { const id = "p" + (i % 8), row = Math.floor(i / 8); A.push({ id, pos: [CX - 3.2 + (i % 8) * 0.9 + row * 0.45, 0, -2 - row * 1.4], st: st(80 + i, { face: ["laugh", "happy", "grin"][i % 3], arms: i % 2 ? "cheer" : "up", look: 0 }) }); A[A.length - 1].st.bob = 12 * Math.abs(Math.sin(f / 6 + i)); }
      FX.push({ kind: "burst", pos: [CX, 3.3, -1.5], size: 1.2, t: X.span(f, 772, 790) }, { kind: "hearts", pos: [CX - 1.5, 2.6, -1.5], size: 0.7, t: t / 30 }, { kind: "stars", pos: [CX + 1.6, 2.8, -1.5], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 770, pos: [CX, 2.2, 6.5], look: [CX, 1.6, -2], fov: 52 }, { f: 829, pos: [CX, 2.0, 5.6], look: [CX, 1.6, -2], fov: 50 }]);
      dof = { focus: [CX, 1.2, -2], amount: 2 }; overlay = bigText("MILLIONS SAVED", 330, "#c8262e", X.back(X.span(f, 772, 784)));
      break;
    }
    case "end": {
      A.push({ id: "fl", pos: [0.9, 0, -1.6], st: st(1, { face: f > 870 ? "sly" : "grin", arms: "shrug", look: -0.5 }) });
      FX.push({ kind: "sparkle", pos: [-0.3, TOP + 0.3, -2.45], size: 0.4, t: t / 25 });
      cam = E.camAt(f, [{ f: 830, pos: [0.2, 1.9, 3.2], look: [0.0, 1.3, -2.0], fov: 50 }, { f: 920, pos: [0.4, 1.8, 2.4], look: [0.3, 1.4, -1.8], fov: 46 }]);
      dof = { focus: [0.5, 1.3, -1.8], amount: 3 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
