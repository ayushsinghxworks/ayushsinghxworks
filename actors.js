const models = ['Classic cab', 'Hatchback', 'SUV', 'Auto-rickshaw', 'Roadways bus', 'Motorbike'],
  lengths = [4.4, 3.5, 4.6, 2.6, 8.8, 2.05],
  widths = [1.9, 1.74, 2.08, 1.51, 2.45, 0.65];
const black = 0x202931,
  chrome = 0xc8cecf,
  windowBlue = 0x294858;
let busSign = 20;
function wheel(x, y, z, s) {
  shape(tire, x, y, z, 0.22, s, s, black);
  shape(tire, x, y, z, 0.245, s * 0.63, s * 0.63, chrome);
  shape(tire, x, y, z, 0.261, s * 0.33, s * 0.33, iron);
}
function vehicle(m, col) {
  start();
  let w = widths[m],
    l = lengths[m],
    r = m === 4 ? 0.51 : m === 5 ? 0.32 : 0.35;
  if (m === 5) {
    wheel(0, 0.36, -0.71, 0.35);
    wheel(0, 0.36, 0.72, 0.35);
    box(0, 0.52, 0, 0.34, 0.5, 0.79, iron);
    box(0, 0.92, 0.34, 0.48, 0.13, 1.08, black);
    ball(0, 0.92, -0.33, 0.34, 0.31, 0.36, col);
    box(0, 0.95, 0.88, 0.37, 0.14, 0.09, 0xed382b);
    box(0, 0.52, 0.65, 0.15, 0.17, 0.37, col);
    for (let s of [-1, 1]) {
      line(0.12 * s, 0.34, -0.72, 0.12 * s, 1.23, -0.42, 0.072, chrome);
      line(0.13 * s, 0.45, 0, 0.13 * s, 0.35, 0.73, 0.088, iron);
    }
    box(0, 1.23, -0.45, 0.86, 0.08, 0.09, iron);
    ball(0, 1.08, -0.65, 0.19, 0.19, 0.13, 0xffe7a6);
  } else if (m === 3) {
    wheel(0, 0.32, -0.9, 0.31);
    box(0, 0.47, 0.12, w, 0.48, 2.13, 0x0d805b);
    box(0, 0.98, 0.93, w, 1, 0.49, col);
    box(0, 1.55, 0.99, w, 0.56, 0.32, black);
    box(0, 1.62, 1.16, 0.99, 0.34, 0.035, windowBlue);
    box(0, 0.82, -0.79, w * 0.86, 0.68, 0.62, 0x109461);
    box(0, 1.46, -0.9, w * 0.86, 0.64, 0.15, windowBlue);
    for (let s of [-1, 1]) {
      wheel(w * 0.48 * s, 0.34, 0.7, 0.32);
      box(s * 0.69, 1.32, 0.58, 0.08, 1.16, 0.15, black);
      box(s * 0.62, 1.33, -0.91, 0.08, 1.1, 0.16, col);
      box(0.45 * s, 0.75, -1.14, 0.19, 0.19, 0.08, trim);
      box(0.53 * s, 0.71, 1.21, 0.19, 0.24, 0.09, 0xd62a20);
    }
    box(0, 0.84, 0.37, w * 0.85, 0.29, 0.54, black);
    box(0, 1.9, 0.04, w + 0.08, 0.24, 2.41, col);
    box(0, 1.3, 1.17, 1.45, 0.42, 0.08, black);
    board(0, 1.25, 1.216, 1.35, 0.36, 22);
    board(0, 0.6, 1.213, 0.55, 0.17, 23);
  } else {
    let bus = m === 4,
      high = m === 2,
      classic = m === 0,
      h = bus ? 1.55 : high ? 1.28 : 1.04,
      top = bus ? 3.36 : high ? 2.04 : 1.65,
      back = l / 2;
    box(0, 0.34, 0, w * 0.91, 0.22, l - 0.36, black);
    box(0, (h + 0.34) / 2, 0, w, h - 0.34, l - 0.17, col);
    box(0, h - 0.08, 0, w + 0.02, 0.08, l - 0.14, bus ? trim : chrome);
    let len = bus ? l - 0.17 : classic ? l * 0.54 : l * 0.69,
      bz = bus ? 0 : classic ? 0.13 : l * 0.115;
    box(0, (top + h) * 0.5, bz, w - 0.12, top - h, len, windowBlue);
    box(0, top, bz, w - 0.015, bus ? 0.34 : 0.16, len + 0.035, classic ? trim : col);
    for (let side of [-1, 1]) {
      for (let i = 0; i <= (bus ? 7 : 2); i++)
        box(
          side * (w / 2 - 0.065),
          (top + h) / 2,
          bz - len * 0.5 + (i * len) / (bus ? 7 : 2),
          0.15,
          top - h,
          0.116,
          bus ? trim : col,
        );
      box(side * (w * 0.5 + 0.07), h + 0.16, bz - len * 0.44, 0.26, 0.145, 0.21, black);
      for (let j of [-1, 1]) {
        wheel(side * (w / 2 - 0.06), r + 0.045, j * l * 0.31, r);
        box(side * (w * 0.5 + 0.012), h - 0.21, j * 0.47, 0.043, 0.049, 0.21, chrome);
      }
      box(side * w * 0.36, 0.72, back - 0.05, 0.34, 0.25, 0.12, 0xed3327);
      box(side * w * 0.36, 0.81, back + 0.012, 0.25, 0.071, 0.03, 0xffbb39);
      if (classic) ball(side * w * 0.35, 0.76, -back + 0.08, 0.18, 0.18, 0.19, 0xfff7c8);
      else box(side * w * 0.36, 0.83, -back + 0.034, 0.36, 0.23, 0.13, 0xfff1ba);
      box(0, 0.39, side * (back - 0.04), w + 0.031, 0.148, 0.18, bus ? black : chrome);
    }
    box(0, 0.68, -back + 0.06, w * 0.48, 0.38, 0.12, iron);
    for (let i = 0; i < 6; i++) box(0, 0.535 + i * 0.054, -back - 0.005, w * 0.46, 0.022, 0.04, chrome);
    board(0, 0.64, back - 0.006, 0.65, 0.173, 23);
    if (classic) {
      for (let x of [-0.62, 0.62]) {
        box(x, 1.83, 0.12, 0.055, 0.08, 1.86, iron);
        for (let z of [-0.64, 0.8]) box(x, 1.79, z, 0.05, 0.16, 0.067, iron);
      }
      for (let z of [-0.65, -0.16, 0.33, 0.82]) box(0, 1.88, z, 1.46, 0.058, 0.067, iron);
      box(0, 1.9, -0.81, 0.63, 0.24, 0.18, 0xffb900);
      box(0, 2.07, 0.29, 1.13, 0.35, 0.73, 0x9e4a2e);
      for (let x of [-0.33, 0.33]) box(x, 2.07, 0.29, 0.08, 0.38, 0.75, wood);
    } else if (bus) {
      for (let s of [-1, 1]) {
        box(0, 2.93, s * (back - 0.04), w, 0.62, 0.1, iron);
        board(0, 2.94, s * (back + 0.03), w - 0.03, 0.55, busSign, s > 0 ? 0 : PI);
        box(s * w * 0.5, 1.21, 0, 0.04, 0.35, l - 0.2, trim);
        board(s * (w * 0.5 + 0.026), 1.34, 0, 4.4, 0.5, 19, (-s * PI) / 2);
      }
      box(0, 3.65, 0.28, 1.8, 0.21, 3.7, trim);
      board(0, 1.22, back - 0.015, 1.63, 0.42, 22);
    } else if (high) {
      shape(cyl, 0, 1.13, back + 0.093, 0.01, 0.01, 0.01, black);
      box(0, 1.13, back + 0.04, 0.74, 0.7, 0.25, iron);
    }
  }
  return finish();
}
function human(color, main = false, style = 0) {
  let g = new T.Group(),
    skin = pick([0xc07c50, 0x9c5937, 0xad7048, 0xe59862]),
    hair = 0x28232a,
    pants = style ? 0x574053 : 0x263950;
  start();
  box(0, 1.07, 0, 0.49, 0.64, 0.316, color);
  box(0, 0.85, 0, 0.51, 0.13, 0.33, color);
  if (style === 1) {
    box(0, 0.71, 0, 0.52, 0.6, 0.35, color);
    box(-0.14, 1.1, 0.17, 0.146, 0.65, 0.06, trim);
  }
  box(0, 1.43, 0, 0.2, 0.18, 0.19, skin);
  box(0, 1.63, 0, 0.37, 0.407, 0.36, skin);
  box(0, 1.819, 0.01, 0.41, 0.19, 0.414, hair);
  box(0, 1.702, 0.149, 0.389, 0.231, 0.123, hair);
  box(-0.066, 1.895, -0.019, 0.29, 0.097, 0.364, hair, 0.05);
  if (style === 1) ball(0, 1.67, 0.21, 0.16, 0.17, 0.17, hair);
  for (let s of [-1, 1]) {
    box(0.094 * s, 1.641, -0.181, 0.039, 0.043, 0.023, hair);
    box(s * 0.2, 1.6, 0, 0.055, 0.089, 0.072, skin);
    box(s * 0.174, 1.72, -0.082, 0.063, 0.115, 0.176, hair);
  }
  if (main) {
    for (let s of [-1, 1]) box(s * 0.17, 1.21, 0.032, 0.064, 0.395, 0.418, 0x522c25);
    box(0, 1.09, 0.222, 0.427, 0.534, 0.207, 0x8e4023);
    box(0, 1.244, 0.309, 0.437, 0.193, 0.128, 0xb96130);
    box(0, 0.988, 0.353, 0.345, 0.202, 0.078, 0xcd7542);
    box(0, 1.224, 0.383, 0.074, 0.084, 0.02, 0xf6c371);
  }
  g.add(finish());
  let limbs = [];
  for (let j = 0; j < 4; j++) {
    let arm = j >= 2,
      s = j % 2 ? 1 : -1;
    start();
    if (arm) {
      box(0, -0.14, 0, 0.165, 0.327, 0.217, color);
      box(0, -0.431, 0, 0.137, 0.286, 0.167, skin);
      box(0, -0.61, -0.018, 0.148, 0.163, 0.166, skin);
    } else {
      box(0, -0.333, 0, 0.196, 0.674, 0.261, pants);
      box(0, -0.67, -0.057, 0.215, 0.178, 0.359, main ? 0xeee7d4 : hair);
      box(0, -0.744, -0.057, 0.225, 0.041, 0.364, iron);
    }
    let mesh = finish();
    mesh.position.set((arm ? 0.31 : 0.122) * s, arm ? 1.33 : 0.81, 0);
    limbs.push(mesh);
    g.add(mesh);
  }
  g.pose = (step, sit = false) => {
    limbs.forEach((o, j) => (o.rotation.x = sit ? (j < 2 ? 1.12 : 0.98) : step * [1, -1, -1, 1][j]));
  };
  return g;
}
let player,
  car,
  actors = [],
  traffic = [],
  ride;
const blobs = [];
function shadows() {
  let c = document.createElement('canvas');
  c.width = c.height = 128;
  let a = c.getContext('2d'),
    grad = a.createRadialGradient(64, 64, 8, 64, 64, 64);
  grad.addColorStop(0, '#171427ac');
  grad.addColorStop(0.64, '#17142772');
  grad.addColorStop(1, '#17142700');
  a.fillStyle = grad;
  a.fillRect(0, 0, 128, 128);
  let m = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false });
  for (let i = 0; i < 2; i++) {
    let mesh = new T.Mesh(new T.PlaneGeometry(1, 1), m);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.x = -PI / 2;
    scene.add(mesh);
    blobs.push(mesh);
  }
}
const startPos = { x: 0.25, z: 1.4, a: 0.115 },
  foot = { ...startPos },
  park = { x: -2.52, z: -2.13, a: 0.15 };
let driving = false,
  velocity = 0,
  yaw = foot.a,
  tilt = 0.25,
  mode = 0,
  walk = 0;
function me() {
  return driving ? park : foot;
}
function dress() {
  if (player) drop(player);
  player = human(palette[cfg.shirt], true);
  scene.add(player);
}
function garage() {
  if (car) drop(car);
  car = vehicle(cfg.model, palette[cfg.paint]);
  scene.add(car);
  velocity = 0;
}
// Parked vehicles keep their original heading. Use a rounded footprint at the corners.
function parkedHit(x, z, r) {
  return traffic.some((o) => {
    if (o.l) return false;
    const dx = x - o.x,
      dz = z - o.z;
    const side = abs(dx * o.c + dz * o.s) - widths[o.m] / 2;
    const end = abs(dx * o.s - dz * o.c) - lengths[o.m] / 2;
    return side < r && end < r && hypot(max(0, side), max(0, end)) < r;
  });
}
function populate() {
  for (let o of [...actors, ...traffic]) drop(o.g);
  actors = [];
  traffic = [];
  let p = me();
  seed = 34;
  function walker(x, z, a, l) {
    let g = human(pick([...palette, '#ffeac4', '#fff5dc']), false, rand() < 0.38 ? 1 : 0);
    scene.add(g);
    actors.push({ g, x, z, a, l, phase: rand() * 6.28, speed: 0.8 + rand() * 0.62 });
  }
  function parked(m, x, z, a, col) {
    let g = vehicle(m, col);
    scene.add(g);
    g.position.set(x, 0.02, z);
    g.rotation.y = -a;
    traffic.push({ g, m, x, z, c: cos(a), s: sin(a) });
  }
  if (hypot(p.x, p.z) < 250) {
    parked(3, 7.32, -17.4, 0.13, '#ffbf23');
    parked(3, 7.95, -21.65, 0.17, '#ffd650');
    parked(3, 8.52, -25.9, 0.16, '#e5b327');
    parked(5, 9.43, -16, -0.66, '#c23527');
    parked(5, 9.89, -17, 0.48, '#4087a3');
    parked(1, -3.91, -34, 0.16, 0xf7efe1);
    parked(4, 8, -57, PI + 0.135, 0xdb4c36);
    parked(2, -22, 3, 1.67, 0xf9efe0);
    if (cfg.crowd) for (let i = 0; i < 7; i++) walker(-9 - rand() * 17, -15 - rand() * 9, 1.72, 3);
  }
  if (hypot(p.x - 87, p.z + 469) < 230)
    for (let i = 0; i < 3; i++) parked(4, 82 + i * 9, -459, PI + 0.22, [0xe64629, 0x248266, 0xcaa140][i]);
  if (!cfg.crowd) return;
  let lines = roads
    .filter((l) => edgeDist(p.x, p.z, l) < 144 && l.len > 19 && l.w >= 4)
    .sort((a, b) => edgeDist(p.x, p.z, a) - edgeDist(p.x, p.z, b))
    .slice(0, 10);
  for (let j = 0; j < 9 * cfg.crowd; j++) {
    let l = lines[j % lines.length];
    if (!l) break;
    let u = clamp(rand() * l.len, 1, l.len - 12),
      s = (j % 2 ? 1 : -1) * (l.w * 0.5 + 0.98);
    walker(l.x + u * l.c - s * l.s, l.z + u * l.s + s * l.c, l.a + PI / 2, 10);
  }
  streetLife(p, lines);
  for (let l of lines.slice(0, 5)) {
    if (l.w < 8 || l.len < 42) continue;
    for (let j = 0; j < cfg.crowd * 2; j++) {
      let m = pick([0, 1, 2, 3, 3, 5]),
        g = vehicle(m, pick([0xe0e7e0, 0xbf3729, 0x487f92, 0xdea026, 0xffd447]));
      scene.add(g);
      if (m === 5) {
        let biker = human(pick(palette));
        biker.pose(0, true);
        biker.position.set(0, 0.16, 0.29);
        g.add(biker);
      }
      traffic.push({ g, l, s: j % 2 ? 1 : -1, t: l.len * (0.3 + rand() * 0.56), speed: 4 + rand() * 5 });
    }
  }
  ride = { x: p.x, z: p.z };
}
function animatePeople(dt, t) {
  let p = me();
  if (cfg.crowd && ride && dist(p, ride) > 106) populate();
  for (let o of actors) moveWalker(o, dt, t);
  for (let o of traffic) {
    if (!o.l) continue;
    let { l, g, s } = o;
    o.t += dt * o.speed;
    if (o.t > l.len) o.t = 0;
    let u = s === 1 ? o.t : l.len - o.t,
      offset = s * l.w * -0.23;
    g.position.set(l.x + u * l.c - l.s * offset, 0.013, l.z + u * l.s + l.c * offset);
    g.rotation.y = -l.a - PI / 2 + (s === 1 ? 0 : PI);
    g.visible =
      hypot(g.position.x - p.x, g.position.z - p.z) > 3.3 &&
      hypot(g.position.x - park.x, g.position.z - park.z) > 4;
  }
  blobs[0].position.set(park.x, 0.066, park.z);
  blobs[0].rotation.y = -park.a;
  blobs[0].scale.set(widths[cfg.model] * 1.57, lengths[cfg.model] * 1.4, 1);
  blobs[1].position.set(p.x, 0.068, p.z);
  blobs[1].scale.set(1.16, 0.99, 1);
  car.position.set(park.x, 0.02, park.z);
  car.rotation.y = -park.a;
  player.visible = !driving || cfg.model === 5 || cfg.model === 3;
  player.position.set(p.x, driving ? (cfg.model === 5 ? 0.162 : 0.095) : 0.06 + 0.049 * abs(sin(walk)), p.z);
  player.rotation.y = -p.a;
  player.pose(driving ? 0 : 0.59 * sin(walk), driving);
}
