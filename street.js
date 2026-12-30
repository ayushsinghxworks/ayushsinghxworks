// Animals share the same crossing and avoidance logic as pedestrians.
function animal(species) {
  const cow = species === 'cow',
    goat = species === 'goat';
  const coat = cow
    ? pick([0xf1dfbd, 0xe2bf88])
    : goat
      ? pick([0xfff1d5, 0x805340])
      : pick([0xd39550, 0xa26138, 0xe3ae71]);
  const group = new T.Group(),
    legs = [];
  start();
  box(0, 0.84, 0, 0.55, 0.53, 1.2, coat);
  ball(0, 0.88, -0.43, 0.39, 0.35, 0.41, coat);
  ball(0, 0.88, 0.38, 0.37, 0.33, 0.4, coat);
  if (cow) {
    ball(0, 1.09, -0.39, 0.29, 0.3, 0.3, coat);
    for (let side of [-1, 1]) {
      ball(0.265 * side, 0.91, 0.22, 0.084, 0.22, 0.22, 0x563e2d);
      ball(0.26 * side, 0.82, -0.31, 0.09, 0.15, 0.17, 0x684132);
    }
  }
  line(0, 0.91, -0.44, 0, 1.25, -0.78, 0.34, coat);
  box(0, 1.2, -0.75, 0.37, 0.13, 0.36, 0xd84a29);
  ball(0, 1.09, -0.94, 0.065, 0.09, 0.07, 0xeabc40);
  box(0, 1.39, -0.86, 0.45, 0.44, 0.48, coat);
  box(0, 1.28, -1.14, 0.38, 0.22, 0.24, cow ? 0xa47764 : 0xf6e1bb);
  box(0, 1.35, -1.274, 0.18, 0.092, 0.057, 0x272328);
  for (let s of [-1, 1]) {
    box(s * 0.168, 1.47, -1.109, 0.06, 0.068, 0.05, 0x231c19);
    if (cow || goat) {
      line(0.13 * s, 1.58, -0.8, 0.25 * s, 1.82, -0.74, 0.066, 0x5d4634);
      line(0.18 * s, 1.51, -0.74, 0.42 * s, 1.42, -0.72, 0.12, coat);
    } else line(0.14 * s, 1.58, -0.83, 0.19 * s, 1.78, -0.75, 0.14, 0x714132);
  }
  group.add(finish());
  for (let i = 0; i < 4; i++) {
    start();
    box(0, -0.3, 0, 0.134, 0.61, 0.153, coat);
    box(0, -0.637, 0, 0.129, 0.097, 0.169, 0x463428);
    const l = finish();
    l.position.set((i % 2 ? 1 : -1) * 0.19, 0.69, i < 2 ? -0.4 : 0.41);
    group.add(l);
    legs.push(l);
  }
  start();
  line(0, 0, 0, 0, cow ? -0.59 : 0.44, cow ? 0.09 : 0.32, 0.052, coat);
  ball(0, cow ? -0.6 : 0.47, cow ? 0.09 : 0.32, 0.063, 0.114, 0.077, cow ? 0x503927 : coat);
  const tail = finish();
  tail.position.set(0, 1.02, 0.59);
  group.add(tail);
  group.pose = (s) => {
    legs.forEach((l, i) => (l.rotation.x = s * [1, -1, -1, 1][i]));
    tail.rotation.z = 0.8 * s;
  };
  group.scale.setScalar(cow ? 1 : goat ? 0.59 : 0.43);
  return group;
}
function crossing(kind, x, z, a, l, phase, speed) {
  let g = kind === 'person' ? human(pick(palette), false, rand() < 0.4 ? 1 : 0) : animal(kind);
  actors.push({ kind, g, x, z, a, l, phase, speed });
  scene.add(g);
}
function streetLife(p, lines) {
  if (hypot(p.x, p.z) < 150) {
    crossing('person', -6, -6.9, 1.69, 13, 0.72, 1.3);
    crossing('person', -5.4, -7.5, 1.69, 12, 1.35, 1.18);
    crossing('cow', -4.35, -15, 0.12, 6, 0.19, 0.36);
    crossing('dog', -4.6, -10, 1.7, 11, 0.31, 1.09);
    crossing('goat', 5.65, -15, 0.14, 9, 0.48, 0.48);
    crossing('cow', -0.4, -44, 0.15, 11, 0.32, 0.5);
    crossing('person', 1.9, -61, 1.7, 11, 0.68, 1.3);
  }
  for (let j = 0; j < min(7, lines.length) * cfg.crowd; j++) {
    const l = lines[j % lines.length],
      u = clamp((p.x - l.x) * l.c + (p.z - l.z) * l.s + rand() * 75 - 30, 6, l.len - 6);
    let x = l.x + l.c * u + l.s * l.w * 0.51,
      z = l.z + l.s * u - l.c * l.w * 0.51;
    if (hypot(x, z) < 74) continue;
    let kind = pick(['cow', 'dog', 'goat', 'person', 'person', 'person']);
    crossing(kind, x, z, l.a + PI, l.w * 1.02, rand() * 2, kind === 'cow' ? 0.52 : 1 + rand() * 0.6);
  }
}
let signalUntil = 0;
function reactionOffset(r, t) {
  const age = t - r.start,
    k = min(1, age / (r.hit ? 0.38 : 0.69), max(0, 3.1 - age) / 1.5);
  const blend = max(0, 1 - age / 0.38);
  return { x: r.x * k + r.dx * blend, z: r.z * k + r.dz * blend, k };
}
function moveWalker(o, dt, t) {
  let { g, x, z, l, a, phase, speed } = o;
  const person = !o.kind || o.kind === 'person',
    large = o.kind === 'cow';
  let u = (t * speed + phase * l) % (2 * l),
    s = u < l ? 1 : -1,
    v = u < l ? u : 2 * l - u;
  let X = x + v * sin(a),
    Z = z - v * cos(a);
  if (o.reaction && t - o.reaction.start > 3.1) o.reaction = null;
  if (driving && !o.reaction?.hit) {
    // Check the current position even if a walker has already stepped aside.
    const offset = o.reaction ? reactionOffset(o.reaction, t) : { x: 0, z: 0 };

    let dx = X + offset.x - park.x,
      dz = Z + offset.z - park.z,
      fwd = dx * sin(park.a) - dz * cos(park.a),
      side = dx * cos(park.a) + dz * sin(park.a);
    let margin = widths[cfg.model] / 2 + (large ? 0.52 : 0.29),
      front = lengths[cfg.model] * 0.5 + (large ? 0.86 : 0.3);
    let hit = abs(fwd) < front && abs(side) < margin && abs(velocity) > 0.9;
    let dodge =
      !o.reaction &&
      abs(side) < margin + 0.8 &&
      fwd * Math.sign(velocity || 1) > 0 &&
      abs(fwd) < front + (signalUntil > t ? 14 : clamp(abs(velocity) * 0.44, 0, 6));
    if (hit || dodge) {
      let dir = Math.sign(side) || 1,
        mag = hit ? clamp(abs(velocity) * 0.36, 1.3, 4.2) : 2.1;
      let shift = hit ? Math.sign(velocity) * mag * 0.66 : 0;
      o.reaction = {
        start: t,
        hit,
        dir,
        dx: offset.x,
        dz: offset.z,
        x: dir * mag * cos(park.a) + shift * sin(park.a),
        z: dir * mag * sin(park.a) - shift * cos(park.a),
      };
      if (hit) {
        velocity *= large ? 0.4 : 0.65;
        drive.kick = 1;
      }
    }
  }
  let height = 0.069,
    lean = 0;
  if (o.reaction) {
    let r = o.reaction,
      age = t - r.start;
    let { x: ox, z: oz, k } = reactionOffset(r, t);
    X += ox;
    Z += oz;
    if (r.hit) {
      let f = clamp(age / 0.87, 0, 1);
      height += 0.62 * 4 * f * (1 - f);
      lean = r.dir * sin(PI * f) * (person ? 1.1 : 0.52);
    } else lean = r.dir * 0.19 * sin(PI * k);
  }
  g.position.set(X, height + 0.022 * abs(sin(t * 6 + phase)), Z);
  g.rotation.set(0, -a + (s === 1 ? 0 : PI), lean, 'YXZ');
  g.pose(0.43 * sin(t * speed * (person ? 5 : 6) + phase));
}
// Match the two carriageways along NH 128B at 2 m intervals; leave gaps at junctions.
const separators = [];
function dividerHit(x, z, r) {
  return separators.some(
    (b) => abs(x - b.x) < b.len + r && abs(z - b.z) < b.len + r && edgeDist(x, z, b) < r + 0.38,
  );
}
function dividerStrip(path, opp) {
  let pos = 0;
  const other = [];
  segments(opp, (x, z, a, len, c, s) => other.push({ x, z, c, s, len }));
  let points = [];
  segments(path, (x, z, a, len, c, s) => {
    for (let d = pos; d < len; d += 2) {
      let u = x + d * c,
        v = z + d * s;
      let l = other.reduce((a, b) => (edgeDist(u, v, a) < edgeDist(u, v, b) ? a : b));
      let distance = edgeDist(u, v, l);
      if (distance < 6 || distance > 15 || hypot(u, v) < 18 || hypot(u + 130, v - 1020) < 32) continue;
      let f = clamp((u - l.x) * l.c + (v - l.z) * l.s, 0, l.len);
      points.push([(u + l.x + f * l.c) * 0.5, (v + l.z + f * l.s) * 0.5]);
    }
    pos = (((pos - len) % 2) + 2) % 2;
  });
  segments(points, (x, z, a, len, c, s, i) => {
    if (len > 3 || i % 67 < 5) return;
    at(x, z, a);
    box(len / 2, 0.22, 0, len + 0.024, 0.43, 0.79, i % 2 ? 0xfabb2e : 0x28343b);
    box(len / 2, 0.445, 0, len + 0.025, 0.057, 0.76, 0xb5a98e);
    if (i % 4 === 1) ball(len / 2, 0.63, 0, 0.59, 0.36, 0.4, i % 8 === 1 ? 0x3d8151 : 0x768c35);
    if (i % 12 === 7) {
      box(0.7, 1, 0, 0.12, 1.3, 0.14, iron);
      box(0.7, 1.57, 0, 0.19, 0.59, 0.49, 0xffae1a);
      box(0.7, 1.57, 0, 0.22, 0.19, 0.51, 0xe34927);
    }
    separators.push({ x, z, len, c, s });
  });
}
function cityFurniture() {
  for (let i of [1, 1080]) {
    start();
    dividerStrip(data.roads[i][2], data.roads[1079][2]);
    scene.add(finish());
  }
  start();
  at(-131.4, 1020);
  post(0, 0.24, 0, 3.24, 0.46, 0xf9b52d);
  post(0, 0.53, 0, 2.86, 0.27, 0x448546);
  for (let j = 0; j < 10; j++) ball(2 * cos(j * 0.628), 0.94, 2 * sin(j * 0.628), 0.8, 0.58, 0.7, 0x739938);
  post(0, 3.38, 0, 0.15, 6.6, iron);
  for (let j = 0; j < 3; j++) {
    box(0.85, 6.66 - j * 0.415, 0, 1.72, 0.42, 0.072, [0xf3952c, 0xfff6e2, 0x2d8851][j]);
  }
  ball(0.83, 6.245, 0, 0.164, 0.164, 0.06, 0x254078);
  solid(-131.4, 1020, 4.5, 4.5, 0);
  for (let i = 0; i < 8; i++) {
    let z = -12 - 12 * i,
      x = -0.14 * z + (i % 2 ? 7.1 : -7.28);
    at(x, z, 0.15 + (i % 2 ? 0.46 : -0.46));
    box(0, 2.42, 0, 0.12, 4.84, 0.12, iron);
    box(0, 3.86, 0, 1.58, 2.22, 0.16, iron);
    board(0, 3.86, 0.091, 1.5, 2.14, 104 + i);
    board(0, 3.86, -0.091, 1.5, 2.14, 104 + ((i + 4) % 12), PI);
  }
  scene.add(finish());
}

// Original street posters, each painted into a 256 × 352 tile.
const ads = [
  ['मऊ बुनकर मेला', 'SILK & COTTON', 'साड़ी प्रदर्शनी', '#006954', '#ffca54', 'loom'],
  ['शाम-ए-मऊ', 'SANGEET PALACE', 'संगीत संध्या', '#87214a', '#ffba4f', 'music'],
  ['क्रिकेट कप', 'T20 • MAU', 'खेलो मऊ', '#23458e', '#ffdc5d', 'bat'],
  ['मऊ महोत्सव', 'TAMSA NIGHTS', 'आइए मिलें', '#cb431c', '#ffe175', 'kite'],
  ['प्रगति कोचिंग', 'IIT • NEET', 'प्रवेश शुरू', '#182d60', '#ffc840', 'book'],
  ['स्वास्थ्य शिविर', 'FREE CHECK-UP', 'हर रविवार', '#05786d', '#d6f6dd', 'health'],
  ['खुशबू चाय', 'MASALA CHAI', 'कुल्हड़ वाली', '#aa341e', '#ffd26e', 'chai'],
  ['मऊ साड़ियाँ', 'WEAVERS OF MAU', 'शादी का मौसम', '#823060', '#f8c181', 'loom'],
  ['सफ़र', 'NOW SHOWING', 'संगीत पैलेस', '#193761', '#f79b38', 'film'],
  ['जनता मोबाइल', 'MOBILE REPAIR', 'नई दुकान', '#115089', '#b4f8e8', 'phone'],
  ['स्वच्छ मऊ', 'CLEAN CITY', 'हमारी ज़िम्मेदारी', '#146631', '#eac95a', 'leaf'],
  ['पतंग बाज़ार', 'KITE FESTIVAL', 'रंग ही रंग', '#883240', '#ffa824', 'kite'],
  ['खेल महोत्सव', 'DISTRICT SPORTS', 'मैदान में मिलें', '#175148', '#facc52', 'bat'],
  ['पुस्तक मेला', 'BOOK FAIR', 'सबके लिए', '#75281b', '#ffddac', 'book'],
  ['सुर संगीत', 'LIVE IN MAU', 'शाम ६ बजे', '#452153', '#e6af55', 'music'],
  ['नेत्र शिविर', 'EYE CARE', 'निःशुल्क जाँच', '#16477c', '#c4edec', 'health'],
];
function posters(c) {
  ads.forEach(([title, sub, blurb, bg, accent, type], i) => {
    c.save();
    c.translate((i % 8) * 256, 2304 + floor(i / 8) * 352);
    const rect = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    const path = (d, color) => {
      c.fillStyle = color;
      c.fill(new Path2D(d));
    };
    const disk = (x, y, r, col) => {
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fillStyle = col;
      c.fill();
    };
    const txt = (msg, y, size, col) => {
      c.textAlign = 'center';
      c.font = '800 ' + size + 'px DM,Hindi';
      c.fillStyle = col;
      c.fillText(msg, 128, y, 225);
    };
    const paper = '#fff4dc';
    rect(0, 0, 256, 352, paper);
    rect(5, 5, 246, 342, bg);
    rect(12, 12, 232, 26, accent);
    txt('मऊ    •    उत्तर प्रदेश', 32, 17, bg);
    txt(title, 87, 43, paper);
    disk(128, 177, 75, accent);
    c.save();
    c.translate(128, 175);
    c.rotate(i % 2 ? 0.12 : -0.12);
    switch (type) {
      case 'health':
        disk(0, 0, 60, paper);
        rect(-15, -47, 30, 94, '#d33836');
        rect(-47, -15, 94, 30, '#d33836');
        break;
      case 'book':
        path('M-57 -42L0 -23 57 -42V35L0 56 -57 35Z', bg);
        path('M-52 -52L0 -36 52 -52V26L0 45 -52 26Z', paper);
        rect(-2, -35, 4, 81, bg);
        for (let j = 0; j < 4; j++) {
          rect(-43, -26 + j * 13, 31, 4, bg);
          rect(13, -26 + j * 13, 31, 4, bg);
        }
        break;
      case 'chai':
        path('M-47 -14H47L31 49Q0 63 -31 49Z', '#913727');
        rect(-50, -16, 100, 9, bg);
        for (let j of [-21, 2, 23]) {
          c.save();
          c.translate(j, -22);
          path('M0 0Q-22 -15 -3 -38Q-8 -20 0 -12Q5 -6 0 0', paper);
          c.restore();
        }
        rect(-38, 11, 76, 8, accent);
        break;
      case 'phone':
        rect(-33, -58, 66, 116, bg);
        rect(-26, -44, 52, 82, paper);
        disk(0, 47, 5, accent);
        path('M10 -36L-19 3H-4L-14 30 19 -10H3Z', '#df4b21');
        break;
      case 'film':
        rect(-55, -21, 110, 69, bg);
        c.save();
        c.rotate(-0.23);
        rect(-51, -45, 108, 18, bg);
        for (let j = -45; j < 50; j += 22) rect(j, -44, 10, 16, paper);
        c.restore();
        path('M-16 -11L25 12 -16 37Z', paper);
        break;
      case 'kite':
        path('M0 -64L56 -6 0 44 -56 -6Z', bg);
        path('M0 -64V44L56 -6Z', paper);
        path('M0 45L-22 59H22Z', bg);
        rect(-49, -9, 98, 4, '#dc5634');
        break;
      case 'loom':
        c.rotate(0.44);
        rect(-37, -60, 74, 120, bg);
        for (let j = -55; j < 60; j += 16) {
          rect(-35, j, 70, 3, accent);
          disk(0, j + 7, 3, paper);
        }
        rect(-35, 34, 70, 12, paper);
        break;
      case 'leaf':
        path('M0 52Q-91 -29 32 -58Q86 16 0 52', bg);
        path('M-21 63L28 -35 -9 61Z', paper);
        break;
      case 'bat':
        c.rotate(0.59);
        rect(-21, -32, 26, 89, bg);
        rect(-13, -62, 10, 40, bg);
        disk(31, 7, 15, '#bc2f29');
        rect(30, -6, 2, 26, paper);
        break;
      case 'music':
        rect(-27, -44, 9, 79, bg);
        rect(28, -56, 9, 79, bg);
        path('M-27 -44L37 -56V-34L-27 -22Z', bg);
        disk(-35, 34, 17, bg);
        disk(20, 24, 17, bg);
    }
    c.restore();
    txt(sub, 281, 24, paper);
    rect(12, 295, 232, 43, accent);
    txt(blurb, 327, 28, bg);
    c.restore();
  });
}
const extraPlaces = [
  ['Aurangabad', -2440, -3456],
  ['District Women Hospital', 229, -1211],
  ['Hydil Colony', -176, 162],
  ['Brahmbaba Temple', 457, 330],
  ['Tondon Palace', -15, -108],
  ['Soni Dhapa Girls Inter College', 201, -745],
  ['Jyoti Eye Care Hospital', 4, 863],
  ['Purani Tehsil Road', 101, -312],
  ['Railway Line Road', -31, -586],
  ['Railway Station Road', -219, -728],
  ['Swadeshi Cotton Mill Road', -40, 476],
  ['Bharat Petroleum', 209, -1282],
  ['Mau–Ballia Road', 567, -3036],
  ['Mau–Gorakhpur Highway', 841, -353],
  ['Bandha Road', 46, -1788],
].map(([name, x, z]) => ({ name, x, z, info: 'Mapped location in Mau • approximate street view' }));
function bestName(p, near, d, road) {
  const close = extraPlaces.reduce((best, s) => {
    const r = dist(p, s);
    return r < (s.name === 'Aurangabad' ? 290 : s.a != null ? 24 : 54) && (!best || r < dist(p, best))
      ? s
      : best;
  }, null);
  if (close && d > 47) return close.name;
  if (d < 100) return near.name;
  return (road?.name || 'Mau')
    .replace('Rd.', 'Road')
    .replace('mau-azamgrah', 'Mau–Azamgarh')
    .replace('mau-ballia', 'Mau–Ballia')
    .replace('mau-gorakhpur', 'Mau–Gorakhpur')
    .replace('rajarampura', 'Rajarampura')
    .replace('rampur-chakiya', 'Rampur–Chakiya');
}
