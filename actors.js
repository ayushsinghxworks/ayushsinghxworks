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
function coachwork(levels, paint) {
  // Rounded end caps on four horizontal corners, tapered bonnet and glazing.
  const loops = levels.map(([y, w, z, d, r]) => {
    const points = [];
    for (let j = 0; j < 4; j++) {
      const a = (j * PI) / 2;
      for (let i = 0; i <= 3; i++) {
        let t = a + (i * PI) / 6;
        points.push([
          (j === 0 || j === 3 ? 1 : -1) * (w / 2 - r) + r * cos(t),
          y,
          z + (j < 2 ? 1 : -1) * (d / 2 - r) + r * sin(t),
        ]);
      }
    }
    return points;
  });
  for (let j = 0; j < loops.length; j++) {
    const prev = loops[j - 1],
      ring = loops[j];
    for (let i = 0; i < ring.length; i++) {
      const k = (i + 1) % ring.length;
      if (j === 0 || j === loops.length - 1) tri([0, ring[i][1], levels[j][2]], ring[k], ring[i], paint);
      if (!prev) continue;
      tri(prev[i], ring[i], ring[k], paint);
      tri(prev[i], ring[k], prev[k], paint);
    }
  }
}
function carShell(w, l, h, top, len, bz, col, classic, high) {
  const lid = classic ? trim : col;
  coachwork(
    [
      [0.29, w - 0.18, 0, l - 0.34, 0.32],
      [0.46, w, 0, l - 0.12, 0.25],
      [h - 0.15, w, 0, l - 0.14, 0.25],
      [h - 0.04, w - 0.056, 0, l - 0.24, 0.26],
      [h, w - 0.18, 0, l - 0.43, 0.28],
    ],
    col,
  );
  const lt = len - (high ? 0.48 : 0.68),
    fw = w - 0.37;
  coachwork(
    [
      [h - 0.035, w - 0.113, bz, len + 0.19, 0.21],
      [top - 0.082, fw, bz + 0.093, lt, 0.21],
    ],
    0x2e4857,
  );
  coachwork(
    [
      [top - 0.095, fw + 0.05, bz + 0.09, lt + 0.07, 0.22],
      [top - 0.034, fw + 0.046, bz + 0.09, lt + 0.05, 0.21],
      [top + 0.045, fw - 0.125, bz + 0.09, lt - 0.16, 0.25],
    ],
    lid,
  );
  for (let s of [-1, 1]) {
    for (let k of [-1, 0, 1]) {
      line(
        s * (w * 0.5 - 0.08),
        h - 0.032,
        bz + k * (len * 0.5 - 0.042),
        s * (fw * 0.5 - 0.027),
        top - 0.087,
        bz + 0.091 + k * (lt * 0.5 - 0.089),
        k ? 0.105 : 0.073,
        k ? lid : black,
      );
    }
    box(s * (w * 0.5 - 0.014), h - 0.154, 0, 0.034, 0.029, l - 0.72, 0xa8abb0);
    box(s * (w * 0.5 - 0.014), 0.49, 0.06, 0.034, 0.055, l - 0.81, black);
    box(s * w * 0.26, 0.534, l / 2 - 0.053, 0.066, 0.111, 0.061, 0xe03e21);
  }
  box(0, 0.812, l / 2 - 0.112, 0.975, 0.026, 0.035, chrome);
  box(0, 0.638, l / 2 - 0.083, 0.726, 0.212, 0.036, iron);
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
    box(0, 1.55, 0.99, w + 0.013, 0.56, 0.32, black);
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
    coachwork(
      [
        [1.78, w + 0.07, 0.04, 2.41, 0.27],
        [1.92, w + 0.06, 0.04, 2.34, 0.24],
        [2.03, w - 0.16, 0.09, 2.01, 0.32],
      ],
      col,
    );
    for (let s of [-1, 1]) {
      line(s * 0.68, 0.72, -0.91, s * 0.58, 1.84, -0.94, 0.065, chrome);
      box(s * 0.72, 1.22, 0.51, 0.047, 0.052, 0.431, chrome);
      line(s * 0.54, 0.84, 0.28, s * 0.54, 1.17, 0.62, 0.071, black);
    }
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
    if (bus) box(0, (h + 0.34) / 2, 0, w, h - 0.34, l - 0.17, col);
    if (bus) box(0, h - 0.08, 0, w + 0.02, 0.08, l - 0.14, bus ? trim : chrome);
    let len = bus ? l - 0.17 : classic ? l * 0.54 : l * 0.69,
      bz = bus ? 0 : classic ? 0.13 : l * 0.115;
    if (!bus) carShell(w, l, h, top, len, bz, col, classic, high);
    else {
      box(0, (top + h) * 0.5, bz, w - 0.12, top - h, len, windowBlue);
      box(0, top, bz, w - 0.015, bus ? 0.34 : 0.16, len + 0.035, classic ? trim : col);
    }
    for (let side of [-1, 1]) {
      if (bus)
        for (let i = 0; i <= 7; i++)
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
// Tapered rings give clothes, shoulders and limbs a continuous silhouette.
function contour(profile, n = 10) {
  const g = new T.LatheGeometry(
    profile.map(([y, r]) => new T.Vector2(r, y)),
    n,
  );
  const out = g.toNonIndexed();
  g.dispose();
  return out;
}
const shirtForm = contour(
    [
      [0.76, 0.01],
      [0.775, 1],
      [0.98, 0.9],
      [1.24, 0.99],
      [1.36, 1.075],
      [1.42, 0.93],
      [1.47, 0.45],
      [1.48, 0.35],
    ],
    12,
  ),
  tunic = contour([
    [0.52, 0.02],
    [0.54, 1],
    [0.81, 0.94],
    [1.04, 0.76],
    [1.25, 0.83],
    [1.36, 0.84],
    [1.44, 0.48],
    [1.45, 0.29],
  ]),
  sleeve = contour(
    [
      [-0.28, 0.66],
      [-0.27, 0.91],
      [-0.18, 0.92],
      [-0.05, 1],
      [0.031, 0.91],
      [0.077, 0.72],
      [0.093, 0.02],
    ],
    8,
  ),
  forearm = contour(
    [
      [-0.596, 0.61],
      [-0.56, 0.68],
      [-0.4, 1],
      [-0.27, 0.89],
      [-0.15, 0.7],
    ],
    8,
  ),
  jeans = contour(
    [
      [-0.739, 0.8],
      [-0.71, 0.74],
      [-0.59, 0.84],
      [-0.44, 0.79],
      [-0.397, 0.85],
      [-0.36, 0.79],
      [-0.15, 0.99],
      [0.05, 0.974],
      [0.09, 0.6],
    ],
    8,
  ),
  headForm = contour(
    [
      [1.498, 0.34],
      [1.535, 0.71],
      [1.61, 0.96],
      [1.72, 1],
      [1.783, 0.83],
      [1.815, 0.47],
      [1.82, 0.01],
    ],
    12,
  );
const orb = new T.SphereGeometry(1, 10, 7).toNonIndexed();
function oval(x, y, z, w, h, d, c) {
  shape(orb, x, y, z, w, h, d, c);
}
function human(color, main = false, style = 0) {
  let g = new T.Group(),
    skin = pick([0xb97851, 0x975339, 0xab6c45, 0xce8558]),
    hair = 0x211d1c,
    pants = style ? 0x543e4a : 0x26394e;
  start();
  shape(style ? tunic : shirtForm, 0, 0, 0, style ? 0.269 : 0.213, 1, 0.143, color);
  post(0, 1.49, 0, 0.079, 0.148, skin);
  post(0, 1.451, 0, 0.092, 0.061, color);
  shape(headForm, 0, 0, -0.016, 0.124, 1, 0.132, skin);
  oval(0, 1.733, 0.004, 0.136, 0.117, 0.146, hair);
  oval(0, 1.666, 0.059, 0.128, 0.13, 0.099, hair);
  oval(-0.034, 1.798, -0.043, 0.109, 0.067, 0.119, hair);
  ball(0, 1.606, -0.149, 0.024, 0.039, 0.025, skin);
  box(0, 1.561, -0.137, 0.055, 0.007, 0.008, 0x663632);
  for (let s of [-1, 1]) {
    ball(s * 0.12, 1.606, 0, 0.025, 0.042, 0.023, skin);
    ball(s * 0.047, 1.633, -0.138, 0.016, 0.011, 0.008, 0x231b18);
    box(s * 0.05, 1.658, -0.134, 0.045, 0.009, 0.008, hair, s * 0.08);
    if (style) ball(s * 0.125, 1.578, 0.004, 0.016, 0.016, 0.015, 0xf0c274);
  }
  if (style) {
    oval(0, 1.64, 0.181, 0.09, 0.089, 0.082, hair);
    line(-0.168, 1.405, -0.087, 0.149, 0.838, -0.144, 0.06, 0xf19d52);
    line(-0.168, 1.405, 0.073, -0.18, 0.588, 0.193, 0.098, 0xeca655);
  }
  if (main) {
    for (let s of [-1, 1]) {
      line(0.126 * s, 1.44, 0.038, 0.162 * s, 0.88, 0.134, 0.053, 0x552d21);
      line(0.126 * s, 1.43, -0.062, 0.16 * s, 0.905, -0.075, 0.052, 0x753525);
      line(0.126 * s, 1.435, -0.06, 0.126 * s, 1.44, 0.098, 0.056, 0x99592e);
    }
    oval(0, 1.119, 0.183, 0.211, 0.309, 0.143, 0x662e22);
    box(0, 1.085, 0.214, 0.387, 0.421, 0.15, 0x984925);
    box(0, 1.225, 0.297, 0.374, 0.138, 0.055, 0xc27243);
    box(0, 1.018, 0.312, 0.315, 0.18, 0.054, 0xad5328);
    box(0, 1.092, 0.343, 0.296, 0.015, 0.01, 0x502522);
    for (let s of [-1, 1]) box(s * 0.114, 1.18, 0.338, 0.037, 0.112, 0.016, 0xcd965e);
    box(0, 1.246, 0.33, 0.065, 0.052, 0.01, 0xf6ca78);
  }
  g.add(finish());
  let limbs = [];
  for (let j = 0; j < 4; j++) {
    const arm = j >= 2,
      s = j % 2 ? 1 : -1;
    start();
    if (arm) {
      shape(sleeve, 0, 0, 0, 0.081, 1, 0.099, color);
      shape(forearm, 0, 0, -0.018, 0.059, 1, 0.067, skin);
      oval(0, -0.628, -0.028, 0.044, 0.089, 0.052, skin);
      if (main && s < 0) {
        post(0, -0.531, -0.016, 0.056, 0.046, hair);
        box(-0.053, -0.53, -0.02, 0.016, 0.052, 0.047, chrome);
      }
    } else {
      shape(jeans, 0, 0, 0, 0.095, 1, 0.123, pants);
      oval(0, -0.768, -0.046, 0.088, 0.067, 0.157, main ? 0xcfc8b6 : hair);
      box(0, -0.808, -0.046, 0.153, 0.027, 0.258, iron);
    }
    let mesh = finish();
    mesh.position.set((arm ? 0.229 : 0.094) * s, arm ? 1.335 : 0.826, 0);
    mesh.rotation.z = arm ? s * (style ? 0.14 : 0.076) : s * 0.011;
    limbs.push(mesh);
    g.add(mesh);
  }
  g.pose = (step, sit = false) => {
    limbs.forEach(
      (o, j) =>
        (o.rotation.x = sit
          ? j < 2
            ? 1.12
            : 0.98
          : j < 2
            ? (j === 0 ? step : -step) * 0.87
            : (j === 2 ? -step : step) * 0.75 + 0.12),
    );
    g.children[0].rotation.y = step * 0.098;
  };
  if (!main) g.scale.setScalar(style ? 0.908 : 0.965);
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
  if (lite) return;
  if (player) drop(player);
  player = human(palette[cfg.shirt], true);
  scene.add(player);
}
function garage() {
  if (lite) {
    velocity = 0;
    return;
  }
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
  if (lite) return;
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
    for (let i = 0; i < 3; i++) parked(4, 74 + i * 21, -459, PI + 0.22, [0xe64629, 0x248266, 0xcaa140][i]);
  if (cfg.crowd && dist(p, spots[2]) < 134) {
    for (let j = 0; j < 5; j++) walker(75 + j * 4, -470 + (j % 2) * 3, 1.6, 4.2);
    for (let j = 0; j < 3; j++) walker(99 + j * 3, -466, 0.18, 5);
  }
  if (dist(p, spots[3]) < 164) {
    for (let u of [-22, -18, -14, 16, 20]) {
      const v = stationPos(u, 12.83);
      parked(3, v.x, v.z, stationAngle + PI + 0.14, 0xefad22);
    }
    if (cfg.crowd) {
      for (let [u, v] of [
        [-14, 5],
        [-4, 3],
        [2, 6],
        [8, 7],
        [-6, -6],
        [1, -17],
        [-11, -32],
        [3, -32],
        [-21, -36],
        [8, -37],
        [24, -32],
        [3, -25],
      ]) {
        const q = stationPos(u, v);
        walker(q.x, q.z, stationAngle + (v < -20 ? PI / 2 : 0), v < -20 ? 11 : 4);
      }
    }
  }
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
