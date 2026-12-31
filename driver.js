// Positive steering is clockwise, world units are metres, time is in seconds.
const drive = {
  angle: 0,
  lever: 1,
  pull: null,
  gas: 0,
  brake: 0,
  pointer: 0,
  kick: 0,
  distance: 0,
  speed: 0,
};
const inCab = () => !lite && driving && mode === 1;
function resetDrive() {
  Object.assign(drive, { pull: null, gas: 0, brake: 0, pointer: 0, angle: 0 });
  document.querySelectorAll('.down').forEach((el) => el.classList.remove('down'));
}
function setGear(gear) {
  if (abs(velocity) > 0.65) {
    toast('Brake before shifting');
    return;
  }
  velocity = 0;
  drive.lever = gear;
  showDriver();
}
function driveStep(dt, dx, dy) {
  const bus = cfg.model === 4,
    boost = fast || keys.has('shift');
  let maxV = [22, 26, 25, 14, 18, 28][cfg.model] * (boost ? 1.33 : 1);
  let braking = drive.brake || keys.has(' '),
    power = drive.gas * drive.lever;
  if (dy !== 0) {
    if (velocity * dy < -0.35) braking = true;
    else {
      drive.lever = dy > 0 ? 1 : -1;
      power = dy;
    }
  }
  if (braking) power = 0;
  let target = power * (power < 0 ? 6.2 : maxV);
  let acc = braking
    ? 16
    : !power
      ? 2.2 + 0.011 * velocity * velocity
      : (bus ? 4.2 : cfg.model === 3 ? 5 : 7.5) * (boost ? 1.57 : 1);
  velocity += clamp(target - velocity, -acc * dt, acc * dt);
  if (abs(velocity) < 0.025) velocity = 0;
  const input = drive.pull !== null ? drive.pointer : dx;
  const rate = input === 0 ? 4.85 : input * drive.angle < 0 ? 5.2 : 3.08;
  drive.angle += clamp(input - drive.angle, -dt * rate, dt * rate);
  // Bicycle steering model. Reduce steering lock at road speed.
  const speed = abs(velocity),
    wheelbase = [2.62, 2.4, 2.85, 1.84, 4.8, 1.45][cfg.model];
  const steer = (drive.angle * (cfg.sensitivity || 1) * 0.59) / (1 + 0.0095 * speed * speed);
  const turn = clamp((velocity * Math.tan(steer)) / wheelbase, -1.52, 1.52);
  park.a += turn * dt;
  if (!drag && t > lookUntil) yaw += wrap(park.a - yaw) * (1 - Math.exp(-dt * (inCab() ? 21 : 6)));
  drive.distance += speed * dt;
  drive.kick *= Math.exp(-dt * 6);
  drive.speed = round(speed * 3.6);
  $('accelerate').classList.toggle('down', !!power);
  $('brake').classList.toggle('down', !!braking);
}
function showDriver() {
  document.body.classList.toggle('motoring', driving);
  document.body.classList.toggle('incab', inCab());
  $('cockpit').hidden = !driving;
  $('glass').hidden = $('mirror').hidden = !inCab();
  $('stick').textContent = drive.lever === 1 ? 'D' : 'R';
  $('stick').classList.toggle('reverse', drive.lever < 0);
}
function driverControls() {
  let ring = $('rim');
  function angleTo(e, b) {
    return atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2);
  }
  ring.onpointerdown = (e) => {
    if (drive.pull !== null) return;
    let b = ring.getBoundingClientRect();
    ring.setPointerCapture(e.pointerId);
    const r = hypot(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2);
    drive.pull = {
      id: e.pointerId,
      a: angleTo(e, b),
      b,
      x: e.clientX,
      y: e.clientY,
      center: r < b.width * 0.21,
    };
    drive.pointer = drive.angle;
  };
  ring.onpointermove = (e) => {
    let q = drive.pull;
    if (!q || q.id !== e.pointerId) return;
    let a = angleTo(e, q.b);
    if (q.center) drive.pointer = clamp((e.clientX - q.x) / (0.35 * q.b.width), -1, 1);
    else drive.pointer = clamp(drive.pointer + wrap(a - q.a) / 1.96, -1, 1);
    q.a = a;
  };
  ring.onpointerup = (e) => {
    let q = drive.pull;
    if (q && q.id === e.pointerId && q.center && hypot(e.clientX - q.x, e.clientY - q.y) < 5) horn();
  };
  ring.onlostpointercapture = (e) => {
    if (drive.pull?.id === e.pointerId) {
      drive.pull = null;
      drive.pointer = 0;
    }
  };
  for (let [id, k] of [
    ['accelerate', 'gas'],
    ['brake', 'brake'],
  ]) {
    let el = $(id);
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      drive[k] = 1;
    };
    el.onlostpointercapture = () => (drive[k] = 0);
    el.oncontextmenu = (e) => e.preventDefault();
  }
  $('stick').onclick = () => setGear(-drive.lever);
  $('hornPad').onclick = horn;
  $('mirror').onclick = () => {
    yaw = park.a;
    tilt = 0.25;
    lookUntil = 0;
  };
  drawWheel();
  showDriver();
}
function drawWheel() {
  const c = $('rim').getContext('2d');
  c.save();
  c.translate(320, 320);
  const line = (r, col, w, from = 0, to = TAU) => {
    c.beginPath();
    c.arc(0, 0, r, from, to);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  };
  function fill(p, col) {
    c.fillStyle = col;
    c.fill(new Path2D(p));
  }
  let grad = c.createLinearGradient(0, -310, 0, 310);
  ['#5b6265', '#313438', '#121517', '#343639', '#151719'].forEach((f, j) => grad.addColorStop(j / 4, f));
  line(275, '#0e1012', 84);
  line(275, grad, 76);
  line(303, '#ffffff19', 3);
  line(243, '#070a0c', 5);
  c.setLineDash([7, 6]);
  line(249, '#a48869', 3);
  c.setLineDash([]);
  line(275, '#ffbe38', 74, -PI / 2 - 0.036, -PI / 2 + 0.036);
  for (let a of [-1, 1]) {
    c.save();
    c.scale(a, 1);
    fill('M 60 -44 L 267 -77 Q 245 -10 272 52 L 165 54 Q 121 52 85 105 Z', grad);
    fill('M 61 -40 L 249 -65 L 244 -46 L 102 -12 L 96 66 Z', '#afb0a6');
    fill('M 110 -8 L 229 -42 L 227 26 L 116 41 Z', '#12181c');
    for (let i = 0; i < 3; i++) {
      c.fillStyle = '#31383c';
      c.fillRect(128 + i * 33, -12, 27, 32);
      c.fillStyle = '#d6dbd6';
      c.fillRect(134 + i * 33, 2, 14, 3);
    }
    c.restore();
  }
  fill('M -90 67 L -53 262 L 53 262 L 90 67 Z', grad);
  fill('M -65 79 L -36 237 L 36 237 L 65 79 L 34 111 L 18 208 L -18 208 L -34 111 Z', '#93999c');
  line(98, '#15171a', 24);
  c.fillStyle = '#272d31';
  c.beginPath();
  c.arc(0, 0, 100, 0, TAU);
  c.fill();
  line(99, '#454748', 2);
  line(53, '#d0c4a8', 5);
  line(46, '#080d0e', 6);
  c.fillStyle = '#f0d8a8';
  c.font = '800 39px Hindi';
  c.textAlign = 'center';
  c.fillText('मऊ', 0, 16);
  c.fillStyle = '#9ea3a4';
  c.font = '800 12px DM';
  c.fillText('H O R N', 0, 80);
  c.restore();
}
let cabinKey = '';
function drawCockpit() {
  if (!driving) return;
  $('rim').style.transform = 'rotate(' + drive.angle * 130 + 'deg)';
  let speed = round(abs(velocity) * 3.6);
  if (!inCab()) {
    $('kmh').textContent = speed;
    return;
  }
  let cv = $('glass'),
    w = innerWidth,
    h = innerHeight,
    wide = w > 800 && h > 530,
    compact = h < 530,
    vertical = w <= 660;
  let key = [w, h, drive.lever, speed, cfg.model, cfg.light, cfg.paint, drive.brake].join(':');
  if (cabinKey === key) return;
  cabinKey = key;
  let ratio = min(devicePixelRatio, 1.5);
  if (cv.width !== round(w * ratio) || cv.height !== round(h * ratio)) {
    cv.width = round(w * ratio);
    cv.height = round(h * ratio);
  }
  let c = cv.getContext('2d');
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  c.clearRect(0, 0, w, h);
  let rim = $('rim').getBoundingClientRect(),
    cx = rim.x + rim.width / 2;
  let top = h * (vertical ? 0.71 : compact ? 0.745 : 0.72);
  function gradient(y, b, colors) {
    let g = c.createLinearGradient(0, y, 0, b);
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  }
  function path(s, col) {
    c.fillStyle = col;
    c.fill(new Path2D(s));
  }
  function rect(x, y, w, h, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  const dash = gradient(top - 24, h, ['#565b5e', '#252a2e', '#191d20', '#121518']),
    chrome = gradient(top, top + 80, ['#7e8c8f', '#dadbd4', '#535961']);
  if (cfg.model !== 5) {
    let inset = min(w * 0.104, 112);
    for (let s of [-1, 1]) {
      c.save();
      if (s === 1) {
        c.translate(w, 0);
        c.scale(-1, 1);
      }
      path('M0 0H' + inset + 'L0 ' + h * 0.57 + 'Z', dash);
      path('M0 0H' + (inset - 12) + 'L0 ' + h * 0.48 + 'Z', '#14191b');
      c.restore();
    }
    rect(0, 0, w, compact ? 7 : 13, 0, '#181e20');
    let col = palette[cfg.paint];
    path(
      'M0 ' +
        (top + 10) +
        ' Q' +
        w * 0.5 +
        ' ' +
        (top - h * 0.105) +
        ' ' +
        w +
        ' ' +
        (top + 10) +
        'L' +
        w +
        ' ' +
        h +
        'H0Z',
      col,
    );
    path(
      'M0 ' + top + ' Q' + w * 0.52 + ' ' + (top - h * 0.042) + ' ' + w + ' ' + top + 'V' + h + 'H0Z',
      dash,
    );
    rect(0, top + 32, w, 5, 0, chrome);
    rect(0, top + 39, w, 5, 0, '#121519');
    for (let j = 0; j < 2; j++) {
      let px = w * (0.13 + j * 0.48),
        y = top - 4;
      path(
        'M' + px + ' ' + y + 'l' + w * 0.22 + ' -14 l' + w * 0.045 + ' 2 l-' + w * 0.26 + ' 17 Z',
        '#13191b',
      );
    }
    if (wide) {
      let vent = w * 0.198;
      rect(vent, top + 45, w * 0.139, 52, 12, '#7c8181');
      rect(vent + 3, top + 48, w * 0.139 - 6, 46, 10, '#0e1214');
      for (let j = 0; j < 5; j++) rect(vent + 10, top + 54 + j * 8, w * 0.139 - 20, 3, 1, '#363b3f');
      rect(vent, top + 108, w * 0.139, 48, 9, '#0b1113');
      c.fillStyle = '#f6be4d';
      c.textAlign = 'center';
      c.font = '800 13px DM';
      c.fillText('UP 54   •   MAU', vent + w * 0.07, top + 137);
    }
  }
  // Keep the dials above the rim and leave room for pedal controls on touch screens.
  let radius = clamp(h * 0.069, 23, 63),
    x = wide ? cx : vertical ? w * 0.54 : w * 0.51,
    y = wide ? top + 0.24 * radius : h * (vertical ? 0.725 : 0.84);
  if (vertical) radius = min(34, w * 0.075);
  const spacing = radius * 1.65;
  rect(x - radius * 3.13, y - radius * 1.29, radius * 6.26, radius * 2.56, radius * 0.9, '#555b5b');
  rect(
    x - radius * 3.13 + 3,
    y - radius * 1.29 + 3,
    radius * 6.26 - 6,
    radius * 2.56 - 6,
    radius * 0.85,
    '#0e1519',
  );
  function dial(xx, read, limit, title) {
    c.save();
    c.translate(xx, y);
    c.scale(radius / 60, radius / 60);
    for (let [r, clr] of [
      [60, '#a3a9a6'],
      [57, '#43484a'],
      [53, '#0b1217'],
    ]) {
      c.fillStyle = clr;
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.fill();
    }
    c.textAlign = 'center';
    for (let i = 0; i <= 28; i++) {
      let r = PI * (0.76 + (i / 28) * 1.48);
      c.save();
      c.rotate(r);
      c.fillStyle = i > 24 ? '#f06139' : '#dcf4f1';
      c.fillRect(39, -1, i % 4 === 0 ? 11 : 5, 2);
      c.restore();
      if (i % 4 === 0) {
        c.font = '800 10px DM';
        c.fillStyle = '#e6eff0';
        c.fillText(round((i * limit) / 28), cos(r) * 31, sin(r) * 31 + 3);
      }
    }
    c.font = '800 9px DM';
    c.fillStyle = '#afc4c9';
    c.fillText(title, 0, 37);
    c.rotate(PI * (0.76 + min(read / limit, 1) * 1.48));
    path('M-7 -4L49 0L-7 4Z', '#ff6a43');
    rect(-5, -5, 10, 10, 5, '#ddd3ba');
    c.restore();
  }
  dial(x - spacing, speed, 140, 'km/h');
  dial(x + spacing, 0.85 + min(5.6, speed / 17), 7, '×1000');
  c.textAlign = 'center';
  c.fillStyle = '#f6fdff';
  c.font = '800 ' + round(radius * 0.85) + 'px DM';
  c.fillText(speed, x, y + radius * 0.22);
  c.font = '800 ' + max(8, round(radius * 0.23)) + 'px DM';
  c.fillStyle = '#a5b9bf';
  c.fillText('km/h', x, y + radius * 0.55);
  c.fillStyle = drive.lever > 0 ? '#6be2bd' : '#ff855e';
  c.fillText(drive.lever > 0 ? 'D' : 'R', x, y - radius * 0.56);
}
const rearCam = new T.PerspectiveCamera(26, 3.48, 0.25, 330);
let mirrorTime = -1;
function renderTrip() {
  if (lite) {
    paintLite();
    drawCockpit();
    return;
  }
  if (inCab() && (t - mirrorTime > 0.12 || mirrorTime < 0)) {
    mirrorTime = t;
    let mirror = $('rear'),
      width = min(360, innerWidth - 2),
      height = width / 3.48;
    rearCam.position.copy(cam.position);
    rearCam.lookAt(
      cam.position.x - sin(park.a) * 12,
      cam.position.y - 0.42,
      cam.position.z + cos(park.a) * 12,
    );
    gpu.setScissorTest(true);
    gpu.setViewport(0, 0, width, height);
    gpu.setScissor(0, 0, width, height);
    const shadows = gpu.shadowMap.autoUpdate;
    gpu.shadowMap.autoUpdate = false;
    gpu.render(scene, rearCam);
    gpu.shadowMap.autoUpdate = shadows;
    const ratio = gpu.getPixelRatio();
    mirror
      .getContext('2d')
      .drawImage(
        gpu.domElement,
        0,
        gpu.domElement.height - height * ratio,
        width * ratio,
        height * ratio,
        0,
        0,
        mirror.width,
        mirror.height,
      );
    gpu.setScissorTest(false);
    gpu.setViewport(0, 0, innerWidth, innerHeight);
  }
  gpu.render(scene, cam);
  drawCockpit();
}
