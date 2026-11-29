// The Great Moon Hoax (1835) — cizgi-short story (~35 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [163, "scope"], [290, "forest"], [364, "unicorn"], [412, "beaver"], [487, "bats"], [604, "queue"], [698, "best"], [813, "lie"], [854, "cape"], [986, "sorry"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [1060])[0], t: f - SHOTS[i][0] }; };

const OX = -200, MX = 300, NX = 600, CX = 900, EX = -500; // observatory, moon, paper insert, cape, editor's office
let R = {};

function unicorn(E, pos) {
  const g = E.group(null, pos), body = E.mat("#7fa8e8"), dark = E.mat("#5a7ac0");
  E.box(1.1, 0.5, 0.45, body, [0, 0.7, 0], { parent: g });
  for (const [x, z] of [[-0.42, -0.15], [0.42, -0.15], [-0.42, 0.15], [0.42, 0.15]]) E.cyl(0.06, 0.06, 0.72, dark, [x, 0, z], { parent: g, seg: 6 });
  const nk = E.box(0.24, 0.5, 0.24, body, [0.5, 0.95, 0], { parent: g });
  E.box(0.42, 0.24, 0.26, body, [0.62, 1.4, 0], { parent: g });
  E.cone(0.05, 0.38, E.mat("#ffe27a"), [0.62, 1.64, 0], { parent: g, seg: 6 });
  E.sphere(0.035, E.mat("#1a1a22"), [0.74, 1.55, 0.13], { parent: g });
  E.box(0.08, 0.45, 0.12, E.mat("#e8f0ff"), [-0.58, 0.55, 0], { parent: g, rot: [0, 0, 0.4] });
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- New York street 1835 (x = 0) ----
  E.ground(T.grass("#86b860"), 260, 0.2);
  S.street({ len: 120, width: 8, z: 0 }); S.row(-60, 60, -6.6, { seed: 4 }); S.row(-60, 60, 6.6, { seed: 8, rot: Math.PI }); S.clouds({ n: 6, z: -120, y: 50 });
  for (const x of [-8, 8]) S.lamp(x, -4.8);
  const kiosk = E.group(null, [0, 0, -4.2]); S.counter(0, 0, { parent: kiosk, w: 2.2 });
  E.box(2.4, 0.12, 1.2, E.mat("#2b2633"), [0, 2.4, 0], { parent: kiosk }); for (const x of [-1.1, 1.1]) E.box(0.08, 2.4, 0.08, E.mat("#2b2633"), [x, 0, 0.5], { parent: kiosk });
  E.label(T.sign("THE SUN", { bg: "#ffcf4a", fg: "#2b2633", size: 160, sub: "ONE CENT" }), 1.6, 0.5, [0, 2.6, 0.62], { parent: kiosk });
  R.stack = []; for (let i = 0; i < 4; i++) R.stack.push(E.box(0.45, 0.12, 0.32, E.mat("#efe7d4"), [-0.6 + i * 0.4, 1.0, 0.1], { parent: kiosk }));
  // ---- observatory (x = OX) ----
  S.room({ x: OX, w: 8, d: 7, h: 4.2, wall: T.wallpaper("#2f3a5a", "#26304c", "stripe"), floor: T.planks("#6b4428"), floorRep: 0.3, window: false, door: false });
  R.scope = E.group(null, [OX + 0.4, 0, -1.2]);
  E.cyl(0.25, 0.35, 1.0, E.mat("#5a4a3a"), [0, 0, 0], { parent: R.scope });
  R.tube = E.group(R.scope, [0, 1.0, 0]); const tb = E.cyl(0.22, 0.32, 3.6, E.mat("#c9a24a", { map: T.metal("#c9a24a") }), [0, 0, 0], { parent: R.tube, seg: 16 }); tb.rotation.z = -0.8; tb.position.set(0.9, 1.1, 0);
  E.label(T.sign("THE GREAT TELESCOPE", { bg: "#2b2633", fg: "#ffcf4a", size: 110 }), 1.8, 0.35, [OX - 1.6, 2.9, -3.45]);
  for (let i = 0; i < 14; i++) E.sphere(0.03, E.flat("#fff6c8"), [OX - 3.5 + (i * 0.53) % 7, 3.0 + (i * 0.37) % 1.1, -3.4]);
  // ---- moon landscape (x = MX) ----
  E.plane(60, 60, E.mat("#7fb06a", { map: T.grass("#7fb06a") }), [MX, 0.01, 0], { rot: [-Math.PI / 2, 0, 0] });
  E.plane(8, 4, E.mat("#5aa0d8", { map: T.water("#5aa0d8") }), [MX + 1.5, 0.03, -6], { rot: [-Math.PI / 2, 0, 0] });
  R.river = E.plane(1.6, 20, E.mat("#5aa0d8", { map: T.water("#5aa0d8") }), [MX - 2.6, 0.035, -4], { rot: [-Math.PI / 2, 0, 0.2] });
  for (let i = 0; i < 18; i++) S.tree(MX - 9 + (i % 6) * 3.4 + ((i * 7) % 3) * 0.4, -12 - Math.floor(i / 6) * 3, { type: i % 3 ? "round" : "pine", s: 1.2, col: "#4f8e46" });
  for (let i = 0; i < 6; i++) S.bush(MX - 6 + i * 2.6, -3.5 - (i % 2), 0.8, "#6fae5a");
  const cliff = E.mat("#b8a8c8"); for (let i = 0; i < 4; i++) E.cone(6 + i, 12 + i * 2, cliff, [MX - 18 + i * 12, 0, -30 - i * 4], { seg: 6 });
  R.uni = unicorn(E, [MX + 0.3, 0, -1.2]);
  // ---- paper insert (x = NX) ----
  const bc = document.createElement("canvas"); bc.width = bc.height = 1024; const bg = bc.getContext("2d");
  bg.fillStyle = "#ffcf4a"; bg.fillRect(0, 0, 1024, 1024); bg.fillStyle = "#ffb43a"; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(512, 512); bg.lineTo(512 + 1100 * Math.cos(a), 512 + 1100 * Math.sin(a)); bg.lineTo(512 + 1100 * Math.cos(a + 0.13), 512 + 1100 * Math.sin(a + 0.13)); bg.fill(); }
  const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace;
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  const batPic = (g, x, y, w, h) => { g.fillStyle = "#2f3a5a"; g.fillRect(x, y, w, h); g.fillStyle = "#f6efd8"; g.beginPath(); g.arc(x + w * 0.75, y + h * 0.3, h * 0.18, 0, Math.PI * 2); g.fill(); g.fillStyle = "#1a1a22"; for (let i = 0; i < 3; i++) { const cx = x + w * (0.25 + i * 0.22), cy = y + h * (0.55 - (i % 2) * 0.15); g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx - 60, cy - 50, cx - 90, cy + 10); g.quadraticCurveTo(cx - 40, cy - 5, cx, cy + 20); g.quadraticCurveTo(cx + 40, cy - 5, cx + 90, cy + 10); g.quadraticCurveTo(cx + 60, cy - 50, cx, cy); g.fill(); } };
  R.paper = E.plane(2.3, 3.07, E.flat("#ffffff", { map: T.newspaper("MAN-BATS\nON THE MOON!", { paper: "THE SUN", date: "NEW YORK · AUGUST 1835", col: "#b8262e", picDraw: batPic }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0], { noShadow: true });
  // ---- Cape of Good Hope (x = CX) ----
  E.plane(80, 80, E.mat("#c8b070", { map: T.sand("#c8b070") }), [CX, 0.01, 0], { rot: [-Math.PI / 2, 0, 0] });
  const tm = E.mat("#8a8a7a"); E.box(60, 14, 10, tm, [CX, 0, -60]); for (const sx of [-1, 1]) E.box(14, 10, 10, tm, [CX + sx * 36, 0, -58]);
  for (let i = 0; i < 6; i++) S.tree(CX - 10 + i * 4, -14 - (i % 2) * 3, { type: "palm", s: 1.0, col: "#5f9e4a" });
  S.table(CX + 0.6, -1.2, { w: 1.0, d: 0.7, col: "#e8dcc0" }); S.chair(CX - 0.3, -1.2, {});
  E.cyl(0.18, 0.25, 1.2, E.mat("#c9a24a"), [CX + 2.2, 0, -2.2]); const ct = E.cyl(0.12, 0.18, 2.2, E.mat("#c9a24a"), [CX + 2.2, 1.2, -2.2], {}); ct.rotation.z = -0.6;
  // ---- editor's office (x = EX) ----
  S.room({ x: EX, w: 7, d: 6, h: 3.4, wall: T.wallpaper("#8a3a3a", "#7a3030", "diamond"), floor: T.planks("#7a4a2a"), floorRep: 0.35, window: true, door: false });
  S.desk(EX, -1.2, { col: "#5a3420" });
  for (let i = 0; i < 5; i++) E.box(0.5, 0.1 + i * 0.0, 0.36, E.mat("#efe7d4"), [EX - 0.4, 0.78 + i * 0.1, -1.25]);
  E.label(T.sign("THE SUN", { bg: "#ffcf4a", fg: "#2b2633", size: 150, sub: "EDITOR" }), 1.4, 0.45, [EX, 2.5, -2.95]);
  // ---- characters ----
  E.actor("newsboy", { shirt: "#f4f1ea", pants: "#5a4a3a", hat: "cap", hatCol: "#3a3a42", build: "kid", seed: 5, skin: "#f6dcc0" });
  E.actor("hers", { shirt: "#f4f1ea", jacket: "#2b2633", tie: "#2b2633", hat: null, hair: "part", hairCol: "#8a8a8a", seed: 13, skin: "#f3dcc0", glasses: false });
  E.actor("hersT", { shirt: "#f4f1ea", jacket: "#e8dcc0", pants: "#c8b898", hat: "fedora", hatCol: "#e8dcc0", hair: "part", hairCol: "#8a8a8a", seed: 13, skin: "#f3dcc0" });
  E.actor("beaver1", { skin: "#8a5a32", shirt: "#7a4a2a", pants: "#7a4a2a", build: "stout", seed: 91 });
  E.actor("beaver2", { skin: "#9a6a3a", shirt: "#8a5a32", pants: "#8a5a32", build: "stout", seed: 95 });
  for (let i = 0; i < 3; i++) E.actor("bat" + i, { skin: "#b08a6a", shirt: "#8a6a4a", pants: "#6a4a32", hair: "spiky", hairCol: "#6a4a32", wings: true, wingCol: "#5a4a5a", wingTip: "#3a2a3a", seed: 101 + i * 4 }, { wide: 2 });
  E.actor("editor", { shirt: "#f4f1ea", jacket: "#3a2a20", tie: "#b8262e", moustache: "#2a1d16", hair: "part", hairCol: "#2a1d16", seed: 121, skin: "#efcfae", build: "stout" });
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9", "#c2843a", "#4a5a8a"], hats = ["tophat", "bowler", null, "tophat", null, "bowler", "tophat", null];
  for (let i = 0; i < 8; i++) { const woman = i % 3 === 1; E.actor("c" + i, { shirt: coats[i], jacket: i % 4 === 0 ? "#2b2633" : null, dress: woman ? coats[(i + 3) % 8] : null, hair: woman ? "bun" : "short", hairCol: ["#2a1d16", "#7a4a2a", "#c9a24a"][i % 3], hat: woman ? null : hats[i], seed: 60 + i * 7, skin: ["#fbf5ea", "#f6dcc0", "#e9c3a0", "#c98f66"][i % 4], moustache: i % 4 === 2 ? "#3a2a20" : null }); }
}

const nameCard = (title, sub) => (g, w, h, s) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
// telescope eyepiece view: black vignette circle
const scopeMask = (g, w, h) => { g.save(); g.fillStyle = "#000"; g.beginPath(); g.rect(0, 0, w, h); g.arc(w / 2, h * 0.47, w * 0.47, 0, Math.PI * 2, true); g.fill("evenodd"); g.strokeStyle = "#c9a24a"; g.lineWidth = w * 0.02; g.beginPath(); g.arc(w / 2, h * 0.47, w * 0.47, 0, Math.PI * 2); g.stroke(); g.restore(); };

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.uni.visible = false;

  switch (sh.name) {
    case "hook": {
      A.push({ id: "newsboy", pos: [0.3, 0, -1.6], st: st(1, { face: "laugh", arms: "up", prop: { kind: "paper", hand: "r", text: "MOON!" }, talk: E.talk(f, 0, 160), look: 0.2, bob: 10 * Math.abs(Math.sin(f / 5)) }) });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [-1.4 + i * 1.2, 0, -4.6 + (i % 2) * 0.3], st: st(20 + i, { face: f > 120 ? "wow" : "think", arms: i === 1 ? "chin" : "hang", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 0, pos: [0.6, 1.5, 1.6], look: [0.3, 1.25, -1.6], fov: 42 }, { f: 162, pos: [0.4, 2.2, 3.6], look: [0, 1.4, -2.6], fov: 46 }]);
      FX.push({ kind: "exclaim", pos: [0.75, 2.0, -1.5], size: 0.5 * X.back(X.span(f, 4, 14)) });
      dof = { focus: [0.3, 1.2, -1.6], amount: 7 }; focusPt = [0, 0, -2];
      if (f < 90) overlay = nameCard("New York", "1835");
      break;
    }
    case "scope": {
      light = ["night", "interior", 0.55];
      R.tube.rotation.y = 0.1 * Math.sin(t / 30);
      A.push({ id: "hers", pos: [OX - 0.5, 0, -0.9], st: st(2, { face: f > 240 ? "wow" : "smug", arms: f > 240 ? "point" : "present", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 163, pos: [OX - 0.6, 1.8, 4.6], look: [OX + 0.4, 2.0, -1.4], fov: 52 }, { f: 289, pos: [OX - 0.3, 1.7, 3.6], look: [OX + 0.5, 2.1, -1.4], fov: 50 }]);
      dof = { focus: [OX - 0.3, 1.5, -1.0], amount: 5 }; focusPt = [OX, 0, -1];
      overlay = nameCard("A famous astronomer", "and his giant telescope");
      FX.push({ kind: "sparkle", pos: [OX + 1.8, 3.0, -1.2], size: 0.6, t: t / 30 });
      break;
    }
    case "forest": {
      light = "day";
      cam = E.camAt(f, [{ f: 290, pos: [MX - 1, 3.5, 8], look: [MX - 1, 1.5, -10], fov: 50 }, { f: 363, pos: [MX - 1.6, 2.6, 4], look: [MX - 2.2, 0.8, -8], fov: 48 }]);
      overlay = scopeMask; focusPt = [MX, 0, -6];
      break;
    }
    case "unicorn": {
      light = "day"; R.uni.visible = true; R.uni.position.set(MX + 0.3 + 0.3 * Math.sin(t / 10), 0.05 * Math.abs(Math.sin(t / 4)), -1.2);
      cam = E.camAt(f, [{ f: 364, pos: [MX + 0.5, 1.2, 4.6], look: [MX + 0.5, 0.95, -1.2], fov: 46 }, { f: 411, pos: [MX + 0.5, 1.2, 4.0], look: [MX + 0.5, 1.0, -1.2], fov: 44 }]);
      FX.push({ kind: "sparkle", pos: [MX + 1.1, 1.8, -1.1], size: 0.5, t: t / 20 }, { kind: "hearts", pos: [MX + 1.0, 2.0, -1.1], size: 0.4, t: t / 30 });
      dof = { focus: [MX + 0.5, 1.0, -1.2], amount: 6 }; overlay = scopeMask; focusPt = [MX, 0, -1];
      break;
    }
    case "beaver": {
      light = "day";
      for (let i = 0; i < 2; i++) A.push({ id: "beaver" + (i + 1), pos: [MX - 0.5 + i * 0.95 + t * 0.006, 0, -1.4 - i * 0.3], scale: 0.62, st: st(30 + i, { legs: "walk", phase: t / 16 + i * 0.5, face: i ? "happy" : "smug", arms: i ? "wave" : "hold", look: 0.4 }) });
      cam = E.camAt(f, [{ f: 412, pos: [MX + 0.1, 1.0, 2.0], look: [MX, 0.7, -1.4], fov: 44 }, { f: 486, pos: [MX + 0.4, 1.0, 1.7], look: [MX + 0.4, 0.75, -1.4], fov: 42 }]);
      FX.push({ kind: "question", pos: [MX + 1.2, 1.6, -1.2], size: 0.4 * X.back(X.span(f, 430, 440)) });
      dof = { focus: [MX + 0.2, 0.8, -1.5], amount: 6 }; overlay = scopeMask; focusPt = [MX, 0, -1.5];
      break;
    }
    case "bats": {
      light = ["day", "golden", X.span(f, 487, 604)];
      for (let i = 0; i < 3; i++) { const ph = t / 30 + i * 0.5; A.push({ id: "bat" + i, pos: [MX - 1.6 + i * 1.3 + Math.sin(ph * 2) * 0.3, 1.1 + 0.4 * Math.sin(ph * 3 + i) + i * 0.3, -2.4 - i * 0.8], scale: 0.85, st: st(40 + i, { face: ["happy", "smug", "laugh"][i], arms: "cheer", flap: Math.sin(f / 3 + i) * 0.5 + 0.5, look: 0.2 }) }); }
      cam = E.camAt(f, [{ f: 487, pos: [MX, 2.0, 4.0], look: [MX, 1.8, -3], fov: 50 }, { f: 603, pos: [MX + 0.3, 2.3, 3.0], look: [MX, 2.0, -3], fov: 48 }]);
      dof = { focus: [MX, 1.8, -2.6], amount: 5 }; overlay = scopeMask; focusPt = [MX, 0, -3];
      if (f > 556) FX.push({ kind: "sparkle", pos: [MX + 1.6, 0.4, -6], size: 0.8, t: (f - 556) / 30 });
      break;
    }
    case "queue": {
      light = "day";
      R.stack.forEach((m, i) => m.visible = f < 640 + i * 12);
      for (let i = 0; i < 8; i++) A.push({ id: "c" + i, pos: [-0.35 + (i % 2) * 0.3, 0, -2.9 + i * 0.9], st: st(50 + i, { face: ["wow", "happy", "talk", "think", "smug", "wow", "grin", "nervous"][i], arms: i === 0 ? "reach" : ["hang", "cross", "chin", "hip", "point", "hang", "count"][i % 7], look: -0.3, talk: i % 3 === 2 ? E.talk(f) : 0 }) });
      FX.push({ kind: "money", pos: [0.3, 2.2, -3.6], size: 0.7, t: t / 40 });
      cam = E.camAt(f, [{ f: 604, pos: [2.8, 2.6, 6.0], look: [0, 1.4, -1.0], fov: 50 }, { f: 697, pos: [1.6, 2.0, 2.6], look: [0, 1.4, -3.4], fov: 46 }]);
      dof = { focus: X.keyed(f, [[604, 6.5], [697, 3.8]]), amount: 4, range: 3 };
      break;
    }
    case "best": {
      light = "day";
      const p = X.easeOut(X.span(f, 698, 722));
      R.paper.rotation.set(0, 0, (1 - p) * Math.PI * 5); R.paper.scale.setScalar(0.15 + 0.85 * p); R.paper.position.set(NX, 0.2 + 0.05 * Math.sin(t / 5), 0);
      cam = { pos: [NX, 0.2, 4.1 - 0.4 * X.smooth(X.span(f, 722, 812))], look: [NX, 0.2, 0], fov: 46, roll: 0 };
      if (f > 722) { const s = E.shake(f, 722, 0.05, 8); cam.pos = cam.pos.map((v, i) => v + s[i]); FX.push({ kind: "stars", pos: [NX, 1.7, 0.2], size: 1.0, t: (f - 722) / 30 }); }
      flash = flashIn(722, 4) * 0.6;
      break;
    }
    case "lie": {
      light = "day";
      R.paper.rotation.set(0, 0, 0.05); R.paper.scale.setScalar(1); R.paper.position.set(NX, 0.2, 0);
      cam = { pos: [NX, 0.2, 3.7], look: [NX, 0.2, 0], fov: 46, roll: 0 };
      FX.push({ kind: "cross", pos: [NX, 0.2, 0.3], size: 2.0 * X.back(X.span(f, 815, 826)) });
      const s = E.shake(f, 815, 0.06, 10); cam.pos = cam.pos.map((v, i) => v + s[i]);
      break;
    }
    case "cape": {
      light = "golden";
      const noidea = f >= 950;
      A.push({ id: "hersT", pos: [CX - 0.3, 0, -0.9], st: st(3, { legs: "sit", face: noidea ? "think" : "happy", arms: noidea ? "shrug" : "holdR", prop: noidea ? undefined : { kind: "cup", hand: "r" }, look: noidea ? 0.6 : 0.2 }) });
      if (noidea) FX.push({ kind: "question", pos: [CX + 0.1, 2.0, -0.8], size: 0.55 * X.back(X.span(f, 952, 962)) });
      flash = flashIn(854, 6);
      cam = E.camAt(f, [{ f: 854, pos: [CX + 0.4, 2.0, 5.2], look: [CX, 1.6, -6], fov: 50 }, { f: 945, pos: [CX + 0.2, 1.5, 2.6], look: [CX - 0.2, 1.1, -1.0], fov: 44 }, { f: 985, pos: [CX + 0.1, 1.45, 2.2], look: [CX - 0.25, 1.15, -1.0], fov: 42 }]);
      dof = { focus: [CX - 0.3, 1.1, -0.9], amount: 6 }; focusPt = [CX, 0, -1];
      if (f < 945) overlay = nameCard("Cape of Good Hope", "South Africa");
      break;
    }
    case "sorry": {
      light = "interior";
      A.push({ id: "editor", pos: [EX + 0.25, 0, -0.75], st: st(4, { face: f > 1010 ? "sly" : "smug", arms: "cross", look: 0.3 }) });
      FX.push({ kind: "money", pos: [EX + 0.9, 1.8, -1.0], size: 0.5, t: t / 40 });
      cam = E.camAt(f, [{ f: 986, pos: [EX + 0.3, 1.7, 2.4], look: [EX + 0.2, 1.5, -1.2], fov: 44 }, { f: 1059, pos: [EX + 0.3, 1.6, 1.4], look: [EX + 0.25, 1.55, -1.0], fov: 40 }]);
      dof = { focus: [EX + 0.25, 1.5, -0.8], amount: 6 }; focusPt = [EX, 0, -1];
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
