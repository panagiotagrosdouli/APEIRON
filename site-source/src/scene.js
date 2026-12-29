import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildRover } from './rover.js';

const STEP = 5.4, PERIOD = STEP * 6, COLS = 32;
const hash = (n) => { const s = Math.sin(n * 91.7) * 43758.5453; return s - Math.floor(s); };

// Each world: sky, ground, the tool the robot carries.
const base = { base: 'tracks', sensor: 'none', compute: 'edge', power: 'extended' };
const WORLDS = {
  energy: { sky: 0xffc21a, ground: 0xeba911, rover: { ...base, mast: true } },
  tunnel: { sky: 0x1a2fd6, ground: 0x1423a6, rover: { ...base, mast: true } },
  industry: { sky: 0xf1f2f8, ground: 0xd9dce9, rover: { ...base, arm: true } },
  port: { sky: 0x9edcff, ground: 0xe9e4d6, rover: { ...base, sensor: 'lidar' } },
  open: { sky: 0xff6a45, ground: 0xf0552f, rover: { ...base, mast: true } },
};
// Camera shots: position, target, then the same for a tall phone screen.
const SHOTS = {
  hero: { p: [10.2, 2.7, 4.9], t: [-3, 3.5, -1.5], pn: [14, 3, 5.6], tn: [-3, 3.5, -1] },
  energy: { p: [7.4, 2.7, 6.2], t: [-1.3, 2.95, -2], pn: [10.4, 3.7, 10.6], tn: [.5, 3.6, -1.5] },
  tunnel: { p: [9.6, 2.5, 4.4], t: [-2, 3.25, -1.7], pn: [15, 3, 6.6], tn: [-.4, 3.9, -2] },
  industry: { p: [9.2, 2.7, 5.8], t: [-1.6, 3.15, -1.6], pn: [13, 3.2, 7], tn: [-1, 3.7, -1] },
  port: { p: [10.4, 2.5, 5.2], t: [-3, 3.6, -1.7], pn: [14.4, 3, 6.2], tn: [-3, 3.8, -1.2] },
  open: { p: [8.8, 3.4, 10.2], t: [.4, 3.6, -.6], pn: [10.4, 3.8, 13], tn: [.6, 4, 0] },
};

function panelTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1024, 512); g.addColorStop(0, '#2440ff'); g.addColorStop(1, '#1326b8'); x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  x.strokeStyle = 'rgba(190,205,255,.34)'; x.lineWidth = 2;
  for (let i = 0; i <= 24; i++) { x.beginPath(); x.moveTo(i * 1024 / 24, 0); x.lineTo(i * 1024 / 24, 512); x.stroke(); }
  for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo(0, i * 512 / 12); x.lineTo(1024, i * 512 / 12); x.stroke(); }
  x.strokeStyle = '#eef1ff'; x.lineWidth = 9;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, 512); x.stroke(); }
  for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(0, i * 256); x.lineTo(1024, i * 256); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function mount(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!window.__keep });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .95; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(WORLDS.port.sky); scene.fog = new THREE.Fog(WORLDS.port.sky, 22, 74);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .7;
  const sun = new THREE.DirectionalLight(0xfff4dc, 2.7); sun.position.set(7, 11, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 13, top: 11, bottom: -11, near: 1, far: 34 }); sun.shadow.normalBias = .03; sun.shadow.radius = 4; scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ color: WORLDS.port.ground, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // Every world repeats after PERIOD metres, so the robot can drive for ever.
  const W = {}, o = new THREE.Object3D(), col = new THREE.Color();
  const mat = (color, roughness = .6) => new THREE.MeshStandardMaterial({ color, roughness });
  const white = mat(0xf2f2ee), blue = mat(0x1c33e0, .5), yellow = mat(0xffc21a, .5), any = mat(0xffffff, .55);
  for (const w in WORLDS) { const all = new THREE.Group(), run = new THREE.Group(); all.add(run); scene.add(all); W[w] = { all, run, t: w === 'port' ? 1 : 0 }; }
  const many = (w, geo, m, list, still) => {
    const im = new THREE.InstancedMesh(geo, m, list.length);
    list.forEach(([x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, color], i) => { o.position.set(x, y, z); o.rotation.set(rx, 0, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (color !== undefined) im.setColorAt(i, col.set(color)); });
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; W[w][still ? 'all' : 'run'].add(im); return im;
  };
  const cube = new THREE.BoxGeometry(1, 1, 1), each = (f) => { for (let c = 0; c < COLS; c++) f((c - 22) * STEP, c % 6); };

  // energy
  const tilt = .5, glass = new THREE.MeshStandardMaterial({ map: panelTexture(), roughness: .22, metalness: .15, envMapIntensity: 1.1 }), tables = [], legs = [];
  each((x) => { for (let q = 0; q < 9; q++) { const z = -3.7 - q * 7.4; tables.push([x, 1.55, z, 1, 1, 1, tilt]); for (const s of [-1.6, 1.6]) legs.push([x + s, .77, z, .1, 1.54, .1]); } });
  many('energy', new THREE.BoxGeometry(4.9, .08, 3.1), [white, white, glass, white, white, white], tables); many('energy', cube, white, legs);
  const hot = new THREE.Group(); hot.position.set(0, 1.55, -3.7); hot.rotation.x = tilt; W.energy.all.add(hot);
  const alarm = new THREE.MeshBasicMaterial({ color: 0xff3a12, transparent: true, opacity: 0, fog: false, toneMapped: false });
  const cell = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 1.46), alarm); cell.rotation.x = -Math.PI / 2; cell.position.set(.61, .052, -.775); hot.add(cell);

  // tunnel
  const R = 7.6, wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 170, 64, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x1b30cf, roughness: 1, side: THREE.BackSide }));
  wall.rotation.z = Math.PI / 2; wall.rotation.x = 0; wall.position.x = -62; 
  const shell = new THREE.Group(); shell.add(wall); W.tunnel.all.add(shell);
  const rib = new THREE.TorusGeometry(R - .04, .13, 8, 56, Math.PI), ribs = mat(0x3f57ff, .8);
  each((x) => { for (const d of [0, STEP / 2]) { const m = new THREE.Mesh(rib, ribs); m.rotation.y = Math.PI / 2; m.position.x = x + d; W.tunnel.run.add(m); } });
  const lamps = [], dashes = []; each((x) => { for (const z of [-4.4]) lamps.push([x, Math.sqrt(R * R - z * z) - .22, z, 1.9, .1, .22]); dashes.push([x, .012, 2.7, 2.6, .02, .2]); });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd34d, toneMapped: false }); many('tunnel', cube, lampMat, lamps).castShadow = false; many('tunnel', cube, white, dashes);
  const pts = [[-1.5, .22], [-.9, .32], [-1.15, .42], [-.35, .5], [-.6, .6], [.15, .68], [0, .79], [.75, .88]].map(([x, a]) => new THREE.Vector3(x - 1.5, Math.sin(a) * (R - .12), -Math.cos(a) * (R - .12)));
  const path = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) path.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  W.tunnel.all.add(new THREE.Mesh(new THREE.TubeGeometry(path, 90, .075, 6), alarm));

  // industry
  const posts = [], shelves = [], goods = [], line = [], hues = [0xffc21a, 0x1c33e0, 0xff6a45, 0xffffff, 0x9edcff];
  each((x, c) => { for (let q = 0; q < 4; q++) { const z = -4.3 - q * 6.4; for (const s of [-2.6, 2.6]) for (const d of [-.8, .8]) if (s < 0) posts.push([x + s, 2.6, z + d, .13, 5.2, .13]);
    for (let l = 0; l < 3; l++) { const y = .35 + l * 1.7; shelves.push([x, y, z, STEP, .12, 1.75]); for (let b = 0; b < 3; b++) { const k = c * 40 + q * 9 + l * 3 + b; if (hash(k) > .16) { const h = .6 + hash(k + 500) * .65; goods.push([x - 1.7 + b * 1.7, y + .06 + h / 2, z, 1.2 + hash(k + 90) * .3, h, 1.3, 0, hues[Math.floor(hash(k + 700) * 5)]]); } } } }
    line.push([x, .012, 2.6, STEP, .02, .16]); });
  many('industry', cube, blue, posts); many('industry', cube, blue, shelves); many('industry', new THREE.BoxGeometry(1, 1, 1), any, goods); many('industry', cube, yellow, line);

  // port
  const boxes = [], ridges = [], quay = [], cHue = [0x1c33e0, 0xff6a45, 0xffc21a, 0xf6f6f2, 0x1c33e0, 0xff6a45];
  each((x, c) => { for (let q = 0; q < 5; q++) { const z = -5 - q * 4.6, n = q ? 1 + Math.floor(hash(c * 7 + q * 31 + 3) * (q > 2 ? 3 : 2)) : 1 + Math.floor(hash(c * 5 + 2) * 2); for (let l = 0; l < n; l++) { const h = cHue[Math.floor(hash(c * 13 + q * 5 + l * 17) * 6)]; boxes.push([x, 1.02 + l * 2.06, z, 5.05, 2, 2.1, 0, h]); if (q < 2) for (let b = -5; b <= 5; b++) ridges.push([x + b * .44, 1.02 + l * 2.06, z + 1.07, .12, 1.72, .05, 0, h]); } }
    quay.push([x, .012, 2.8, 3.4, .02, .18]); });
  many('port', cube, any, boxes); many('port', new THREE.BoxGeometry(1, 1, 1), any, ridges); many('port', cube, yellow, quay);
  const crane = []; for (let k = -4; k <= 1; k++) { const x = k * PERIOD - 9, z = -31; for (const s of [-3, 3]) for (const d of [-3, 3]) crane.push([x + s, 5, z + d, .7, 10, .7]); crane.push([x, 10, z, 7, .9, 7]); }
  many('port', cube, blue, crane);

  const rover = buildRover(); rover.configure(WORLDS.port.rover); scene.add(rover.root);
  const sky = new THREE.Color(), floor = new THREE.Color();

  const cam = new THREE.PerspectiveCamera(40, 1, .1, 200), still = matchMedia('(prefers-reduced-motion: reduce)');
  const pos = new THREE.Vector3(...SHOTS.hero.p), tgt = new THREE.Vector3(...SHOTS.hero.t), want = [pos.clone(), tgt.clone()], tmp = new THREE.Vector3(), zero = new THREE.Vector3();
  let shot = 'hero', world = 'port', off = 0, speed = 0, heat = 0, look = 0, raf = 0, visible = true, last = 0, paused = still.matches, tall = false, first = true;

  function aim() { const s = SHOTS[shot]; want[0].set(...(tall ? s.pn : s.p)); want[1].set(...(tall ? s.tn : s.t)); }
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.setSize(w, h, false);
    tall = w / h < 1.25; cam.aspect = w / h; cam.fov = tall ? 44 : 40;
    const wide = !tall && shot !== 'hero' ? .17 : !tall ? .1 : 0; cam.setViewOffset(w, h, -w * wide, 0, w, h); cam.updateProjectionMatrix(); aim(); if (first) { pos.copy(want[0]); tgt.copy(want[1]); first = false; } kick();
  }
  function frame(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const k = still.matches ? 1 : 1 - Math.exp(-dt * 4.2), finds = shot === 'energy' || shot === 'tunnel', drive = !finds && shot !== 'open' && !paused;
    let moving = drive;
    speed += ((drive ? 1.5 : 0) - speed) * k; if (speed < .01 && !drive) speed = 0; else moving = true;
    if (finds) { const r = off % STEP; if (r > .004) { const d = still.matches ? STEP - r : Math.min(STEP - r, Math.max(.02, (STEP - r) * k)); off += d; rover.drive(d); moving = true; } speed = 0; }
    else { off += speed * dt; if (speed) rover.drive(speed * dt); }
    sky.set(WORLDS[world].sky); floor.set(WORLDS[world].ground); scene.background.lerp(sky, k); scene.fog.color.copy(scene.background); ground.material.color.lerp(floor, k);
    if (Math.abs(scene.background.r - sky.r) + Math.abs(scene.background.g - sky.g) + Math.abs(scene.background.b - sky.b) > .004) moving = true;
    for (const w in W) { const g = W[w], goal = w === world ? 1 : 0, d = goal - g.t; if (Math.abs(d) > .003) { g.t += d * Math.min(1, k * (goal ? 1 : 2)); moving = true; } else g.t = goal; g.all.visible = g.t > .02; g.all.scale.y = Math.max(.001, g.t); g.run.position.x = -(off % PERIOD); }
    heat += ((finds ? 1 : 0) - heat) * k; look += ((finds ? 1 : 0) - look) * k;
    alarm.opacity = heat; rover.head.rotation.y = look * 1.45;
    const pose = rover.poses[shot === 'open' ? 'apart' : 'whole'];
    for (const m in rover.P) { const v = rover.P[m].position, g = pose[m] || zero; if (v.distanceToSquared(g) > 1e-6) { v.lerp(g, k); moving = true; } else v.copy(g); }
    for (const [a, b] of [[pos, want[0]], [tgt, want[1]]]) if (a.distanceToSquared(b) > 1e-6) { a.lerp(b, k * .75); moving = true; } else a.copy(b);
    if (Math.abs(heat - finds) > .005) moving = true;
    cam.position.copy(pos); cam.lookAt(tgt); renderer.render(scene, cam);
    if (moving && visible) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) { last = performance.now(); kick(); } }).observe(canvas);
  size();
  return { shot(s, w) { shot = s; if (w !== world) { world = w; rover.configure(WORLDS[w].rover); } size(); }, pause(v) { paused = v; last = performance.now(); kick(); }, get paused() { return paused; } };
}
