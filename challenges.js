// Small, optional games. Free travel and the stamp trail stay independent.
let delivery = null,
  quiz = null,
  guessPin = null,
  record = 0;
try {
  record = Number(localStorage.mauTime) || 0;
} catch {}
function elapsed(ms) {
  let total = floor(ms / 1000);
  return floor(total / 60) + 'm ' + String(total % 60).padStart(2, '0') + 's';
}
function beginRun() {
  quiz = null;
  visit(0);
  delivery = { start: performance.now(), step: 0 };
  goal = spots[1];
  refresh();
  toast('Pack a basket at Sabji Mandi');
}
function nextDelivery(i) {
  if (!delivery) return false;
  if (i === 1 && !delivery.step) {
    delivery.step = 1;
    goal = spots[2];
    return true;
  }
  if (i === 2 && delivery.step === 1) {
    let score = performance.now() - delivery.start;
    if (!record || score < record) {
      record = score;
      try {
        localStorage.mauTime = record;
      } catch {}
    }
    delivery = null;
    goal = null;
    closePanel();
    panel(
      'Delivery complete',
      '<p>The basket made it onto the bus! You took <b>' +
        elapsed(score) +
        '</b>. Your best time is ' +
        elapsed(record) +
        '.</p><div class="row"><button onclick="closePanel()">Keep exploring</button><button class="gold" onclick="beginRun()">Race again</button></div>',
    );
    return true;
  }
  return false;
}
function resetPlay() {
  delivery = null;
  quiz = null;
  goal = null;
  guessPin = null;
  closePanel();
}
function missionUI() {
  document.body.classList.toggle('guessing', !!quiz);
  if (quiz) {
    $('place').textContent = 'Where in Mau?';
    $('count').textContent = quiz.at + 1 + ' / 5';
    $('action').hidden = true;
    $('enter').hidden = true;
    $('nav').hidden = false;
    $('nav').innerHTML = 'Drop a guess ' + icon('map');
    $('fast').hidden = true;
    $('hint').innerHTML =
      '<span>' + key(icon('mouse')) + ' Look around</span><span>' + key('M') + ' Guess on map</span>';
    uiLast = '';
    return;
  }
  $('enter').hidden = false;
  $('fast').hidden = false;
  if (!delivery) return;
  let dest = spots[delivery.step ? 2 : 1];
  goal = dest;
  let p = me(),
    d = dist(p, dest),
    a = atan2(dest.x - p.x, p.z - dest.z) - yaw;
  $('nav').hidden = false;
  $('nav').innerHTML =
    '<i style="transform:rotate(' +
    a +
    'rad)">↑</i>' +
    (d < 10
      ? driving
        ? 'Get out'
        : delivery.step
          ? 'Deliver basket'
          : 'Pick fruit'
      : dest.name + ' · ' + fmt(d)) +
    '<span>' +
    elapsed(performance.now() - delivery.start) +
    '</span>';
  if (active?.i === 2 && delivery.step) $('action').innerHTML = icon('hand') + 'Deliver basket' + key('F');
}
function runInfo() {
  panel(
    'Market run',
    '<p>Collect a basket from Sabji Mandi, then take it north on Sahadatpura Road to the bus stand. Leave your vehicle near the entrance and hand it over. Quick travel ends the run. The clock keeps ticking while you check the map.</p><p>' +
      (record ? 'Best time · ' + elapsed(record) : 'Try to finish in less than two minutes.') +
      '</p><div class="row">' +
      (delivery
        ? '<button onclick="resetPlay()">End run</button><button class="gold" onclick="closePanel()">Continue</button>'
        : '<button class="gold" onclick="beginRun()">Start at Azamgarh Morh</button>') +
      '</div>',
  );
}
function beginQuiz() {
  let choices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17];
  for (let i = choices.length - 1; i > 0; i--) {
    let j = floor(Math.random() * (i + 1));
    [choices[j], choices[i]] = [choices[i], choices[j]];
  }
  delivery = null;
  quiz = { at: 0, list: choices.slice(0, 5), score: 0 };
  placeQuiz();
}
function placeQuiz() {
  let s = spots[quiz.list[quiz.at]];
  guessPin = null;
  jump(s.x, s.z + 8);
  mode = 1;
  tilt = 0.23;
  refresh();
  toast('Look around, then tap the map to guess');
}
function quizInfo() {
  panel(
    'Where in Mau?',
    '<p>Five locations. Look around for shop signs, buildings and landmarks. Place your best guess on the map. An exact guess earns 1,000 points.</p><div class="row">' +
      (quiz
        ? '<button onclick="mode=0;resetPlay()">End game</button><button class="gold" onclick="closePanel()">Continue</button>'
        : '<button class="gold" onclick="beginQuiz()">Play five rounds</button>') +
      '</div>',
  );
}
function quizSubmit() {
  if (!guessPin || !quiz || quiz.waiting) return;
  let s = spots[quiz.list[quiz.at]],
    d = dist(guessPin, s),
    points = round(1000 * Math.exp(-max(0, d - 25) / 520));
  quiz.score += points;
  let end = quiz.at === 4,
    total = quiz.score;
  quiz.at++;
  if (end) {
    quiz = null;
    mode = 0;
    tilt = 0.25;
  }
  panel(
    s.name,
    '<p>You were <b>' +
      fmt(d) +
      '</b> away. +' +
      points +
      ' points.</p><p>' +
      s.info +
      '</p><h3>' +
      (end ? 'Final score' : 'Score') +
      ' · ' +
      total +
      ' / ' +
      (end ? 5000 : quiz.at * 1000) +
      '</h3><div class="row">' +
      (end
        ? '<button onclick="resetPlay()">Explore</button><button class="gold" onclick="beginQuiz()">Play again</button>'
        : '<button class="gold" onclick="placeQuiz()">Next place</button>') +
      '</div>',
  );
  if (!end) quiz.waiting = true;
  if (!end) $('panel').querySelector('.gold').onclick = closePanel;
}
