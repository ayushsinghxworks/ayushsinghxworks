const keys = new Set(),
  joy = { x: 0, y: 0 };
let inputs = {},
  fast = false,
  drag = null,
  lookUntil = 0,
  active = null,
  goal = null,
  t = 0,
  paused = false,
  trailing = 0,
  trailClock = 0;
function resetKeys() {
  resetDrive();
  keys.clear();
  fast = false;
  drag = null;
  joy.x = joy.y = 0;
  $('knob').style.transform = 'none';
}
function setVehicle(m, paint = cfg.paint) {
  cfg.model = m;
  cfg.paint = paint;
  garage();
  save();
}
function carBlocked(x, z, a) {
  const r = widths[cfg.model] * 0.52,
    u = lengths[cfg.model] * 0.5 - r;
  const test = (x, z, r) => blocked(x, z, r) || dividerHit(x, z, r) || parkedHit(x, z, r);
  if (test(x, z, r)) return true;
  for (const sign of [-1, 1]) {
    if (test(x + sin(a) * u * sign, z - cos(a) * u * sign, r * 0.89)) return true;
  }
  return false;
}
function moveCarToPlayer() {
  let a = foot.a;
  for (let k of [0, 1, -1, 2, -2, 3, -3, 4]) {
    let x = foot.x + sin(a + k * 0.785) * 4,
      z = foot.z - cos(a + k * 0.785) * 4;
    if (!carBlocked(x, z, a)) {
      Object.assign(park, { x, z, a });
      return;
    }
  }
  Object.assign(park, foot);
}
function enter() {
  if (quiz) return;
  if (driving) {
    if (abs(velocity) > 3) {
      velocity = 0;
      toast('Stopped · tap Get out again');
      return;
    }
    let found = false;
    for (let a of [1, -1, 0, 2]) {
      let angle = park.a + (a * PI) / 2,
        d = abs(a) === 1 ? widths[cfg.model] * 0.5 + 1 : lengths[cfg.model] * 0.5 + 1,
        x = park.x + d * sin(angle),
        z = park.z - d * cos(angle);
      if (!blocked(x, z, 0.35) && !parkedHit(x, z, 0.35)) {
        Object.assign(foot, { x, z, a: park.a });
        found = true;
        break;
      }
    }
    if (!found) {
      toast('Move to an open space to get out');
      return;
    }
    driving = false;
    velocity = 0;
  } else {
    if (dist(foot, park) > 6) {
      moveCarToPlayer();
      toast('Your ' + models[cfg.model].toLowerCase() + ' is here');
      return;
    }
    if (carBlocked(park.x, park.z, park.a)) moveCarToPlayer();
    driving = true;
    yaw = park.a;
    lookUntil = 0;
  }
  mode = driving ? (cfg.driverView ?? 1) : 0;
  drive.lever = 1;
  mirrorTime = -1;
  tilt = 0.25;
  resetKeys();
  refresh();
}
function move(dt) {
  if (lite && !driving) yaw = 0;
  if (quiz) return;
  let dx = clamp(
    (keys.has('d') || keys.has('arrowright') ? 1 : 0) -
      (keys.has('a') || keys.has('arrowleft') ? 1 : 0) +
      joy.x,
    -1,
    1,
  );
  let dy = clamp(
    (keys.has('w') || keys.has('arrowup') ? 1 : 0) - (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - joy.y,
    -1,
    1,
  );
  let turbo = fast || keys.has('shift'),
    p = me(),
    X = 0,
    Z = 0;
  const heading = p.a;
  if (driving) {
    driveStep(dt, dx, dy);
    X = sin(p.a) * velocity * dt;
    Z = -cos(p.a) * velocity * dt;
  } else {
    let n = hypot(dx, dy),
      s = (dt * (turbo ? 8.6 : 4.3)) / max(1, n);
    X = (dx * cos(yaw) + dy * sin(yaw)) * s;
    Z = (dx * sin(yaw) - dy * cos(yaw)) * s;
    if (n > 0.05) {
      p.a += wrap(atan2(X, -Z) - p.a) * min(1, dt * 15);
      walk += hypot(X, Z) * 1.92;
    } else walk += wrap(-walk) * min(1, dt * 14);
  }
  let radius = driving ? widths[cfg.model] * 0.52 : 0.28;
  let free = (x, z) => {
    if (driving) return !carBlocked(x, z, p.a);
    if (blocked(x, z, radius) || parkedHit(x, z, radius)) return false;
    let a = x - park.x,
      b = z - park.z;
    return (
      abs(a * cos(park.a) + b * sin(park.a)) > widths[cfg.model] / 2 + 0.15 ||
      abs(b * cos(park.a) - a * sin(park.a)) > lengths[cfg.model] / 2 + 0.13
    );
  };
  if (X || Z) {
    if (free(p.x + X, p.z + Z)) {
      p.x += X;
      p.z += Z;
    } else if (!driving) {
      if (free(p.x + X, p.z)) p.x += X;
      if (free(p.x, p.z + Z)) p.z += Z;
    } else {
      p.a = heading;
      drive.kick = min(1, abs(velocity) * 0.12);
      velocity *= 0.15;
    }
  }
  stream(p);
}
function view() {
  let p = me(),
    length = driving ? lengths[cfg.model] : 0,
    aim = driving ? (cfg.model === 4 ? 2.15 : 1.24) : 1.25;
  let r = mode === 2 ? 36 : mode === 1 ? 0 : driving ? 5.8 + length * 0.83 : cam.aspect < 0.72 ? 7.1 : 5.25,
    angle = mode === 2 ? 1.11 : mode === 1 ? tilt - 0.22 : tilt;
  let dx = sin(yaw),
    dz = -cos(yaw);
  let indoors =
    !driving &&
    (stationInside(p) ||
      [2, 5, 6, 11].some((i) => {
        let s = spots[i];
        return p.z < s.z - 2.3 && p.z > s.z - 14.8 && abs(p.x - s.x) < (i === 3 ? 20 : i === 2 ? 17.5 : 11.5);
      }));
  if (!driving && mode === 0 && dist(p, spots[3]) < 18 && !indoors) r += 2.85;
  if (indoors && mode === 0) {
    r = 2.85;
    angle = min(0.29, angle);
  }
  if (mode === 0)
    for (let i = 0.45; i < r; i += 0.25)
      if (blocked(p.x - i * dx * cos(angle), p.z - i * dz * cos(angle), 0.08)) {
        r = max(0.25, i - 0.25);
        break;
      }
  if (mode === 0 && r < 0.85) player.visible = false;
  if (mode === 1) {
    aim = driving ? [1.34, 1.31, 1.68, 1.57, 2.33, 1.75][cfg.model] : 1.7;
    player.visible = false;
  }
  cam.position.set(p.x - r * dx * cos(angle), aim + r * sin(angle), p.z - r * dz * cos(angle));
  cam.lookAt(p.x + 5 * dx, aim + (0.13 - angle * 0.35) * 5, p.z + 5 * dz);
  if (mode === 1) cam.lookAt(p.x + 5 * dx, aim - tanSafe(angle) * 5, p.z + 5 * dz);
  if (mode === 2) cam.lookAt(p.x, 0, p.z);
  car.visible = !inCab();
  if (inCab()) {
    let off = [0.39, 0.35, 0.44, 0, 0.77, 0][cfg.model],
      forward = [0.2, 0.24, 0.35, 0.41, 3.55, 0.04][cfg.model];
    cam.position.set(
      p.x + off * cos(p.a) + forward * sin(p.a),
      aim + drive.kick * 0.07,
      p.z + off * sin(p.a) - forward * cos(p.a),
    );
    let pitch = clamp(tilt - 0.12, -0.54, 0.62);
    cam.lookAt(cam.position.x + dx * 5, cam.position.y - 5 * Math.tan(pitch), cam.position.z + dz * 5);
  }

  sky.position.copy(cam.position);
  sun.position.set(round(p.x) - 45, cfg.light === 1 ? 26 : 62, round(p.z) + 26);
  sun.target.position.set(round(p.x), 0, round(p.z));
}
function tanSafe(a) {
  return Math.tan(clamp(a, -1.35, 1.35));
}
function camera() {
  if (quiz) return;
  if (lite) {
    mode = mode === 2 ? 0 : 2;
    toast(mode === 2 ? 'Wide view' : 'Close view');
    return;
  }
  mode = (mode + 1) % 3;
  tilt = 0.25;
  showDriver();
  toast(['Follow camera', driving ? 'Driver view' : 'First person', 'Bird’s-eye view'][mode]);
}
function jump(x, z, a = 0) {
  stream({ x, z });
  let find = (x, z, r) => {
    for (let d = 0; d < 36; d += 1.8)
      for (let k = 0; k < 12; k++) {
        let u = x + d * sin((k * PI) / 6),
          v = z + d * cos((k * PI) / 6);
        if (!blocked(u, v, r)) return { x: u, z: v, a };
      }
    return { x, z, a };
  };
  driving = false;
  velocity = 0;
  mode = 0;
  yaw = a;
  tilt = 0.25;
  Object.assign(foot, find(x, z, 0.4));
  Object.assign(park, find(x - 3 * cos(a) - 2 * sin(a), z - 3 * sin(a) + 2 * cos(a), 1.28));
  if (dist(foot, park) < 2.4) moveCarToPlayer();
  populate();
  closePanel();
  goal = null;
  refresh();
}
function visit(i) {
  if (quiz) return;
  delivery = null;
  let s = spots[i];
  if (i === 0) jump(startPos.x, startPos.z, startPos.a);
  else if (i === 3) stationVisit();
  else if (i === 8) jump(s.x, s.z, PI);
  else if (i === 15) {
    let l = nearRoad(s.x, s.z)[1],
      a = wrap(l.a + PI / 2);
    if (abs(a) > PI / 2) a = wrap(a + PI);
    jump(s.x, s.z, a);
  } else jump(s.x, s.z + ([2, 5, 6, 11].includes(i) ? 8.1 : 4.2));
  if (i === 2) Object.assign(park, { x: 82, z: -464, a: 0.18 });
  toast(s.name);
}
function go(s) {
  if (delivery) return runInfo();
  goal = s;
  closePanel();
  refresh();
}
let lastFrame = 0,
  lastUI = -1;
function frame(ms) {
  let dt = clamp((ms - lastFrame) / 1000, 0, 0.085);
  lastFrame = ms;
  if (!paused) {
    t += dt;
    move(dt);
    if (!lite) {
      animatePeople(dt, t);
      view();
    }
    if (t - lastUI > 0.09) {
      refresh();
      lastUI = t;
    }
    renderTrip();
  }
  requestAnimationFrame(frame);
}
function controls() {
  window.addEventListener('resize', () => {
    resize();
    if ($('big')) paintMap();
  });
  window.addEventListener('blur', resetKeys);
  window.addEventListener('keydown', (e) => {
    let k = e.key.toLowerCase();
    if (k === 'escape') {
      closePanel();
      return;
    }
    if (e.target.tagName === 'INPUT') return;
    if (paused) {
      if (k === 'm' || k === 'c' || k === 'r') closePanel();
      return;
    }
    if (k === ' ' || k.startsWith('arrow')) e.preventDefault();
    if (e.repeat) return;
    keys.add(k);
    ({
      e: enter,
      f: action,
      v: camera,
      m: citymap,
      r: radio,
      c: tune,
      h: horn,
      g: () => {
        if (driving) setGear(-drive.lever);
      },
      b: trail,
    })[k]?.();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  let can = $('game');
  can.onpointerdown = (e) => {
    if (lite) return;
    can.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  can.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    let u = e.clientX - drag.x,
      v = e.clientY - drag.y;
    yaw -= u * 0.006;
    tilt = clamp(tilt + v * 0.004, mode === 1 ? -0.74 : -0.09, 1.24);
    lookUntil = t + 1.5;
    drag.x = e.clientX;
    drag.y = e.clientY;
  };
  can.onlostpointercapture = () => (drag = null);
  let j = $('joy');
  j.onpointerdown = (e) => {
    j.setPointerCapture(e.pointerId);
    j.onpointermove(e);
  };
  j.onpointermove = (e) => {
    if (!j.hasPointerCapture(e.pointerId)) return;
    let q = j.getBoundingClientRect(),
      x = e.clientX - q.left - q.width / 2,
      y = e.clientY - q.top - q.height / 2,
      s = max(34, hypot(x, y));
    joy.x = x / s;
    joy.y = y / s;
    $('knob').style.transform = 'translate(' + joy.x * 33 + 'px,' + joy.y * 33 + 'px)';
  };
  j.onlostpointercapture = () => {
    joy.x = joy.y = 0;
    $('knob').style.transform = 'none';
  };
  $('fast').onpointerdown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    fast = true;
  };
  $('fast').onlostpointercapture = () => (fast = false);
  for (let [id, fn] of Object.entries({
    city: citymap,
    mini: citymap,
    mapkey: citymap,
    map: citymap,
    camera,
    tune,
    radio,
    trail,
    action,
    enter,
    nav: () => {
      if (quiz) return citymap();
      if (delivery) return runInfo();
      goal = null;
      refresh();
    },
  }))
    $(id).onclick = (e) => {
      e.currentTarget.blur();
      fn();
    };
  $('veil').onclick = (e) => {
    if (e.target === $('veil')) closePanel();
  };
}
async function init() {
  resize();
  lighting();
  indexMap();
  if (lite) {
    serviceLots();
    initLite();
  } else {
    const fonts = ['800 24px DM', '800 24px Hindi', '500 14px DM'];
    await Promise.all([loadSurfaces(), ...fonts.map((spec) => document.fonts?.load(spec).catch(() => {}))]);
    surfaceLight();
    drawAtlas();
    pavementMaterials();
    ground();
    skyDetails();
    shadows();
    hero();
    railYard();
    serviceLots();
    cityFurniture();
    decorate();
    stream(foot);
    dress();
    garage();
    populate();
  }
  driverControls();
  controls();
  setupUI();
  frame(0);
  $('loading').hidden = true;
  if (lite) toast('Mau Lite · ' + (smallScreen ? 'Drag the joystick to walk' : 'Press W A S D to walk'));
}
Promise.resolve()
  .then(init)
  .catch((e) => {
    console.error(e);
    if (!lite) switchGraphics('lite');
    else bootError();
  });
