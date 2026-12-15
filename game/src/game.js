// Twin Peeks game flow: menu, level select, the twin-panel hunt,
// scoring, hints, hearts, timer pressure and the celebration.
import { LEVELS } from './scenes.js';
import {
  playFind, playMiss, playHint, playTick, playWin, playLose, playClick,
  setMuted, isMuted,
} from './audio.js';

const SAVE_KEY = 'twin-peeks-progress-v1';
const app = () => document.getElementById('app');

let screen = 'menu';
let levelIndex = 0;
let found = new Set();
let hearts = 3;
let hintsLeft = 3;
let mistakes = 0;
let hintsUsed = 0;
let combo = 0;
let bestCombo = 0;
let secondsLeft = 0;
let timerId = null;
let paused = false;
let over = false;
let lastFindAt = 0;
let progress = loadProgress();

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || { stars: {}, best: {} };
  } catch {
    return { stars: {}, best: {} };
  }
}

function saveProgress() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch { /* private mode */ }
}

export function totalStars() {
  return Object.values(progress.stars).reduce((a, b) => a + b, 0);
}

export function totalBest() {
  return Object.values(progress.best).reduce((a, b) => a + b, 0);
}

function level() { return LEVELS[levelIndex]; }
function remaining() { return level().diffs.length - found.size; }

function esc(s) {
  return s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}

function starsRow(n) {
  return [1, 2, 3].map((i) => `<span class="${i <= n ? '' : 'off'}">★</span>`).join('');
}

/* ---------------- screens ---------------- */

export function showMenu() {
  stopTimer();
  screen = 'menu';
  const preview = LEVELS[0];
  app().innerHTML = `
    <section class="menu">
      <p class="eyebrow">Spot the difference</p>
      <h1 class="title">Twin Peeks</h1>
      <p class="subtitle">Two pictures. <b>${LEVELS.reduce((a, l) => a + l.diffs.length, 0)} hidden changes</b> across six hand-drawn scenes.<br>
      Find them all before the clock — or your hearts — run out.</p>
      <div class="menu-art">
        <figure>${preview.draw('a')}<figcaption>Original</figcaption></figure>
        <figure>${preview.draw('b')}<figcaption>Changed twin</figcaption></figure>
      </div>
      <div class="menu-actions">
        <button class="btn" id="play-btn">▶&nbsp; Start hunting</button>
        <button class="btn btn-ghost" id="levels-btn">Choose a scene</button>
        <button class="btn btn-ghost" id="how-btn">How to play</button>
      </div>
      <p class="best-line">${totalBest()
        ? `Best total score <b>${totalBest().toLocaleString()}</b> · <b>${totalStars()} / ${LEVELS.length * 3}</b> stars collected`
        : 'Six scenes · hints, hearts, combos and a ticking clock'}</p>
    </section>`;
  document.getElementById('play-btn').onclick = () => { playClick(); startLevel(firstUnfinished()); };
  document.getElementById('levels-btn').onclick = () => { playClick(); showLevels(); };
  document.getElementById('how-btn').onclick = () => { playClick(); showHow(); };
}

function firstUnfinished() {
  const i = LEVELS.findIndex((l) => !progress.stars[l.id]);
  return i === -1 ? 0 : i;
}

export function showLevels() {
  stopTimer();
  screen = 'levels';
  const cards = LEVELS.map((l, i) => `
    <button class="level-card" data-level="${i}">
      ${l.draw('a')}
      <div class="level-meta">
        <div class="level-stars">${starsRow(progress.stars[l.id] || 0)}</div>
        <h3>${i + 1}. ${esc(l.name)}</h3>
        <p>${esc(l.tagline)} · ${l.diffs.length} differences · ${Math.floor(l.seconds / 60)}:${String(l.seconds % 60).padStart(2, '0')} on the clock</p>
      </div>
    </button>`).join('');
  app().innerHTML = `
    <section class="menu">
      <p class="eyebrow">Choose your hunt</p>
      <h1 class="title" style="font-size:clamp(40px,6vw,64px)">Six Scenes</h1>
      <p class="subtitle">Each twin hides more changes than the last.</p>
      <div class="level-grid">${cards}</div>
      <div class="menu-actions"><button class="btn btn-ghost" id="back-btn">← Back</button></div>
    </section>`;
  app().querySelectorAll('[data-level]').forEach((el) => {
    el.onclick = () => { playClick(); startLevel(Number(el.dataset.level)); };
  });
  document.getElementById('back-btn').onclick = () => { playClick(); showMenu(); };
}

export function showHow() {
  stopTimer();
  screen = 'how';
  app().innerHTML = `
    <section class="how-card">
      <h2>How to play</h2>
      <ul>
        <li>Two near-identical pictures sit side by side. <b>Click or tap a difference</b> in either panel to mark it.</li>
        <li>The counter tracks how many you have <b>found</b> and how many <b>remain</b>.</li>
        <li>A wrong tap costs <b>5 seconds and a heart</b>. Lose all three hearts, or let the clock hit zero, and the hunt ends.</li>
        <li>Stuck? You carry <b>3 hints</b> per scene — a golden ring circles a hiding spot.</li>
        <li>Find differences in quick succession to build a <b>combo</b> and multiply your score.</li>
        <li>Finish fast, clean and hint-free for <b>three stars</b>.</li>
        <li>Keys: <kbd>H</kbd> hint · <kbd>P</kbd> pause · <kbd>R</kbd> restart · <kbd>Esc</kbd> menu · <kbd>M</kbd> mute</li>
      </ul>
      <div class="menu-actions"><button class="btn" id="how-play">▶&nbsp; Start hunting</button>
      <button class="btn btn-ghost" id="how-back">← Back</button></div>
    </section>`;
  document.getElementById('how-play').onclick = () => { playClick(); startLevel(firstUnfinished()); };
  document.getElementById('how-back').onclick = () => { playClick(); showMenu(); };
}

/* ---------------- the hunt ---------------- */

export function startLevel(index, preset = null) {
  levelIndex = index;
  found = new Set(preset?.found || []);
  hearts = preset?.hearts ?? 3;
  hintsLeft = preset?.hints ?? 3;
  mistakes = preset?.mistakes ?? 0;
  hintsUsed = 0;
  combo = preset?.combo ?? 0;
  bestCombo = combo;
  secondsLeft = preset?.seconds ?? level().seconds;
  paused = false;
  over = false;
  lastFindAt = 0;
  screen = 'play';
  renderPlay();
  stopTimer();
  if (!preset?.freeze) {
    timerId = setInterval(tick, 250);
  }
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

let tickCarry = 0;
function tick() {
  if (paused || over || screen !== 'play') return;
  tickCarry += 0.25;
  if (tickCarry < 1) return;
  tickCarry = 0;
  secondsLeft -= 1;
  if (secondsLeft <= 10 && secondsLeft > 0) playTick();
  if (secondsLeft <= 0) {
    secondsLeft = 0;
    updateHud();
    endLevel(false, 'Time ran out');
    return;
  }
  updateHud();
}

function fmtTime(s) {
  return `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
}

function renderPlay() {
  const l = level();
  app().innerHTML = `
    <div class="hud">
      <h2><small>Scene ${levelIndex + 1} of ${LEVELS.length}</small>${esc(l.name)}</h2>
      <span class="pill found" id="hud-found"></span>
      <span class="pill remain" id="hud-remain"></span>
      <span class="pill hearts" id="hud-hearts" title="Hearts"></span>
      <span class="pill time" id="hud-time"></span>
      <button class="icon-btn hint-btn" id="hint-btn" title="Hint (H)">💡 <span id="hint-count"></span></button>
      <button class="icon-btn" id="pause-btn" title="Pause (P)">❚❚</button>
      <button class="icon-btn" id="restart-btn" title="Restart (R)">↻</button>
      <button class="icon-btn" id="mute-btn" title="Mute (M)">${isMuted() ? '🔇' : '🔊'}</button>
      <button class="icon-btn" id="quit-btn" title="Menu (Esc)">✕</button>
    </div>
    <div class="timebar" id="timebar"><div id="timebar-fill"></div></div>
    <div class="panels">
      <div class="panel" id="panel-a" data-side="a"><span class="panel-tag">Original</span>${l.draw('a')}</div>
      <div class="panel" id="panel-b" data-side="b"><span class="panel-tag">Changed twin</span>${l.draw('b')}</div>
    </div>
    <p class="status-line" id="status-line"></p>`;
  ['a', 'b'].forEach((side) => {
    document.getElementById(`panel-${side}`).addEventListener('pointerdown', onPanelTap);
  });
  document.getElementById('hint-btn').onclick = useHint;
  document.getElementById('pause-btn').onclick = togglePause;
  document.getElementById('restart-btn').onclick = () => { playClick(); startLevel(levelIndex); };
  document.getElementById('quit-btn').onclick = () => { playClick(); showMenu(); };
  document.getElementById('mute-btn').onclick = (e) => {
    setMuted(!isMuted());
    e.currentTarget.textContent = isMuted() ? '🔇' : '🔊';
    if (!isMuted()) playClick();
  };
  found.forEach((id) => markFound(level().diffs.find((d) => d.id === id), false));
  updateHud();
  setStatus(`Find <b>${remaining()} differences</b> hiding in the changed twin.`);
}

function updateHud() {
  const l = level();
  const foundEl = document.getElementById('hud-found');
  if (!foundEl) return;
  foundEl.innerHTML = `✓ ${found.size} <span class="dim">found</span>`;
  document.getElementById('hud-remain').innerHTML = `${remaining()} <span class="dim">to find</span>`;
  document.getElementById('hud-hearts').innerHTML =
    [1, 2, 3].map((i) => `<span class="${i <= hearts ? '' : 'lost'}">♥</span>`).join('');
  const timeEl = document.getElementById('hud-time');
  timeEl.textContent = `⏱ ${fmtTime(secondsLeft)}`;
  timeEl.classList.toggle('low', secondsLeft <= 15);
  document.getElementById('hint-count').textContent = hintsLeft;
  document.getElementById('hint-btn').disabled = hintsLeft <= 0 || over;
  const pct = Math.max(0, Math.min(100, (secondsLeft / l.seconds) * 100));
  document.getElementById('timebar-fill').style.width = `${pct}%`;
  document.getElementById('timebar').classList.toggle('low', secondsLeft <= 15);
}

function setStatus(html) {
  const el = document.getElementById('status-line');
  if (el) el.innerHTML = html;
}

// Convert a tap into scene coordinates (640x480) for either panel.
function tapPoint(event, panel) {
  const r = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * 640,
    y: ((event.clientY - r.top) / r.height) * 480,
    px: ((event.clientX - r.left) / r.width) * 100,
    py: ((event.clientY - r.top) / r.height) * 100,
  };
}

function onPanelTap(event) {
  if (paused || over) return;
  const panel = event.currentTarget;
  const p = tapPoint(event, panel);
  const hit = level().diffs.find((d) =>
    !found.has(d.id) && Math.hypot(p.x - d.x, p.y - d.y) <= d.r);
  if (hit) {
    registerFind(hit);
  } else {
    registerMiss(panel, p);
  }
}

function registerFind(diff) {
  found.add(diff.id);
  const now = performance.now();
  combo = now - lastFindAt < 9000 && lastFindAt ? combo + 1 : 1;
  lastFindAt = now;
  bestCombo = Math.max(bestCombo, combo);
  playFind(combo);
  markFound(diff, true);
  updateHud();
  if (combo >= 3) showToast(`🔥 Combo ×${combo}!`);
  if (remaining() === 0) {
    endLevel(true);
  } else {
    setStatus(`<b>${esc(diff.label)}.</b> ${remaining()} still hiding…`);
  }
}

// Ring the difference on both panels so the pair reads at a glance.
function markFound(diff, animate) {
  if (!diff) return;
  ['a', 'b'].forEach((side) => {
    const panel = document.getElementById(`panel-${side}`);
    if (!panel) return;
    const m = document.createElement('div');
    m.className = 'marker';
    const size = (diff.r * 2 / 640) * 100;
    m.style.left = `${(diff.x / 640) * 100}%`;
    m.style.top = `${(diff.y / 480) * 100}%`;
    m.style.width = `${size}%`;
    m.style.aspectRatio = '1';
    if (!animate) m.style.animation = 'none';
    panel.appendChild(m);
  });
}

function registerMiss(panel, p) {
  mistakes += 1;
  hearts -= 1;
  combo = 0;
  secondsLeft = Math.max(0, secondsLeft - 5);
  playMiss();
  panel.classList.remove('shake');
  void panel.offsetWidth;
  panel.classList.add('shake');
  const x = document.createElement('div');
  x.className = 'miss-x';
  x.textContent = '✕';
  x.style.left = `${p.px}%`;
  x.style.top = `${p.py}%`;
  panel.appendChild(x);
  setTimeout(() => x.remove(), 720);
  updateHud();
  if (hearts <= 0) {
    endLevel(false, 'Out of hearts');
  } else if (secondsLeft <= 0) {
    endLevel(false, 'Time ran out');
  } else {
    setStatus(`Not there — <b>−5 seconds</b> and a heart lost. ${remaining()} still hiding…`);
  }
}

function useHint() {
  if (paused || over || hintsLeft <= 0) return;
  const left = level().diffs.filter((d) => !found.has(d.id));
  if (!left.length) return;
  const diff = left[Math.floor(Math.random() * left.length)];
  hintsLeft -= 1;
  hintsUsed += 1;
  playHint();
  ['a', 'b'].forEach((side) => {
    const panel = document.getElementById(`panel-${side}`);
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    ring.style.left = `${(diff.x / 640) * 100}%`;
    ring.style.top = `${(diff.y / 480) * 100}%`;
    ring.style.width = `${((diff.r * 2.6) / 640) * 100}%`;
    ring.style.aspectRatio = '1';
    panel.appendChild(ring);
    setTimeout(() => ring.remove(), 2600);
  });
  updateHud();
  setStatus('The golden ring circles a hiding spot — <b>tap it</b> to claim it.');
}

function togglePause() {
  if (over) return;
  paused = !paused;
  playClick();
  document.getElementById('pause-btn').textContent = paused ? '▶' : '❚❚';
  if (paused) showOverlay(`
    <h2>Paused</h2>
    <p class="sub">${esc(level().name)} · ${found.size} found · ${remaining()} to find · ${fmtTime(secondsLeft)} left</p>
    <div class="result-actions">
      <button class="btn" id="resume-btn">▶ Resume</button>
      <button class="btn btn-ghost" id="pause-restart">↻ Restart</button>
      <button class="btn btn-ghost" id="pause-menu">Menu</button>
    </div>`);
  else hideOverlay();
  if (paused) {
    document.getElementById('resume-btn').onclick = togglePause;
    document.getElementById('pause-restart').onclick = () => { hideOverlay(); startLevel(levelIndex); };
    document.getElementById('pause-menu').onclick = () => { hideOverlay(); showMenu(); };
  }
}

function showToast(text) {
  document.querySelector('.combo-toast')?.remove();
  const t = document.createElement('div');
  t.className = 'combo-toast';
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1550);
}

/* ---------------- scoring and results ---------------- */

export function scoreBreakdown() {
  const base = found.size * 200;
  const timeBonus = Math.max(0, secondsLeft) * 10;
  const accuracy = Math.max(0, 300 - mistakes * 100);
  const comboBonus = Math.max(0, bestCombo - 1) * 75;
  const hintCost = hintsUsed * 50;
  return {
    base, timeBonus, accuracy, comboBonus, hintCost,
    total: Math.max(0, base + timeBonus + accuracy + comboBonus - hintCost),
  };
}

function starsFor(score) {
  if (mistakes === 0 && hintsUsed === 0) return 3;
  if (mistakes <= 1) return 2;
  return 1;
}

function endLevel(won, reason = '') {
  over = true;
  stopTimer();
  const score = scoreBreakdown();
  if (won) {
    playWin();
    const stars = starsFor(score);
    progress.stars[level().id] = Math.max(progress.stars[level().id] || 0, stars);
    progress.best[level().id] = Math.max(progress.best[level().id] || 0, score.total);
    saveProgress();
    launchConfetti();
    const isLast = levelIndex === LEVELS.length - 1;
    showOverlay(`
      <p class="eyebrow">${esc(level().name)} complete</p>
      <h2>Every difference found!</h2>
      <div class="big-stars">${starsRow(stars)}</div>
      <div class="score-rows">
        <div><span>${found.size} differences × 200</span><b>${score.base}</b></div>
        <div><span>Time bonus (${fmtTime(secondsLeft)} left)</span><b>+${score.timeBonus}</b></div>
        <div><span>Accuracy (${mistakes} wrong tap${mistakes === 1 ? '' : 's'})</span><b>+${score.accuracy}</b></div>
        <div><span>Best combo ×${bestCombo}</span><b>+${score.comboBonus}</b></div>
        ${score.hintCost ? `<div><span>Hints used (${hintsUsed})</span><b>−${score.hintCost}</b></div>` : ''}
        <div class="total"><span>Score</span><b>${score.total.toLocaleString()}</b></div>
      </div>
      <div class="result-actions">
        ${isLast
          ? '<button class="btn" id="next-btn">🏆 All scenes — play again</button>'
          : `<button class="btn" id="next-btn">Next scene: ${esc(LEVELS[levelIndex + 1].name)} →</button>`}
        <button class="btn btn-ghost" id="replay-btn">↻ Replay</button>
        <button class="btn btn-ghost" id="result-menu">Menu</button>
      </div>`);
    document.getElementById('next-btn').onclick = () => {
      hideOverlay(); playClick();
      if (isLast) showLevels(); else startLevel(levelIndex + 1);
    };
  } else {
    playLose();
    showOverlay(`
      <p class="eyebrow">${esc(level().name)}</p>
      <h2>${esc(reason)}</h2>
      <p class="sub">You found <b>${found.size} of ${level().diffs.length}</b> differences.
      ${remaining()} ${remaining() === 1 ? 'was' : 'were'} still hiding in the twin.</p>
      <div class="score-rows">
        <div><span>Differences found</span><b>${found.size} / ${level().diffs.length}</b></div>
        <div><span>Wrong taps</span><b>${mistakes}</b></div>
        <div class="total"><span>Score</span><b>${score.total.toLocaleString()}</b></div>
      </div>
      <div class="result-actions">
        <button class="btn" id="replay-btn">↻ Try again</button>
        <button class="btn btn-ghost" id="result-menu">Menu</button>
      </div>`);
  }
  document.getElementById('replay-btn').onclick = () => { hideOverlay(); playClick(); startLevel(levelIndex); };
  document.getElementById('result-menu').onclick = () => { hideOverlay(); playClick(); showMenu(); };
  updateHud();
}

function showOverlay(html) {
  hideOverlay();
  const o = document.createElement('div');
  o.className = 'overlay';
  o.id = 'overlay';
  o.innerHTML = `<div class="result-card">${html}</div>`;
  document.body.appendChild(o);
}

function hideOverlay() {
  document.getElementById('overlay')?.remove();
}

// Canvas confetti burst in the game's palette.
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confetti';
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  document.body.appendChild(canvas);
  const g = canvas.getContext('2d');
  const cols = ['#ffc93c', '#ff6b6b', '#2ec4b6', '#9775fa', '#ff8fab', '#74c0fc'];
  const bits = Array.from({ length: 170 }, () => ({
    x: Math.random() * canvas.width,
    y: -30 - Math.random() * canvas.height * 0.45,
    w: 6 + Math.random() * 8,
    h: 9 + Math.random() * 10,
    vy: 2.4 + Math.random() * 3.4,
    vx: -1.6 + Math.random() * 3.2,
    rot: Math.random() * Math.PI,
    vr: -0.14 + Math.random() * 0.28,
    col: cols[Math.floor(Math.random() * cols.length)],
  }));
  const started = performance.now();
  (function frame(now) {
    g.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach((b) => {
      b.x += b.vx; b.y += b.vy; b.rot += b.vr;
      g.save();
      g.translate(b.x, b.y);
      g.rotate(b.rot);
      g.fillStyle = b.col;
      g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      g.restore();
    });
    if (now - started < 3400) requestAnimationFrame(frame);
    else canvas.remove();
  })(started);
}

/* ---------------- keyboard ---------------- */

document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (screen === 'play') {
    if (key === 'h') useHint();
    else if (key === 'p') togglePause();
    else if (key === 'r' && !over) startLevel(levelIndex);
    else if (key === 'escape') { hideOverlay(); showMenu(); }
    else if (key === 'm') {
      setMuted(!isMuted());
      const btn = document.getElementById('mute-btn');
      if (btn) btn.textContent = isMuted() ? '🔇' : '🔊';
    }
  } else if (key === 'enter' || key === ' ') {
    if (screen === 'menu') startLevel(firstUnfinished());
  }
});
