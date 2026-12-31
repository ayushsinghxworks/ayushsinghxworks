const icons = {
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
  expand: 'M4 10V4h6 M14 4h6v6 M20 14v6h-6 M4 14v6h6',
  camera: 'M4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  tune: 'M3 7h4m4 0h10 M3 17h10m4 0h4 M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  radio:
    'M4 8l13-6M4 8h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2v-9q0-2 2-2zM12 14.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 13h3m-3 3h3',
  stamp: 'M3 5h5l1-2h6l1 2h5v14H3z M9 12l2 2 4-5 M3 9H1m2 6H1m22-6h-2m2 6h-2',
  car: 'M3 17v3h3v-3m12 0v3h3v-3M3 17h18v-5l-2-2-2-6H7l-2 6-2 2zM5 10h14 M6 14h2m8 0h2',
  close: 'M5 5l14 14 M19 5L5 19',
  tick: 'M4 12l5 5 11-11',
  walk: 'M14 4a1.5 1.5 0 1 0-.01 0M5 12l3-4 5-1 2 4 4 2M12 7l-2 7 5 3 1 5M10 14l-1 4-4 3',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  mouse: 'M6 9a6 6 0 0 1 12 0v6a6 6 0 0 1-12 0zM12 7v3',
  music: 'M3 10v4m4-9v14m5-17v20m5-15v10m4-7v4',
  hand: 'M4 14l4 6h10l3-9c.3-2-2.5-3-3 0V8c0-2-3-2-3 0V6c0-2-3-2-3 0v3-5c0-2-3-2-3 0v10l-3-3c-2-1-4 1-2 3z',
};
const icon = (k) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>';
const key = (k) => '<span class="key">' + k + '</span>',
  esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
const fmt = (d) => (d < 1000 ? round(d) + ' m' : (d / 1000).toFixed(1) + ' km');
let toastTimer,
  uiLast = '',
  lastMini = '',
  cricketId,
  focusSpot;
function toast(s) {
  clearTimeout(toastTimer);
  $('toast').textContent = s;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => ($('toast').hidden = true), 2500);
}
function refresh() {
  const p = me();
  let nearest = spots.reduce((a, b) => (dist(a, p) < dist(b, p) ? a : b)),
    d = dist(nearest, p),
    rd = nearRoad(p.x, p.z)[1];
  let name = bestName(p, nearest, d, rd);
  $('place').innerText = name.replace(/(^| )[a-z]/g, (x) => x.toUpperCase());
  $('count').textContent = stamps.length + ' / 8';
  active = spots.find(
    (s) =>
      s.act &&
      (dist(s, p) < 9.6 ||
        (s.i === 3 && stationBooking(p)) ||
        ([2, 5, 6].includes(s.i) && abs(p.x - s.x) < 9 && p.z < s.z && p.z > s.z - 14.7)) &&
      !driving,
  );
  let far = dist(foot, park) > 6;
  let state = [driving, far, active?.i, cfg.model].join();
  if (state !== uiLast) {
    uiLast = state;
    $('enter').innerHTML =
      icon(driving ? 'walk' : 'car') +
      (driving
        ? 'Get out'
        : far
          ? 'Call vehicle'
          : cfg.model === 5
            ? 'Ride bike'
            : cfg.model === 4
              ? 'Enter bus'
              : cfg.model === 3
                ? 'Ride auto'
                : 'Enter car') +
      key('E');
    $('fast').textContent = driving ? 'Turbo' : 'Run';
    $('action').hidden = !active;
    if (active) $('action').innerHTML = icon('hand') + active.act + key('F');
    $('hint').innerHTML =
      '<span>' +
      key('W A S D') +
      (driving ? 'Drive' : 'Move') +
      '</span><span>' +
      key('Shift') +
      (driving ? 'Turbo' : 'Run') +
      '</span><span>' +
      key(lite ? 'V' : icon('mouse')) +
      (lite ? 'Zoom</span>' : 'Look</span>') +
      (driving ? '<span>' + key('H') + 'Horn</span>' : '');
    $('speed').hidden = !driving;
    $('horn').hidden = !driving;
  }
  if (driving) $('kmh').textContent = round(abs(velocity) * 3.6);
  if (goal && !delivery && dist(p, goal) < 7) {
    toast(goal.name + ' · ' + (goal.act ? (driving ? 'Get out to interact' : goal.act) : 'Arrived'));
    goal = null;
  }
  $('nav').hidden = !goal;
  if (goal) {
    let a = atan2(goal.x - p.x, p.z - goal.z) - yaw;
    $('nav').innerHTML =
      '<i style="transform:rotate(' +
      a +
      'rad)">↑</i>' +
      esc(goal.name) +
      ' <span>' +
      fmt(dist(p, goal)) +
      '</span> ×';
  }
  showDriver();
  missionUI();
  let id = [
    round(p.x),
    round(p.z),
    round(yaw * 30),
    goal?.name,
    stamps.length,
    driving,
    round(park.x),
  ].join();
  if (lastMini !== id) {
    lastMini = id;
    drawMap($('mini'), p.x, p.z, 1.46, true);
  }
}
function miniRoads(x, z) {
  const lines = new Set();
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      let c = cells.get(cellKey(x + i * 64, z + j * 64));
      if (c) for (let l of c.lines) lines.add(l);
    }
  return Array.from(lines);
}
let mx,
  mz,
  scale = 1;
function drawMap(canvas, x, z, k, mini = false) {
  let c = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height;
  let X = (v) => (v - x) * k + w / 2,
    Y = (v) => (v - z) * k + h / 2;
  c.fillStyle = '#dce4c5';
  c.fillRect(0, 0, w, h);
  c.drawImage(coverMap, X(landStart[0]), Y(landStart[1]), landScale[0] * k, landScale[1] * k);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  function path(g) {
    c.moveTo(X(g[0][0]), Y(g[0][1]));
    for (let j = 1; j < g.length; j++) c.lineTo(X(g[j][0]), Y(g[j][1]));
  }
  c.fillStyle = '#c5cfab';
  if (k > 0.38) {
    for (let b of cells.values()) {
      if (X(b.x + 64) < 0 || X(b.x) > w || Y(b.z + 64) < 0 || Y(b.z) > h) continue;
      for (let [u, v, a, depth, t] of b.blocks) {
        c.save();
        c.translate(X(u), Y(v));
        c.rotate(t);
        c.fillRect(-a * k * 0.5, -depth * k * 0.5, a * k, depth * k);
        c.restore();
      }
    }
  }
  for (let [name, g] of data.areas) {
    c.beginPath();
    path(g);
    c.fillStyle =
      name === 'pond' || name.includes('Talab')
        ? '#80c9dc'
        : name.includes('Ground') || name.includes('Stadium')
          ? '#96c085'
          : '#efc48b';
    c.fill();
  }
  for (let [lines, col, v] of [
    [data.water, '#78bfd3', 28],
    [data.rails, '#a89782', 3],
  ]) {
    c.beginPath();
    for (let g of lines) path(g);
    c.lineWidth = max(v * k, 2);
    c.strokeStyle = col;
    c.stroke();
  }
  let visible = (mini ? miniRoads(x, z) : roads).filter(
    (l) =>
      min(X(l.x), X(l.x + l.len * l.c)) < w + 34 &&
      max(X(l.x), X(l.x + l.len * l.c)) > -34 &&
      min(Y(l.z), Y(l.z + l.len * l.s)) < h + 34 &&
      max(Y(l.z), Y(l.z + l.len * l.s)) > -34,
  );
  for (let broad of [false, true])
    for (let back of [true, false]) {
      c.beginPath();
      for (let l of visible) {
        if (l.w >= 8 !== broad) continue;
        c.moveTo(X(l.x), Y(l.z));
        c.lineTo(X(l.x + l.len * l.c), Y(l.z + l.len * l.s));
      }
      c.lineWidth = max(broad ? 4 : 1.5, (broad ? 13 : 5) * k) + (back ? (broad ? 4 : 2) : 0);
      c.strokeStyle = back ? (broad ? '#dfae5e' : '#c8c0a8') : broad ? '#ffdc8a' : '#fffaf0';
      c.stroke();
    }
  if (goal) {
    c.beginPath();
    c.setLineDash([9, 10]);
    c.moveTo(X(me().x), Y(me().z));
    c.lineTo(X(goal.x), Y(goal.z));
    c.strokeStyle = '#13867a';
    c.lineWidth = 5;
    c.stroke();
    c.setLineDash([]);
  }
  function dot(x, z, r, color) {
    c.beginPath();
    c.arc(X(x), Y(z), r, 0, TAU);
    c.fillStyle = color;
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = '#fff8e9';
    c.stroke();
  }
  let shown = [];
  for (let s of mini || k < 0.53 ? spots : [...spots, ...extraPlaces]) {
    if (X(s.x) < 0 || X(s.x) > w || Y(s.z) < 0 || Y(s.z) > h) continue;
    if (mini && !s.act && s !== goal) continue;
    dot(s.x, s.z, mini ? 13 : 12, stamps.includes(s.i) ? '#18846a' : s.act ? '#e76132' : '#2d5b60');
    if (!mini) {
      let u = X(s.x) + 18,
        v = Y(s.z) + 6;
      c.font = '800 23px DM';
      let tw = c.measureText(s.name).width;
      if (u + tw > w - 5) u = max(3, u - tw - 36);
      if (shown.some(([x, y]) => hypot((x - u) / 7, y - v) < 27)) continue;
      shown.push([u, v]);
      c.font = '800 23px DM';
      c.lineWidth = 6;
      c.strokeStyle = '#fff8e9';
      c.strokeText(s.name, u, v);
      c.fillStyle = '#173933';
      c.fillText(s.name, u, v);
    }
  }
  if (quiz) {
    if (guessPin) dot(guessPin.x, guessPin.z, 16, '#af1d45');
    return;
  }
  if (!driving) dot(park.x, park.z, 9, '#275184');
  if (goal) dot(goal.x, goal.z, 13, '#e45a24');
  c.save();
  c.translate(X(me().x), Y(me().z));
  c.rotate(yaw);
  c.fillStyle = '#123e41';
  c.beginPath();
  c.moveTo(0, -23);
  c.lineTo(17, 18);
  c.lineTo(0, 11);
  c.lineTo(-17, 18);
  c.closePath();
  c.lineWidth = 5;
  c.strokeStyle = '#fff';
  c.stroke();
  c.fill();
  c.restore();
}
function paintMap() {
  let el = $('big');
  if (!el) return;
  el.width = el.clientWidth * 2;
  el.height = el.clientHeight * 2;
  drawMap(el, mx, mz, scale);
}
function panel(title, html, wide = false) {
  resetKeys();
  paused = true;
  $('veil').hidden = false;
  let el = $('panel');
  el.className = wide ? 'citymap' : '';
  el.innerHTML =
    '<div class="panelHead"><h2>' +
    title +
    '</h2><button onclick="closePanel()" aria-label="Close">' +
    icon('close') +
    '</button></div>' +
    html;
  el.scrollTop = 0;
}
function closePanel() {
  if (quiz?.waiting) {
    quiz.waiting = false;
    placeQuiz();
    return;
  }
  paused = false;
  $('veil').hidden = true;
  $('panel').innerHTML = '';
  cancelAnimationFrame(cricketId);
  resetKeys();
  refresh();
}
function filterPlaces(value) {
  const list = $('places'),
    q = value.toLowerCase().trim();
  const rows = list.querySelectorAll('button.list'),
    all = [...spots, ...extraPlaces];
  let found = 0;
  rows.forEach((row, j) => {
    const s = all[j];
    const labels = s.sign != null ? signs[s.sign].join(' ') : s.info;
    const match = (s.name + ' ' + labels).toLowerCase().includes(q);
    row.hidden = !match;
    if (match) found++;
  });
  list.querySelectorAll('small,h3').forEach((h) => {
    if (!h.closest('#point')) h.hidden = !!q;
  });
  $('noneFound').hidden = found !== 0;
  if (q) $('point').innerHTML = '';
}
function citymap() {
  mx = quiz ? 0 : me().x;
  mz = quiz ? -1260 : me().z - 240;
  scale = quiz ? 0.19 : 0.66;
  panel(
    'Map of Mau',
    '<div class="layout"><div class="mapwindow"><canvas id="big"></canvas><div class="zoom"><button onclick="zoom(1.6)">+</button><button onclick="zoom(.625)">−</button><button onclick="centre()">◎</button></div></div><div id="places"><input id="placeFilter" type="text" aria-label="Find a place" placeholder="Search Mau · मऊ" autocomplete="off" oninput="filterPlaces(this.value)"><p id="noneFound" hidden>No matches. Try a road or landmark.</p><div id="point"></div><small>Quick travel</small>' +
      spots
        .map(
          (s) =>
            '<button class="list" onclick="selectSpot(' +
            s.i +
            ')">' +
            icon(stamps.includes(s.i) ? 'tick' : 'pin') +
            s.name +
            '<b>' +
            fmt(dist(s, me())) +
            '</b></button>',
        )
        .join('') +
      '</div></div><p class="mapline">Drag to pan. Tap anywhere to drop a pin. Distances are straight-line. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · Microsoft · ESA WorldCover · <a href="#" onclick="about();return false">About & controls</a></p>',
    true,
  );
  if (quiz) {
    $('places').innerHTML =
      '<h3>Round ' +
      (quiz.at + 1) +
      ' of 5</h3><p>Tap the map to place your pin. You can zoom in to refine your guess.</p><div class="row"><button onclick="closePanel()">Look again</button><button class="gold" id="confirmGuess" onclick="quizSubmit()" ' +
      (guessPin ? '' : 'disabled') +
      '>Confirm pin</button></div>';
  }
  if (!quiz)
    $('places').insertAdjacentHTML(
      'beforeend',
      '<h3>More places</h3>' +
        extraPlaces
          .map(
            (s, j) =>
              '<button class="list" onclick="showPoint(extraPlaces[' +
              j +
              '])">' +
              icon('pin') +
              s.name +
              '<b>' +
              fmt(dist(s, me())) +
              '</b></button>',
          )
          .join(''),
    );
  let el = $('big'),
    drag;
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, mx, mz };
  };
  el.onpointermove = (e) => {
    if (!drag) return;
    mx = clamp(drag.mx + ((drag.x - e.clientX) * 2) / scale, -5190, 5310);
    mz = clamp(drag.mz + ((drag.y - e.clientY) * 2) / scale, -5280, 4120);
    paintMap();
  };
  el.onpointerup = (e) => {
    if (!drag) return;
    let r = el.getBoundingClientRect();
    if (hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) {
      let x = clamp(mx + (2 * (e.clientX - r.left) - el.width / 2) / scale, -5170, 5290),
        z = clamp(mz + (2 * (e.clientY - r.top) - el.height / 2) / scale, -5260, 4100),
        s = (scale < 0.53 ? spots : [...spots, ...extraPlaces]).find(
          (s) => hypot(s.x - x, s.z - z) * scale < 22,
        );
      if (quiz) {
        guessPin = { x, z };
        $('confirmGuess').disabled = false;
        paintMap();
      } else if (s) showPoint(s);
      else
        showPoint({
          x,
          z,
          name: 'Dropped pin',
          info:
            (25.9322709 - z / 110800).toFixed(5) + '° N · ' + (83.5668335 + x / 100150).toFixed(5) + '° E',
        });
    }
    drag = null;
  };
  el.onlostpointercapture = () => (drag = null);
  el.onwheel = (e) => {
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.25 : 0.8);
  };
  paintMap();
}
function showPoint(s) {
  focusSpot = s;
  $('point').innerHTML =
    '<h3>' +
    s.name +
    '</h3><p>' +
    s.info +
    '</p><div class="row"><button onclick="go(focusSpot)">Guide me</button><button class="gold" onclick="travel()">Go here</button></div>';
  $('places').scrollTop = 0;
  mx = s.x;
  mz = s.z;
  paintMap();
}
function selectSpot(i) {
  showPoint(spots[i]);
}
function travel() {
  delivery = null;
  if (focusSpot.i != null) visit(focusSpot.i);
  else jump(focusSpot.x, focusSpot.z, focusSpot.a || 0);
}
function zoom(n) {
  scale = clamp(scale * n, 0.06, 6);
  paintMap();
}
function centre() {
  if (quiz) {
    mx = 0;
    mz = -1260;
    scale = 0.19;
    paintMap();
    return;
  }
  mx = me().x;
  mz = me().z;
  scale = 1.14;
  paintMap();
}

function about() {
  panel(
    'Mau City Explorer',
    '<p>Play Market Run or Where in Mau? from City trail. Walk through the open entrances at the station, bus stand, mill, cinema and college.</p><p>An original illustrated city based on a 10.5 × 9.4 km extract of Mau. Roads and places follow the map. Buildings are simplified from estimated footprints. Retail shops, activities and traffic are imagined. The station, bus stand and service buildings use approximate geometry. Satellite land cover is from 2021. Please don’t use this game for navigation.</p><h3>Controls</h3><p>WASD or arrows to move. Shift to run or boost. Drag to look around. E to call, enter or leave your vehicle. F to interact. V for three camera views. H for horn. Space to brake. M for map, C to customize, R for radio and B for trail. Esc closes a panel.</p><p>Walk with the joystick. In a vehicle, drag the rim or slide across its centre to steer, then hold Gas or Brake. Shift D/R while stopped with G. Tap the wheel centre for the horn or the mirror to centre your view. Tap the map for instant travel.</p><p>© <a href="https://openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> under ODbL. Building estimates from Microsoft Global ML Building Footprints under CDLA Permissive 2.0. Land cover from ESA WorldCover 2021 (CC BY 4.0), with modified Copernicus Sentinel data. Made with Three.js, DM Sans and Noto Sans Devanagari. Licences included in the HTML.</p><div class="row"><button onclick="citymap()">Map</button><button onclick="visit(0)">Back to start</button></div>',
  );
}
function trail() {
  if (quiz) return quizInfo();
  if (delivery) return runInfo();
  let next = spots.slice(1, 9).find((s) => !stamps.includes(s.i));
  panel(
    'City trail',
    '<div class="row"><button class="on" onclick="runInfo()">Market run</button><button class="on" onclick="quizInfo()">Where in Mau?</button></div><p>Explore eight places in any order. Leave the vehicle and use each activity to earn a stamp. Use the map for quick travel.</p><div class="row">' +
      (next
        ? '<button class="gold" onclick="go(spots[' + next.i + '])">Guide me to ' + next.name + '</button>'
        : '<button class="gold" onclick="stamps=[];save();trail()">All 8 collected · Start again</button>') +
      '</div>' +
      spots
        .slice(1, 9)
        .map(
          (s) =>
            '<button class="list" onclick="go(spots[' +
            s.i +
            '])">' +
            icon(stamps.includes(s.i) ? 'tick' : 'pin') +
            '<span>' +
            s.name +
            '<small>' +
            s.act +
            '</small></span><b>' +
            fmt(dist(me(), s)) +
            '</b></button>',
        )
        .join('') +
      '<div class="row"><button onclick="citymap()">City map</button><button onclick="about()">How to play</button></div>',
  );
}
let posterIndex = 0;
function finishStop(i, msg) {
  if (!stamps.includes(i)) stamps.push(i);
  save();
  closePanel();
  toast(msg + ' · ' + stamps.length + '/8 stamps');
}
function action() {
  if (!active || quiz) return;
  let s = active,
    i = s.i;
  if (i === 2 && nextDelivery(i)) return;
  let options = (items, fn) =>
    '<div class="row">' +
    items.map((v, j) => '<button onclick="' + fn + '(' + j + ')">' + v + '</button>').join('') +
    '</div>';
  let content = [
    '',
    options(['Mangoes', 'Guavas', 'Bananas'], 'fruit'),
    options(['Azamgarh', 'Varanasi', 'Gorakhpur'], 'getBus'),
    '<div style="border:2px dashed #ad682f;border-radius:12px;padding:20px;text-align:center;background:#ffdf96"><small>Indian Railways · Platform</small><h2>मऊ जंक्शन</h2>MAU JUNCTION · MAU</div><div class="row"><button class="gold" onclick="ticket()">Collect souvenir</button></div>',
    options(['Kulhad chai', 'Masala chai', 'Lemon tea'], 'chai'),
    colors(cfg.shirt, 'fabric'),
    options(['Textile fair', 'Music night', 'Cricket cup', 'Mau festival'], 'swapPoster'),
    '<div style="position:relative;background:linear-gradient(90deg,#cc965f 37%,#388559 37% 63%,#cc965f 63%);height:32px;border-radius:10px"><div id="bat" style="position:absolute;width:8px;top:-3px;bottom:-3px;border-radius:10px;background:#162c30"></div></div><div class="row"><button class="gold" onclick="hit()">Hit when the bar is green</button></div><p id="score">Best shot · ' +
      best +
      ' runs</p>',
    '<div class="row"><button class="gold" onclick="sunset()">Sunset by the water</button></div>',
  ][i];
  panel(s.name, '<p>' + s.info + '</p>' + content);
  if (i === 7) {
    let anim = () => {
      let b = $('bat');
      if (!b) return;
      b.style.left = 48 + 47 * sin(performance.now() * 0.004) + '%';
      cricketId = requestAnimationFrame(anim);
    };
    anim();
  }
}
function hit() {
  let d = abs(parseFloat($('bat').style.left) - 48);
  if (d > 13) {
    $('score').textContent = 'Missed! Try another swing.';
    return;
  }
  let n = d < 5 ? 6 : 4;
  best = max(best, n);
  finishStop(7, n + ' runs!');
}
function swapPoster(i) {
  if (lite) {
    posterIndex = i;
    return finishStop(6, 'Poster up');
  }
  let c = atlas.getContext('2d'),
    img = c.getImageData(i * 256, 2304, 256, 352);
  c.putImageData(img, 0, 2304);
  tex.needsUpdate = true;
  finishStop(6, 'Poster up');
}
function fruit(j) {
  nextDelivery(1);
  finishStop(1, ['Mangoes', 'Guavas', 'Bananas'][j] + ' packed for the trip');
}
function chai(j) {
  finishStop(4, ['Kulhad chai', 'Masala chai', 'Lemon tea'][j] + ' served · Enjoy!');
}
function ticket() {
  finishStop(3, 'Ticket collected');
}
function getBus(j) {
  busSign = [20, 19, 21][j];
  Object.assign(park, { x: 59, z: -454, a: 0.134 });
  setVehicle(4, [1, 2, 4][j]);
  driving = true;
  yaw = park.a;
  mode = cfg.driverView ?? 1;
  drive.lever = 1;
  finishStop(2, 'Bus ready · Free drive');
}
function fabric(j) {
  cfg.shirt = j;
  dress();
  finishStop(5, 'Wearing your new colour');
}
function sunset() {
  cfg.light = 1;
  lighting();
  yaw = PI;
  tilt = 0.27;
  finishStop(8, 'Sunset at Brahmbaba Talab');
}
function colors(v, fn) {
  return (
    '<div class="row">' +
    palette
      .map(
        (hex, i) =>
          '<button aria-label="Colour ' +
          (i + 1) +
          '" class="color ' +
          (i === v ? 'selected' : '') +
          '" style="background:' +
          hex +
          '" onclick="' +
          fn +
          '(' +
          i +
          ')"></button>',
      )
      .join('') +
    '</div>'
  );
}
function change(k, v) {
  cfg[k] = v;
  save();
  if (k === 'light') lighting();
  if (k === 'quality') {
    resize();
    lastCell = null;
    lighting();
    stream(me());
  }
  if (k === 'driverView' && driving) {
    mode = v;
    showDriver();
  }
  if (k === 'shirt') dress();
  if (k === 'crowd') populate();
  if (k === 'model' || k === 'paint') {
    if (!driving && dist(park, foot) > 7) moveCarToPlayer();
    garage();
  }
  tune();
}
function setSign() {
  cfg.plate = $('plate').value.trim().slice(0, 15) || 'UP 54 AT 1926';
  cfg.tag = $('tag').value.trim().slice(0, 28) || 'मऊ साड़ी घर';
  drawAtlas();
  save();
  closePanel();
  toast('Saree shop sign updated');
}
function tune() {
  if (quiz) return;
  let select = (k, labels) =>
    '<div class="row">' +
    labels
      .map(
        (n, i) =>
          '<button class="' +
          (i === cfg[k] ? 'on' : '') +
          '" onclick="change(&quot;' +
          k +
          '&quot;,' +
          i +
          ')">' +
          n +
          '</button>',
      )
      .join('') +
    '</div>';
  let pos = $('panel').scrollTop;
  panel(
    'Customize Mau',
    '<div class="row"><button class="gold" onclick="switchGraphics(this.dataset.mode)" data-mode="' +
      (lite ? '3d">Try 3D view' : 'lite">Switch to Lite') +
      '</button></div><h3>Vehicle</h3>' +
      select('model', models) +
      colors(cfg.paint, 'carColor') +
      (lite ? '' : '<h3>Start driving in</h3>' + select('driverView', ['Chase', 'Driver seat', 'Overhead'])) +
      '<h3>Steering sensitivity</h3><input aria-label="Steering sensitivity" type="range" min=".55" max="1.5" step=".05" value="' +
      (cfg.sensitivity || 1) +
      '" oninput="cfg.sensitivity=Number(this.value);save()">' +
      '<h3>Shirt</h3>' +
      colors(cfg.shirt, 'shirtColor') +
      '<h3>Time of day</h3>' +
      select('light', ['Day', 'Sunset', 'Dusk']) +
      '<h3>Street life</h3>' +
      select('crowd', ['Quiet', 'Local', 'Busy']) +
      '<h3>Graphics</h3>' +
      select('quality', ['Light', 'Balanced', 'High']) +
      (lite
        ? '<div class="row"><button onclick="radio()">Bus radio</button><button class="gold" onclick="closePanel()">Done</button></div>'
        : '<h3>Vehicle plate & saree shop sign</h3><div class="row"><input type="text" id="plate" maxlength="15" aria-label="Vehicle plate" value="' +
          esc(cfg.plate || 'UP 54 AT 1926') +
          '"></div><div class="row"><input type="text" id="tag" maxlength="28" value="' +
          esc(cfg.tag) +
          '"><button onclick="setSign()">Apply</button></div><div class="row"><label class="file" for="photo">Add a poster</label><button onclick="radio()">Bus radio</button></div><p>Your own images and audio stay on this device for this session.</p><div class="row"><button onclick="about()">Controls & credits</button><button class="gold" onclick="closePanel()">Done</button></div>'),
  );
  $('panel').scrollTop = pos;
}
function carColor(i) {
  change('paint', i);
}
function shirtColor(i) {
  change('shirt', i);
}
let tracks = [
    { name: 'Mau Express', src: songs[0] },
    { name: 'Purvanchal Mela', src: songs[1] },
  ],
  track = 0,
  playerAudio = new Audio(),
  context;
playerAudio.volume = cfg.volume;
function musicLabel() {
  $('radio').innerHTML =
    icon(playerAudio.paused ? 'radio' : 'music') +
    '<span class="desktop">' +
    (playerAudio.paused ? 'Bus radio' : 'On air') +
    '</span>';
  if ($('play')) $('play').textContent = playerAudio.paused ? 'Play' : 'Pause';
}
function play(i) {
  if (i !== track || !playerAudio.src) {
    track = i;
    playerAudio.src = tracks[track].src;
  }
  playerAudio.play().catch(() => {
    if ($('err')) $('err').textContent = 'Could not play this audio format.';
  });
  if ($('play')) radio();
}
playerAudio.onended = () => play((track + 1) % tracks.length);
playerAudio.onplay = playerAudio.onpause = musicLabel;
function toggleAudio() {
  if (playerAudio.paused) play(track);
  else playerAudio.pause();
}
const street = new Audio();
street.preload = 'none';
street.src = 'data:audio/mpeg;base64,@market@';
street.loop = true;
street.volume = 0.18;
function streetSound() {
  if (cfg.ambient !== false && street.paused && !document.hidden) street.play().catch(() => {});
}
function switchStreet() {
  cfg.ambient = cfg.ambient === false;
  save();
  if (cfg.ambient) streetSound();
  else street.pause();
  radio();
}
function radio() {
  panel(
    'Bus radio',
    '<p>Original instrumentals inspired by Hindi film pop and Purvanchal folk music. Add Hindi songs from your device to build your own playlist.</p>' +
      tracks
        .map(
          (s, i) =>
            '<button class="list ' +
            (i === track ? 'on' : '') +
            '" onclick="play(' +
            i +
            ')">' +
            icon('music') +
            esc(s.name) +
            '</button>',
        )
        .join('') +
      '<div class="row"><button onclick="play((track+tracks.length-1)%tracks.length)">Prev</button><button class="gold" id="play" onclick="toggleAudio()">Play</button><button onclick="play((track+1)%tracks.length)">Next</button></div><h3>Volume</h3><input aria-label="Volume" type="range" min="0" max="1" step=".01" value="' +
      cfg.volume +
      '" oninput="playerAudio.volume=cfg.volume=Number(this.value);save()"><div class="row"><label class="file" for="files">+ Add my songs</label></div><div class="row"><button onclick="switchStreet()">Street sounds · ' +
      (cfg.ambient === false ? 'Off' : 'On') +
      '</button></div><p id="err"></p>',
  );
  musicLabel();
}
function horn() {
  if (!driving) return;
  signalUntil = t + 1.4;
  context ??= new AudioContext();
  for (let f of [352, 445]) {
    let o = context.createOscillator(),
      amp = context.createGain();
    o.frequency.value = f;
    o.type = 'sawtooth';
    amp.gain.value = 0.06;
    let now = context.currentTime;
    amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    o.connect(amp).connect(context.destination);
    o.start();
    o.stop(now + 0.39);
  }
}
function setupUI() {
  for (let k of ['pointerdown', 'keydown']) window.addEventListener(k, streetSound, { once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) street.pause();
    else streetSound();
  });
  document.querySelectorAll('[data-icon]').forEach((e) => (e.outerHTML = icon(e.dataset.icon)));
  $('horn').onclick = horn;
  $('files').onchange = (e) => {
    let i = tracks.length;
    for (let f of e.target.files) tracks.push({ name: f.name, src: URL.createObjectURL(f) });
    if (i < tracks.length) play(i);
    e.target.value = '';
  };
  $('photo').onchange = (e) => {
    let f = e.target.files[0];
    if (!f) return;
    let img = new Image();
    img.onload = () => {
      customPoster = img;
      drawAtlas();
      closePanel();
      toast('Poster added to shopfronts and the cinema');
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
    e.target.value = '';
  };
  refresh();
}
