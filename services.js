// Positions and source feature IDs from the same OSM extract as map.json.
// Signs are descriptive. No commercial logo or business contact is reproduced.
const services = [
  [655151033, 'HDFC Bank', -65, 594, 66],
  [655151036, 'Indian Oil', 428, 438, 64],
  [655151044, 'State Bank of India', -15, 247, 66],
  [655151047, 'Indian Oil · Railway Station Road', 8, -282, 64],
  [655151079, 'Indian Oil · Ballia Road', 1356, -3439, 64],
  [683063703, 'Indian Oil · South Mau', -567, 3710, 64],
  [706910072, 'Bharat Petroleum', 209, -1282, 64],
  [7018967078, 'Vandna Nursing Home', -36, 1163, 65],
  [7025215050, 'Agarwal Nursing Home', 119, 1168, 65],
  [7026103042, 'Rahul Nursing Home', 2, 1070, 65],
  [515311618, 'Ashish Nursing Home', -11, 309, 65],
  [7037431095, 'Swastik Eye and Dental Care', 145, -555, 65],
  [7173737317, 'District Women Hospital', 229, -1211, 65],
  [7200209418, 'Government Hospital · Bharahu Ka Pura', -2358, -2683, 65],
  [7513990047, 'Jyoti Eye Care Hospital', 4, 863, 65],
  [7513990120, 'Al-Razi Hospital', -2101, -2797, 65],
  [10895517256, 'Petrol Pump · Rampur', -1896, -2589, 64],
  [443795680, 'Soni Dhapa Girls Inter College', 226, -759, 67],
  [515193648, 'Amrit Public School', 437, 100, 67],
  [515319672, 'Little Flower Public School', 2533, -4082, 67],
  [515320070, 'St. Xavier’s Public School', 2740, -3849, 67],
  [515320161, 'Mau Modern Public School', 2557, -3797, 67],
].map(([id, name, x, z, sign]) => ({ id, name, x, z, sign }));
function serviceLots() {
  for (const s of services) {
    const road =
      tile(s.x, s.z).lines.reduce(
        (a, b) => (!a || edgeDist(s.x, s.z, b) < edgeDist(s.x, s.z, a) ? b : a),
        null,
      ) || roads.reduce((a, b) => (edgeDist(s.x, s.z, b) < edgeDist(s.x, s.z, a) ? b : a));
    const d = clamp((s.x - road.x) * road.c + (s.z - road.z) * road.s, 0, road.len);
    const dx = road.x + d * road.c - s.x,
      dz = road.z + d * road.s - s.z;
    const a = atan2(-dx, dz),
      fuel = s.sign === 64,
      school = s.sign === 67;
    const l = max(0, road.w * 0.5 + (fuel ? 11 : school ? 10 : 6) - hypot(dx, dz));
    let x = s.x + sin(a) * l,
      z = s.z - cos(a) * l;
    const point = (u, v) => ({ x: x + cos(a) * u - sin(a) * v, z: z + sin(a) * u + cos(a) * v });
    const wall = (u, v, w, b) => {
      const p = point(u, v);
      solid(p.x, p.z, w, b, a);
    };
    const entry = point(0, fuel ? 7 : 8);
    Object.assign(s, { bx: x, bz: z, r: school ? 14 : fuel ? 11 : 8 });
    let label = extraPlaces.find((o) => o.name === s.name);
    if (!label) {
      label = { name: s.name };
      extraPlaces.push(label);
    }
    Object.assign(label, entry, {
      a,
      sign: s.sign,
      info:
        signs[s.sign][1] + ' · ' + (s.id < 1e9 && s.sign === 67 ? 'Campus' : 'Street entrance') + ' in Mau',
    });
    if (lite) continue;
    start();
    at(x, z, a);
    const width = school ? 22 : fuel ? 13 : 11;
    if (fuel) {
      box(0, 0.036, 0, 19, 0.051, 18, 0x998e84);
      box(0, 5.29, 0, 15, 0.54, 9.6, 0xe47c2e);
      box(0, 4.96, 0, 15, 0.18, 9.6, 0x213871);
      box(0, 5.59, 0, 15, 0.09, 9.6, trim);
      board(0, 5.22, 4.823, 5.1, 0.74, 64);
      for (let u of [-5, 0, 5]) {
        box(u, 2.49, -0.74, 0.49, 5, 0.49, trim);
        wall(u, 0, 1.22, 3.03);
        box(u, 0.175, 0, 1.22, 0.23, 3.04, iron);
        box(u, 1, 0.32, 0.96, 1.55, 0.84, 0xe4dfcb);
        box(u, 0.55, 0.32, 1.01, 0.65, 0.86, 0x185182);
        box(u, 1.44, 0.77, 0.8, 0.45, 0.06, 0x182a37);
        for (let j = 0; j < 3; j++) box(u, 1.33 + j * 0.11, 0.806, 0.59, 0.05, 0.02, 0x9eeece);
        for (let k of [-1, 1]) {
          line(u + k * 0.47, 1.62, 0.18, u + k * 0.69, 0.55, 0.18, 0.057, black);
          line(u + k * 0.69, 0.55, 0.18, u + k * 0.48, 1.09, 0.1, 0.044, black);
        }
      }
      box(-6.5, 2.6, 6.53, 0.2, 5.2, 0.23, iron);
      board(-6.5, 4.68, 6.69, 3, 1.12, 64);
      box(0, 1.67, -7.7, 8, 3.25, 2.62, trim);
      wall(0, -7.7, 8, 2.62);
      board(0, 1.61, -6.37, 7.63, 2.76, 227);
    } else {
      const col = school ? 0xb57652 : s.sign === 65 ? 0xeaddc5 : 0xddd8cd;
      const h = school ? 10.9 : 7.63;
      box(0, h / 2, -1, width, h, 8, col);
      wall(0, -1, width, 8);
      for (let j = 0; j < (school ? 3 : 2); j++) {
        let n = school ? 5 : 3;
        for (let i = 0; i < n; i++) {
          let u = width * ((i + 0.5) / n - 0.5),
            v = 1.62 + 3.32 * j;
          board(u, v, 3.04, width / n - 0.39, 2.43, school ? 212 : 227);
          if (j === 0 && i === floor(n / 2)) box(0, 1.46, 3.08, 0.09, 2.81, 0.12, chrome);
        }
        box(0, 3.21 + 3.32 * j, 3.54, width + 0.34, 0.23, 1.36, trim);
      }
      box(0, h, -1, width + 0.43, 0.24, 8.55, trim);
      box(0, 3.63, 4.22, 8.3, 1.17, 0.2, iron);
      board(0, 3.64, 4.338, 8.2, 1.12, s.sign);
      for (let u of [-3.75, 3.75]) box(u, 1.61, 4, 0.21, 3.19, 0.21, trim);
      if (s.sign === 65)
        for (let b of [0, 1])
          box(width * 0.398, 5.13, 3.15, b ? 0.38 : 1.49, b ? 1.49 : 0.38, 0.11, 0xdf302c);
      if (school) for (let i of [-1, 1]) tree(i * 8, 6, 1.14);
    }
    scene.add(finish());
    const g = document.createElement('canvas');
    g.width = 512;
    g.height = 96;
    const ctx = g.getContext('2d');
    ctx.fillStyle = signs[s.sign][2];
    ctx.fillRect(0, 0, 512, 96);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff8e9';
    ctx.font = '800 46px DM';
    ctx.fillText(s.name.split(' · ')[0], 256, 64, 475);
    const tex = new T.CanvasTexture(g);
    tex.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(fuel ? 6.9 : width * 0.81, 1.32),
      new T.MeshBasicMaterial({ map: tex }),
    );
    const { x: px, z: pz } = point(0, fuel ? -6.32 : 3.24);
    m.rotation.y = -a;
    m.position.set(px, fuel ? 3.35 : school ? 10.54 : 7.54, pz);
    scene.add(m);
  }
}
function clearVerge(x, z) {
  for (let d = 1; d < 26; d += 1.5)
    for (let j = 0; j < 16; j++) {
      let u = x + cos((j * PI) / 8) * d,
        v = z + sin((j * PI) / 8) * d;
      if (nearRoad(u, v)[0] > 2.27 && !blocked(u, v, 1)) return { x: u, z: v };
    }
  return { x, z };
}
function curbDetails(x, z, w, a) {
  // Drain and raised pavement in front of a row of shops.
  const side = w / 2;
  box(0, 0.049, 6.61, w, 0.11, 0.92, 0xb49f85);
  for (let j = 0; j < 7; j++) {
    box(((j - 3) * w) / 7, 0.11, 7.11, w / 7 - 0.02, 0.15, 0.19, j % 2 ? 0xf2e4cc : 0x464f52);
  }
  for (let j = 0; j < 5; j++) box(-side + 0.22 + j * 0.12, 0.116, 6.9, 0.066, 0.028, 0.31, 0x383332);
  if (rand() > 0.67) {
    pole(-side + 0.47, 6.66);
    wire(-side + 0.47, 6.66, side + 0.47, 6.66);
    box(-side + 0.47, 5.32, 7.53, 0.069, 0.069, 1.96, iron);
    box(-side + 0.47, 5.22, 8.43, 0.34, 0.1, 0.76, 0xfff5cb);
  }
}
