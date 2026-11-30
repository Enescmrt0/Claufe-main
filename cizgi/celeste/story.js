// The Mary Celeste (1872) — cizgi-short story (~33 s)
export const meta = { fps: 30 };

const SHOTS = [[0, "hook"], [48, "spot"], [139, "wheel"], [187, "aboard"], [226, "empty"], [295, "ten"], [478, "food"], [564, "barrels"], [689, "missing"], [780, "theory"], [850, "leave"], [895, "nosink"], [943, "never"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const HX = 420, DG = [-24, 0, 22]; // hold set, Dei Gratia deck
const DECK = 1.2;
let R = {};
const CREW = ["c0", "c1", "c2", "c3", "c4", "c5", "c6"];

function hull(E, parent, L, W, H, col) {
  const { THREE } = E, sh = new THREE.Shape();
  sh.moveTo(-L / 2, H * 0.25); sh.lineTo(-L / 2 - 0.2, H); sh.lineTo(L / 2 + 0.6, H); sh.quadraticCurveTo(L / 2 - 0.2, H * 0.2, L / 2 - 1.2, -0.1 * H); sh.lineTo(-L / 2 + 0.8, -0.1 * H); sh.lineTo(-L / 2, H * 0.25);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }); geo.translate(0, 0, -W / 2);
  const m = new THREE.Mesh(geo, E.mat(col, { map: E.T.planks(col, 6) })); E.add(m, parent); return m;
}

export function build(E) {
  const { S, T, THREE } = E;
  R.water = S.water({ size: 600, y: 0, col: "#3d6f96" });
  S.clouds({ n: 5, z: -160, y: 40 });
  // ---- Mary Celeste (bow toward +x) ----
  const ship = (R.ship = E.group(null, [0, 0, 0]));
  const body = E.group(ship, [0, -1.0, 0]);
  hull(E, body, 13, 3.2, 2.2, "#3a2a22");
  E.box(13.2, 0.1, 3.0, E.mat("#c9a46a", { map: T.planks("#c9a46a", 8) }), [0.2, 2.1, 0], { parent: body });
  E.box(13.4, 0.18, 3.3, E.mat("#f0e8d8"), [0.2, 1.6, 0], { parent: body });
  for (const z of [-1.55, 1.55]) E.box(13.2, 0.45, 0.1, E.mat("#5a3a22"), [0.2, 2.2, z], { parent: body });
  E.box(2.4, 1.3, 2.2, E.mat("#e8dcc0", { map: T.planks("#e8dcc0", 4) }), [-4.0, 2.2, 0], { parent: body });
  E.box(2.6, 0.12, 2.4, E.mat("#5a3a22"), [-4.0, 3.5, 0], { parent: body });
  E.box(1.2, 0.3, 1.2, E.mat("#6b4428"), [1.8, 2.2, 0], { parent: body }); // hatch
  E.label(T.sign("MARY CELESTE", { bg: "#3a2a22", fg: "#f4e2b0", size: 120, border: null }), 3.2, 0.55, [-3.6, 1.95, 1.62], { parent: body });
  const mastM = E.mat("#6b4428");
  for (const [x, h] of [[-1.2, 10], [3.0, 11]]) E.cyl(0.14, 0.11, h, mastM, [x, 2.2, 0], { parent: body });
  const bs = E.cyl(0.08, 0.06, 3.4, mastM, [8.0, 1.2, 0], { parent: body }); bs.rotation.z = -1.25;
  // canvas texture with vertical seams
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256; const cg = cv.getContext("2d");
  cg.fillStyle = "#eee2c2"; cg.fillRect(0, 0, 256, 256); cg.strokeStyle = "rgba(150,120,80,.45)"; cg.lineWidth = 3;
  for (let x = 32; x < 256; x += 42) { cg.beginPath(); cg.moveTo(x, 0); cg.lineTo(x, 256); cg.stroke(); }
  cg.fillStyle = "rgba(140,110,70,.12)"; for (let i = 0; i < 6; i++) cg.fillRect(Math.random() * 230, Math.random() * 230, 30, 20);
  const ctex = new THREE.CanvasTexture(cv); ctex.colorSpace = THREE.SRGBColorSpace;
  const sailM = E.mat("#ffffff", { map: ctex, side: THREE.DoubleSide });
  const yardM = E.mat("#5a3a22");
  R.sails = [];
  const bellied = (geo, belly) => { geo.computeBoundingBox(); const bb = geo.boundingBox, pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const u = (pa.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), v = (pa.getY(i) - bb.min.y) / (bb.max.y - bb.min.y); pa.setZ(i, belly * Math.sin(Math.PI * u) * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, v * 1.1)))); } geo.computeVertexNormals(); return geo; };
  // square sails on the foremast, hung from yards
  for (const [yTop, w, h] of [[6.2, 3.4, 2.0], [8.0, 2.9, 1.7], [9.5, 2.3, 1.4]]) {
    const yd = E.cyl(0.06, 0.06, w + 0.6, yardM, [0, 0, 0], { parent: body }); yd.rotation.x = Math.PI / 2; yd.position.set(3.0, yTop, 0);
    const m = new THREE.Mesh(bellied(new THREE.PlaneGeometry(w, h, 10, 6), 0.35), sailM); m.position.set(3.08, yTop - h / 2 - 0.05, 0); m.rotation.y = Math.PI / 2; E.add(m, body); R.sails.push(m);
  }
  // gaff mainsail: mast -> aft, with boom and gaff
  const ms = new THREE.Shape(); ms.moveTo(-1.35, 3.3); ms.lineTo(-1.35, 9.4); ms.lineTo(-4.8, 8.2); ms.lineTo(-5.2, 3.3); ms.lineTo(-1.35, 3.3);
  const mg = new THREE.ShapeGeometry(ms, 12); const mu = mg.attributes.uv; for (let i = 0; i < mu.count; i++) mu.setXY(i, (mg.attributes.position.getX(i) + 5.2) / 4, (mg.attributes.position.getY(i) - 3.3) / 6);
  const main = new THREE.Mesh(bellied(mg, 0.3), sailM); main.position.z = 0.12; E.add(main, body); R.sails.push(main);
  const boom = E.cyl(0.07, 0.07, 4.2, yardM, [0, 0, 0], { parent: body }); boom.rotation.z = Math.PI / 2; boom.position.set(-3.3, 3.25, 0.12);
  const gaff = E.cyl(0.06, 0.06, 3.8, yardM, [0, 0, 0], { parent: body }); gaff.rotation.z = Math.PI / 2 + 0.33; gaff.position.set(-3.1, 8.8, 0.12);
  // jib: bowsprit tip -> foremast head -> bow
  const js = new THREE.Shape(); js.moveTo(9.4, 3.4); js.lineTo(3.25, 10.6); js.lineTo(5.6, 2.6); js.lineTo(9.4, 3.4);
  const jg = new THREE.ShapeGeometry(js); const ju = jg.attributes.uv; for (let i = 0; i < ju.count; i++) ju.setXY(i, (jg.attributes.position.getX(i) - 3) / 6, (jg.attributes.position.getY(i) - 2.6) / 8);
  const jib = new THREE.Mesh(jg, sailM); E.add(jib, body); R.sails.push(jib);
  // rigging lines
  const rope = (a, b) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = d.length(); const r = E.cyl(0.012, 0.012, l, E.mat("#3a2a1a"), [0, 0, 0], { parent: body }); r.position.set(...a); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  for (const z of [-1.5, 1.5]) { rope([3.0, 2.2, z], [3.0, 12.6, 0]); rope([-1.2, 2.2, z], [-1.2, 11.6, 0]); }
  rope([9.5, 3.4, 0], [3.0, 12.4, 0]); rope([-6.2, 2.3, 0], [-1.2, 11.8, 0]);
  // wheel (stern)
  const wg = E.group(body, [-5.7, 3.1, 0]); wg.rotation.y = Math.PI / 2;
  E.box(0.15, 0.9, 0.15, mastM, [0, -0.9, -0.1], { parent: wg });
  R.wheel = E.group(wg, [0, 0, 0]);
  E.add(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 24), E.mat("#8a5a2e")), R.wheel);
  for (let i = 0; i < 8; i++) { const sp = E.box(0.05, 1.3, 0.05, E.mat("#8a5a2e"), [0, 0, 0], { parent: R.wheel, center: true }); sp.rotation.z = (i * Math.PI) / 8; }
  // lifeboat chocks (empty) + davits with hanging ropes
  for (const x of [-0.4, 0.9]) E.box(0.25, 0.3, 1.2, E.mat("#7a4a2a"), [x, 2.2, 0.6], { parent: body });
  for (const x of [-0.9, 1.5]) { E.cyl(0.05, 0.05, 2.0, E.mat("#2b2f3a"), [x, 2.2, 1.45], { parent: body }); E.cyl(0.015, 0.015, 1.2, E.mat("#d8c8a0"), [x, 3.0, 1.75], { parent: body }); }
  // ---- Dei Gratia deck (foreground for the spotting shot) ----
  const dg = E.group(null, DG);
  hull(E, dg, 9, 3, 1.6, "#5a3a2a"); E.box(9, 0.1, 2.8, E.mat("#c9a46a", { map: T.planks("#c9a46a", 6) }), [0, 1.5, 0], { parent: dg });
  E.box(9, 0.5, 0.1, E.mat("#5a3a22"), [0, 1.6, -1.45], { parent: dg }); 
  E.label(T.sign("DEI GRATIA", { bg: "#5a3a2a", fg: "#f4e2b0", size: 120, border: null }), 2.4, 0.5, [-2.2, 1.0, 1.52], { parent: dg });
  // ---- lifeboat ----
  R.lb = E.group(null, [0, 0, 4]);
  const lbb = E.group(R.lb, [0, -0.35, 0]); hull(E, lbb, 3.2, 1.3, 0.8, "#8a5a32");
  E.box(3.0, 0.06, 1.2, E.mat("#c9a46a"), [0.1, 0.55, 0], { parent: lbb });
  for (const s of [-1, 1]) { const o = E.cyl(0.03, 0.03, 1.8, mastM, [0.2, 0.7, s * 0.8], { parent: R.lb }); o.rotation.x = s * 1.1; }
  // ---- hold ----
  S.room({ x: HX, w: 9, d: 7, h: 3.4, wall: T.planks("#7a5232", 6), floor: T.planks("#5a3a22", 6), floorRep: 0.4, window: false, door: false });
  for (const x of [-3, -1, 1, 3]) E.box(0.25, 0.25, 7, E.mat("#4a2e1a"), [HX + x, 3.15, -0.5]);
  S.hangLamp(HX - 1.6, 3.4, -0.6, { col: "#3a3a3a", i: 1.4 }); S.hangLamp(HX + 1.8, 3.4, -0.6, { col: "#3a3a3a", i: 1.4 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { S.barrel(HX + 0.2 + i * 0.75, -3.0 + r * 0.8, 0.85); if (r < 2 && i < 5) { const b = S.barrel(HX + 0.55 + i * 0.75, -3.0 + r * 0.8, 0.85); b.position.y = 0.95; } }
  for (const [x, z, s] of [[-3.6, -2.8, 1], [-2.7, -2.9, 0.9], [-3.6, -1.9, 0.8], [-3.2, -2.8, 0.8]]) { const c = S.crate(HX + x, z, s, 0.2 * x); if (x === -3.2) c.position.y = 0.9; }
  for (const [x, z] of [[-1.8, -2.9], [-1.3, -2.6], [-1.6, -2.2], [-2.2, -1.9]]) S.sack(HX + x, z, 0.9);
  // ---- characters ----
  E.actor("cap", { shirt: "#2b3a5a", jacket: "#1f2a44", pants: "#2b2633", hat: "cap", hatCol: "#1f2a44", beard: "#5a3a22", seed: 3, skin: "#f3d6b8" });
  E.actor("wife", { dress: "#7a3a5a", hair: "bun", hairCol: "#6a3a22", seed: 7, skin: "#f6dcc0" });
  E.actor("kid", { dress: "#e8b84a", hair: "long", hairCol: "#a8742e", build: "kid", seed: 11, skin: "#f8e0c8" });
  const crewC = ["#e8e2d4", "#3f6fb5", "#c8262e", "#5d7a3a", "#d8a040", "#8c3b4a", "#4a8aa0"];
  CREW.forEach((id, i) => E.actor(id, { shirt: crewC[i], pants: i % 2 ? "#2b3a5a" : "#6a5a48", hat: ["beret", "cap", null, "beret", null, "cap", null][i], hatCol: ["#2b2633", "#c8262e", null, "#3f5f8a", null, "#2b2633", null][i], moustache: i % 3 === 0 ? "#3a2a20" : null, beard: i === 4 ? "#2a1d16" : null, seed: 20 + i * 4, skin: ["#f3d6b8", "#e9c3a0", "#c98f66", "#f6dcc0", "#e9c3a0", "#f3d6b8", "#8d5a3a"][i] }));
  E.actor("s1", { shirt: "#3f6fb5", pants: "#2b3a5a", hat: "cap", hatCol: "#2b2633", moustache: "#3a2a20", seed: 51, skin: "#f3d6b8" });
  E.actor("s2", { shirt: "#c8862e", pants: "#3a2a22", hat: "beret", hatCol: "#8c3b4a", beard: "#5a3a22", seed: 57, skin: "#e9c3a0" });
}

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 30) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const sepia = (label) => (g, w, h) => { g.save(); g.fillStyle = "rgba(120,80,30,.28)"; g.fillRect(0, 0, w, h); const r = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.7); r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, "rgba(40,20,5,.65)"); g.fillStyle = r; g.fillRect(0, 0, w, h); const k = w / 1080; g.font = `900 ${64 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.fillStyle = "#f6e6c0"; g.strokeStyle = "#3a2410"; g.lineWidth = 10 * k; g.strokeText(label, w / 2, 300 * k); g.fillText(label, w / 2, 300 * k); g.restore(); };
const mist = (a) => (g, w, h) => { g.save(); const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, `rgba(200,210,220,${0.35 * a})`); r.addColorStop(0.6, `rgba(200,210,220,${0.1 * a})`); r.addColorStop(1, `rgba(200,210,220,${0.3 * a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };
const both = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = ["day", "night", 0.22], dof = { focus: 6, amount: 0 }, flash = 0, overlay = mist(1), focusPt = null;
  // sea motion
  const bob = 0.08 * Math.sin(f / 20), roll = 0.025 * Math.sin(f / 26);
  R.ship.position.y = bob; R.ship.rotation.x = roll; R.ship.position.x = f * 0.004;
  const SX = R.ship.position.x, D = DECK + bob;
  R.wheel.rotation.z = 0.5 * Math.sin(f / 30) + f * 0.004;
  R.sails.forEach((s, i) => (s.scale.z = 1 + 0.12 * Math.sin(f / 14 + i)));
  const wt = R.water.userData.water; if (wt) { wt.offset.x = f * 0.0008; wt.offset.y = f * 0.0005; }
  R.lb.visible = false;
  const onDeck = (id, x, z, o, seed) => A.push({ id, pos: [SX + x, D + roll * z * -1, z], st: st(seed, o) });

  switch (sh.name) {
    case "hook": {
      cam = E.camAt(f, [{ f: 0, pos: [SX + 2.5, 4.5, 32], look: [SX + 1.5, 4.8, 0], fov: 46 }, { f: 47, pos: [SX + 2.5, 4.3, 28], look: [SX + 1.5, 4.8, 0], fov: 46 }]);
      overlay = both(mist(1.3), nameCard("Atlantic Ocean", "December 1872")); dof = { focus: 28, amount: 2 };
      break;
    }
    case "spot": {
      A.push({ id: "s1", pos: [DG[0] + 1.0, 1.5, DG[2] - 0.05], st: st(1, { face: "shock", arms: "point", look: 0.7 }) });
      A.push({ id: "s2", pos: [DG[0] - 1.6, 1.5, DG[2] + 1.2], st: st(2, { face: "think", arms: "chin", look: 0.7 }) });
      if (f >= 70) FX.push({ kind: "exclaim", pos: [DG[0] + 1.2, 3.6, DG[2] - 0.05], size: 0.6 * X.back(X.span(f, 70, 80)) });
      cam = E.camAt(f, [{ f: 48, pos: [DG[0] - 2.8, 3.0, DG[2] + 5.0], look: [SX - 2, 3, 0], fov: 48 }, { f: 138, pos: [DG[0] - 2.4, 3.1, DG[2] + 4.2], look: [SX - 1, 3, 0], fov: 44 }]);
      dof = { focus: [DG[0], 2.5, DG[2]], amount: 3 }; focusPt = [DG[0], 1.5, DG[2]];
      break;
    }
    case "wheel": {
      R.wheel.rotation.z = f * 0.03;
      cam = E.camAt(f, [{ f: 139, pos: [SX - 8.4, D + 1.6, 2.2], look: [SX - 5.7, D + 0.9, 0], fov: 44 }, { f: 186, pos: [SX - 8.0, D + 1.5, 1.6], look: [SX - 5.7, D + 0.9, 0], fov: 40 }]);
      FX.push({ kind: "question", pos: [SX - 5.7, D + 1.9, 0.2], size: 0.5 * X.back(X.span(f, 150, 162)) });
      dof = { focus: [SX - 5.7, D + 1.8, 0], amount: 6 };
      break;
    }
    case "aboard": {
      const k = X.smooth(X.span(f, 187, 215));
      A.push({ id: "s1", pos: [SX + 4.2, D - 1.2 * (1 - k), 1.4 - 0.6 * k], st: st(1, { face: "nervous", arms: "reach", legs: "walk", phase: t / 10, look: -0.5 }) });
      A.push({ id: "s2", pos: [SX + 5.2, D - 1.6 * (1 - X.smooth(X.span(f, 195, 225))), 1.5 - 0.5 * k], st: st(2, { face: "scared", arms: "reach", legs: "walk", phase: t / 10 + 0.5, look: -0.5 }) });
      cam = E.camAt(f, [{ f: 187, pos: [SX + 2.0, D + 2.2, 7.5], look: [SX + 4.4, D + 0.6, 0.5], fov: 46 }, { f: 225, pos: [SX + 2.2, D + 2.2, 6.8], look: [SX + 4.2, D + 0.8, 0.5], fov: 44 }]);
      dof = { focus: [SX + 4.5, D, 1], amount: 4 };
      break;
    }
    case "empty": {
      onDeck("s1", 0.6, 0.6, { face: "shock", arms: "shrug", look: -0.4 }, 1);
      onDeck("s2", 2.2, -0.2, { face: "scared", arms: "hang", look: -0.8, sweat: true }, 2);
      FX.push({ kind: "question", pos: [SX + 0.6, D + 2.4, 0.6], size: 0.55 }, { kind: "question", pos: [SX + 2.2, D + 2.4, -0.2], size: 0.45 });
      cam = E.camAt(f, [{ f: 226, pos: [SX - 5, D + 6, 11], look: [SX + 0.5, D + 1, 0], fov: 50 }, { f: 294, pos: [SX - 4, D + 5, 9], look: [SX + 0.8, D + 1, 0], fov: 48 }]);
      overlay = both(mist(0.8), nameCard("Mary Celeste", "found empty")); focusPt = [SX, D, 0];
      break;
    }
    case "ten": {
      const ids = ["cap", "wife", "kid", ...CREW];
      const hi = f < 346 ? null : f < 370 ? ["cap"] : f < 394 ? ["wife"] : f < 434 ? ["kid"] : CREW;
      const gone = f >= 462;
      if (!gone) ids.forEach((id, i) => {
        const row = i < 3 ? 0 : 1, x = row === 0 ? 0.0 + i * 0.9 : -0.9 + (i - 3) * 0.6, z = row === 0 ? -1.1 : -0.2;
        const on = !hi || hi.includes(id);
        A.push({ id, pos: [SX + x, D + (on && hi ? 0.05 : 0), z], scale: id === "kid" ? 1 : 1, tint: on ? null : "#8a9ab8", st: st(40 + i, { face: id === "kid" ? "happy" : on && hi ? "happy" : "neutral", arms: id === "cap" && hi ? "hip" : id === "wife" && hi ? "wave" : "hang", look: 0 }) });
      });
      if (f >= 462 && f < 476) for (let i = 0; i < 10; i++) { const row = i < 3 ? 0 : 1, x = row === 0 ? 0.0 + i * 0.9 : -0.9 + (i - 3) * 0.6; FX.push({ kind: "puff", pos: [SX + x, D + 1, row === 0 ? -1.1 : -0.2], size: 0.7, t: (f - 462) / 14 }); }
      const tgt = !hi ? [SX + 0.9, D + 1.2, -0.6] : hi === CREW ? [SX + 0.9, D + 1.2, -0.2] : hi[0] === "cap" ? [SX, D + 1.2, -1.1] : hi[0] === "wife" ? [SX + 0.9, D + 1.2, -1.1] : [SX + 1.8, D + 0.9, -1.1];
      const zoom = hi && hi !== CREW ? 5.2 : 9;
      cam = { pos: [SX + 0.9 + (tgt[0] - SX - 0.9) * 0.6, D + 2.0, tgt[2] - zoom], look: tgt, fov: 46 };
      const prev = E.camAt(f, [{ f: 295, pos: [SX + 0.9, D + 2.4, -10], look: [SX + 0.9, D + 1.2, -0.6], fov: 48 }]);
      if (!hi) cam = prev;
      overlay = both(mist(0.6), f < 346 ? null : nameCard(hi === CREW ? "7 crew" : hi[0] === "cap" ? "Captain Briggs" : hi[0] === "wife" ? "Sarah, his wife" : "Sophia, age 2", "missing"));
      if (gone) overlay = mist(0.8);
      dof = { focus: tgt, amount: hi ? 5 : 2 }; focusPt = [SX, D, 0];
      break;
    }
    case "food": {
      light = "interior";
      A.push({ id: "s1", pos: [HX - 1.5, 0, -0.3], st: st(1, { face: "wow", arms: "point", look: -0.7 }) });
      if (f >= 500) FX.push({ kind: "burst", pos: [HX - 2.6, 2.4, -1.8], size: 0.9, t: X.span(f, 500, 516), opt: { text: "FOOD" } });
      if (f >= 535) FX.push({ kind: "check", pos: [HX - 1.6, 1.6, -1.6], size: 0.5 * X.back(X.span(f, 535, 545)) });
      cam = E.camAt(f, [{ f: 478, pos: [HX - 0.8, 1.8, 3.2], look: [HX - 2.2, 1.0, -2], fov: 50 }, { f: 563, pos: [HX - 1.0, 1.7, 2.6], look: [HX - 2.2, 1.0, -2], fov: 48 }]);
      overlay = null; dof = { focus: [HX - 1.8, 1, -1.5], amount: 4 };
      break;
    }
    case "barrels": {
      light = "interior";
      A.push({ id: "s2", pos: [HX + 1.5, 0, -0.2], st: st(2, { face: f < 646 ? "shock" : "happy", arms: f < 646 ? "up" : "present", look: 0.6 }) });
      if (f >= 575) FX.push({ kind: "burst", pos: [HX + 2.2, 2.6, -2.0], size: 1.0, t: X.span(f, 575, 591), opt: { text: "1,701" } });
      if (f >= 650) FX.push({ kind: "check", pos: [HX + 1.6, 2.2, -1.8], size: 0.55 * X.back(X.span(f, 650, 660)) });
      cam = E.camAt(f, [{ f: 564, pos: [HX + 0.8, 2.0, 3.6], look: [HX + 2.0, 1.0, -2.2], fov: 50 }, { f: 688, pos: [HX + 1.2, 1.8, 2.8], look: [HX + 2.0, 1.0, -2.2], fov: 48 }]);
      overlay = null; dof = { focus: [HX + 1.6, 1, -2], amount: 3 };
      break;
    }
    case "missing": {
      onDeck("s1", -0.5, -0.4, { face: f < 744 ? "think" : "shock", arms: f < 744 ? "chin" : "point", look: 0.6 }, 1);
      onDeck("s2", 1.9, -0.4, { face: f < 744 ? "nervous" : "scared", arms: f < 744 ? "hang" : "up", look: -0.6 }, 2);
      if (f >= 748) FX.push({ kind: "cross", pos: [SX + 0.25, D + 1.2, 0.7], size: 0.8 * X.back(X.span(f, 748, 758)) });
      cam = E.camAt(f, [{ f: 689, pos: [SX + 0.4, D + 3.4, 9.0], look: [SX + 0.4, D + 0.9, 0.4], fov: 48 }, { f: 779, pos: [SX + 0.4, D + 3.0, 7.6], look: [SX + 0.4, D + 0.9, 0.4], fov: 46 }]);
      overlay = both(mist(0.5), f >= 744 ? nameCard("The lifeboat", "gone") : null); dof = { focus: [SX + 0.3, D + 0.5, 0.6], amount: 4 };
      break;
    }
    case "theory": {
      light = ["golden", "dramatic", 0.4];
      onDeck("cap", 1.8, 0.9, { face: "scared", arms: "point", look: -0.3, sweat: true }, 3);
      onDeck("c1", 3.0, 0.2, { face: "nervous", arms: "hang", look: -0.6 }, 4);
      FX.push({ kind: "sweat", pos: [SX + 1.9, D + 2.0, 0.9], size: 0.4, t: t / 20 });
      if (f >= 800) FX.push({ kind: "exclaim", pos: [SX + 2.2, D + 2.4, 0.9], size: 0.6 * X.back(X.span(f, 800, 810)) });
      cam = E.camAt(f, [{ f: 780, pos: [SX + 2.6, D + 1.8, 5.0], look: [SX + 2.2, D + 0.9, 0.4], fov: 44 }, { f: 849, pos: [SX + 2.5, D + 1.7, 4.2], look: [SX + 2.2, D + 0.9, 0.4], fov: 42 }]);
      overlay = sepia("ONE THEORY..."); dof = { focus: [SX + 2, D + 1, 0.8], amount: 5 };
      break;
    }
    case "leave": {
      light = ["golden", "dramatic", 0.4];
      R.lb.visible = true; const k = X.smooth(X.span(f, 850, 895)); R.lb.position.set(SX + 0.5 - 1.5 * k, 0.05 * Math.sin(f / 9), 3.2 + 5 * k);
      const L = R.lb.position;
      [["cap", -0.9], ["wife", -0.3], ["kid", 0.2], ["c0", 0.7], ["c2", 1.2]].forEach(([id, dx], i) => A.push({ id, pos: [L.x + dx, L.y + 0.15, L.z + (i % 2 ? 0.2 : -0.2)], scale: 0.8, blob: false, st: st(60 + i, { face: id === "kid" ? "sad" : "nervous", arms: i === 3 ? "hold" : "hang", look: 0 }) }));
      cam = E.camAt(f, [{ f: 850, pos: [SX - 2, 3.5, 17], look: [SX - 0.2, 1.8, 3], fov: 48 }, { f: 894, pos: [SX - 2, 3.3, 19], look: [SX - 0.6, 1.6, 4], fov: 48 }]);
      overlay = sepia("ONE THEORY..."); focusPt = [L.x, 0, L.z];
      break;
    }
    case "nosink": {
      light = ["day", "night", 0.2];
      if (f >= 905) FX.push({ kind: "check", pos: [SX + 1, 7.5, 1], size: 1.4 * X.back(X.span(f, 905, 917)) });
      cam = E.camAt(f, [{ f: 895, pos: [SX + 2.5, 5, 30], look: [SX + 1.5, 4.8, 0], fov: 46 }, { f: 942, pos: [SX + 2.5, 4.8, 27], look: [SX + 1.5, 4.8, 0], fov: 46 }]);
      overlay = mist(1.0);
      break;
    }
    case "never": {
      light = ["day", "night", X.span(f, 943, 1000) * 0.7 + 0.2];
      R.lb.visible = true; const k = X.span(f, 943, 1010); R.lb.position.set(SX - 3 - 4 * k, 0.05 * Math.sin(f / 9), 14 + 14 * k);
      const L = R.lb.position;
      [["cap", -0.9], ["wife", -0.3], ["kid", 0.2], ["c0", 0.7], ["c2", 1.2]].forEach(([id, dx], i) => A.push({ id, pos: [L.x + dx, L.y + 0.15, L.z + (i % 2 ? 0.2 : -0.2)], scale: 0.8, blob: false, st: st(60 + i, { face: "sad", arms: "hang", look: 0 }) }));
      cam = E.camAt(f, [{ f: 943, pos: [SX - 2, 3.0, 8], look: [SX - 4, 1.0, 20], fov: 46 }, { f: 1010, pos: [SX - 2, 3.2, 6], look: [SX - 6, 0.8, 26], fov: 50 }]);
      const fade = X.span(f, 985, 1010);
      overlay = both(mist(1.6 + fade), (g, w, h) => { g.fillStyle = `rgba(8,10,16,${0.9 * fade})`; g.fillRect(0, 0, w, h); });
      dof = { focus: [L.x, 0.5, L.z], amount: 2 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
