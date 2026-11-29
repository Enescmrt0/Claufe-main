// They Stole Charlie Chaplin's Coffin — cizgi-short story (~33 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [132, "village"], [237, "empty"], [328, "phone"], [468, "refuse"], [595, "tap"], [643, "map"], [715, "booth"], [804, "corn"], [883, "concrete"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [1010])[0], t: f - SHOTS[i][0] }; };

const HX = -200, PRX = -260, MX = 400, BX = -60, CX = 60; // widow's room, police room, map, booth street, cornfield
let R = {}, portCan, portTex, mapCan, mapTex, mapN = -1;

function coffin(E, parent, pos = [0, 0, 0]) {
  const g = E.group(parent, pos), wood = E.mat("#6b3f22", { map: E.T.wood("#6b3f22") }), gold = E.mat("#e3b85a");
  E.box(0.62, 0.42, 1.95, wood, [0, 0, 0], { parent: g }); E.box(0.66, 0.08, 1.99, E.mat("#4f2c16"), [0, 0.42, 0], { parent: g });
  for (const z of [-0.6, 0, 0.6]) for (const sx of [-1, 1]) E.box(0.05, 0.06, 0.22, gold, [sx * 0.34, 0.2, z], { parent: g });
  E.box(0.04, 0.02, 0.5, gold, [0, 0.47, 0.1], { parent: g }); E.box(0.3, 0.02, 0.04, gold, [0, 0.47, 0.25], { parent: g });
  return g;
}
function drawPortrait(E) {
  const g = portCan.getContext("2d"), w = portCan.width, h = portCan.height;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d9cfb8"); gr.addColorStop(1, "#a8987a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.translate(-w * 0.3, h * 0.02); g.scale(1.55, 1.55);
  E.CAST.drawChar(g, { skin: "#f3dcc0", shirt: "#f4f1ea", jacket: "#2b2633", tie: "#2b2633", hat: "bowler", hatCol: "#1f1c22", moustache: "#1f1c22", hair: "short", hairCol: "#2a1d16", seed: 88 }, { face: "smug", arms: "hang", look: 0.2 });
  g.restore(); g.fillStyle = "rgba(60,40,20,.12)"; g.fillRect(0, 0, w, h); portTex.needsUpdate = true;
}
function drawMap(E, n) {
  if (n === mapN) return; mapN = n;
  const g = mapCan.getContext("2d"), w = mapCan.width, h = mapCan.height;
  g.fillStyle = "#e9dfc4"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#8fc0e0"; g.beginPath(); g.moveTo(80, 760); g.bezierCurveTo(260, 640, 520, 700, 700, 640); g.bezierCurveTo(860, 590, 960, 650, 980, 720); g.bezierCurveTo(800, 820, 520, 820, 300, 860); g.bezierCurveTo(180, 880, 90, 840, 80, 760); g.fill();
  g.strokeStyle = "#c9b994"; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, i * 90); g.lineTo(w, i * 90 + 20); g.stroke(); }
  g.fillStyle = "#3a2a20"; g.font = "900 54px CizgiFont, Nunito"; g.textAlign = "center"; g.fillText("LAKE GENEVA", 560, 760);
  g.font = "900 40px CizgiFont, Nunito"; g.fillText("LAUSANNE", 360, 560); g.fillText("VEVEY", 760, 590);
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 200; i++) { const x = 60 + rnd() * 900, y = 120 + rnd() * 480; if (i >= n) continue; g.fillStyle = "#c8262e"; g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#2b2633"; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = "#2b2633"; g.font = "900 64px CizgiFont, Nunito"; g.fillText(`${n} PHONE BOXES`, w / 2, 90);
  mapTex.needsUpdate = true;
}
function phoneSet(E, parent, pos) {
  const g = E.group(parent, pos), blk = E.mat("#2b2633"); E.box(0.3, 0.1, 0.24, blk, [0, 0, 0], { parent: g });
  const hs = E.group(g, [0, 0.12, 0]); E.box(0.32, 0.05, 0.07, blk, [0, 0, 0], { parent: hs }); E.box(0.08, 0.07, 0.09, blk, [-0.14, 0.02, 0], { parent: hs }); E.box(0.08, 0.07, 0.09, blk, [0.14, 0.02, 0], { parent: hs });
  return { g, hs };
}
function booth(E, pos) {
  const g = E.group(null, pos), frame = E.mat("#e3b23a"), glass = E.mat("#bfe6ff", { transparent: true, opacity: 0.25 });
  for (const [x, z] of [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]]) E.box(0.08, 2.4, 0.08, frame, [x, 0, z], { parent: g });
  E.box(1.2, 0.25, 1.2, frame, [0, 2.4, 0], { parent: g }); E.box(1.2, 0.08, 1.2, E.mat("#8a8a8a"), [0, 0, 0], { parent: g });
  for (const [x, z, r] of [[-0.55, 0, Math.PI / 2], [0.55, 0, Math.PI / 2], [0, -0.55, 0]]) { const p = E.box(1.05, 2.1, 0.02, glass, [x, 0.15, z], { parent: g, rot: [0, r, 0] }); p.userData.noink = true; p.castShadow = false; }
  E.label(E.T.sign("TELEPHONE", { bg: "#e3b23a", fg: "#2b2633", border: null, size: 120 }), 1.0, 0.2, [0, 2.48, 0.62], { parent: g });
  E.box(0.25, 0.35, 0.12, E.mat("#2b2633"), [0, 1.2, -0.48], { parent: g });
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- graveyard + village (x = 0) ----
  E.ground(T.grass("#7fae5f"), 340, 0.2);
  S.mountains({ z: -170, col: "#8f9fc4" }); S.hills({ z: -80, col: "#7fae5f" }); S.clouds({ n: 7, z: -120, y: 45 });
  const stone = E.mat("#b9b4aa", { map: T.stone("#b9b4aa") });
  R.stone = E.box(0.9, 1.15, 0.22, stone, [0, 0, -1.25]); E.label(T.sign("CHARLIE CHAPLIN", { bg: "#d6d1c6", fg: "#2b2633", border: null, size: 110, sub: "1889 - 1977" }), 0.78, 0.4, [0, 0.62, -1.13]);
  R.hole = E.plane(0.95, 2.05, E.flat("#2a1c12"), [0, 0.02, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); R.hole.userData.noink = true;
  R.mound = E.sphere(0.9, E.mat("#6a4a2e", { map: T.dirt("#6a4a2e") }), [1.4, -0.35, 0.1], { scale: [0.9, 0.55, 1.3] });
  R.grass = E.plane(1.0, 2.1, E.mat("#6fa04f", { map: T.grass("#6fa04f") }), [0, 0.03, 0], { rot: [-Math.PI / 2, 0, 0] });
  for (const [x, z, h] of [[-2.6, -1.8, 0.9], [2.8, -2.2, 1.0], [-4.4, -4, 0.8], [4.2, -4.6, 0.95], [-1.6, -5.2, 0.85], [1.8, -6.0, 0.9]]) { E.box(0.7, h, 0.18, stone, [x, 0, z]); E.cone(0.36, 0.25, stone, [x, h, z], { seg: 4 }); }
  for (const x of [-6, 6, -9, 9]) S.tree(x, -3, { type: "cypress", s: 1.1, col: "#3f6f3a" });
  S.fence(-10, 10, 4.2, { col: "#e9e2d2" });
  R.coffin = coffin(E, null, [0, 0, 0]); R.coffin2 = coffin(E, null, [CX, 0, 0]);
  R.slab = E.box(1.25, 0.4, 2.3, E.mat("#a3a39e", { map: T.stone("#a3a39e") }), [0, 0, 0]);
  // village behind (z -24..-40)
  S.building(-10, -28, { w: 8, d: 7, floors: 2, wall: "#f2e6cc", roof: "#8a4a32", shutter: "#3f7a5a" });
  S.building(0, -32, { w: 9, d: 7, floors: 3, wall: "#efe2c8", roof: "#6a4a3a", shutter: "#a8343e" });
  S.building(11, -27, { w: 8, d: 7, floors: 2, wall: "#f6ecd8", roof: "#8a4a32", shutter: "#3f5f8a" });
  const ch = E.group(null, [-20, 0, -38]), cw = E.mat("#efe7d6"); E.box(7, 6, 10, cw, [0, 0, 0], { parent: ch }); E.box(2.6, 13, 2.6, cw, [0, 0, 5.6], { parent: ch }); E.cone(1.9, 4.5, E.mat("#5a6b8a"), [0, 13, 5.6], { parent: ch, seg: 4 }); E.cone(5.4, 3, E.mat("#8a4a32"), [0, 6, 0], { parent: ch, seg: 4, scale: [0.95, 1, 1.4] });
  for (const x of [-26, 20, 28]) S.tree(x, -22, { s: 1.4 });
  // ---- widow's room (x = HX) ----
  S.room({ x: HX, w: 7, d: 6, h: 3.4, wall: T.wallpaper("#d9c7a3", "#cbb48a", "stripe"), floor: T.planks("#9a6a3f"), floorRep: 0.35, window: true, door: false });
  S.table(HX + 0.6, -1.0, { w: 1.2, d: 0.7, col: "#6b4428" });
  R.phone = phoneSet(E, null, [HX + 0.75, 0.78, -1.0]);
  portCan = document.createElement("canvas"); portCan.width = 512; portCan.height = 680; portTex = new THREE.CanvasTexture(portCan); portTex.colorSpace = THREE.SRGBColorSpace; drawPortrait(E);
  const pf = E.group(null, [HX - 0.9, 1.55, -2.95]); E.box(0.82, 1.06, 0.06, E.mat("#c9a24a"), [0, -0.53, 0], { parent: pf }); E.plane(0.7, 0.93, E.mat("#ffffff", { map: portTex }), [0, 0, 0.04], { parent: pf });
  R.note = E.plane(0.62, 0.42, E.flat("#ffffff", { map: T.sign("600,000 FRANCS", { bg: "#f6efd8", fg: "#b8262e", border: "#2b2633", size: 120, sub: "OR NO CHAPLIN" }), side: THREE.DoubleSide }), [HX + 0.2, 1.7, -0.6], { noShadow: true });
  // ---- police room (x = PRX) ----
  S.room({ x: PRX, w: 7, d: 6, h: 3.4, wall: T.wallpaper("#5a6a6a", "#4e5d5d", "stripe"), floor: T.tiles("#d9d2c0", "#8a8478", 10), floorRep: 0.25, window: false, door: true });
  S.table(PRX, -1.1, { w: 1.8, d: 0.9, col: "#5a4a3a" }); S.hangLamp(PRX, 3.4, -1.1, { col: "#2f4a3a", i: 9 });
  const rec = E.group(null, [PRX, 0.78, -1.2]); E.box(0.9, 0.35, 0.45, E.mat("#3a3f46"), [0, 0, 0], { parent: rec }); for (const x of [-0.22, 0.22]) E.cyl(0.12, 0.12, 0.05, E.mat("#2b2633"), [x, 0.36, 0], { parent: rec, rot: [0, 0, 0] }); E.box(0.3, 0.08, 0.02, E.mat("#e3b85a"), [0, 0.18, 0.23], { parent: rec });
  R.reels = rec;
  // ---- map insert (x = MX) ----
  const bc = document.createElement("canvas"); bc.width = bc.height = 512; const bg = bc.getContext("2d"); bg.fillStyle = "#2f3e52"; bg.fillRect(0, 0, 512, 512);
  const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace; E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [MX, 0, -6], { noink: true, noShadow: true });
  mapCan = document.createElement("canvas"); mapCan.width = mapCan.height = 1024; mapTex = new THREE.CanvasTexture(mapCan); mapTex.colorSpace = THREE.SRGBColorSpace; drawMap(E, 0);
  R.map = E.plane(2.4, 2.4, E.flat("#ffffff", { map: mapTex, fog: false }), [MX, 0, 0], { noShadow: true });
  // ---- booth street (x = BX) ----
  S.street({ len: 40, width: 7, z: 2, x: BX });
  S.building(BX - 6, -6, { w: 7, d: 6, floors: 3, wall: "#e8dcc4", roof: "#5a4a4a", shop: { text: "BOULANGERIE" } });
  S.building(BX + 4, -6, { w: 9, d: 6, floors: 3, wall: "#d8c8a8", roof: "#6a4a3a" });
  S.lamp(BX + 2.2, -1.6, { on: true });
  R.booth = booth(E, [BX, 0, -1.6]);
  // ---- cornfield (x = CX) ----
  E.plane(14, 12, E.mat("#8a6a3e", { map: T.dirt("#8a6a3e") }), [CX, 0.015, -2], { rot: [-Math.PI / 2, 0, 0] });
  const stalk = E.mat("#7a9a3a"), leaf = E.mat("#9ab84a"), cob = E.mat("#e8c048");
  let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) { const x = CX - 6.5 + c * 1.0 + (rnd() - 0.5) * 0.3, z = -7 + r * 0.9; if (Math.abs(x - CX) < 1.4 && z > -1.6 && z < 1.4) continue; const hh = 1.8 + rnd() * 0.5; E.cyl(0.035, 0.05, hh, stalk, [x, 0, z], { seg: 5 }); E.cone(0.22, 0.6, leaf, [x, hh - 0.35, z], { seg: 4, rot: [0.3, rnd() * 3, 0] }); if (rnd() > 0.5) E.cyl(0.06, 0.05, 0.28, cob, [x + 0.08, hh * 0.6, z], { seg: 6, rot: [0, 0, 0.4] }); }
  R.cornHole = E.plane(0.95, 2.05, E.flat("#2a1c12"), [CX, 0.03, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); R.cornHole.userData.noink = true;
  const sh = E.group(null, [CX + 1.2, 0, -0.2]); E.cyl(0.03, 0.03, 1.4, E.mat("#8a6a46"), [0, 0.2, 0], { parent: sh, rot: [0, 0, 0.5] }); E.box(0.25, 0.32, 0.03, E.mat("#8a8a92"), [-0.36, 0.05, 0], { parent: sh, rot: [0, 0, 0.5] });
  // ---- characters ----
  E.actor("thief1", { shirt: "#3a3a42", pants: "#2b2633", hat: "cap", hatCol: "#2b2633", moustache: "#3a2a20", seed: 11, skin: "#efcfae" });
  E.actor("thief2", { shirt: "#4a3a2e", pants: "#2b2633", hat: "cap", hatCol: "#3a3a42", seed: 17, skin: "#f3d6b8" });
  E.actor("keeper", { shirt: "#6a7a4a", pants: "#4a3a2a", hat: "cap", hatCol: "#5a4a3a", beard: "#9a9a9a", seed: 23, build: "stout", skin: "#f6dcc0" });
  E.actor("oona", { shirt: "#2f3a5a", dress: "#2f3a5a", hair: "bun", hairCol: "#2a1d16", seed: 33, skin: "#f3dcc4" });
  E.actor("cop1", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", moustache: "#3a2a20", seed: 41, skin: "#e9c3a0" });
  E.actor("cop2", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", seed: 47, skin: "#f6dcc0" });
  E.actor("det", { shirt: "#f4f1ea", jacket: "#5a4a3a", tie: "#8a2a2a", hat: "fedora", hatCol: "#5a4a3a", glasses: true, seed: 53, skin: "#efcfae" });
  E.actor("work1", { shirt: "#e8a23a", pants: "#3a4a6a", hat: "hardhat", seed: 61, skin: "#e9c3a0" });
  E.actor("work2", { shirt: "#e8a23a", pants: "#3a4a6a", hat: "hardhat", moustache: "#3a2a20", seed: 67, skin: "#f6dcc0" });
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f"]; for (let i = 0; i < 4; i++) E.actor("v" + i, { shirt: coats[i], hat: i % 2 ? "fedora" : null, hair: i % 2 ? "short" : "long", dress: i % 2 ? null : coats[(i + 2) % 4], seed: 70 + i * 5, skin: ["#fbf5ea", "#f6dcc0", "#e9c3a0", "#f3d6b8"][i] });
}

const nameCard = (title, sub) => (g, w, h, s) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  // defaults
  R.coffin.visible = false; R.coffin2.visible = false; R.slab.visible = false; R.hole.visible = true; R.grass.visible = false; R.mound.visible = true; R.note.visible = false;
  R.phone.hs.position.set(0, 0.12, 0); R.phone.hs.rotation.set(0, 0, 0); R.map.scale.setScalar(1); drawMap(E, 0);

  switch (sh.name) {
    case "hook": {
      light = "dramatic";
      const k = X.smooth(X.span(f, 20, 132)), cx = -0.2 - 2.2 * k;
      R.coffin.visible = true; R.coffin.position.set(cx, 0.72 + 0.03 * Math.sin(f / 4), 0.6 - 0.4 * k); R.coffin.rotation.set(0, 0.25, 0);
      const walk = f > 20;
      A.push({ id: "thief1", pos: [cx - 0.25, 0, 0.6 - 0.4 * k - 1.25], st: st(1, { legs: walk ? "walk" : "stand", phase: f / 22, face: "nervous", arms: [[40, 50], [40, 50]], look: 0.6, sweat: true }) });
      A.push({ id: "thief2", pos: [cx + 0.25, 0, 0.6 - 0.4 * k + 1.25], st: st(2, { legs: walk ? "walk" : "stand", phase: f / 22 + 0.5, face: "sly", arms: [[40, 50], [40, 50]], look: -0.4 }) });
      cam = E.camAt(f, [{ f: 0, pos: [2.4, 1.9, 5.4], look: [-0.2, 1.0, -0.2], fov: 46 }, { f: 132, pos: [1.2, 1.75, 4.6], look: [-1.4, 1.0, 0], fov: 44 }]);
      dof = { focus: [cx, 1.0, 0.4], amount: 6 }; focusPt = [-0.5, 0, 0];
      if (f < 72) overlay = nameCard("Charlie Chaplin", "1889 - 1977");
      FX.push({ kind: "zzz", pos: [-5.8, 4.8, -3], size: 0.001 });
      break;
    }
    case "village": {
      light = ["golden", "day", X.span(f, 132, 200)];
      cam = E.camAt(f, [{ f: 132, pos: [0, 12, 16], look: [0, 6, -30], fov: 52 }, { f: 236, pos: [0, 5.5, 10], look: [0, 4.5, -30], fov: 50 }]);
      for (let i = 0; i < 4; i++) { const ph = t / 30 + i * 0.37; A.push({ id: "v" + i, pos: [-5 + i * 3.2 + ph * 0.8, 0, -16 + (i % 2) * 2], st: st(10 + i, { legs: "walk", phase: ph * 1.6, face: ["happy", "neutral", "smug", "talk"][i] }), flip: true }); }
      overlay = nameCard("Switzerland", "1978");
      focusPt = [0, 0, -18];
      break;
    }
    case "empty": {
      light = ["golden", "day", X.span(f, 237, 300)];
      const x = X.keyed(f, [[237, -2.4], [285, -0.55], [327, -0.5]]), shocked = f >= 300;
      A.push({ id: "keeper", pos: [x, 0, 0.9], st: st(3, { legs: f < 285 ? "walk" : "stand", phase: t / 22, face: shocked ? "shock" : "happy", arms: shocked ? "up" : "hang", look: 0.6 }) });
      if (shocked) FX.push({ kind: "exclaim", pos: [x + 0.15, 2.5, 1.0], size: 0.7 * X.back(X.span(f, 300, 308)) }, { kind: "question", pos: [0.4, 1.0, 0], size: 0.5 * X.back(X.span(f, 306, 316)) });
      cam = E.camAt(f, [{ f: 237, pos: [0.2, 2.4, 4.4], look: [-0.4, 0.8, -0.3], fov: 48 }, { f: 300, pos: [0.1, 2.1, 3.6], look: [-0.3, 0.9, -0.2], fov: 46 }, { f: 327, pos: [0.05, 2.0, 3.3], look: [-0.3, 1.0, -0.2], fov: 44 }]);
      if (shocked) { const s = E.shake(f, 300, 0.06, 10); cam.pos = cam.pos.map((v, i) => v + s[i]); }
      dof = { focus: [x, 1.2, 0.9], amount: 5 }; focusPt = [0, 0, 0];
      break;
    }
    case "phone": {
      light = "interior";
      const ring = f < 375 ? 1 : 0, pick = f >= 375;
      if (ring) { R.phone.hs.position.y = 0.12 + 0.03 * Math.abs(Math.sin(f * 1.3)); R.phone.hs.rotation.z = 0.08 * Math.sin(f * 1.7); FX.push({ kind: "lines", pos: [HX + 0.75, 1.15, -0.9], size: 0.35, t: (f % 10) / 10 }); }
      if (pick) R.phone.hs.position.set(0, -10, 0);
      if (f < 375) cam = E.camAt(f, [{ f: 328, pos: [HX + 0.75, 1.5, 0.9], look: [HX + 0.75, 0.85, -1.0], fov: 42 }, { f: 374, pos: [HX + 0.75, 1.4, 0.5], look: [HX + 0.75, 0.85, -1.0], fov: 40 }]);
      else cam = E.camAt(f, [{ f: 375, pos: [HX - 0.1, 1.7, 2.6], look: [HX + 0.2, 1.45, -1.0], fov: 44 }, { f: 467, pos: [HX - 0.05, 1.7, 2.1], look: [HX + 0.2, 1.5, -1.0], fov: 42 }]);
      A.push({ id: "oona", pos: [HX + 0.1, 0, -0.9], st: st(4, { face: f >= 400 ? "shock" : "neutral", arms: pick ? "holdR" : "hang", prop: pick ? { kind: "phone", hand: "r" } : undefined, look: 0.5 }) });
      if (f >= 395) { R.note.visible = true; const p = X.back(X.span(f, 395, 410)); R.note.scale.setScalar(Math.max(0.01, p)); R.note.position.set(HX + 0.45, 1.95, -0.3); FX.push({ kind: "money", pos: [HX + 0.45, 2.35, -0.3], size: 0.6, t: (f - 395) / 40 }); }
      dof = { focus: [HX + 0.4, 1.3, -0.8], amount: 6 }; focusPt = [HX, 0, -1];
      break;
    }
    case "refuse": {
      light = "interior";
      const laugh = f >= 520;
      A.push({ id: "oona", pos: [HX - 0.2, 0, -1.4], st: st(4, { face: laugh ? "grin" : "determined", arms: laugh ? "hip" : "cross", look: laugh ? -0.6 : 0.3 }) });
      if (f >= 470 && f < 515) FX.push({ kind: "cross", pos: [HX + 0.55, 2.3, -1.2], size: 0.55 * X.back(X.span(f, 472, 480)) });
      if (laugh) FX.push({ kind: "sparkle", pos: [HX - 0.9, 1.9, -2.8], size: 0.6, t: (f - 520) / 30 });
      cam = E.camAt(f, [{ f: 468, pos: [HX + 0.1, 1.65, 1.2], look: [HX - 0.25, 1.55, -1.6], fov: 40 }, { f: 520, pos: [HX - 0.2, 1.7, 1.1], look: [HX - 0.6, 1.6, -2.2], fov: 42 }, { f: 594, pos: [HX - 0.3, 1.65, 0.7], look: [HX - 0.7, 1.55, -2.4], fov: 40 }]);
      dof = { focus: laugh ? [HX - 0.7, 1.5, -2.4] : [HX - 0.2, 1.6, -1.4], amount: 5 };
      break;
    }
    case "tap": {
      light = "dramatic";
      R.reels.children.forEach((c, i) => { if (i === 1 || i === 2) c.rotation.y = f / 6; });
      A.push({ id: "det", pos: [PRX - 0.55, 0, -0.6], st: st(5, { face: "think", arms: "chin", look: 0.6 }) });
      A.push({ id: "cop1", pos: [PRX + 0.6, 0, -0.55], st: st(6, { face: "determined", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: -0.5 }) });
      cam = E.camAt(f, [{ f: 595, pos: [PRX, 2.0, 2.6], look: [PRX, 1.2, -1.1], fov: 46 }, { f: 642, pos: [PRX, 1.8, 1.9], look: [PRX, 1.25, -1.1], fov: 44 }]);
      FX.push({ kind: "lines", pos: [PRX + 0.1, 1.35, -1.0], size: 0.3, t: (f % 12) / 12 });
      dof = { focus: [PRX, 1.3, -0.8], amount: 4 }; focusPt = [PRX, 0, -1];
      break;
    }
    case "map": {
      light = "day";
      drawMap(E, Math.round(200 * X.smooth(X.span(f, 650, 708))));
      R.map.position.set(MX, 0.15 + 0.03 * Math.sin(t / 6), 0);
      cam = { pos: [MX, 0.15, 3.6 - 0.5 * X.smooth(X.span(f, 643, 714))], look: [MX, 0.15, 0], fov: 46, roll: 0 };
      flash = flashIn(643, 4) * 0.5;
      break;
    }
    case "booth": {
      light = ["golden", "dramatic", X.span(f, 715, 760)];
      const caught = f >= 762;
      A.push({ id: "thief1", pos: [BX, 0.08, -1.7], st: st(1, { face: caught ? "scared" : "sly", arms: caught ? "up" : "holdR", prop: caught ? undefined : { kind: "phone", hand: "r" }, look: caught ? 0.9 : 0.2, talk: caught ? 0 : E.talk(f, 715, 760), sweat: caught }) });
      const kx = X.keyed(f, [[750, 3.0], [766, 0.9]], X.easeOut);
      A.push({ id: "cop1", pos: [BX + kx, 0, -0.6], st: st(6, { legs: f < 766 ? "run" : "stand", phase: f / 10, face: "angry", arms: caught ? "point" : "hang", look: -0.8 }), flip: true });
      A.push({ id: "cop2", pos: [BX - kx, 0, -0.5], st: st(7, { legs: f < 766 ? "run" : "stand", phase: f / 10 + 0.5, face: "determined", arms: caught ? "reach" : "hang", look: 0.8 }) });
      if (caught) FX.push({ kind: "exclaim", pos: [BX + 0.2, 2.7, -1.5], size: 0.7 * X.back(X.span(f, 762, 770)) }, { kind: "burst", pos: [BX + 0.55, 2.55, -1.2], size: 0.6, t: X.span(f, 762, 776), opt: { text: "GOTCHA!" } });
      cam = E.camAt(f, [{ f: 715, pos: [BX + 0.3, 1.7, 3.0], look: [BX, 1.4, -1.6], fov: 44 }, { f: 760, pos: [BX + 0.2, 1.7, 2.5], look: [BX, 1.45, -1.6], fov: 42 }, { f: 803, pos: [BX, 1.8, 2.9], look: [BX, 1.4, -1.4], fov: 46 }]);
      if (caught) { const s = E.shake(f, 762, 0.07, 10); cam.pos = cam.pos.map((v, i) => v + s[i]); }
      dof = { focus: [BX, 1.4, -1.5], amount: 5 }; focusPt = [BX, 0, -1.5];
      break;
    }
    case "corn": {
      light = "golden";
      const up = X.smooth(X.span(f, 830, 870));
      R.coffin2.visible = true; R.coffin2.position.set(CX, -0.45 + 0.55 * up, 0); R.coffin2.rotation.set(0, 0, 0.04 * Math.sin(f / 5) * up);
      A.push({ id: "cop1", pos: [CX - 0.85, 0, 0.2], st: st(6, { face: up > 0.5 ? "wow" : "determined", arms: "reach", look: 0.6, lean: 10 }) });
      A.push({ id: "cop2", pos: [CX + 0.85, 0, 0.3], st: st(7, { face: up > 0.5 ? "happy" : "determined", arms: "reach", look: -0.6, lean: -10 }) });
      if (up > 0.2) FX.push({ kind: "dust", pos: [CX, 0.3, 0.3], size: 1.0, t: up });
      cam = E.camAt(f, [{ f: 804, pos: [CX + 0.2, 1.1, 4.2], look: [CX, 0.6, 0], fov: 46 }, { f: 882, pos: [CX + 0.1, 1.5, 3.4], look: [CX, 0.6, 0], fov: 44 }]);
      dof = { focus: [CX, 0.6, 0], amount: 6 }; focusPt = [CX, 0, 0];
      break;
    }
    case "concrete": {
      light = "day";
      const fill = X.smooth(X.span(f, 905, 960));
      R.hole.visible = fill < 0.95; R.mound.visible = false; R.slab.visible = fill > 0.02; R.slab.scale.set(1, Math.max(0.02, fill), 1); R.slab.position.set(0, 0, 0);
      A.push({ id: "work1", pos: [-1.0, 0, 0.6], st: st(8, { face: fill > 0.9 ? "happy" : "determined", arms: fill > 0.9 ? "present" : "hold", look: 0.6 }) });
      A.push({ id: "work2", pos: [1.0, 0, 0.7], st: st(9, { face: fill > 0.9 ? "smug" : "determined", arms: fill > 0.9 ? "cross" : "hold", look: -0.6 }) });
      if (fill > 0.05 && fill < 0.95) FX.push({ kind: "dust", pos: [0, 0.4, 0.2], size: 1.2, t: (f % 20) / 20 });
      if (f >= 975) FX.push({ kind: "check", pos: [0, 2.2, -0.6], size: 0.8 * X.back(X.span(f, 975, 985)) });
      cam = E.camAt(f, [{ f: 883, pos: [0.3, 1.8, 4.0], look: [0, 0.6, -0.4], fov: 44 }, { f: 960, pos: [0.2, 2.2, 3.4], look: [0, 0.6, -0.5], fov: 44 }, { f: 1009, pos: [0, 5.2, 5.2], look: [0, 0.6, -0.6], fov: 46 }]);
      dof = { focus: [0, 0.8, 0], amount: 4 }; focusPt = [0, 0, 0];
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
