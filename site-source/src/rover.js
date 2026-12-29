import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function materials() {
  const m = (color, metalness, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  return {
    alu: m(0xe4e5e2, 0.05, 0.5),
    aluDark: m(0x8d929c, 0.7, 0.4),
    petrol: m(0x1c33e0, 0.1, 0.42),
    rubber: m(0x1d2326, 0, 0.88),
    black: m(0x14191b, 0.25, 0.42),
    glass: m(0x07090a, 0.2, 0.08),
    pcb: m(0x0b3b46, 0.1, 0.55),
    gold: m(0xd2a94a, 1, 0.3),
    white: m(0xf3f6f6, 0, 0.5),
    yellow: m(0xf1b90c, 0.02, 0.45),
    red: m(0xd21f2c, 0.05, 0.32),
  };
}

function plate(w, d, t, r, holes) {
  const s = new THREE.Shape(), x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  for (const [hx, hy, hr] of holes) { const p = new THREE.Path(); p.absarc(hx, hy, hr, 0, Math.PI * 2, true); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-Math.PI / 2);
  return g;
}

export function buildRover() {
  const M = materials(), root = new THREE.Group(), P = {};
  const part = (n) => (P[n] = new THREE.Group(), root.add(P[n]), P[n]);
  const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
    o.castShadow = o.receiveShadow = true; g.add(o); return o;
  };
  const cyl = (r1, r2, h, n = 48) => new THREE.CylinderGeometry(r1, r2, h, n);
  const box = (x, y, z, r = 0.03) => new RoundedBoxGeometry(x, y, z, 3, r);
  const Q = Math.PI / 2;

  // base plate
  const base = part('base');
  add(base, plate(3.3, 2.2, 0.08, 0.28, [[-1.42, .88, .035], [-1.42, -.88, .035], [1.42, .88, .035], [1.42, -.88, .035]]), M.aluDark, 0, .4, 0);
  add(base, box(.1, .2, 1.7), M.petrol, 1.62, .47, 0);
  add(base, box(.1, .2, 1.7), M.petrol, -1.62, .47, 0);

  // posts
  const posts = part('posts');
  for (const x of [-1.42, 1.42]) for (const z of [-.88, .88]) {
    add(posts, cyl(.055, .055, .74, 6), M.alu, x, .86, z);
    add(posts, cyl(.08, .08, .03), M.aluDark, x, .505, z);
  }

  // caster
  const caster = part('caster');
  add(caster, cyl(.2, .24, .16), M.aluDark, -1.2, .33, 0);
  add(caster, new THREE.SphereGeometry(.19, 32, 24), M.alu, -1.2, .19, 0);

  // wheels and motors
  const R = .62, W = .3;
  const prof = [[.44, -W / 2], [.56, -W / 2], [.605, -W / 2 + .05], [.605, W / 2 - .05], [.56, W / 2], [.44, W / 2], [.44, -W / 2]].map(([a, b]) => new THREE.Vector2(a, b));
  const tyre = new THREE.LatheGeometry(prof, 72);
  const tread = box(.05, W * .96, .055, .012);
  for (const s of [-1, 1]) {
    const w = part(s < 0 ? 'wheelL' : 'wheelR'), h = new THREE.Group();
    h.position.set(.35, R, s * 1.36); h.rotation.x = Q; w.add(h);
    add(h, tyre, M.rubber);
    const im = new THREE.InstancedMesh(tread, M.rubber, 40), o = new THREE.Object3D();
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; o.position.set(Math.cos(a) * .598, 0, Math.sin(a) * .598); o.rotation.set(0, -a, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    im.castShadow = true; h.add(im);
    add(h, new THREE.TorusGeometry(.42, .035, 16, 64), M.alu, 0, s * .11, 0, Q);
    add(h, cyl(.44, .44, .16), M.black);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(h, box(.32, .05, .1, .02), M.alu, Math.cos(a) * .25, s * .1, Math.sin(a) * .25, 0, -a); }
    add(h, cyl(.12, .12, .3), M.alu);
    add(h, cyl(.045, .045, .33, 6), M.black);

    const mo = part(s < 0 ? 'motorL' : 'motorR');
    add(mo, cyl(.165, .165, .42), M.aluDark, .35, R, s * .5, Q);
    add(mo, cyl(.18, .18, .24), M.alu, .35, R, s * .83, Q);
    add(mo, cyl(.13, .13, .08), M.pcb, .35, R, s * .26, Q);
    add(mo, cyl(.04, .04, .3, 16), M.alu, .35, R, s * 1.06, Q);
    add(mo, box(.42, .4, .05, .015), M.petrol, .35, R, s * .97);
  }

  // tracks (later variant)
  const tracks = part('tracks');
  const L = 1.0, r = .5, cx = .05, treads = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(cx, r + .03, s * 1.36); tracks.add(g);
    const st = (rad) => { const p = new THREE.Shape(); p.moveTo(-L, -rad); p.lineTo(L, -rad); p.absarc(L, 0, rad, -Q, Q, false); p.lineTo(-L, rad); p.absarc(-L, 0, rad, Q, Q * 3, false); return p; };
    const sh = st(r); sh.holes.push(new THREE.Path(st(r - .07).getPoints(24).reverse()));
    const eg = new THREE.ExtrudeGeometry(sh, { depth: .32, bevelEnabled: false, curveSegments: 24 }); eg.translate(0, 0, -.16);
    add(g, eg, M.rubber);
    const per = 4 * L + 2 * Math.PI * r, n = 52, im = new THREE.InstancedMesh(box(.05, .055, .34, .012), M.rubber, n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      let d = i / n * per, x, y, a;
      if (d < 2 * L) { x = -L + d; y = -r; a = 0; }
      else if ((d -= 2 * L) < Math.PI * r) { a = d / r; x = L + Math.sin(a) * r; y = -Math.cos(a) * r; }
      else if ((d -= Math.PI * r) < 2 * L) { x = L - d; y = r; a = Math.PI; }
      else { d -= 2 * L; a = Math.PI + d / r; x = -L + Math.sin(a) * r; y = -Math.cos(a) * r; }
      o.position.set(x, y, 0); o.rotation.set(0, 0, a); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    }
    treads.push({ im, place: (i, shift) => { let d = ((i / n * per + shift) % per + per) % per, x, y, a;
      if (d < 2 * L) { x = -L + d; y = -r; a = 0; } else if ((d -= 2 * L) < Math.PI * r) { a = d / r; x = L + Math.sin(a) * r; y = -Math.cos(a) * r; } else if ((d -= Math.PI * r) < 2 * L) { x = L - d; y = r; a = Math.PI; } else { d -= 2 * L; a = Math.PI + d / r; x = -L + Math.sin(a) * r; y = -Math.cos(a) * r; }
      o.position.set(x, y, 0); o.rotation.set(0, 0, a); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } });
    im.castShadow = true; g.add(im);
    for (const x of [-L, L]) { add(g, cyl(.4, .4, .2), M.black, x, 0, 0, Q); add(g, cyl(.3, .3, .26), M.alu, x, 0, 0, Q); add(g, cyl(.09, .09, .32), M.petrol, x, 0, 0, Q); }
    for (const x of [-.42, 0, .42]) add(g, cyl(.17, .17, .24), M.aluDark, x, -.25, 0, Q);
  }

  // battery
  const mkBat = (h) => {
    const g = new THREE.Group();
    add(g, box(.98, h, 1.5, .06), M.petrol, -.92, .49 + h / 2, 0);
    add(g, box(.99, h * .38, .9, .01), M.white, -.92, .49 + h / 2, 0);
    for (const z of [-.5, .5]) add(g, box(1.02, h + .03, .1, .015), M.black, -.92, .49 + h / 2, z);
    add(g, box(.12, .14, .3, .02), M.yellow, -.39, .49 + h / 2, .0);
    return g;
  };
  const battery = part('battery'), b1 = mkBat(.4), b2 = mkBat(.64); battery.add(b1, b2);

  // controller
  const ctl = part('controller');
  add(ctl, box(.86, .04, 1.3, .015), M.pcb, 1.05, .64, 0);
  add(ctl, box(.24, .05, .24, .01), M.black, 1.0, .685, -.1);
  add(ctl, box(.16, .04, .12, .01), M.black, 1.25, .68, .2);
  add(ctl, box(.3, .13, .34, .01), M.aluDark, .85, .725, .4);
  for (let i = 0; i < 6; i++) add(ctl, box(.3, .06, .02, .004), M.aluDark, .85, .81, .27 + i * .052);
  for (const z of [-.5, -.3]) add(ctl, box(.14, .12, .15, .01), M.white, 1.38, .71, z);
  for (const z of [.05, .3, .52]) add(ctl, box(.12, .1, .16, .01), M.black, 1.4, .7, z);
  for (let i = 0; i < 12; i++) add(ctl, cyl(.012, .012, .09, 8), M.gold, .68, .7, -.55 + i * .055);
  for (const x of [.68, 1.42]) for (const z of [-.6, .6]) add(ctl, cyl(.03, .03, .16, 6), M.gold, x, .56, z);

  // top plate with mounting grid
  const top = part('top'), holes = [];
  for (let i = -7; i <= 7; i++) for (let j = -4; j <= 4; j++) if (!(Math.abs(i) === 7 && Math.abs(j) === 4)) holes.push([i * .2, j * .2, .034]);
  add(top, plate(3.3, 2.1, .07, .28, holes), M.alu, 0, 1.24, 0);

  // things on top (standing at y = 1.33)
  const Y = 1.335;
  const es = part('estop');
  add(es, box(.46, .3, .46, .05), M.yellow, -1.2, Y + .15, .6);
  add(es, cyl(.1, .1, .1), M.black, -1.2, Y + .34, .6);
  add(es, cyl(.19, .165, .1), M.red, -1.2, Y + .43, .6);
  add(es, new THREE.SphereGeometry(.19, 40, 12, 0, Math.PI * 2, 0, Q), M.red, -1.2, Y + .48, .6).scale.y = .32;

  const edge = part('edge');
  add(edge, box(.95, .2, .9, .04), M.black, -.42, Y + .12, -.35);
  for (let i = 0; i < 11; i++) add(edge, box(.88, .13, .03, .008), M.black, -.42, Y + .28, -.72 + i * .074);
  for (const x of [-.6, -.35]) add(edge, box(.16, .08, .03, .008), M.alu, x, Y + .12, .1);

  const lidar = part('lidar'), lx = .85;
  add(lidar, box(.62, .05, .62, .02), M.aluDark, lx, Y + .025, 0);
  add(lidar, cyl(.27, .29, .18), M.alu, lx, Y + .14, 0);
  add(lidar, cyl(.255, .255, .15), M.glass, lx, Y + .305, 0);
  add(lidar, cyl(.27, .27, .07), M.alu, lx, Y + .415, 0);

  const stereo = part('stereo');
  add(stereo, box(.4, .05, .5, .02), M.aluDark, 1.05, Y + .025, 0);
  add(stereo, box(.08, .5, .16, .02), M.alu, 1.05, Y + .27, 0);
  add(stereo, box(.18, .22, .98, .07), M.black, 1.12, Y + .58, 0);
  for (const z of [-.35, .35]) { add(stereo, cyl(.085, .085, .05), M.alu, 1.215, Y + .58, z, 0, 0, Q); add(stereo, cyl(.065, .065, .06), M.glass, 1.222, Y + .58, z, 0, 0, Q); }

  const imu = part('imu');
  add(imu, box(.34, .05, .34, .02), M.aluDark, .85, Y + .025, 0);
  add(imu, box(.24, .11, .24, .03), M.petrol, .85, Y + .1, 0);

  // mast camera that looks up at the panels
  const mast = part('mast');
  add(mast, box(.5, .06, .5, .02), M.aluDark, .85, Y + .03, 0);
  add(mast, cyl(.06, .08, 1.15), M.alu, .85, Y + .6, 0);
  const head = new THREE.Group(); head.position.set(.85, Y + 1.32, 0); mast.add(head);
  add(head, box(.42, .36, .62, .08), M.petrol);
  for (const z of [-.15, .15]) { add(head, cyl(.12, .12, .08), M.black, .22, 0, z, 0, 0, Q); add(head, cyl(.09, .09, .1), M.glass, .225, 0, z, 0, 0, Q); }
  const arm = part('arm');
  add(arm, cyl(.3, .34, .16), M.aluDark, -.35, Y + .08, -.2);
  add(arm, cyl(.24, .24, .22), M.petrol, -.35, Y + .27, -.2);
  const link = (a, b, r1, mat) => { const d = b.clone().sub(a), o = add(arm, cyl(r1 * .85, r1, d.length(), 24), mat); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
  const A0 = V(-.35, Y + .42, -.2), A1 = V(-.05, Y + 1.5, -.2), A2 = V(1.35, Y + 1.5, -.2), A3 = V(1.75, Y + .85, -.2);
  link(A0, A1, .13, M.alu); link(A1, A2, .11, M.alu); link(A2, A3, .085, M.aluDark);
  for (const [j, q] of [[A0, .2], [A1, .19], [A2, .15]]) add(arm, cyl(q, q, .34), M.petrol, j.x, j.y, j.z, Q);
  add(arm, box(.12, .1, .42, .02), M.black, A3.x, A3.y, A3.z);
  for (const z of [-.17, .17]) add(arm, box(.06, .32, .05, .015), M.alu, A3.x + .06, A3.y - .2, A3.z + z);

  const tops = ['estop', 'edge', 'lidar', 'stereo', 'imu', 'arm', 'mast'], up = (n, y) => Object.fromEntries(n.map(k => [k, V(0, y, 0)]));
  const lift = (t, o) => ({ top: V(0, t, 0), ...up(tops, o) });
  const poses = {
    whole: {},
    top: lift(.75, 1.2),
    estop: { estop: V(-.15, .7, .15) },
    controller: { ...lift(1.35, 1.35), controller: V(.25, .5, 0) },
    battery: { ...lift(1.35, 1.35), battery: V(-.25, .5, 0) },
    drive: { wheelL: V(0, 0, -.95), wheelR: V(0, 0, .95), motorL: V(0, 0, -.42), motorR: V(0, 0, .42), tracks: V(), caster: V(-.55, 0, 0) },
    repair: { wheelL: V(0, .66, -1.86) },
    apart: { ...lift(1.5, 2.05), posts: V(0, .78, 0), battery: V(-.3, .45, 0), controller: V(.3, .45, 0), wheelL: V(0, 0, -.85), wheelR: V(0, 0, .85), motorL: V(0, 0, -.35), motorR: V(0, 0, .35), caster: V(-.6, 0, 0), estop: V(0, 2.15, 0) },
  };
  poses.apart.tracks = V();
  let run = 0;
  function drive(d) { run += d; for (const t of treads) { for (let i = 0; i < t.im.count; i++) t.place(i, -run); t.im.instanceMatrix.needsUpdate = true; } }
  function configure(c) {
    P.mast.visible = !!c.mast;
    const tr = c.base === 'tracks';
    P.tracks.visible = tr; P.wheelL.visible = P.wheelR.visible = P.caster.visible = !tr;
    for (const k of ['lidar', 'stereo', 'imu']) P[k].visible = c.sensor === k;
    P.edge.visible = c.compute === 'edge' && !c.arm; P.arm.visible = !!c.arm;
    b1.visible = c.power !== 'extended'; b2.visible = c.power === 'extended';
  }
  configure({ base: 'wheels', sensor: 'lidar', compute: 'edge', power: 'standard' });
  return { root, P, poses, configure, drive, head };
}

