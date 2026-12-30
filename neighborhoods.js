const stationAngle = -0.921,
  stationCos = cos(stationAngle),
  stationSin = sin(stationAngle);
function stationFrame(p) {
  const x = p.x - spots[3].x,
    z = p.z - spots[3].z;
  return { x: x * stationCos + z * stationSin, z: z * stationCos - x * stationSin };
}

function stationPos(u, v) {
  return { x: spots[3].x + u * stationCos - v * stationSin, z: spots[3].z + u * stationSin + v * stationCos };
}
function atStation(x, z, w, d) {
  let p = stationPos(x, z);
  solid(p.x, p.z, w, d, stationAngle);
}
function stationVisit() {
  const p = stationPos(0, 9.2);
  jump(p.x, p.z, stationAngle);
  tilt = 0.046;
}
function stationInside(p) {
  const q = stationFrame(p);
  return abs(q.x) < 9 && q.z < 1 && q.z > -22;
}
function stationBooking(p) {
  const q = stationFrame(p);
  return abs(q.x) < 7 && q.z < 0.1 && q.z > -21;
}
function railYard() {
  const shell = 0xf5dfb1,
    red = 0x962f25,
    edge = 0xc79966,
    steel = 0x516474,
    blue = 0x286196;
  const p = spots[3];
  const begin = () => {
    start();
    at(p.x, p.z, stationAngle);
  };
  begin();
  // Station frontage follows the NE / SW track axis. The central booking hall
  // is clear through to the covered walkway and platform on the other side.
  box(0, 0.015, 9, 132, 0.081, 46, 0xa9a399);
  for (let j = -10; j <= 10; j++) {
    box(j * 6, 0.069, 5, 5.96, 0.022, 11.8, j % 2 ? 0xb6aca0 : 0xbdb2a6);
    box(j * 6, 0.074, 11, 5.96, 0.028, 0.15, trim);
  }
  for (let z of [18, 26]) box(0, 0.06, z, 125, 0.018, 0.095, 0xf9eed5);
  box(0, 0.055, -11, 62, 0.075, 25, 0xe0d1bb);
  box(0, 6.27, -11, 59, 4.38, 14, shell);
  box(0, 8.53, -11, 59.4, 0.22, 14.42, red);
  box(0, 4.02, -11, 59.5, 0.32, 14.4, red);
  for (let u of [-1, 1]) {
    box(u * 18, 2, -11, 23, 4, 14, shell);
    atStation(u * 18, -11, 23, 14);
    box(u * 18, 0.35, -3.94, 23, 0.52, 0.15, red);
    for (let j of [11, 14.1, 17.2, 20.3, 26.6]) {
      const x = u * j;
      for (let h of [2.03, 6.07]) {
        board(x, h, -3.97, 2.24, 2.74, 226);
        box(x, h - 1.27, -3.79, 2.18, 0.14, 0.42, edge);
        box(x, h + 1.22, -3.73, 2.29, 0.14, 0.59, red);
      }
    }
    for (let [j, base, r, hh] of [
      [7.76, 9.9, 2.06, 2.93],
      [23.67, 8.34, 1.72, 2.3],
      [29.7, 7.4, 1.48, 2.1],
    ]) {
      const x = u * j,
        z = -4.41;
      box(x, base / 2, z, 2 * r, base, r * 1.88, shell);
      atStation(x, z, r * 2, r * 1.88);
      for (let h of [0.45, 4.19, base]) box(x, h, z, 2 * r + 0.22, 0.16, r * 1.88 + 0.24, red);
      for (let s of [-1, 1]) {
        box(x + s * (r - 0.17), base * 0.51, z + r * 0.95, 0.095, base - 0.1, 0.082, red);
        box(x + s * (r - 0.036), base * 0.51, z + r * 0.96, 0.2, base - 0.1, 0.124, edge);
      }
      for (let y of [2.07, (base + 4.15) / 2]) {
        box(x, y, z + r * 0.957, 1.26, 1.73, 0.18, trim);
        box(x, y, z + r * 0.99, 1.08, 1.56, 0.15, 0x292c30);
        for (let a of [-0.37, 0, 0.37]) box(x + a, y, z + r * 1.04, 0.042, 1.51, 0.068, 0x58504c);
      }
      // The photograph shows ribbed, almost square cupolas with a red finial.
      const cap = new T.LatheGeometry(
        [
          [r * 1.07, 0],
          [r * 0.987, hh * 0.41],
          [r * 0.77, hh * 0.76],
          [r * 0.49, hh * 0.91],
          [0.01, hh],
        ].map(([a, b]) => new T.Vector2(a, b)),
        8,
        PI / 8,
      ).toNonIndexed();
      shape(cap, x, base, z, 1, 1, 1, shell);
      for (let j = 0; j < 8; j++) {
        let a = (j * PI) / 4 + PI / 8,
          c = cos(a),
          s = sin(a);
        line(
          x + r * 1.07 * c,
          base,
          z + r * 1.07 * s,
          x + 0.997 * r * c,
          base + 0.41 * hh,
          z + 0.997 * r * s,
          0.049,
          red,
        );
        line(
          x + 0.997 * r * c,
          base + 0.41 * hh,
          z + 0.997 * r * s,
          x + 0.77 * r * c,
          base + 0.76 * hh,
          z + 0.77 * r * s,
          0.045,
          red,
        );
        line(x + 0.77 * r * c, base + 0.76 * hh, z + 0.77 * r * s, x, base + hh, z, 0.038, red);
      }
      post(x, base + hh + 0.16, z, 0.069, 0.58, red);
      ball(x, base + hh, z, 0.17, 0.18, 0.17, red);
    }
    // Ticket counters are recessed behind the main entrance.
    box(4.66 * u, 0.65, -10, 3.61, 1.21, 1.02, red);
    atStation(4.66 * u, -10, 3.61, 1.02);
    box(4.66 * u, 1.28, -10, 3.71, 0.13, 1.22, 0x767477);
    box(4.66 * u, 2, -11.8, 3.7, 3.99, 0.18, 0x445361);
    atStation(4.66 * u, -11.8, 3.7, 0.18);
    for (let k = -7; k <= 7; k++)
      if (abs(k) > 1) box(4.66 * u + k * 0.216, 2.12, -9.85, 0.038, 1.7, 0.04, steel);
    board(4.66 * u, 3.11, -9.71, 3.62, 0.95, u === 1 ? 59 : 57);
    box(4.66 * u, 3.11, -9.8, 3.71, 1.04, 0.14, steel);
    board(4.1 * u, 8.97, -3.87, 2.83, 0.75, u === 1 ? 60 : 61);
    box(4.1 * u, 8.97, -4.03, 2.99, 0.85, 0.26, 0x223950);
    board(4.15 * u, 6.21, -3.965, 1.87, 2.31, 226);
    box(4.15 * u, 7.34, -3.79, 1.76, 0.14, 0.52, red);
    box(u * 5.4, 2.18, 1.12, 0.18, 4.36, 0.18, steel);
    for (let i = 0; i < 14; i++) box(u * (6.07 + i * 0.73), 0.24, 0.88, 0.73, 0.38, 0.42, i % 2 ? red : trim);
  }
  box(0, 4.29, -1, 11.67, 0.36, 6.42, red);
  box(0, 4.12, -1, 11.61, 0.12, 6.39, trim);
  for (let k = -4; k <= 4; k++) box(k * 1.23, 4, -1, 0.052, 0.16, 5.93, steel);
  box(0, 6.92, -3.82, 5.32, 2.09, 0.29, shell);
  board(0, 6.95, -3.63, 5.1, 1.79, 60);
  const disc = new T.CylinderGeometry(1, 1, 1, 32).rotateX(PI / 2).toNonIndexed();
  shape(disc, 0, 8.99, -3.76, 0.87, 0.87, 0.11, red);
  shape(disc, 0, 8.99, -3.68, 0.609, 0.609, 0.11, trim);
  for (let i = 0; i < 16; i++) {
    let q = (i * PI) / 8;
    line(0, 8.99, -3.58, 0.55 * cos(q), 8.99 + 0.55 * sin(q), -3.58, 0.045, blue);
  }
  shape(disc, 0, 8.99, -3.55, 0.22, 0.22, 0.11, red);
  for (let j = 0; j < 7; j++) {
    box(0, 0.095, -3 * j, 12, 0.014, 0.043, 0xa38669);
    box(0, 3.8, -j * 2.48, 1.8, 0.077, 0.22, 0xfffae2);
  }
  box(0, 3.14, -14.6, 4.01, 1.06, 0.12, steel);
  board(0, 3.14, -14.508, 3.94, 1, 58);
  // Low painted garden kerbs and accessibility rails on the forecourt.
  for (let s of [-1, 1]) {
    for (let j = 0; j < 19; j++) {
      const x = s * (6.6 + j * 0.67);
      box(x, 0.22, 2.56, 0.67, 0.32, 0.27, j % 2 ? 0xe2e1d1 : red);
      ball(x, 0.42, 1.78, 0.63, 0.39 + rand() * 0.44, 0.61, pick(leaf));
      if (j % 2 === 0) box(x, 0.72, 2.52, 0.05, 1.04, 0.05, steel);
    }
    for (let h of [0.62, 1.16]) box(s * 12.61, h, 2.52, 12.14, 0.048, 0.055, steel);
    for (let j = 0; j < 6; j++) post(s * 5.51, 0.56, 1.6 + j * 0.74, 0.038, 1.01, steel);
    box(s * 5.51, 1.06, 3.45, 0.065, 0.068, 3.83, steel);
    const u = 4.65 * s;
    ball(u, 1.72, -10.71, 0.134, 0.164, 0.149, 0xb57b52);
    post(u, 1.84, -10.71, 0.15, 0.126, 0x242127);
    box(u, 1.36, -10.71, 0.42, 0.43, 0.26, 0x6f99b8);
  }
  for (let x of [-24, 24]) {
    box(x, 2.3, 13, 0.09, 4.6, 0.09, steel);
    board(x, 4.3, 13.07, 3.41, 1.2, 63);
    box(x, 4.3, 13, 3.5, 1.26, 0.1, steel);
  }
  scene.add(finish());
  begin();
  // Platforms, station signage, overbridge, tracks and electrical equipment.
  for (let [z, w] of [
    [-34, 11],
    [-49, 6.5],
    [-65, 8.3],
  ]) {
    box(0, 0.028, z, 200, 0.114, w, 0xb7ad98);
    for (let s of [-1, 1]) box(0, 0.1, z + s * (w / 2 - 0.36), 199, 0.036, 0.28, 0xfbc939);
    for (let j = -8; j <= 8; j++) {
      const x = j * 9;
      box(x, 2.45, z, 0.21, 4.9, 0.27, steel);
      box(x, 4.897, z, 9.03, 0.175, w + 0.41, blue);
      box(x, 4.49, z, 0.14, 0.23, w, steel);
      for (let s of [-1, 1]) {
        line(x, 3.16, z, x, 4.46, z + s * w * 0.39, 0.14, steel);
        box(x, 4.66, z + s * w * 0.51, 9.07, 0.36, 0.1, 0x5485ab);
      }
      box(x, 4.31, z - 2, 0.17, 0.096, 1.36, trim);
      if (j % 3 === 1) {
        box(x + 1, 0.49, z, 2.68, 0.18, 0.62, 0xa95935);
        box(x + 1, 0.74, z - 0.25, 2.68, 0.52, 0.13, 0xb66337);
        for (let s of [-1, 1]) box(x + 1 + s, 0.22, z, 0.1, 0.44, 0.47, steel);
      }
    }
  }
  for (let x of [-78, -21, 14, 65]) {
    for (let s of [-1, 1]) box(x + s * 2.41, 1.87, -36, 0.116, 3.74, 0.137, black);
    box(x, 2.69, -36, 5.3, 2.01, 0.24, black);
    for (let s of [-1, 1]) board(x, 2.69, -36 + s * 0.135, 5.2, 1.89, 8, s < 0 ? PI : 0);
  }
  for (let j = -4; j <= 4; j++) {
    let x = j * 22;
    for (let z of [-42, -45, -53, -57, -60, -72]) {
      box(x, 0.031, z, 22, 0.035, 3.1, 0x6a5950);
      for (let s of [-1, 1]) box(x, 0.092, z + s * 0.82, 22, 0.114, 0.11, steel);
      box(x, 5.77, z, 22, 0.046, 0.044, iron);
    }
    for (let z of [-39, -72]) {
      box(x, 3.45, z, 0.187, 6.9, 0.22, iron);
      line(x, 5.52, z, x + 1, 6.88, z - 2, 0.072, steel);
    }
    box(x, 6.8, -55.5, 0.16, 0.21, 33, steel);
  }
  box(35, 7.4, -48, 4.13, 0.48, 54, steel);
  box(35, 10.21, -48, 4.64, 0.21, 54, blue);
  for (let s of [-1, 1])
    for (let j = 0; j < 18; j++) {
      const z = -73 + j * 3,
        x = 35 + s * 2;
      box(x, 8.8, z, 0.144, 2.8, 0.14, steel);
      line(x, 7.6, z, x, 10.1, z + 3, 0.12, steel);
      box(x, 8.3, z, 0.1, 0.15, 3, chrome);
      if (j % 6 === 1) box(x, 3.8, z, 0.52, 7.6, 0.52, steel);
    }
  for (let j = 0; j < 30; j++) {
    box(16 + j * 0.56, j * 0.245 + 0.137, -29, 0.58, 0.27, 2.4, 0xa39987);
    box(16 + j * 0.56, j * 0.245 + 3.1, -29, 0.64, 0.16, 2.68, blue);
  }
  for (let side of [-1, 1]) line(16, 1.21, -29 + 1.18 * side, 32.85, 8.54, -29 + 1.18 * side, 0.078, steel);
  atStation(24.3, -29, 16.7, 2.4);
  scene.add(finish());
  begin();
  for (let j = -4; j <= 4; j++) {
    let x = j * 20.8,
      z = -42;
    const color = j % 3 ? 0x2f5882 : 0x2b699e;
    box(x, 0.72, z, 19.4, 0.61, 2.73, 0x232934);
    box(x, 2.24, z, 20.37, 2.86, 3.25, color);
    box(x, 2.4, z, 20.43, 1.23, 3.28, 0x9fc9de);
    box(x, 3.76, z, 20.5, 0.31, 3.26, 0xa5b1b7);
    box(x, 3.95, z, 20.29, 0.19, 2.76, 0xc6c6be);
    for (let k = -6; k <= 6; k++) {
      box(x + k * 1.25, 2.43, z, 1.056, 0.851, 3.33, 0x172f44);
      for (let a = 0; a < 3; a++) box(x + k * 1.25, 2.19 + a * 0.207, z, 1.056, 0.025, 3.34, 0x708390);
    }
    board(x, 3.32, z + 1.656, 4, 0.48, 19);
    for (let s of [-1, 1]) {
      box(x + s * 9.13, 2.25, z, 1.21, 2.71, 3.3, 0x162e43);
      for (let k of [-0.66, 0.66]) {
        shape(disc, x + s * 6.45 + k, 0.52, z, 0.44, 0.44, 2.99, black);
        box(x + 9.13 * s + k, 2.02, z + 1.68, 0.049, 1.96, 0.059, chrome);
      }
    }
  }
  atStation(0, -42, 187, 3.1);
  scene.add(finish());
}

function landmarkFeatures(i, x, z) {
  at(x, z);
  if (i === 5) {
    for (let s of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const u = s * 18,
          v = -7 - k * 8.5;
        box(u, 3, v, 11.6, 6, 8.4, 0xb67755);
        solid(x + u, z + v, 11.6, 8.4, 0);
        for (let j = 0; j < 2; j++) {
          board(u, 1.67 + j * 2.96, v + 4.22, 11.56, 2.94, j ? 210 : 228);
        }
        for (let k = 0; k < 3; k++) {
          let r = u - 4 + 4 * k;
          line(r - 2, 6, v + 4.28, r + 2, 7.72, v + 4.28, 0.18, iron);
          box(r + 1.92, 6.8, v, 0.14, 1.68, 8.42, glass);
          tri(
            [x + r - 2, 6, z + v + 4.23],
            [x + r + 2, 7.69, z + v + 4.23],
            [x + r + 2, 6, z + v + 4.23],
            0x9b6749,
          );
        }
      }
      for (let j = 0; j < 3; j++) post(6 * s, 18 + j * 1.38, -17, 1.19, 0.44, trim);
    }
  }
  if (i === 11) {
    for (let k of [0, 1, 2]) {
      box(24, 1.65 + 3.3 * k, -14, 25, 3.24, 11, 0xe4c08a);
      for (let m = 0; m < 5; m++) board(14 + 5 * m, 1.66 + 3.3 * k, -8.44, 4.9, 3.1, 213);
      box(24, 3.21 + 3.3 * k, -8.13, 25, 0.14, 1.12, trim);
    }
    solid(x + 24, z - 14, 25, 11, 0);
    for (let a of [-6, 6]) {
      post(a, 2.55, 3, 0.21, 5, 0x963c2f);
      post(a, 2.55, 3, 0.13, 5.6, trim);
    }
    box(0, 5.07, 3, 12.82, 1.24, 0.21, 0x963c2f);
    board(0, 5.07, 3.12, 12.4, 1.14, 15);
  }
  if (i === 6) {
    box(0, 10.62, -4.1, 21, 2.42, 0.28, 0x45223b);
    board(0, 10.61, -3.92, 14.25, 2.12, 16);
    for (let j = -15; j <= 15; j++)
      for (let y of [3.65, 9.18]) box(j * 0.71, y, -3.81, 0.18, 0.18, 0.11, j % 2 ? trim : 0xffc845);
    for (let s of [-1, 1]) {
      box(s * 10, 5.5, -3.96, 1.06, 11, 0.67, 0x92355a);
      for (let dx of [-0.26, 0.26]) box(s * 10 + dx, 5.5, -3.6, 0.097, 10.98, 0.08, 0xffca65);
      for (let j = 0; j < 5; j++) {
        post(s * (1.8 + j * 0.31), 0.55, 1 + j * 1.42, 0.058, 1, 0xc4aa73);
        if (j)
          line(
            s * (1.8 + j * 0.31),
            0.96,
            1 + j * 1.42,
            s * (1.49 + j * 0.31),
            0.96,
            -0.42 + j * 1.42,
            0.061,
            0x991f32,
          );
      }
    }
  }
  if (i === 7 || i === 12) {
    let r = i === 12 ? 44 : 22;
    for (let j of [-1, 1]) {
      for (let a of [-1, 1]) {
        const u = r * j,
          v = r * 0.73 * a;
        post(u, 8, v, 0.19, 16, steelColour);
        box(u, 16, v, 5, 1.74, 0.28, iron);
        for (let l = -3; l <= 3; l++)
          for (let q of [-0.36, 0.36]) box(u + 0.67 * l, 16 + q, v + 0.18, 0.52, 0.53, 0.21, trim);
      }
      if (i === 12) {
        for (let m = 0; m < 8; m++) {
          const u = (r - 9 + m) * j;
          box(u, 0.25 + m * 0.3, 0, 1.02, 0.5 + m * 0.6, 47, m % 2 ? 0x536a83 : 0x63859c);
          for (let q = -14; q <= 14; q++)
            box(u, 0.65 + m * 0.61, 1.5 * q, 0.67, 0.2, 1.11, q % 2 ? 0xc46f46 : 0xffc852);
        }
        box(j * (r - 5), 7.2, 0, 11, 0.29, 49, 0x587392);
        for (let q of [-21, -13, -5, 5, 13, 21]) box(j * (r - 4), 3.59, q, 0.25, 7, 0.25, iron);
        solid(x + j * (r - 5.5), z, 8, 47, 0);
      }
    }
    box(0, 1.6, -r * 0.85, 9.18, 3.16, 0.21, 0x273a37);
    board(0, 1.6, -r * 0.85 + 0.123, 8.9, 2.97, i === 7 ? 26 : 17);
  }
  if (i === 8) {
    // The mapped pond is immediately south of the arrival point.
    for (let j = 0; j < 4; j++) box(0, 0.08 + j * 0.06, 10 - j * 0.74, 37, 0.11 + j * 0.11, 0.76, 0xb88a61);
    for (let side of [-1, 1]) {
      for (let j = 0; j < 9; j++) {
        box(18 * side, 0.54, 10 + 4 * j, 0.141, 1, 0.15, iron);
        box(18 * side, 1.06, 10 + 4 * j, 0.112, 0.087, 4.1, iron);
        if (j % 2 === 0) tree(21 * side, 10 + 4 * j, 0.92);
      }
    }
  }
  if (i === 13) {
    for (let s of [-1, 1])
      for (let k = 0; k < 3; k++) {
        let px = x + 21 * s,
          pz = z + 12 - k * 11;
        at(px, pz, (s * PI) / 2);
        shop(10.36, 8, 1, 45, 2);
        solid(px, pz, 10.36, 8, (s * PI) / 2);
      }
    at(x, z);
    box(0, 5.61, -8, 37, 0.23, 7.3, 0x497061);
    for (let u = -18; u <= 18; u += 6) box(u, 2.78, -11, 0.19, 5.55, 0.2, iron);
  }
}
const steelColour = 0x485261;
