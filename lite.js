// Canvas renderer for browsers without WebGL. Units match the mapped 3D world.
let pen, pixelScale, localLines, localTiles, localKey;
function sizeLite() {
  const canvas = $('game');
  pixelScale = min(devicePixelRatio || 1, [1, 1.5, 2][cfg.quality]);
  canvas.width = innerWidth * pixelScale;
  canvas.height = innerHeight * pixelScale;
  pen = canvas.getContext('2d', { alpha: false });
}
function initLite() {
  yaw = 0;
  coverMap.width = coverMap.height = 1;
  // Keep road space clear and use the same footprint data as the city map.
  for (const cell of cells.values()) {
    if (!cell.blocks.length) continue;
    const walls = [];
    for (const [x, z, w, d, a] of cell.blocks) {
      if (max(w, d) > 50 || w < 1 || d < 1) continue;
      const gap = nearRoad(x, z)[0];
      if (
        gap < 1.5 ||
        reserveLand(x, z, 2) ||
        spots.some((s) => hypot(s.x - x, s.z - z) < 12 + hypot(w, d) / 2)
      )
        continue;
      const f = min(1, ((gap - 0.5) * 2) / hypot(w, d));
      if (f < 0.48) continue;
      walls.push({ x, z, w: (f * w) / 2, d: (f * d) / 2, s: sin(a), c: cos(a), a });
    }
    if (walls.length) live.set(cell.k, { walls });
  }
}
function rectangle(x, z, w, d, color) {
  pen.fillStyle = color;
  pen.fillRect(x, z, w, d);
}
function circleAt(x, z, r, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.arc(x, z, r, 0, TAU);
  pen.fill();
}
function roof(x, z, a, w, d, color) {
  pen.save();
  pen.translate(x, z);
  pen.rotate(a);
  rectangle(-w + 0.55, -d + 0.85, 2 * w, 2 * d, '#76544345');
  rectangle(-w, -d, 2 * w, 2 * d, '#9e7761');
  rectangle(-w, -d, 2 * w, 2 * d - 0.36, '#fff5d9');
  rectangle(-w + 0.3, -d + 0.28, 2 * w - 0.6, 2 * d - 0.96, color);
  if (w > 2 && d > 2) {
    rectangle(-w + 0.62, d - 1.55, w * 0.77, 0.56, '#b1876955');
    circleAt(w - 1.2, 1 - d, 0.64, '#674b4640');
    circleAt(w - 1.36, 0.87 - d, 0.54, '#4b696e');
    circleAt(w - 1.36, 0.87 - d, 0.41, '#719198');
  }
  pen.restore();
}
function overheadCar(x, z, a, m, col, main = false) {
  pen.save();
  pen.translate(x, z);
  pen.rotate(a);
  const w = widths[m],
    d = lengths[m];
  if (main) {
    circleAt(0, 0, max(2, d * 0.62), '#ffd15755');
    pen.lineWidth = 0.2;
    pen.strokeStyle = '#fff8dd';
    pen.stroke();
  }
  pen.scale(w, d);
  rectangle(-0.39, -0.46, 1, 1, '#1b262b66');
  for (let side of [-0.55, 0.4]) for (let axle of [-0.34, 0.18]) rectangle(side, axle, 0.15, 0.16, '#252f36');
  rectangle(-0.49, -0.47, 0.98, 0.94, '#352f2a');
  rectangle(-0.46, -0.5, 0.92, 0.97, col);
  rectangle(-0.415, -0.32, 0.83, 0.65, '#213c47');
  rectangle(-0.395, -0.29, 0.79, 0.08, '#638895');
  rectangle(-0.34, -0.17, 0.68, m === 4 ? 0.56 : 0.38, col);
  rectangle(-0.34, -0.17, 0.68, 0.034, '#ffffff77');
  for (let side of [-0.42, 0.2]) {
    rectangle(side, -0.5, 0.22, 0.06, '#fffde0');
    rectangle(side, 0.42, 0.22, 0.05, '#d13b2b');
  }
  pen.restore();
}
function walker2d(x, z, a, shirt, phase, main = false) {
  pen.save();
  pen.translate(x, z);
  pen.rotate(a);
  if (main) {
    circleAt(0, 0, 1.22, '#fffdf3e6');
    circleAt(0, 0, 1.03, '#ffbd3e');
    pen.fillStyle = '#183936';
    pen.beginPath();
    pen.moveTo(0, -1.92);
    pen.lineTo(0.42, -1.32);
    pen.lineTo(-0.42, -1.32);
    pen.fill();
  }
  circleAt(0.22, 0.24, 0.65, '#27251e44');
  for (const side of [-1, 1]) {
    circleAt(0.2 * side, 0.36 * side * sin(phase), 0.21, '#293847');
    circleAt(0.52 * side, -0.28 * side * sin(phase), 0.17, '#b66d48');
  }
  circleAt(0, 0, 0.55, shirt);
  circleAt(0, -0.15, 0.4, '#bc7551');
  circleAt(0, 0.02, 0.37, '#3c2a28');
  pen.restore();
}
function paintLite() {
  const p = me(),
    w = innerWidth,
    h = innerHeight;
  const k = clamp(min(w, h) / 35, 8, 19) * (driving ? 0.78 : 1) * (mode === 2 ? 0.57 : 1);
  const r = (hypot(w, h) / k) * 0.56 + 30;
  const key = cellKey(p.x, p.z) + '/' + Math.ceil(r / 64);
  if (localKey !== key) {
    localKey = key;
    localTiles = [];
    const lines = new Set(),
      range = Math.ceil(r / 64);
    for (let i = -range; i <= range; i++)
      for (let j = -range; j <= range; j++) {
        const cell = cells.get(cellKey(p.x + 64 * i, p.z + 64 * j));
        if (!cell) continue;
        localTiles.push(cell);
        cell.lines.forEach((l) => lines.add(l));
      }
    localLines = [...lines];
  }
  pen.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
  rectangle(0, 0, w, h, '#e2d3ad');
  pen.translate(w / 2, h * 0.5);
  pen.scale(k, k);
  pen.rotate(-yaw);
  pen.translate(-p.x, -p.z);
  pen.lineCap = 'round';
  pen.lineJoin = 'round';
  for (const [group, width, color] of [
    [data.water, 28, '#64afc0'],
    [data.rails, 3.2, '#928575'],
    [data.rails, 1.6, '#dacdac'],
  ]) {
    pen.beginPath();
    for (const line of group) {
      pen.moveTo(...line[0]);
      for (let i = 1; i < line.length; i++) pen.lineTo(...line[i]);
    }
    pen.strokeStyle = color;
    pen.lineWidth = width;
    pen.stroke();
  }
  for (const [name, g] of data.areas) {
    pen.beginPath();
    pen.moveTo(...g[0]);
    for (let i = 1; i < g.length; i++) pen.lineTo(...g[i]);
    pen.fillStyle = name === 'pond' || name.includes('Talab') ? '#6abbcf' : '#a5be79';
    pen.fill();
  }
  const colors = ['#dac5a4', '#deb89c', '#f5d6ac', '#bfc6b3', '#d7a582', '#ebc38f'];
  for (const tile of localTiles) {
    for (const b of live.get(tile.k)?.walls || []) {
      if (dist(b, p) < r) roof(b.x, b.z, b.a, b.w, b.d, colors[abs(round(b.x + b.z)) % 6]);
    }
  }
  const nearby = localLines.filter((l) => edgeDist(p.x, p.z, l) < r);
  for (const pad of [3.6, 1.5, 0.5, 0, -1]) {
    pen.setLineDash(pad === -1 ? [2.7, 3.7] : []);
    pen.strokeStyle =
      pad === 3.6
        ? '#c2ad8d'
        : pad === 1.5
          ? '#f4e1bd'
          : pad === 0.5
            ? '#464b4d'
            : pad === 0
              ? '#63676a'
              : '#ffefc3';
    for (const l of nearby) {
      if (pad === -1 && l.w < 6) continue;
      pen.lineWidth = pad === -1 ? 0.14 : l.w + pad;
      pen.beginPath();
      pen.moveTo(l.x, l.z);
      pen.lineTo(l.x + l.c * l.len, l.z + l.s * l.len);
      pen.stroke();
    }
  }
  pen.setLineDash([]);
  for (const l of nearby) {
    for (let i = 5; i < l.len; i += 13) {
      const side = sin(i + l.x) > 0 ? 1 : -1,
        offset = (l.w / 2 + 3.4) * side;
      const x = l.x + l.c * i - l.s * offset,
        z = l.z + l.s * i + l.c * offset;
      if (hypot(x - p.x, z - p.z) > r || nearRoad(x, z)[0] < 1.9) continue;
      circleAt(x + 0.54, z + 0.87, 2.08, '#393d2844');
      circleAt(x, z, 2.04, '#517746');
      circleAt(x - 0.51, z - 0.37, 1.63, '#749849');
      circleAt(x + 0.45, z - 0.97, 0.91, '#99b554');
    }
    if (!cfg.crowd || l.len < 11) continue;
    for (let j = 0; j < cfg.crowd; j++) {
      const side = j ? 1 : -1;
      const s = (t * 1.28 + abs(l.z) + j * 19) % l.len;
      const d = (l.w / 2 + 0.65) * side;
      walker2d(
        l.x + s * l.c - l.s * d,
        l.z + s * l.s + l.c * d,
        l.a + PI / 2,
        palette[abs(round(l.z + j)) % 8],
        t * 5,
      );
      if (l.len > 30 && l.w > 6) {
        const f = (abs(l.x) + t * 7) % l.len;
        const u = j ? l.len - f : f,
          v = side * l.w * 0.24;
        const x = l.x + u * l.c - l.s * v,
          z = l.z + u * l.s + l.c * v;
        if (hypot(x - p.x, z - p.z) > 5)
          overheadCar(x, z, l.a + (j ? -PI / 2 : PI / 2), j ? 1 : 3, j ? '#df6660' : '#4da57d');
      }
    }
  }
  if (dist(p, spots[3]) < r + 70) {
    for (const side of [-1, 1]) {
      const q = stationPos(29 * side, -9);
      roof(q.x, q.z, stationAngle, 19, 9, '#cc8b61');
    }
    for (let n = -3; n <= 3; n++) {
      const q = stationPos(n * 17, -37);
      roof(q.x, q.z, stationAngle, 8.2, 1.7, '#6090b3');
    }
  }
  if (dist(p, spots[1]) < r) {
    for (let j = 0; j < 6; j++) roof(-15.7, -6 - j * 5, 0.1, 3.2, 2.3, palette[j]);
  }
  if (cfg.light) rectangle(p.x - r, p.z - r, 2 * r, 2 * r, cfg.light === 1 ? '#ff87373b' : '#12265285');
  overheadCar(park.x, park.z, park.a, cfg.model, palette[cfg.paint], true);
  if (!driving) walker2d(foot.x, foot.z, foot.a, palette[cfg.shirt], walk, true);
  if (!quiz)
    for (const s of [...spots, ...extraPlaces]) {
      if (dist(s, p) > r || (dist(s, p) < 7 && !s.act)) continue;
      pen.save();
      pen.translate(s.x, s.z);
      pen.rotate(yaw);
      pen.scale(1 / k, 1 / k);
      pen.font = 'bold 13px DM, sans-serif';
      const poster = ['Textile fair', 'Music night', 'Cricket cup', 'Mau festival'][posterIndex];
      const name =
        (s.act ? (stamps.includes(s.i) ? '✓  ' : '◆  ') : '') + s.name + (s.i === 6 ? ' · ' + poster : '');
      const len = pen.measureText(name).width + 22;
      const dy = dist(s, p) * k < 48 ? -57 : -34;
      pen.fillStyle = s.act ? '#175c52' : '#344b49';
      pen.beginPath();
      if (pen.roundRect) pen.roundRect(-len / 2, dy, len, 26, 12);
      else pen.rect(-len / 2, dy, len, 26);
      pen.fill();
      pen.fillStyle = s.act ? '#ffdb89' : '#fffaf0';
      pen.textAlign = 'center';
      pen.fillText(name, 0, dy + 18);
      pen.restore();
    }
}
