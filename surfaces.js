// The two original contact sheets are embedded in index.html. Interpret the
// satellite classification locally, without a remote tile service or API key.
const atlasRegions = new Map();
const coverMap = document.createElement('canvas'),
  terrainMap = document.createElement('canvas');
const materials = [],
  landScale = [10515.75, 9418],
  landStart = [-5191.1, -5288.4];
let landTypes, landTexture;
const nightLight = { value: 0 };
const samples = [
  'data:image/webp;base64,@bazaar@',
  'data:image/webp;base64,@shops@',
  'data:image/png;base64,@land@',
];
async function loadSurfaces() {
  await Promise.all(
    samples.map(async (src, i) => {
      const im = new Image();
      im.src = src;
      await im.decode();
      materials[i] = im;
    }),
  );
  for (let sheet = 0; sheet < 2; sheet++) {
    for (let q = 0; q < 16; q++) {
      atlasRegions.set(200 + sheet * 16 + q, [
        2048 + (q % 4) * 384 + 4,
        1024 * sheet + floor(q / 4) * 256 + 4,
        376,
        248,
      ]);
    }
  }
  for (let i = 0; i < 20; i++)
    atlasRegions.set(40 + i, [2051 + (i % 4) * 512, 2051 + floor(i / 4) * 192, 506, 186]);
  for (let i = 0; i < 10; i++) atlasRegions.set(60 + i, [3587, 3 + i * 192, 506, 186]);
  for (let i = 0; i < 4; i++) atlasRegions.set(250 + i, [i * 384 + 5, 1928, 374, 370]);
  coverMap.width = terrainMap.width = 1024;
  coverMap.height = terrainMap.height = 1024;
  const g = coverMap.getContext('2d'),
    h = terrainMap.getContext('2d');
  g.drawImage(materials[2], 0, 0);
  const image = g.getImageData(0, 0, 1024, 1024),
    pixels = image.data,
    base = h.createImageData(1024, 1024);
  landTypes = new Uint8Array(1024 * 1024);
  const legend = {
    10: [0x9db881, 0x798049],
    20: [0xc2c88e, 0x919148],
    30: [0xc9d894, 0xa6a059],
    40: [0xd0dca6, 0x959c47],
    50: [0xe4ddcb, 0xc3aa89],
    60: [0xe9d6b4, 0xbdaa83],
    80: [0x78bcd2, 0x558888],
    90: [0x8eccc1, 0x729083],
  };
  for (let k = 0; k < pixels.length; k += 4) {
    const r = pixels[k],
      b = pixels[k + 2];
    // ESA 2021 v200 palette, reconstructed from the lossless indexed PNG.
    let kind =
      r === 250
        ? 50
        : r === 240
          ? 40
          : r === 0
            ? b === 200
              ? 80
              : b === 160
                ? 90
                : 10
            : r === 255
              ? b === 34
                ? 20
                : 30
              : 60;
    landTypes[k / 4] = kind;
    let [mapColor, soil] = legend[kind];
    for (let j = 0; j < 3; j++) {
      pixels[k + j] = (mapColor >> (16 - 8 * j)) & 255;
      base.data[k + j] = (soil >> (16 - 8 * j)) & 255;
    }
    base.data[k + 3] = 255;
  }
  g.putImageData(image, 0, 0);
  h.putImageData(base, 0, 0);
  landTexture = new T.CanvasTexture(terrainMap);
  landTexture.colorSpace = T.SRGBColorSpace;
}
function terrainAt(x, z) {
  let u = clamp(floor((1024 * (x - landStart[0])) / landScale[0]), 0, 1023),
    v = clamp(floor((1024 * (z - landStart[1])) / landScale[1]), 0, 1023);
  return landTypes[v * 1024 + u];
}
signs.push(
  ['दवा केन्द्र', 'PHARMACY   •   24 HOURS', '#16776d', '#fff9e7'],
  ['मऊ सर्राफ़ा', 'GOLD  •  SILVER  •  JEWELLERY', '#561432', '#f7d68a'],
  ['अमन गारमेंट्स', 'READYMADE  •  FASHION', '#173859', '#ffefba'],
  ['न्यू हेयर सैलून', 'HAIR CUT   •   SHAVING', '#234247', '#f0ede1'],
  ['पूर्वांचल हार्डवेयर', 'PAINTS  •  ELECTRICALS', '#ffcc36', '#2b334b'],
  ['किसान फल भण्डार', 'FRESH FRUIT  •  SABZI', '#135735', '#ffedbf'],
  ['शू पैलेस', 'SHOES  •  SANDALS', '#a72624', '#fff4bc'],
  ['अपना ढाबा', 'THALI  •  ROTI  •  DAL', '#d6441f', '#fffed0'],
  ['श्रृंगार घर', 'BANGLES  •  COSMETICS', '#9c1a57', '#fff4e6'],
  ['साड़ी संसार', 'PURE SILK  •  COTTON  •  MAU', '#ffda96', '#6d1c37'],
  ['जन सेवा केन्द्र', 'MOBILE  •  PRINT  •  ONLINE', '#0a5399', '#fbf9e8'],
  ['पूरब बुक डिपो', 'BOOKS  •  SCHOOL SUPPLIES', '#fff6cb', '#822b20'],
  ['स्टेशन चाय घर', 'TEA  •  SNACKS  •  MAU', '#842c1e', '#fff2cb'],
  ['शिव मिष्ठान', 'MITHAI  •  NAMKEEN', '#f6bd46', '#671e1f'],
  ['जनता किराना', 'GROCERY  •  DAILY NEEDS', '#196c52', '#fdf6cf'],
  ['सर्विस सेंटर', 'TYRES  •  SPARES', '#27406c', '#fdf5d3'],
  ['मऊ जं.', 'MAU JN.', '#ffcb34', '#201e1d'],
  ['टिकट घर', 'BOOKING OFFICE', '#25436a', '#fff'],
  ['प्लेटफॉर्म १', 'PLATFORM 1   ↑', '#1b3972', '#fff'],
  ['पूछताछ', 'ENQUIRY', '#1e3b66', '#ffe5b0'],
  ['मऊ जं०', 'MAU JN.', '#f8f4e9', '#144a76'],
  ['MAU JN.', '', '#fcfbf6', '#154577'],
  ['प्रतीक्षालय', 'WAITING HALL', '#193669', '#fff'],
  ['पार्किंग', 'AUTO   •   TAXI', '#185e77', '#fff'],
  ['पेट्रोल   •   डीज़ल', 'FUEL  STATION', '#173768', '#fff'],
  ['अस्पताल', 'HOSPITAL    +    EMERGENCY', '#08716b', '#fff'],
  ['बैंक', 'BANK   •   ATM', '#103869', '#fff'],
  ['विद्यालय', 'SCHOOL    •    MAU', '#6d241f', '#fff0c2'],
  ['उत्तर प्रदेश परिवहन', 'UPSRTC  •  MAU BUS STATION', '#f7eecf', '#a32b2a'],
  ['यात्री सहायता', 'PASSENGER  INFORMATION', '#193562', '#f3f7ec'],
);
function paintMaterials(c) {
  for (let q = 0; q < 2; q++) c.drawImage(materials[q], 2048, q * 1024, 1536, 1024);
  // Different crowns for neem-like trees and for denser shade trees.
  const oldSeed = seed;
  seed = 981;
  for (let j = 0; j < 4; j++) {
    c.save();
    c.translate(j * 384 + 192, 2112);
    c.clearRect(-191, -191, 382, 382);
    const colors = ['#253a22', '#394d29', '#52662c', '#5f7837', '#7f923c', '#99ae52', '#b0bc5d'];
    for (let q = 0; q < 82; q++) {
      let a = q * 2.4,
        r = rand() ** 0.55 * 136,
        x = cos(a) * r,
        y = sin(a) * r * 0.92,
        rad = 28 + 25 * rand(),
        shade = rand() * 2;
      for (let k = 0; k < 220; k++) {
        let t = rand() * TAU,
          d = rad * rand() ** 0.62,
          l = cos(t) * d,
          h = sin(t) * d;
        c.fillStyle = colors[clamp(floor((0.62 - h / rad) * 2 + shade + rand() * 2 - j * 0.27), 0, 6)];
        c.beginPath();
        c.ellipse(x + l, y + h, 2 + rand() * 4, 1.8 + rand() * 1.7, t, 0, TAU);
        c.fill();
      }
    }
    c.restore();
  }
  seed = oldSeed;
}
function panelUV(u, tag, x, y) {
  const [l, t, w, h] = atlasRegions.get(tag);
  u.push((l + w * (0.5 + x)) / 4096, 1 - (t + h * (0.5 - y)) / 3072);
}
function tree(x, z, k = 1) {
  let height = (4.7 + rand() * 2.25) * k;
  post(x, height * 0.37, z, 0.21 * k, height * 0.74, 0x655043);
  for (let i = 0; i < 4; i++) {
    let a = 1.57 * i + 0.31 * rand(),
      dx = cos(a) * 1.12 * k,
      dz = sin(a) * 1.12 * k;
    line(x, height * 0.36, z, x + dx, height * 0.77, z + dz, 0.125 * k, 0x5a4b3e);
    const y = height * (0.87 + rand() * 0.19),
      w = k * (4.7 + rand() * 1.35);
    for (const angle of [a + 0.1, a + 1.64])
      board(x + dx, y, z + dz, w, w * 0.88, 250 + floor(rand() * 4), angle);
  }
}
function reserveLand(x, z, r = 0) {
  let q = stationFrame({ x, z });
  return (
    services.some((s) => abs(s.bx - x) < s.r + r && abs(s.bz - z) < s.r + r) ||
    (abs(q.x) < 100 + r && q.z < 32 + r && q.z > -90 - r) ||
    (x > 65 - r && x < 149 + r && z > -495 - r && z < -449 + r) ||
    (abs(x - 519) < 19 + r && abs(z - 302) < 25 + r) ||
    (x > 109 - r && x < 212 + r && z < -668 + r && z > -767 - r) ||
    (abs(x - 634) < 27 + r && abs(z + 3356) < 22 + r) ||
    (abs(x - 48) < 24 + r && abs(z - 553) < 20 + r) ||
    (abs(x - 841) < 20 + r && abs(z + 1726) < 55 + r) ||
    (x > 566 - r && x < 672 + r && z < -3090 + r && z > -3200 - r)
  );
}

// Keep the shader in the same draw calls as the geometry. Emission belongs
// only to shop stock, illuminated signs, lamps and station boards.
function surfaceLight() {
  mat.alphaTest = 0.34;
  mat.onBeforeCompile = (s) => {
    s.uniforms.night = nightLight;
    s.vertexShader =
      'varying vec3 mauLocal;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nmauLocal=position;');
    s.fragmentShader =
      'uniform float night;varying vec3 mauLocal;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     vec2 uvp=vMapUv;
     bool interior=uvp.x>.50&&uvp.x<.875&&((uvp.y>.835)||(uvp.y>.50&&uvp.y<.667));
     bool panel=(uvp.x<.5 && uvp.y>.375)||(uvp.x>.50&&uvp.y<.333)||(uvp.x>.875);
     bool foliage=(uvp.x<.375&&uvp.y>.25&&uvp.y<.374);
     float contact=smoothstep(-0.12,1.6,mauLocal.y);
     outgoingLight*=.63+.37*contact;
     if(interior)outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.0,.965,.89),.68+night*.24);
     else if(panel)outgoingLight+=diffuseColor.rgb*(.105+night*.58);
     else if(foliage)outgoingLight+=diffuseColor.rgb*.135;
     else if(night>.01&&diffuseColor.r>.93&&diffuseColor.g>.8&&diffuseColor.b>.48)outgoingLight+=night*diffuseColor.rgb*.4;
     #include <opaque_fragment>`,
      );
  };
}
function pavementMaterials() {
  const canvas = document.createElement('canvas');
  canvas.width = 376;
  canvas.height = 248;
  const g = canvas.getContext('2d');
  g.drawImage(materials[1], 772, 772, 376, 248, 0, 0, 376, 248);
  const tex = new T.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = T.MirroredRepeatWrapping;
  tex.anisotropy = 4;
  paving.map = tex;
  paving.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      `
  vec3 asphalt=texture2D(map,vMapUv).rgb;
  float coarse=texture2D(map,vMapUv*.238+vec2(.12,.9)).g;
  diffuseColor.rgb*=clamp(asphalt*1.65+.28,.44,1.35)*clamp(.4+coarse*1.52,.58,1.24);
  `,
    );
  };
  const soil = new T.MeshLambertMaterial({ map: landTexture, side: T.DoubleSide });
  soil.onBeforeCompile = (s) => {
    s.uniforms.fineTex = { value: tex };
    s.fragmentShader =
      'uniform sampler2D fineTex;\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `
     vec2 p=vMapUv*vec2(10515.75,9418.);
     float grass=texture2D(fineTex,p*.103).g;
     vec2 shift=(texture2D(fineTex,p*.026).xy-.38)*.0019;
     vec3 cover=texture2D(map,vMapUv+shift).rgb;
     diffuseColor.rgb=mix(cover,texture2D(map,vMapUv).rgb,.28)*(.59+grass);
    `,
      );
  };
  const land = new T.Mesh(new T.PlaneGeometry(...landScale, 68, 64).rotateX(-PI / 2), soil);
  land.position.set(landStart[0] + landScale[0] * 0.5, -0.032, landStart[1] + landScale[1] * 0.5);
  land.receiveShadow = true;
  scene.add(land);
}
function skyDetails() {
  // Sky dome with several scales of noise, avoiding faceted cloud outlines.
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d'),
    data = ctx.createImageData(256, 256);
  for (let j = 0; j < data.data.length; j += 4) {
    data.data[j] = floor(rand() * 256);
    data.data[j + 3] = 255;
  }
  ctx.putImageData(data, 0, 0);
  const noise = new T.CanvasTexture(canvas);
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  sky.material.uniforms.clouds = { value: noise };
  sky.material.fragmentShader = `varying vec3 p;uniform vec3 zen,edge;uniform float sunset;uniform sampler2D clouds;
 void main(){
 vec3 d=normalize(p);
 float altitude=max(d.y,0.);
 vec3 c=mix(edge,zen,pow(smoothstep(0.,.88,altitude),.41));
 float light=max(0.,dot(d,normalize(vec3(.48,.31,-1.))));
 vec2 q=d.xz/(.04+altitude)*.022;
 float f=0.;
 for(int i=0;i<5;i++){f+=texture2D(clouds,q).r*pow(.54,float(i));q=mat2(1.73,1.1,-1.1,1.73)*q;}
 float fog=smoothstep(.94,1.57,f)*smoothstep(.01,.18,altitude);
 c=mix(c,mix(edge,vec3(1.,.99,.95),.5),fog*(.79-.65*sunset));
 c+=vec3(1.,.79,.48)*(pow(light,43.)*.43+smoothstep(.9995,.99995,light))*(1.-sunset);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`;
}
