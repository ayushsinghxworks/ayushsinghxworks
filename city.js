const walls = [
    0xeeaa82, 0xf8d292, 0x9ccbc5, 0xf1d8b8, 0xe99580, 0x89babb, 0xe6c490, 0xf2d4b0, 0xe7bba8, 0xbccdbc,
    0xd19b76,
  ],
  trim = 0xffecd2,
  wood = 0x794937,
  iron = 0x37424b,
  glass = 0x344e5e,
  shutter = 0x647883;
const paint = [0xc74e3a, 0x169484, 0xffad29, 0x3971a8, 0xf8e6aa, 0x942749],
  leaf = [0x528948, 0x6b9d42, 0x398061, 0x337356, 0x88ad43];
function tree(x, z, k = 1) {
  let h = k * (3.4 + rand() * 2);
  post(x, h * 0.5, z, 0.19 * k, h, wood);
  for (let i = 0; i < 6; i++) {
    let a = i * 2.4,
      r = i === 0 ? 0 : k * (1.3 + rand() * 0.6);
    ball(
      x + cos(a) * r,
      h + (i === 0 ? 1.6 : 0.65 * rand()) * k,
      z + sin(a) * r,
      k * (1.6 + rand()),
      k * (1.6 + rand()),
      k * 2.2,
      pick(leaf),
    );
  }
}
function pole(x, z) {
  box(x, 3.55, z, 0.2, 7.1, 0.22, 0x786d60);
  box(x, 6.7, z, 1.4, 0.13, 0.14, iron);
  box(x, 5.83, z, 1.3, 0.08, 0.19, iron);
  for (let u of [-0.54, 0, 0.54]) box(x + u, 6.93, z, 0.12, 0.31, 0.12, 0x283439);
  for (let i = 0; i < 4; i++) box(x, 0.18 + i * 0.34, z, 0.23, 0.34, 0.24, i % 2 ? iron : 0xffb42d);
}
function wire(x, z, X, Z, flags = false, h = 6.9) {
  for (let j = 0; j < (flags ? 1 : 3); j++) {
    let v = (t) => h - (flags ? 0.88 : 0.45 + j * 0.17) * sin(PI * t) - j * 0.16;
    for (let i = 0; i < 10; i++) {
      let t = i / 10,
        u = t + 0.1,
        dx = j * 0.32;
      line(mix(x, X, t) + dx, v(t), mix(z, Z, t), mix(x, X, u) + dx, v(u), mix(z, Z, u), 0.035, 0x303137);
      if (flags)
        for (let q of [t, t + 0.05])
          tri(
            [mix(x, X, q), v(q), mix(z, Z, q)],
            [mix(x, X, q + 0.042), v(q + 0.042), mix(z, Z, q + 0.042)],
            [mix(x, X, q + 0.02), v(q + 0.02) - 0.51, mix(z, Z, q + 0.02)],
            pick(paint),
          );
    }
  }
}
function stand(x, z, a, id = 0) {
  at(x, z, a);
  let red = id === 0 ? 0xe55229 : id === 9 ? 0x0c8970 : 0x995084;
  box(0, 0.64, 0, 2.65, 0.85, 1.35, red);
  box(0, 1.08, 0, 2.85, 0.12, 1.5, wood);
  for (let u of [-1.22, 1.22]) for (let v of [-0.55, 0.55]) box(u, 1.44, v, 0.067, 2.85, 0.067, wood);
  for (let i = 0; i < 9; i++) box(-1.44 + i * 0.36, 2.69, 0, 0.365, 0.21, 2.13, i % 2 ? trim : red);
  board(0, 2.29, 0.73, 2.5, 0.73, id);
  if (id === 9) {
    for (let j = 0; j < 4; j++) {
      let x = j * 0.64 - 0.96;
      box(x, 1.19, 0, 0.61, 0.18, 1.27, 0xc58b48);
      for (let k = 0; k < 9; k++)
        ball(
          x + ((k % 3) - 1) * 0.17,
          1.34 + rand() * 0.08,
          (floor(k / 3) - 1) * 0.32,
          0.15,
          0.145,
          0.17,
          [0xc83428, 0x68a635, 0xffab20, 0x9b3342][j],
        );
    }
  } else {
    post(-0.65, 1.48, 0, 0.33, 0.66, 0xb6bfba);
    post(-0.65, 1.86, 0, 0.35, 0.1, iron);
    for (let i = 0; i < 5; i++) post(0.13 + 0.22 * i, 1.25, 0.3, 0.078, 0.19, trim);
  }
}
function shop(w, d, num, id, detail = 1) {
  const h = num * 3.25,
    c = pick(walls),
    ac = pick(paint),
    f = d / 2,
    g = 0x344653;
  box(0, h / 2, 0, w, h, d, c);
  box(0, h + 0.18, 0, w + 0.28, 0.36, d + 0.3, trim);
  if (!detail) return;
  box(0, h + 0.53, f - 0.12, w, 0.62, 0.25, c);
  box(0, 0.19, f + 0.54, w + 0.05, 0.38, 1.1, 0xb6a28c);
  if (rand() < 0.53) {
    post(-w * 0.18, h + 1.05, 0, 0.9, 1.52, 0x394752);
    post(-w * 0.18, h + 1.86, 0, 0.72, 0.16, 0x263b43);
  }
  let n = max(1, min(5, floor(w / 2.9)));
  for (let j = 1; j < num; j++) {
    let level = j * 3.25;
    box(0, level + 0.1, f + 0.26, w + 0.12, 0.23, 0.89, trim);
    for (let l = 0; l < n; l++) {
      let x = w * ((l + 0.5) / n - 0.5),
        s = min(1.85, (w / n) * 0.65);
      box(x, level + 1.58, f + 0.07, s + 0.2, 1.99, 0.16, trim);
      box(x, level + 1.58, f + 0.17, s, 1.79, 0.09, glass);
      box(x, level + 1.58, f + 0.23, 0.08, 1.8, 0.05, 0xd9c9ae);
      if (detail === 2) {
        box(x, level + 2.64, f + 0.38, s + 0.45, 0.12, 0.97, ac);
        box(x, level + 1.6, f + 0.24, s, 0.06, 0.07, 0xbddad6);
      }
    }
    if (detail === 2) {
      box(0, level + 0.31, f + 0.64, w, 0.19, 1.4, trim);
      box(0, level + 1.32, f + 1.21, w, 0.086, 0.08, iron);
      box(0, level + 0.78, f + 1.21, w, 0.055, 0.07, iron);
      for (let b = 0; b < w; b += 0.55) box(b - w * 0.5 + 0.1, level + 0.81, f + 1.21, 0.048, 1, 0.08, iron);
      if (rand() < 0.5)
        for (let m = 0; m < 3; m++)
          box(-w * 0.4 + m * 0.72, level + 1.06, f + 1.29, 0.62, 0.85, 0.07, pick(paint));
      if (rand() < 0.45) {
        box(w * 0.32, level + 2.27, f + 0.36, 1.05, 0.65, 0.7, 0xcfcbc1);
        ball(w * 0.32, level + 2.27, f + 0.74, 0.27, 0.27, 0.06, 0x546672);
      }
    }
  }
  if (id === -1) {
    box(0, 1.36, f + 0.1, w * 0.62, 2.68, 0.2, shutter);
    return;
  }
  box(0, 1.47, f + 0.06, w * 0.93, 2.75, 0.2, g);
  if (detail === 2) {
    for (let j = 0; j < 3; j++) {
      let u = (j - 1) * w * 0.31;
      box(u, 1.36, f + 0.2, w * 0.286, 2.33, 0.16, j === 2 ? shutter : 0x263339);
      if (j === 2) {
        for (let m = 0; m < 8; m++) box(u, 0.53 + m * 0.24, f + 0.29, w * 0.28, 0.035, 0.024, iron);
      } else {
        for (let m = 0; m < 3; m++) {
          box(u, 0.71 + m * 0.59, f + 0.49, w * 0.28, 0.08, 0.59, wood);
          for (let b = -2; b < 3; b++)
            box(
              u + b * w * 0.051,
              0.9 + m * 0.59,
              f + 0.41,
              w * 0.046,
              0.18 + rand() * 0.25,
              0.28,
              pick(paint),
            );
        }
      }
    }
    for (let j = 0; j < 12; j++) {
      let u = w * ((j + 0.5) / 12 - 0.5);
      box(u, 2.52, f + 1, w / 12 + 0.012, 0.14, 1.84, j % 2 ? ac : trim);
      box(u, 2.36, f + 1.9, w / 12 + 0.012, 0.23, 0.09, j % 2 ? ac : trim);
    }
    board(w * 0.37, 1.51, f + 0.33, 1.04, 1.81, 100 + floor(rand() * 16));
  }
  box(0, 3.14, f + 0.2, w + 0.1, 1.14, 0.41, iron);
  board(0, 3.14, f + 0.42, w, 1.12, id);
}
function hero() {
  start();
  seed = 437;
  for (let side of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      let z = -(13 + j * 8.3),
        x = -z * 0.141 + side * 14.45;
      if (side < 0 && j < 4) continue;
      at(x, z, 0.14 + (side * PI) / 2);
      shop(8.34, 10, pick([2, 3, 3, 4]), (j + (side > 0 ? 1 : 4)) % 8, 2);
      solid(x, z, 8.34, 10, 0.14 + (side * PI) / 2);
    }
  }
  for (let j = 0; j < 11; j++) {
    let x = -20 - j * 8.6,
      z = x * 0.15;
    for (let side of [-1, 1]) {
      if (side === -1 && j < 3) continue;
      at(x, z + side * 17, 0.15 + (side === 1 ? PI : 0));
      shop(8.7, 9, pick([2, 3]), (j + 5) % 8, 2);
      solid(x, z + side * 17, 8.7, 9, 0.15 + (side === 1 ? PI : 0));
    }
  }
  for (let j = 0; j < 5; j++) {
    let x = -11 - j * 7.3;
    at(x, -38, 0.175);
    shop(7.4, 8, 2 + (j % 2), [3, 4, 1, 2, 7][j], 2);
    solid(x, -38, 7.4, 8, 0.175);
  }
  at(-18, -12, 0.17);
  for (let u of [-5, 5]) {
    box(u, 2.7, 0, 0.64, 5.4, 0.67, 0xe3963c);
    box(u, 5.35, 0, 1, 0.38, 1, trim);
    box(u, 0.35, 0, 1, 0.7, 1, 0xab4d30);
  }
  box(0, 4.43, 0, 10, 1.71, 0.48, iron);
  board(0, 4.43, 0.26, 9.87, 1.67, 9);
  box(0, 5.4, 0, 11.7, 0.23, 0.84, trim);
  at(0, 0);
  for (let i = 0; i < 4; i++) {
    stand(-10 - i * 6, -25 - i * 1.3, 0.2, 9);
    stand(-28 - i * 0.25, -14 - i * 4, -1.4, i % 2 ? 0 : 9);
  }
  stand(-6.9, -13, -0.94, 9);
  stand(8.6, -8.9, 1.29, 0);
  for (let [x, z, k] of [
    [-8, -30, 1.18],
    [-33, -12, 1.6],
    [14, 2, 1.35],
    [14, -36, 1.1],
    [-2, -64, 1.5],
    [-13, 8, 1.2],
    [-30, -27, 1.1],
    [26, -75, 1.5],
  ]) {
    at(0, 0);
    tree(x, z, k);
  }
  for (let j = 0; j < 5; j++) {
    let z = -9 - 20 * j,
      x = -z * 0.141;
    for (let s of [-1, 1]) {
      at(0, 0);
      pole(x + s * 7.65, z);
      if (j < 4) wire(x + s * 7.65, z, x + s * 7.65 + 2.82, z - 20);
    }
    if (j % 2 === 0) wire(x - 7.65, z, x + 7.65, z, true, 6.5);
  }
  at(-6.5, -7.4, -0.17);
  for (let dx of [-1.7, 1.7]) box(dx, 1.77, 0, 0.1, 3.5, 0.1, iron);
  box(0, 3.45, 0, 4.45, 1.34, 0.17, iron);
  board(0, 3.45, 0.1, 4.4, 1.31, 11);
  at(14.7, -20.5, -0.09);
  box(0, 11.2, 0, 7.33, 4, 0.36, iron);
  board(0, 11.2, 0.2, 7.23, 3.92, 30);
  for (let x of [-2, 2]) box(x, 7.5, 0, 0.16, 4.5, 0.2, iron);
  for (let j = 0; j < 8; j++) {
    at(-2.3 + j * 0.99, -4.4 + j * 0.14, 0.14);
    box(0, 0.059, 0, 0.55, 0.01, 3.2, 0xf6f0dc);
  }
  at(14, -8.65, 0.14);
  for (let j = 0; j < 4; j++) {
    board(-3 + j * 1.9, 1.9, 0.88, 1.76, 2.85, 100 + j);
  }
  box(0, 4.46, 0.7, 8.1, 1.64, 0.23, iron);
  board(0, 4.46, 0.84, 8, 1.6, 1);
  at(0, 0);
  tree(19, -7, 1.38);
  tree(22, 1, 1.36);
  at(0.05, 0, 0.14);
  for (let j = 0; j < 39; j++) {
    let z = -6 - j * 1.92;
    for (let side of [-1, 1]) {
      if (side < 0 && j < 15) continue;
      box(side * 6.42, 0.094, z, 0.24, 0.18, 1.92, j % 2 ? 0x39444b : 0xf1c44e);
      box(side * 7.46, 0.075, z, 1.87, 0.094, 1.894, 0xd4b393);
    }
  }
  for (let z of [-14, -21, -30, -43]) {
    for (let m = 0; m < 3; m++) {
      box(7.44, 0.38 + m * 0.24, z, 0.72, 0.22, 0.56, 0xa77446);
      for (let b of [-0.21, 0, 0.21]) box(7.065, 0.38 + m * 0.24, z + b, 0.055, 0.23, 0.092, 0xc89861);
    }
  }
  at(0, 0);
  for (let k = 0; k < 6; k++) {
    let x = 8.6 + rand() * 0.6,
      z = -7.95 + rand() * 0.22;
    post(x, 1.31, z - 0.48, 0.068, 0.19, trim);
  }
  scene.add(finish());
  for (let i = 2; i < spots.length; i++) {
    start();
    let { x, z, sign } = spots[i];
    at(x, z);
    if ([2, 3, 5, 6, 11].includes(i)) {
      let w = i === 3 ? 40 : i === 2 ? 35 : 23,
        hh = i === 6 ? 11 : 7;
      let color = i === 3 ? 0xc05138 : i === 6 ? 0xe79c47 : i === 5 ? 0xb66c4b : 0xe1b675;
      publicHall(x, z, w, hh, color, i);
      box(0, hh, -4.68, 14, 3, 0.5, iron);
      board(0, hh, -4.39, 13.95, 2.94, sign);

      if (i === 6)
        for (let k = 0; k < 6; k++)
          board(-8 + k * 3.2, 6.25, -4.25, 2.95, 4.77, [100, 108, 101, 114, 108, 103][k]);
      if (i === 2) {
        for (let u of [-1, 1]) {
          box(u * 11, 4.46, -2.25, 12, 1.32, 0.23, 0x296388);
          board(u * 11, 4.46, -2.1, 10.7, 1.23, u > 0 ? 19 : 20);
          for (let j = 0; j < 7; j++)
            box(u * (5.55 + j * 1.78), 3.62, -0.7, 1.8, 0.25, 3.6, j % 2 ? 0x2b8996 : trim);
        }
        for (let j of [-1, 1]) {
          board(9 * j, 2.71, -2.75, 3.4, 0.72, 20 + j);
          box(9 * j, 1, -1, 4, 0.24, 0.84, 0x9c6742);
          for (let u of [-1.7, 1.7]) box(9 * j + u, 0.5, -1, 0.14, 1, 0.48, iron);
        }
      }
      if (i === 3) {
        for (let u of [-13, 13]) {
          box(u, 6.45, -8.3, 5.3, 6.65, 6.44, 0xac402b);
          box(u, 9.83, -8.3, 5.8, 0.46, 7, trim);
          ball(u, 10.13, -8.3, 2.8, 2.92, 2.8, 0xeab771);
          post(u, 12.65, -8.3, 0.09, 1.8, iron);
          for (let v of [-1, 0, 1]) box(u + v * 1.42, 6.76, -4.98, 0.9, 3.7, 0.22, glass);
        }
        box(0, 7, -9, 8, 6, 8, trim);
        box(0, 10.1, -9, 8.5, 0.5, 8.5, color);
        ball(0, 11, -9, 3.4, 2.4, 3.4, 0xebe1cd);
      }
      if (i === 5) for (let a of [0, 1]) post(a * 12 - 6, 11, -17, 1.15, 22, 0xa3492d);
    } else {
      let dx = [9, 10, 14, 15, 16, 17].includes(i) ? -7 : 0;
      box(dx, 3.55, -4, 6.66, 1.75, 0.23, iron);
      board(dx, 3.55, -3.86, 6.6, 1.71, sign);
      for (let u of [-2.55, 2.55]) box(dx + u, 1.55, -4, 0.16, 3.1, 0.16, iron);
    }
    if (i === 16) {
      at(841, -1726, -0.142);
      for (let s of [-1, 1])
        for (let j = -13; j <= 13; j++) {
          box(s * 6.2, 0.32, 3 * j, 0.42, 0.64, 3, j % 2 ? iron : 0xffc34a);
          box(s * 6.2, 1.16, 3 * j, 0.17, 0.17, 3.04, trim);
          box(s * 6.2, 0.81, 3 * j, 0.11, 0.7, 0.12, iron);
        }
    }
    if (i === 4 || i === 9 || i === 10) stand(x + 3, z - 1, 0, 0);
    if (i === 13) for (let k = 0; k < 8; k++) stand(x + k * 4 - 15, z - 7, 0, 9);
    if (i === 7 || i === 12) {
      at(x, z);
      box(0, 0.02, 0, 3, 0.08, 22, 0xd1b582);
      for (let u of [-0.15, 0, 0.15]) box(u, 0.42, -10, 0.05, 0.84, 0.05, trim);
      box(0, 0.86, -10, 0.44, 0.04, 0.045, trim);
    }
    at(0, 0);
    if (i !== 8) tree(x + 11, z + 3, 1.1);
    tree(x - 12, z - 4, 1.25);
    scene.add(finish());
  }
}
const fixed = [],
  live = new Map();
let solids = fixed;
function solid(x, z, w, d, a) {
  solids.push({ x, z, w: w / 2, d: d / 2, c: cos(a), s: sin(a) });
}
function blocked(x, z, r) {
  if (x < -5185 || x > 5305 || z < -5275 || z > 4115) return true;
  function hit(b) {
    let u = x - b.x,
      v = z - b.z;
    return abs(u * b.c + v * b.s) < b.w + r && abs(v * b.c - u * b.s) < b.d + r;
  }
  if (fixed.some(hit)) return true;
  for (let dx = -64; dx <= 64; dx += 64)
    for (let dz = -64; dz <= 64; dz += 64) {
      let a = live.get(cellKey(x + dx, z + dz));
      if (a && a.walls.some(hit)) return true;
    }
  return false;
}
let base;
function ground() {
  start();
  box(0, -0.54, 0, 650, 1, 650, 0xbab37c);
  base = paveMesh();
  base.castShadow = false;
  scene.add(base);
  start();
  for (let [name, g] of data.areas) {
    let pts = g.map(([x, z]) => new T.Vector2(x, z)),
      isWater = name === 'pond' || name === 'Brahmbaba Talab';
    for (let ids of T.ShapeUtils.triangulateShape(pts, []))
      tri(
        ...ids.map((i) => [pts[i].x, -0.009, pts[i].y]),
        isWater ? 0x409fab : name.includes('Ground') || name.includes('Stadium') ? 0x8db85c : 0xd8c298,
      );
  }
  function stripe(x, z, a, l, w, y, color) {
    let c = cos(a),
      s = sin(a),
      v = (u, t) => [x + c * u - s * t, y, z + s * u + c * t],
      m = -w / 2,
      n = w / 2,
      A = v(0, m),
      B = v(0, n),
      C = v(l, n),
      D = v(l, m);
    tri(A, B, C, color);
    tri(A, C, D, color);
  }
  for (let g of data.water) segments(g, (x, z, a, l) => stripe(x, z, a, l + 3, 29, -0.004, 0x529cb1));
  for (let g of data.rails)
    segments(g, (x, z, a, l, c, s) => {
      stripe(x, z, a, l, 3, 0, 0x746158);
      for (let v of [-0.8, 0.8]) stripe(x - v * s, z + v * c, a, l, 0.18, 0.014, iron);
    });
  let land = paveMesh();
  land.castShadow = false;
  scene.add(land);
  const chunks = new Map();
  for (let l of roads) {
    let id = floor(l.x / 300) * 100 + floor(l.z / 300);
    if (!chunks.has(id)) chunks.set(id, []);
    chunks.get(id).push(l);
  }
  for (let chunk of chunks.values()) {
    start();
    for (let { x, z, w, a, c, s, len } of chunk) {
      stripe(x - c * w * 0.45, z - s * w * 0.45, a, len + w * 0.9, w + 2.6, 0.022, 0xcaba9d);
      let y = 0.028 + w * 0.001;
      stripe(
        x - c * w * 0.38,
        z - s * w * 0.38,
        a,
        len + w * 0.76,
        w,
        y,
        w >= 6 ? 0x737679 : w >= 4 ? 0x958d84 : 0xb39677,
      );
      if (w >= 8 && len > 8) {
        for (let u = 1; u < len - 3; u += 8) stripe(x + u * c, z + u * s, a, 3.3, 0.132, 0.05, 0xffe8a2);
        for (let v of [-1, 1]) {
          let b = v * (w * 0.5 - 0.34);
          if (len > 9) stripe(x - b * s + 3 * c, z + b * c + 3 * s, a, len - 6, 0.098, 0.05, 0xfff5e0);
        }
      }
    }
    const mesh = paveMesh();
    scene.add(mesh);
  }
}
function decorate() {
  seed = 235;
  for (let l of roads) {
    let { x, z, a, c, s, len, w } = l;
    if (w < 6) continue;
    for (let side of [1, -1])
      for (let j = 5; j < len; j += 10) {
        let r = w / 2 + 7.5,
          X = x + c * j - s * side * r,
          Z = z + s * j + c * side * r;
        if (
          (abs(X) < 36 && abs(Z) < 101) ||
          (abs(Z - X * 0.15) < 30 && X < 0 && X > -120) ||
          spots.some((p) => hypot(X - p.x, Z - p.z) < 23)
        )
          continue;
        if (nearRoad(X, Z)[0] < 5.4) continue;
        let crowded = tile(X, Z).blocks.length > 4;
        let type = crowded && rand() < 0.83 ? 1 : rand() < 0.7 ? 2 : 0;
        if (type) tile(X, Z).items.push([X, Z, a + (side > 0 ? PI : 0), type]);
      }
  }
}
function makeCell(t, high) {
  start();
  seed = t.k * 1013;
  let wallsOut = (solids = []);
  const { blocks, items, x, z } = t;
  for (let [x, z, a, type] of items) {
    if (type === 1) {
      at(x, z, a);
      shop(9.85, 9.9, pick([1, 2, 2, 3, 3, 4]), pick([0, 1, 2, 3, 4, 5, 6, 7, 28, 29]), high ? 2 : 0);
      solid(x, z, 9.85, 9.9, a);
      if (high && rand() < 0.38) {
        pole(3.7, 6.5);
        let id = abs(round(x + z)) % 16;
        board(3.7, 3.3, 6.66, 1.39, 2, 100 + id, 0.3);
        board(3.7, 3.3, 6.32, 1.39, 2, 100 + ((id + 3) % 16), PI + 0.3);
      }
    } else {
      at(0, 0);
      tree(x, z, 0.86 + rand() * 0.45);
    }
  }
  for (let [u, v, w, d, a] of blocks) {
    if (
      (abs(u) < 25 && abs(v) < 103) ||
      (abs(v - u * 0.15) < 26 && u < 0 && u > -116) ||
      spots.some((p) => hypot(p.x - u, p.z - v) < min(49, 20 + max(w, d) / 2))
    )
      continue;
    let [r, l] = nearRoad(u, v);
    if (r < 2.8 || (l && l.w >= 6 && r < 13)) continue;
    w = min(w, 32);
    d = min(d, 32);
    let scale = min(1, (r - 0.48) / (hypot(w, d) * 0.5));
    if (scale < 0.43) continue;
    w *= scale;
    d *= scale;
    if (l && cos(a) * (l.z - v) - sin(a) * (l.x - u) < 0) a += PI;
    at(u, v, a);
    let k = 1 + floor(rand() * 3),
      id = rand() < 0.4 ? floor(rand() * 8) : -1,
      saveSeed = seed;
    shop(w, d, k, id, high && r < 20 ? 1 : 0);
    solid(u, v, w, d, a);
    seed = saveSeed;
  }
  if (!blocks.length && !items.length) {
    at(0, 0);
    for (let i = 0; i < 6; i++) {
      let u = x + rand() * 64,
        v = z + rand() * 64;
      if (nearRoad(u, v)[0] > 4 && !spots.some((p) => dist(p, { x: u, z: v }) < 16)) tree(u, v, 1.15);
    }
  }
  let g = finish();
  scene.add(g);
  live.set(t.k, { g, walls: wallsOut, high });
}
let lastCell = null;
function stream(p) {
  let k = cellKey(p.x, p.z);
  if (lastCell === k) return;
  lastCell = k;
  let wanted = new Set(),
    range = cfg.quality === 0 ? 2 : 3;
  for (let i = -range; i <= range; i++)
    for (let j = -range; j <= range; j++) {
      let t = tile(p.x + i * 64, p.z + j * 64);
      wanted.add(t.k);
      let high = abs(i) <= 1 && abs(j) <= 1,
        old = live.get(t.k);
      if (old && old.high === high) continue;
      if (old) drop(old.g);
      makeCell(t, high);
    }
  for (let [key, o] of live)
    if (!wanted.has(key)) {
      drop(o.g);
      live.delete(key);
    }
}

function publicHall(x, z, w, h, color, i) {
  // A walkable ground floor. The arcade stays open on the south side.
  box(0, (h + 3.62) / 2, -10, w, h - 3.62, 10, color);
  box(0, h, -10, w + 0.6, 0.46, 10.8, trim);
  box(0, 3.56, -8.5, w + 0.4, 0.28, 13, trim);
  box(0, 0.03, -8.5, w, 0.07, 13, 0xe1cba3);
  for (let j = 0; j < 5; j++) box(0, 0.07, -4 - j * 2.1, w, 0.018, 0.035, 0x98785e);
  function wall(u, v, l, d, ht = 3.6, c = color) {
    box(u, ht / 2, v, l, ht, d, c);
    solid(x + u, z + v, l, d, 0);
  }
  wall(0, -14.8, w, 0.3);
  for (let s of [-1, 1]) {
    wall(s * (w / 2 - 0.15), -10, 0.3, 10);
    wall(s * (w / 4 + 1.15), -5, w / 2 - 2.3, 0.3);
    wall(s * 2.24, -5, 0.38, 0.47, 3.6, trim);
    for (let j = 4; j < w / 2 - 1; j += 3.35) {
      box(j * s, 1.93, -4.81, 2.38, 2, 0.18, trim);
      box(j * s, 1.93, -4.67, 2.14, 1.8, 0.16, glass);
      box(j * s, 1.93, -4.55, 0.08, 1.84, 0.08, trim);
      box(j * s, 5.32, -4.87, 2.13, 2.3, 0.27, glass);
      box(j * s, 5.32, -4.71, 0.1, 2.36, 0.11, trim);
      box(j * s, 6.5, -4.6, 2.45, 0.145, 0.95, trim);
      box((j + 1.52) * s, 1.81, -2.26, 0.32, 3.62, 0.32, trim);
      box(j * s, 3.39, -9, 1.8, 0.08, 0.35, 0xfffbe1);
    }
  }
  board(0, 2.31, -14.58, 6.25, 1.59, spots[i].sign);
  for (let j = 0; j < 3; j++) {
    box(0, 3.31, -7 - j * 3, 2.2, 0.16, 0.3, 0xffffe4);
    box(0, 3.06, -7 - j * 3, 0.1, 0.43, 0.1, iron);
    box(0, 2.86, -7 - j * 3, 1.6, 0.08, 0.12, wood, j * 2);
  }
  if (i === 3 || i === 2 || i === 6) {
    wall(0, -11.35, 8, 1, 1.09, 0xa25d38);
    box(0, 1.15, -11.35, 8.23, 0.2, 1.12, trim);
    for (let j = -1; j <= 1; j++) {
      box(j * 2.78, 1.34, -11.35, 0.77, 0.1, 0.48, iron);
      box(j * 2.78, 1.58, -11.22, 0.68, 0.43, 0.1, glass);
      ball(j * 2.78, 1.54, -12.48, 0.28, 0.34, 0.26, 0xbd754a);
      box(j * 2.78, 1, -12.48, 0.53, 0.78, 0.4, 0x457991);
      box(j * 2.78, 1.81, -12.48, 0.45, 0.19, 0.46, iron);
    }
    for (let s of [-1, 1]) {
      for (let k = 0; k < 3; k++)
        board(s * (5.6 + k * 2.2), 1.82, -14.57, 1.78, 2.96, 100 + ((k + 2 * i) % 16));
      wall(s * 7.1, -7.66, 4, 0.63, 0.56, 0x426354);
      box(s * 7.1, 0.84, -7.98, 4, 0.77, 0.13, 0x426354);
    }
  } else if (i === 5) {
    for (let j = 0; j < 21; j++) {
      let u = -9 + j * 0.9;
      let col = palette[j % 8];
      box(u, 1.6, -13.6, 0.84, 2.72, 0.31, col);
      for (let v of [0.41, 0.68, 2.85]) box(u, v, -13.41, 0.84, 0.12, 0.08, 0xffcd4a);
    }
    for (let s of [-1, 1]) {
      wall(s * 5.9, -9, 6, 0.9, 0.83, wood);
      for (let j = -2; j <= 2; j++)
        for (let m = 0; m < 4; m++)
          box(s * 5.9 + j, 1 + m * 0.2, -9, 0.86, 0.19, 0.84, palette[(j + 3 * m + 3) % 8]);
    }
  } else {
    box(0, 1.89, -14.39, 7, 2.31, 0.16, 0x1a4d3e);
    board(0, 2, -14.26, 4.43, 1.42, 15);
    for (let r of [-1, 1])
      for (let m = 0; m < 3; m++) {
        wall(r * 5, -11.7 + m * 2.49, 6, 0.88, 0.78, wood);
        box(r * 5, 0.39, -10.83 + m * 2.49, 6, 0.19, 0.51, wood);
      }
  }
}
function railYard() {
  start();
  at(-362, -676, 0.65);
  // Main approach northwest of the station entrance.
  for (let j = -3; j <= 3; j++) {
    let z = j * 16;
    box(8, 0.16, z, 7, 0.32, 16, 0xc3b7a5);
    box(4.72, 0.34, z, 0.32, 0.05, 16, 0xf5c234);
    box(8, 3, z, 0.26, 6, 0.26, iron);
    box(8, 5.81, z, 7.9, 0.24, 16, 0x3f788c);
    box(8, 5.56, z, 7.6, 0.24, 0.25, iron);
  }
  for (let j = -3; j <= 3; j++) {
    let z = j * 18;
    box(0, 1.86, z, 3.2, 3.1, 17.54, 0x30638c);
    box(0, 2.06, z, 3.26, 1.15, 17.6, 0x8dcede);
    box(0, 3.41, z, 3.4, 0.38, 17.8, 0xccccbd);
    for (let k = -5; k <= 5; k++) box(0, 2.13, z + k * 1.29, 3.28, 0.89, 0.87, 0x233a45);
    for (let s of [-1, 1]) {
      box(0, 1.84, z + s * 7.5, 3.29, 2.78, 1.04, 0x193745);
      board(1.67, 2.98, z, 3.86, 0.51, 19, -PI / 2);
      for (let k of [-0.57, 0.57]) wheel(s * 1.46, 0.45, z + k * 12, 0.46);
    }
  }
  scene.add(finish());
}
