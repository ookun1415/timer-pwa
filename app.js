
let running = false;
let startTime = 0;
let elapsed = 0; // ms
let rafId = null;
const display = document.getElementById('display');
const btnStart = document.getElementById('startPause');
const btnLap = document.getElementById('lap');
const btnReset = document.getElementById('reset');
const laps = document.getElementById('laps');

function fmt(ms){
  const tenths = Math.floor((ms % 1000) / 100);
  const totalSeconds = Math.floor(ms / 1000);
  const m = Math.floor(totalSeconds / 60).toString().padStart(2,'0');
  const s = (totalSeconds % 60).toString().padStart(2,'0');
  return `${m}:${s}.${tenths}`;
}

function render(){
  const now = performance.now();
  const current = running ? (now - startTime + elapsed) : elapsed;
  display.textContent = fmt(current);
  if (running) rafId = requestAnimationFrame(render);
}

function start(){
  if (running) return;
  running = true;
  startTime = performance.now();
  btnStart.textContent = '暫停';
  btnLap.disabled = false;
  btnReset.disabled = false;
  render();
}

function pause(){
  if (!running) return;
  running = false;
  cancelAnimationFrame(rafId);
  const now = performance.now();
  elapsed += (now - startTime);
  btnStart.textContent = '繼續';
}

function reset(){
  running = false;
  cancelAnimationFrame(rafId);
  startTime = 0;
  elapsed = 0;
  display.textContent = fmt(0);
  laps.innerHTML = '';
  btnStart.textContent = '開始';
  btnLap.disabled = true;
  btnReset.disabled = true;
  saveState();
}

function addLap(){
  const now = running ? (performance.now() - startTime + elapsed) : elapsed;
  const li = document.createElement('li');
  const idx = laps.children.length + 1;
  li.innerHTML = `<span class="idx">#${idx.toString().padStart(2,'0')}</span><span>${fmt(now)}</span>`;
  laps.prepend(li);
  saveState();
}

btnStart.addEventListener('click', () => running ? pause() : start());
btnReset.addEventListener('click', reset);
btnLap.addEventListener('click', addLap);

// --- State persistence (localStorage) ---
function saveState(){
  const state = {
    running,
    elapsed: running ? (performance.now() - startTime + elapsed) : elapsed,
    laps: Array.from(laps.children).map(li => li.textContent.trim())
  };
  localStorage.setItem('timer-state', JSON.stringify(state));
}

function loadState(){
  const raw = localStorage.getItem('timer-state');
  if (!raw) return;
  try{
    const state = JSON.parse(raw);
    elapsed = state.elapsed || 0;
    display.textContent = fmt(elapsed);
    (state.laps || []).reverse().forEach((t, i) => {
      const li = document.createElement('li');
      const idx = i + 1;
      li.innerHTML = `<span class="idx">#${idx.toString().padStart(2,'0')}</span><span>${t.split('#').pop()}</span>`;
      laps.appendChild(li);
    });
    if (state.running){
      start();
    } else {
      btnReset.disabled = elapsed === 0;
      btnLap.disabled = elapsed === 0;
    }
  } catch{}
}
window.addEventListener('beforeunload', saveState);
window.addEventListener('visibilitychange', () => { if (document.hidden) saveState(); });
loadState();
