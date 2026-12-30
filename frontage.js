// Store signs index into a separate list of stock textures. Location chooses
// the mix of businesses, without attributing a fictional shop to a real owner.
const stock = new Map([
  [0, 200],
  [1, 201],
  [2, 202],
  [3, 203],
  [4, 216],
  [5, 205],
  [6, 206],
  [7, 207],
  [28, 204],
  [29, 204],
  [40, 202],
  [41, 218],
  [42, 216],
  [43, 217],
  [44, 219],
  [45, 220],
  [46, 221],
  [47, 222],
  [48, 223],
  [49, 201],
  [50, 205],
  [51, 206],
  [52, 200],
  [53, 203],
  [54, 204],
  [55, 207],
]);
const oldTown = [1, 49, 42, 28, 45, 4, 54, 43, 48, 41, 3, 49, 5],
  highStreet = [49, 6, 41, 42, 5, 2, 46, 3, 4, 29, 43, 48, 47, 1, 50, 40];
function business(x, z) {
  if (x < -140 && z < -356 && z > -1020) return pick([52, 47, 46, 54, 28, 5, 49, 53, 52]);
  if (z < -1850 && x < 120) return pick(oldTown);
  if (x > 335 && z < -730 && z > -1400) return pick([45, 3, 7, 41, 43, 46, 47, 48, 44, 54]);
  if (hypot(x - 115, z + 600) < 175) return pick([51, 6, 50, 0, 46, 42, 40, 53]);
  if (z > 250 || x < -1300 || z < -2890) return pick([55, 44, 45, 47, 7, 29, 5, 0, 28, 2]);
  return pick(highStreet);
}
const limes = [0xb39572, 0xc39582, 0xab7058, 0x8cb6ac, 0xb2aba0, 0xe1d2b8, 0xd5aa79, 0xc7b9aa];
function facadeSheet(x, y, z, w, h, tag, a = 0, tint = 0xffffff) {
  shape(flat, x, y, z, w, h, 1, tint, a, tag);
}
function awning(x, w, z, accent, striped) {
  const n = striped ? 10 : 1;
  for (let j = 0; j < n; j++) {
    let u = x + w * ((j + 0.5) / n - 0.5),
      c = j % 2 ? 0xe3d4b3 : accent;
    box(u, 2.83, z + 0.51, w / n + 0.008, 0.09, 1.24, c);
    box(u, 2.72, z + 1.11, w / n + 0.008, 0.22, 0.046, c);
  }
  for (let s of [-1, 1]) line(x + s * (w * 0.47), 2.22, z, x + s * (w * 0.47), 2.8, z + 1.07, 0.038, iron);
}
function shopBay(u, w, f, id, detailed, accent) {
  let tag = stock.get(id) ?? 204,
    side = rand() < 0.5 ? 1 : -1;
  const openW = w - 0.24,
    floorY = 0.18;
  box(u, 1.46, f - 0.84, w, 2.92, 0.11, 0x463e36);
  facadeSheet(u, 1.5, f - 0.775, openW, 2.63, tag);
  for (let sign of [-1, 1]) {
    let x = u + sign * (w * 0.5 - 0.071);
    box(x, 1.52, f - 0.31, 0.15, 3.04, 1.1, 0xb8af9d);
    box(x, 1.36, f + 0.264, 0.098, 2.64, 0.061, iron);
  }
  box(u, 2.81, f - 0.18, w, 0.108, 1.12, 0x746456);
  box(u, 3.28, f + 0.18, w - 0.02, 0.99, 0.33, 0x393d40);
  board(u, 3.275, f + 0.36, w - 0.067, 0.95, id);
  if (!detailed) return;
  box(u, 2.68, f - 0.24, min(1.4, w * 0.5), 0.06, 0.09, 0xfff8d3);
  if (rand() < 0.71) awning(u, w - 0.06, f + 0.1, accent, rand() > 0.77);
  const end = u + side * w * 0.34;
  if ([201, 216, 223].includes(tag)) {
    // Draped embroidered fabrics on a hanging rail and a raised display.
    box(end, 1.16, f + 0.15, 0.94, 0.046, 0.7, wood);
    for (let j = 0; j < 3; j++) {
      let col = pick(palette),
        x = end + (j - 1) * 0.285;
      box(x, 1.64, f + 0.175, 0.278, 1.64, 0.11, col);
      for (let dy of [0.89, 0.96, 2.22]) box(x, dy, f + 0.24, 0.288, 0.04, 0.027, 0xecc879);
      box(x, 1.23, f + 0.39, 0.27, 0.09, 0.23, pick(palette));
    }
  } else if (tag === 207) {
    for (let j = 0; j < 3; j++) post(end, 0.25 + j * 0.21, f + 0.51, 0.39, 0.2, 0x232727);
    box(end, 0.87, f + 0.48, 0.37, 0.061, 0.51, 0x59423a);
  } else if ([220, 204, 206, 219].includes(tag)) {
    for (let k = 0; k < 2; k++) {
      let x = end + k * 0.65 * -side;
      box(x, 0.41, f + 0.37, 0.62, 0.5, 0.61, tag === 220 ? 0x41744f : wood);
      for (let h of [0.27, 0.44, 0.62]) box(x, h, f + 0.68, 0.62, 0.042, 0.035, 0xd0a46c);
      if (tag === 220)
        for (let j = 0; j < 5; j++)
          ball(
            x + ((j % 3) - 1) * 0.16,
            0.72,
            f + 0.14 + floor(j / 3) * 0.28,
            0.132,
            0.114,
            0.13,
            k ? 0xe6a421 : 0x9a3523,
          );
      else for (let j = 0; j < 3; j++) box(x, 0.72 + 0.12 * j, f + 0.33, 0.5, 0.105, 0.44, pick(palette));
    }
  } else {
    box(end, 0.62, f + 0.15, 0.96, 0.85, 0.58, tag === 218 ? 0x752130 : 0x554437);
    box(end, 1.08, f + 0.15, 1.04, 0.09, 0.66, 0xbab199);
    if ([200, 222].includes(tag)) {
      post(end, 1.36, f + 0.2, 0.18, 0.46, 0x989288);
      post(end, 1.61, f + 0.2, 0.205, 0.052, iron);
      for (let j = 0; j < 3; j++) post(end + (j - 1) * 0.17, 1.19, f + 0.42, 0.066, 0.15, 0xce7b4a);
    } else board(end, 0.64, f + 0.458, 0.88, 0.716, tag);
  }
  if (rand() < 0.45) {
    const sig = u - side * (w * 0.5 - 0.25);
    box(sig, 2.18, f + 0.52, 0.11, 0.85, 0.76, iron);
    for (let s of [-1, 1]) board(sig + 0.06 * s, 2.18, f + 0.52, 0.73, 0.812, 100 + (id % 16), (-s * PI) / 2);
  }
}
function shop(w, d, num, id, detail = 1) {
  const seedBefore = seed;
  const level = 3.11,
    f = d / 2,
    home = id < 0 || w < 3.3 || d < 2.2;
  const plinth = home ? 3.05 : 3.72,
    height = plinth + (num - 1) * level;
  const detailNear = detail === 2,
    c = pick(walls),
    style = pick([0, 1, 2, 3, 4, 5, 6, 7]),
    ac = pick(paint);
  const front = 208 + style,
    limestone = limes[style];
  const offset = home || !detail ? 0 : 0.97;
  box(0, height / 2, -offset / 2, w, height, d - offset, c);
  // The roofline, exposed brick party walls and windows stay visible at distance.
  for (let s of [-1, 1]) {
    const lateral = s * w * 0.5;
    if (d > 2) {
      const chunks = min(5, max(1, round(d / (style === 2 ? 3.7 : 5.8))));
      for (let v = 0; v < num; v++)
        for (let i = 0; i < chunks; i++)
          facadeSheet(
            lateral + s * 0.013,
            ((v + 0.5) * height) / num,
            -offset * 0.5 + (d - offset) * ((i + 0.5) / chunks - 0.5),
            (d - offset) / chunks,
            height / num,
            v > 0 && (i + style) % 3 === 1 ? front : style === 2 ? 228 : 229,
            (-s * PI) / 2,
            v > 0 && (i + style) % 3 === 1 ? 0xffffff : style === 2 ? 0xedddcf : c,
          );
    }
  }
  if (d > 3) facadeSheet(0, height / 2, -f - 0.02, w, height, style === 2 ? 228 : 229, PI, c);
  if (home) {
    facadeSheet(0, plinth * 0.5, f + 0.03, w, plinth, style === 2 ? 228 : 229, 0, c);
    const aw = min(w * 0.43, 2.04),
      which = style % 3 === 2 ? 224 : 225;
    if (w > 2.5) {
      facadeSheet(-w * 0.193, 1.4, f + 0.07, aw, 2.61, which);
      facadeSheet(w * 0.27, 1.68, f + 0.07, min(2.02, w * 0.34), 2.2, 226);
      if (detail) {
        box(-w * 0.19, 0.12, f + 0.27, aw + 0.3, 0.24, 0.61, 0x9c8e7d);
        box(-w * 0.19, 2.81, f + 0.27, aw + 0.32, 0.12, 0.69, limestone);
      }
    }
  } else if (detail) {
    const count = w > 7.1 ? 2 : 1;
    for (let i = 0; i < count; i++)
      shopBay(
        ((i + 0.5 - count / 2) * w) / count,
        w / count,
        f,
        i ? business(ox, oz) : id,
        detailNear,
        i ? pick(paint) : ac,
      );
    box(0, 0.106, f + 0.06, w, 0.215, 2.17, 0xbbae9d);
    box(0, 0.087, f + 1.19, w, 0.144, 0.33, 0x988c79);
  } else {
    facadeSheet(0, 1.47, f + 0.032, w, 2.91, stock.get(id) ?? 204);
    board(0, 3.24, f + 0.05, w, 0.95, id);
  }
  const bays = clamp(round(w / 5.15), 1, 4);
  for (let j = 1; j < num; j++) {
    let y = plinth + (j - 1) * level;
    for (let q = 0; q < bays; q++) {
      const x = w * ((q + 0.5) / bays - 0.5);
      facadeSheet(x, y + level * 0.5, f + 0.028, w / bays, level, front);
    }
    if (!detail) continue;
    box(0, y + 0.06, f + 0.17, w + 0.12, 0.15, 0.54, limestone);
    const balcony = w > 3 && detailNear && (j === 1 || rand() < 0.48);
    if (balcony) {
      box(0, y + 0.08, f + 0.605, w + 0.13, 0.18, 1.22, 0xd9c6ad);
      for (let dy of [0.36, 0.61, 1.08]) box(0, y + dy, f + 1.12, w, 0.052, 0.051, iron);
      for (let i = 0; i <= floor(w / 0.71); i++)
        box(-w * 0.5 + 0.055 + i * 0.71, y + 0.6, f + 1.12, 0.048, 0.96, 0.049, iron);
      if (rand() < 0.35)
        for (let j = 0; j < 3; j++)
          box(w * 0.31 - j * 0.716, y + 0.79, f + 1.17, 0.64, 0.65 + rand() * 0.29, 0.06, pick(paint));
      for (let s of [-1, 1]) box(s * (w * 0.5 - 0.065), y + 0.65, f + 0.61, 0.095, 0.97, 1.04, limestone);
    }
    if (detailNear && rand() < 0.4) {
      box(w * 0.32, y + 2.25, f + 0.3, 0.85, 0.56, 0.52, 0xc5c1b5);
      box(w * 0.32, y + 2.25, f + 0.57, 0.66, 0.415, 0.02, 0x424e51);
      for (let i = 0; i < 5; i++) box(w * 0.32, y + 2.076 + i * 0.087, f + 0.599, 0.706, 0.024, 0.019, trim);
    }
  }
  if (detail) {
    box(0, height + 0.063, 0, w + 0.18, 0.18, d + 0.24, limestone);
    box(0, height + 0.31, f - 0.034, w, 0.49, 0.26, c);
    if (detailNear) {
      post(w * 0.5 - 0.16, height * 0.49, f + 0.17, 0.044, height * 0.98, 0x8f8173);
      if (rand() > 0.28) {
        const tank = w * 0.24;
        post(tank, height + 0.83, 0, 0.68, 1.3, 0x343b3a);
        for (let dy of [0.38, 0.68, 0.98, 1.29]) post(tank, height + dy, 0, 0.7, 0.055, 0x485150);
        post(tank, height + 1.49, 0, 0.48, 0.18, 0x1d282c);
      }
    }
  }
  seed = seedBefore;
}
