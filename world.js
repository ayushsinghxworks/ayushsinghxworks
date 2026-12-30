'use strict';
const T = THREE,
  $ = (id) => document.getElementById(id),
  { sin, cos, PI, atan2, hypot, floor, abs, min, max, round } = Math,
  TAU = 2 * PI,
  clamp = (v, a, b) => max(a, min(b, v)),
  mix = (a, b, t) => a + (b - a) * t,
  wrap = (a) => atan2(sin(a), cos(a));
let seed = 15;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const pick = (a) => a[floor(rand() * a.length)],
  dist = (a, b) => hypot(a.x - b.x, a.z - b.z);
let cfg = { model: 0, paint: 0, shirt: 1, light: 0, tag: 'मऊ साड़ी घर', crowd: 1, quality: 1, volume: 0.35 },
  stamps = [],
  best = 0;
try {
  let save = JSON.parse(localStorage.mauCity4);
  Object.assign(cfg, save.cfg);
  stamps = save.stamps || [];
  best = save.best || 0;
} catch {}
function save() {
  try {
    localStorage.mauCity4 = JSON.stringify({ cfg, stamps, best });
  } catch {}
}
const palette = ['#ffac27', '#159889', '#c6463e', '#f6eed5', '#346498', '#ed733f', '#453b52', '#f08095'];
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(61, 1, 0.12, 350);
$('game').addEventListener('webglcontextcreationerror', () => {
  $('loading').textContent =
    'This game needs WebGL. Enable hardware acceleration or open it in another browser.';
});
const gpu = new T.WebGLRenderer({
  canvas: $('game'),
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
});
gpu.shadowMap.enabled = true;
gpu.shadowMap.type = T.PCFShadowMap;
scene.fog = new T.FogExp2(0xffebce, 0.0096);
const skyLight = new T.HemisphereLight(0xfff5e4, 0xffdfc8, 1.87),
  sun = new T.DirectionalLight(0xffebc3, 2.08);
scene.add(skyLight, sun, sun.target);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -42, right: 42, bottom: -42, top: 42, near: 0.5, far: 200 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = -0.00026;
sun.shadow.normalBias = 0.035;
sun.shadow.mapSize.set(1536, 1536);
const sky = new T.Mesh(
  new T.SphereGeometry(285, 32, 18),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { zen: { value: new T.Color() }, edge: { value: new T.Color() }, sunset: { value: 0 } },
    vertexShader:
      'varying vec3 p;void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 zen,edge;uniform float sunset;void main(){
vec3 d=normalize(p);float t=smoothstep(-.04,.64,d.y);vec3 c=mix(edge,zen,pow(t,.55));float f=max(dot(d,normalize(vec3(.62,.32,-1.))),0.);c+=vec3(1.,.72,.3)*(pow(f,36.)*.34+smoothstep(.9988,.9992,f));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  }),
);
scene.add(sky);
function resize() {
  gpu.setPixelRatio(min(devicePixelRatio, [0.8, 1.4, 2][cfg.quality]));
  gpu.setSize(innerWidth, innerHeight, false);
  gpu.shadowMap.enabled = cfg.quality > 0;
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
}
function lighting() {
  let [zen, edge, light, ambient, ground, i, j] = [
    ['#45ace9', '#fff0cd', '#fff1cf', '#deefff', '#ffdab6', 2.04, 1.88],
    ['#867ac2', '#ffc27b', '#ffad5c', '#ffe0e3', '#e9b5ac', 1.92, 1.7],
    ['#17274a', '#726c91', '#a9c5ff', '#a0a9e0', '#e6a480', 1.35, 1.14],
  ][cfg.light];
  sky.material.uniforms.zen.value.set(zen);
  sky.material.uniforms.edge.value.set(edge);
  scene.fog.color.set(edge);
  sun.color.set(light);
  skyLight.color.set(ambient);
  skyLight.groundColor.set(ground);
  sun.intensity = i;
  skyLight.intensity = j;
  scene.fog.density = [0.014, 0.009, 0.007][cfg.quality];
}
const atlas = document.createElement('canvas');
atlas.width = 2048;
atlas.height = 2048;
const tex = new T.CanvasTexture(atlas);
tex.colorSpace = T.SRGBColorSpace;
tex.anisotropy = 2;
const mat = new T.MeshLambertMaterial({ vertexColors: true, map: tex, side: T.DoubleSide });
const paving = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
function pave() {
  let c = document.createElement('canvas');
  c.width = c.height = 256;
  let a = c.getContext('2d');
  a.fillStyle = '#f8f8f8';
  a.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 15500; i++) {
    a.fillStyle = rand() < 0.46 ? '#ffffff' : '#56565632';
    let w = rand() * 1.9;
    a.fillRect(rand() * 256, rand() * 256, w, w);
  }
  for (let j = 0; j < 10; j++) {
    a.strokeStyle = '#60606011';
    a.beginPath();
    let x = rand() * 256,
      y = rand() * 256;
    a.moveTo(x, y);
    for (let k = 0; k < 5; k++) {
      x += rand() * 13 - 3;
      y += rand() * 16 - 8;
      a.lineTo(x, y);
    }
    a.stroke();
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  paving.map = tex;
}
function paveMesh() {
  let mesh = finish(paving),
    g = mesh.geometry,
    p = g.attributes.position,
    uv = g.attributes.uv;
  for (let j = 0; j < p.count; j++) uv.setXY(j, p.getX(j) * 0.21, p.getZ(j) * 0.21);
  mesh.receiveShadow = true;
  return mesh;
}
function skyDetails() {
  let clouds = new T.Group();
  start();
  seed = 773;
  for (let i = 0; i < 18; i++) {
    let a = (TAU * i) / 18,
      h = 35 + rand() * 55;
    for (let j = 0; j < 7; j++)
      ball(
        sin(a) * 193 + (j - 3) * 6,
        h + rand() * 5,
        cos(a) * 193 + rand() * 8,
        13 + rand() * 12,
        2 + rand() * 10,
        14,
        0xfff8ee,
      );
  }
  let g = finish(
    new T.MeshBasicMaterial({
      color: 0xfff9ee,
      fog: false,
      transparent: true,
      opacity: 0.33,
      depthWrite: false,
      side: T.FrontSide,
    }),
  );
  clouds.add(g);
  sky.add(clouds);
}
const colorCache = new Map();
function rgb(c) {
  if (!colorCache.has(c)) colorCache.set(c, new T.Color(c));
  return colorCache.get(c);
}
const signs = [
  ['चाय • समोसा', 'SHAHI CHAI   •   ₹ 10', '#b83626', '#fff4ce'],
  ['मऊ साड़ी घर', 'MAU SAREES  •  HANDLOOM', '#125452', '#ffe9a5'],
  ['भारत मेडिकल', '+  MEDICAL STORE  +', '#f6f9ee', '#108778'],
  ['मिठाई भण्डार', 'SWEETS  &  NAMKEEN', '#ffbb27', '#972e28'],
  ['जनता वस्त्रालय', 'JANTA TEXTILES', '#2b548d', '#fef7e4'],
  ['मोबाइल सेंटर', 'MOBILE   •   REPAIR', '#752649', '#fffbea'],
  ['किताब घर', 'BOOKS & STATIONERY', '#f6dc9a', '#214461'],
  ['पूर्वांचल मोटर्स', 'BIKE  •  SERVICE', '#cf492d', '#fff1cf'],
  ['मऊ जंक्शन', 'MAU JUNCTION   •  مؤ جنکشن', '#ffca33', '#202127'],
  ['सब्ज़ी मंडी', 'SABJI MANDI  •  MAU', '#196c48', '#fff4c1'],
  ['मऊ बस स्टेशन', 'MAU BUS STAND', '#224976', '#fff'],
  ['आजमगढ़ मोड़', 'AZAMGARH MORH', '#116257', '#fff'],
  ['गाज़ीपुर तिराहा', 'GHAZIPUR TIRAHA', '#126657', '#fff'],
  ['बाल निकेतन', 'BAL NIKETAN TIRAHA', '#116257', '#fff'],
  ['भीटी चौराहा', 'BHITI CHAURAHA', '#116257', '#fff'],
  ['डी.सी.एस.के.', 'DCSK PG COLLEGE', '#a64331', '#fff4da'],
  ['संगीत पैलेस', 'SANGEET PALACE', '#942c46', '#ffdb86'],
  ['अम्बेडकर स्टेडियम', 'AMBEDKAR STADIUM', '#227861', '#fff'],
  ['स्वदेशी कॉटन मिल', 'SWADESHI COTTON MILL', '#924730', '#ffe2b4'],
  ['मऊ  •  वाराणसी', 'MAU   EXPRESS', '#242c38', '#ffc34a'],
  ['मऊ   •   आज़मगढ़', 'U.P. ROADWAYS', '#267258', '#fff'],
  ['मऊ   •   गोरखपुर', 'U.P. ROADWAYS', '#bb3924', '#fff'],
  ['हॉर्न प्लीज़', 'HORN   PLEASE', '#ffa82a', '#3d2f32'],
  ['UP 54 AT 1926', '', '#ffce50', '#232933'],
  ['राजारामपुरा', 'RAJARAMPURA ROAD', '#14645c', '#fff'],
  ['ब्रह्मबाबा तालाब', 'BRAHMBABA TALAB', '#116257', '#fff'],
  ['सोनिधापा मैदान', 'SONI DHAPA GROUND', '#116257', '#fff'],
  ['नई सब्ज़ी मंडी', 'NEW SABJI MANDI', '#116257', '#fff'],
  ['पान भण्डार', 'PAAN & COLD DRINKS', '#862e25', '#ffdc61'],
  ['जनरल स्टोर', 'GENERAL STORE', '#1e7089', '#fff'],
  ['मऊ की शान', 'SAREE  FESTIVAL', '#932b55', '#ffdf83'],
  ['टंडन पैलेस', 'TONDON PALACE', '#254361', '#fff2d0'],
  ['बुनकर मेला', 'MAU  •  TEXTILE  FAIR', '#005b59', '#ffc95f'],
  ['शाम-ए-मऊ', 'SANGEET PALACE', '#8e2641', '#ffc93e'],
  ['क्रिकेट कप', 'T20   •   MAU', '#29559b', '#fff2bd'],
  ['मऊ महोत्सव', 'TAMSA  NIGHTS', '#e25227', '#fff5cf'],
  ['रामपुर चकिया', 'RAMPUR CHAKIA RD', '#116257', '#fff'],
  ['मऊ दर्शन', 'CITY  TOUR', '#e67b28', '#ffefc2'],
  ['तमसा नदी', 'TAMSA RIVER', '#275581', '#ffffff'],
  ['बलिया मोड़', 'BALLIA MORH', '#116257', '#fff'],
];
let customPoster = null;
function drawAtlas() {
  let c = atlas.getContext('2d');
  c.fillStyle = 'white';
  c.fillRect(0, 0, 2048, 2048);
  signs[1][0] = cfg.tag;
  signs[23][0] = cfg.plate || 'UP 54 AT 1926';
  signs.forEach(([h, e, b, f], i) => {
    c.save();
    c.translate((i % 4) * 512, floor(i / 4) * 192);
    c.fillStyle = b;
    c.fillRect(0, 0, 512, 192);
    c.fillStyle = c.strokeStyle = f;
    c.lineWidth = 4;
    c.strokeRect(9, 9, 494, 174);
    c.textAlign = 'center';
    c.font = '800 ' + (e ? 78 : 66) + 'px DM,Hindi,sans-serif';
    c.fillText(h, 256, e ? 102 : 120, 460);
    c.font = '800 32px DM,Hindi,sans-serif';
    c.fillText(e, 256, 157, 449);
    c.restore();
  });
  for (let i = 0; i < 4; i++) {
    let [h, e, b, f] = signs[32 + i];
    c.save();
    c.translate(i * 256, 1920);
    c.scale(1, 0.25);
    c.fillStyle = b;
    c.fillRect(0, 0, 256, 512);
    c.strokeStyle = f;
    c.lineWidth = 7;
    c.strokeRect(10, 10, 236, 492);
    c.fillStyle = f;
    c.textAlign = 'center';
    c.font = '800 50px Hindi';
    c.fillText(h, 128, 93, 222);
    for (let j = 0; j < 18; j++) {
      c.save();
      c.translate(128, 250);
      c.rotate((j * PI) / 9);
      c.fillRect(-6, 64, 12, 51);
      c.restore();
    }
    c.beginPath();
    c.arc(128, 250, 56, 0, TAU);
    c.fill();
    c.save();
    c.translate(128, 250);
    c.fillStyle = c.strokeStyle = b;
    if (i === 0) {
      c.rotate(-0.42);
      c.fillRect(-27, -36, 54, 72);
      c.fillStyle = f;
      for (let j = -28; j < 33; j += 12) c.fillRect(-27, j, 54, 4);
    }
    if (i === 1) {
      c.font = '800 84px DM';
      c.fillText('♫', 0, 25);
    }
    if (i === 2) {
      c.rotate(0.63);
      c.fillRect(-18, -28, 21, 65);
      c.fillRect(-12, -51, 9, 27);
      c.beginPath();
      c.arc(20, 0, 11, 0, TAU);
      c.fill();
    }
    if (i === 3) {
      c.beginPath();
      c.moveTo(-40, 20);
      c.lineTo(0, -27);
      c.lineTo(40, 20);
      c.fill();
      c.fillRect(-5, -38, 7, 40);
    }
    c.restore();
    c.font = '800 28px DM';
    c.fillText(e, 128, 422, 224);
    c.fillText('★   ★   ★', 128, 474);
    c.restore();
  }
  if (customPoster) c.drawImage(customPoster, 0, 1920, 256, 128);
  tex.needsUpdate = true;
}
const unit = new T.BoxGeometry().toNonIndexed(),
  stone = new T.IcosahedronGeometry(1, 0),
  tire = new T.CylinderGeometry(1, 1, 1, 12).rotateZ(PI / 2).toNonIndexed(),
  cyl = new T.CylinderGeometry(1, 1, 1, 10).toNonIndexed();
let batch,
  ox = 0,
  oz = 0,
  cs = 1,
  sn = 0;
function start() {
  batch = { p: [], n: [], c: [], u: [] };
  at(0, 0);
}
function at(x, z, a = 0) {
  ox = x;
  oz = z;
  cs = cos(a);
  sn = sin(a);
}
function finish(material = mat) {
  const g = new T.BufferGeometry();
  for (let [k, v] of Object.entries({ position: 'p', normal: 'n', color: 'c', uv: 'u' }))
    g.setAttribute(k, new T.Float32BufferAttribute(batch[v], v === 'u' ? 2 : 3));
  const mesh = new T.Mesh(g, material);
  mesh.castShadow = mesh.receiveShadow = material === mat;
  return mesh;
}
function shape(geo, x, y, z, w, h, d, col, ang = 0, tag = -1) {
  const { p, n, c, u } = batch,
    { position, normal } = geo.attributes,
    a = position.array,
    b = normal.array,
    cl = rgb(col),
    cx = ox + x * cs - z * sn,
    cz = oz + x * sn + z * cs,
    C = cs * cos(ang) - sn * sin(ang),
    S = sn * cos(ang) + cs * sin(ang);
  for (let i = 0; i < a.length; i += 3) {
    let dx = a[i] * w,
      dz = a[i + 2] * d;
    p.push(cx + dx * C - dz * S, y + a[i + 1] * h, cz + dx * S + dz * C);
    n.push(b[i] * C - b[i + 2] * S, b[i + 1], b[i] * S + b[i + 2] * C);
    c.push(cl.r, cl.g, cl.b);
    if (tag < 0) u.push(0.85, 0.028);
    else if (tag >= 100) u.push(((tag - 100) * 256 + 128 + a[i] * 248) / 2048, (64 + a[i + 1] * 121) / 2048);
    else
      u.push(
        ((tag % 4) * 512 + 256 + a[i] * 506) / 2048,
        1 - (floor(tag / 4) * 192 + 96 - a[i + 1] * 185) / 2048,
      );
  }
}
const flat = new T.PlaneGeometry().toNonIndexed();
function board(x, y, z, w, h, i, a = 0) {
  shape(flat, x, y, z, w, h, 1, 0xffffff, a, i);
}
function box(x, y, z, w, h, d, c, a = 0) {
  shape(unit, x, y, z, w, h, d, c, a);
}
function ball(x, y, z, w, h, d, c) {
  shape(stone, x, y, z, w, h, d, c);
}
function post(x, y, z, r, h, c) {
  shape(cyl, x, y, z, r, h, r, c);
}
function line(x, y, z, X, Y, Z, r, col) {
  let v = new T.Vector3(X - x, Y - y, Z - z),
    g = unit
      .clone()
      .scale(r, v.length(), r)
      .applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()));
  shape(g, (x + X) / 2, (y + Y) / 2, (z + Z) / 2, 1, 1, 1, col);
}
function tri(a, b, c, color) {
  let v = new T.Vector3(...b)
      .sub(new T.Vector3(...a))
      .cross(new T.Vector3(...c).sub(new T.Vector3(...a)))
      .normalize(),
    q = rgb(color);
  for (let p of [a, b, c]) {
    batch.p.push(...p);
    batch.n.push(v.x, v.y, v.z);
    batch.c.push(q.r, q.g, q.b);
    batch.u.push(0.85, 0.028);
  }
}
function drop(g) {
  scene.remove(g);
  g.traverse((x) => {
    if (x.geometry) x.geometry.dispose();
  });
}
const spots = [
  ['Azamgarh Morh', 0, 0, 11, 'Look for the green Sabji Mandi sign on the west side of the junction.'],
  ['Sabji Mandi', -11, -20, 9, 'Choose a basket of fresh produce.', 'Pick fruit'],
  ['Mau Bus Stand', 87, -469, 10, 'Pick a destination board and take the wheel of a local bus.', 'Board bus'],
  ['Mau Junction', -336, -635, 8, 'Visit the station sign and collect a platform ticket.', 'Get ticket'],
  ['Ghazipur Tiraha', -151, 1007, 12, 'Take a break at the tea cart near the roundabout.', 'Order chai'],
  ['Swadeshi Cotton Mill', 48, 568, 18, 'Choose a textile pattern colour for your outfit.', 'Choose fabric'],
  ['Sangeet Palace', 742, -398, 16, 'Choose the next poster to go up at the cinema.', 'Pick poster'],
  ['Soni Dhapa Ground', 126, -708, 26, 'Time a shot in a game of street cricket.', 'Play cricket'],
  ['Brahmbaba Talab', 519, 279, 25, 'Watch the pond at sunset.', 'Watch sunset'],
  ['Bal Niketan Tiraha', 190, -1339, 13, 'The crossing between Sahadatpura Road and the way to Bhiti.'],
  ['Bhiti Chauraha', 948, -1210, 14, 'A junction on the Mau–Gorakhpur corridor.'],
  ['DCSK PG College', 111, -616, 15, 'A campus near Soni Dhapa Ground.'],
  ['Ambedkar Stadium', 625, -3130, 17, 'Explore the sports grounds north of the Tamsa.'],
  ['New Sabji Mandi', 634, -3356, 27, 'The northern market, distinct from the central Sabji Mandi.'],
  ['Rajarampura Road', -1351, -2241, 24, 'A mapped street in northwestern Mau.'],
  ['Rampur Chakia Rd', -2160, -2600, 36, 'Explore the western side of Mau.'],
  ['Tamsa crossing', 842, -1724, 38, 'Look west towards the rail crossing.'],
  ['Ballia Morh', 440, -2972, 39, 'North of the river, near the stadium and the new vegetable market.'],
].map(([name, x, z, sign, info, act], i) => ({ name, x, z, sign, info, act, i }));
const roads = [],
  cells = new Map(),
  size = 64;
const cellKey = (x, z) => floor(x / size) * 1000 + floor(z / size);
function tile(x, z) {
  let k = cellKey(x, z);
  if (!cells.has(k))
    cells.set(k, {
      k,
      x: floor(x / size) * size,
      z: floor(z / size) * size,
      blocks: [],
      items: [],
      lines: [],
    });
  return cells.get(k);
}
function edgeDist(x, z, l) {
  let s = clamp((x - l.x) * l.c + (z - l.z) * l.s, 0, l.len);
  return hypot(x - l.x - l.c * s, z - l.z - l.s * s);
}
function nearRoad(x, z) {
  let best = 1e6,
    obj = null;
  for (let l of tile(x, z).lines) {
    let d = edgeDist(x, z, l) - l.w / 2;
    if (d < best) {
      best = d;
      obj = l;
    }
  }
  return [best, obj];
}
function segments(g, fun) {
  for (let i = 1; i < g.length; i++) {
    let [x, z] = g[i - 1],
      [u, v] = g[i],
      len = hypot(u - x, v - z);
    if (len < 0.03) continue;
    let a = atan2(v - z, u - x);
    fun(x, z, a, len, cos(a), sin(a), i);
  }
}
function indexMap() {
  for (let [w, name, g] of data.roads)
    segments(g, (x, z, a, len, c, s) => {
      let l = { w, name, x, z, a, len, c, s };
      roads.push(l);
      let X = x + len * c,
        Z = z + len * s;
      for (let u = min(x, X) - 38; u <= max(x, X) + 38 + size; u += size)
        for (let v = min(z, Z) - 38; v <= max(z, Z) + 38 + size; v += size) tile(u, v).lines.push(l);
    });
  for (let r of data.roads)
    if (r[1] === 'rampur-chakiya road') {
      let [x, z] = r[2][floor(r[2].length * 0.5)];
      Object.assign(spots[15], { x, z });
    }
  let buf = new Int16Array(Uint8Array.from(rawBlocks, (c) => c.charCodeAt(0)).buffer);
  for (let i = 0; i < buf.length; i += 5) {
    let x = buf[i] / 5,
      z = buf[i + 1] / 5;
    tile(x, z).blocks.push([x, z, buf[i + 2] / 10, buf[i + 3] / 10, buf[i + 4] / 10000]);
  }
}
