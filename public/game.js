import {round, advance, launch, rank} from './engine.js';
const $ = selector => document.querySelector(selector);
const ctx = $('canvas').getContext('2d');
const display = new URLSearchParams(location.search).has('board');
const rad = Math.PI/180;
let state = round(0), running = false, resetTimer, entry, audio, feedback = 0;
let memory = {}, volatile = false;
const day = () => new Date().toDateString();
const key = 'slipstream-v1';
function board() {
  if (!volatile) {
    try {
      memory = JSON.parse(localStorage.getItem(key)) || {};
    } catch { volatile = true; }
  }
  return memory.day === day() && Array.isArray(memory.rows) ? memory.rows : [];
}
function standings() {
  const rows = board();
  $('ol').replaceChildren();
  for (let i=0;i<8;i++) {
    const row = rows[i];
    const li = document.createElement('li');
    const index = document.createElement('span');
    const points = document.createElement('b');
    index.textContent = '0'+(i+1);
    points.textContent = row?.score ?? '—';
    li.append(index,row?.name ?? (i ? '—' : 'Open spot'),points);
    if (row && row.id === entry?.id) li.className = 'me';
    $('ol').append(li);
  }
  if (volatile) $('#storage').textContent = 'SESSION ONLY · STORAGE BLOCKED';
}
function record() {
  if (!state.score) return;
  entry.score = state.score;
  entry.perfect = state.perfect;
  memory = {day:day(),rows:rank(board(),entry)};
  try { localStorage.setItem(key,JSON.stringify(memory)); } catch { volatile = true; }
  standings();
}
function tone(freq) {
  if (!audio || $('#sound').ariaPressed !== 'true') return;
  const wave = audio.createOscillator(), volume = audio.createGain();
  wave.frequency.value = freq;
  volume.gain.value = .09;
  volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.18);
  wave.connect(volume).connect(audio.destination);
  wave.start();
  wave.stop(audio.currentTime+.19);
}
$('#sound').onclick = () => {
  audio ||= new AudioContext();
  const on = $('#sound').ariaPressed !== 'true';
  $('#sound').ariaPressed = String(on);
  $('#sound').textContent = on ? 'Sound on' : 'Sound off';
  tone(550);
  $('#sound').blur();
};
function arc(r,a,b,w,color) {
  ctx.beginPath();
  ctx.arc(0,0,r,a*rad,b*rad);
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.stroke();
}
function draw() {
  const {angle,target,width,direction,left,score} = state;
  ctx.setTransform(1,0,0,1,500,500);
  ctx.clearRect(-500,-500,1000,1000);
  ctx.rotate(-90*rad);
  arc(249,0,360,498,'#072d49');
  arc(491,0,360,10,'#f6f4df');
  arc(385,0,360,108,'#144566');
  arc(301,0,360,3,'#487695');
  for (let i=0;i<60;i++) arc(i%5 ? 463 : 457,i*6,i*6+.48,i%5 ? 12 : 24,'#a2cde0');
  arc(385,target-width,target+width,111,'#40e4a6');
  arc(385,target-width*.29,target+width*.29,111,'#ffce4d');
  for (let i=0;i<22;i++) {
    const a = angle-direction*(i+1)*2;
    arc(385,a,a+1.9,25-i,'rgba(151,229,255,'+(.8-i*.035)+')');
  }
  ctx.rotate(angle*rad);
  ctx.translate(385,0);
  ctx.scale(1,direction);
  ctx.beginPath();
  ctx.moveTo(0,65);
  ctx.lineTo(-65,-42);
  ctx.lineTo(0,-17);
  ctx.lineTo(65,-42);
  ctx.closePath();
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.strokeStyle = '#092d48';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0,53);
  ctx.lineTo(0,-13);
  ctx.lineTo(55,-34);
  ctx.fillStyle = '#95d6ef';
  ctx.fill();
  $('#time').textContent = (left/1000).toFixed(1)+' s';
  $('#score').textContent = score;
}
function message(text,miss=false) {
  $('#status').textContent = text;
  $('#status').style.color = miss ? '#ff967e' : '#69f3be';
}
function idle() {
  entry = null;
  state = round(0);
  $('#pilot').textContent = '45 SECOND CHALLENGE';
  $('h1').innerHTML = 'Slipstream <br>Relay';
  $('#hint').textContent = 'Tap when the glider enters the green gate. Aim for the gold center for double base points.';
  $('#go').textContent = 'Start flight →';
  message('Ready');
  standings();
  draw();
}
function finish() {
  running = false;
  document.body.classList.remove('playing');
  record();
  message('Final score');
  $('h1').textContent = state.score.toLocaleString()+' pts';
  $('#hint').textContent = state.hits+(state.hits===1?' pass':' passes')+' · '+state.perfect+' perfect · '+state.misses+(state.misses===1?' miss':' misses')+' · Best streak '+state.best;
  $('#go').textContent = 'Fly again →';
  tone(392);
  resetTimer = setTimeout(idle,15000);
}
function frame() {
  const now = performance.now();
  advance(state,now);
  draw();
  if (!state.left) return finish();
  if (now > feedback) message('Streak ×'+state.streak);
  requestAnimationFrame(frame);
}
function action() {
  const now = performance.now();
  if (!running) {
    clearTimeout(resetTimer);
    entry = {name:'JET-'+String(Math.floor(Math.random()*10000)).padStart(4,'0'),id:Date.now()};
    state = round(now);
    running = true;
    feedback = 0;
    document.body.classList.add('playing');
    $('#pilot').textContent = 'PILOT / '+entry.name;
    $('h1').textContent = 'In flight';
    $('#hint').textContent = 'Hit green. Every fourth pass reverses direction. A miss breaks your streak.';
    $('#go').textContent = 'Launch ↑';
    standings();
    tone(440);
    if (matchMedia('(max-width:900px)').matches) window.scrollTo(0,0);
    frame();
    return;
  }
  const result = launch(state,now);
  if (!result) return;
  message(result,result === 'Miss');
  feedback = now+410;
  tone(result === 'Miss' ? 144 : result.startsWith('Perfect') ? 990 : 660);
}
standings();
window.addEventListener('storage',standings);
setInterval(standings,10000);
if (display) document.body.classList.add('board');
else {
  idle();
  $('main').addEventListener('click',e=>{
    if (running || e.target.closest('#go,#dial')) action();
  });
  document.addEventListener('keydown',e=>{
    if (e.code !== 'Space' || e.target.closest('nav')) return;
    e.preventDefault();
    if (!e.repeat) action();
  });
}
