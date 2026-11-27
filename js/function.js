const game = document.querySelector('.container');
const duck = document.querySelector('.duck');
const sun = document.querySelector('.sun');
const bullets = document.querySelector('.bullets');
const remaining = document.querySelector('#remaining');
const modal = document.querySelector('.modal');
const dogScene = document.querySelector('.dog-scene');
const result = document.querySelector('#result');
const restart = document.querySelector('.restart');
const audio = {
  shot: document.querySelector('#gunshot_mp3'),
  duck: document.querySelector('#duck_mp3'),
};

const MAX_ATTEMPTS = 6;
let attempts = MAX_ATTEMPTS;
let playing = false;
let flight;
let resizeFrame;

function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function renderAttempts() {
  remaining.textContent = attempts === 1
    ? '1 shot left'
    : attempts + ' shots left';
  bullets.replaceChildren(...Array.from({ length: MAX_ATTEMPTS }, (_, i) => {
    const bullet = document.createElement('span');
    bullet.className = i < attempts ? 'bullet' : 'bullet used';
    return bullet;
  }));
}

function randomPosition() {
  const maxX = Math.max(0, game.clientWidth - duck.offsetWidth);
  const minY = Math.min(game.querySelector('.hud').offsetHeight + 8, game.clientHeight / 3);
  const maxY = Math.max(minY, game.clientHeight * .76 - duck.offsetHeight);
  return 'translate(' + Math.round(Math.random() * maxX) + 'px, ' +
    Math.round(minY + Math.random() * (maxY - minY)) + 'px)';
}

function fly() {
  if (!playing) return;
  flight?.cancel();
  const points = Array.from({ length: 4 }, () => ({ transform: randomPosition() }));
  points.push(points[0]);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  flight = duck.animate(points, {
    duration: reducedMotion ? 9000 : 5000,
    easing: 'linear',
    fill: 'forwards',
  });
  flight.onfinish = fly;
}

function showResult(won) {
  result.textContent = won ? "You win!" : "You missed!";
  modal.showModal();
  restart.focus();
}

function finish(won) {
  playing = false;
  flight?.pause();
  duck.disabled = true;
  if (won) {
    playSound(audio.duck);
    showResult(true);
    return;
  }
  duck.hidden = true;
  dogScene.hidden = false;
  laugh();
  setTimeout(() => {
    dogScene.hidden = true;
    showResult(false);
  }, 2350);
}

function laugh() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    const context = new Audio();
    context.resume().catch(() => {});
    const start = context.currentTime + .28;
    for (let i = 0; i < 5; i++) {
      const t = start + i * .22;
      const voice = context.createOscillator();
      const gain = context.createGain();
      const filter = context.createBiquadFilter();
      voice.type = 'triangle';
      voice.frequency.setValueAtTime(310 - i * 12, t);
      voice.frequency.exponentialRampToValueAtTime(150, t + .16);
      filter.type = 'bandpass';
      filter.frequency.value = 650;
      gain.gain.setValueAtTime(.001, t);
      gain.gain.exponentialRampToValueAtTime(.24, t + .025);
      gain.gain.exponentialRampToValueAtTime(.001, t + .19);
      voice.connect(filter).connect(gain).connect(context.destination);
      voice.start(t);
      voice.stop(t + .20);
    }
    setTimeout(() => context.close().catch(() => {}), 1900);
  } catch {
    // The animation still runs if audio is unavailable.
  }
}

function shoot(hit) {
  if (!playing || attempts === 0) return;
  attempts--;
  renderAttempts();
  playSound(audio.shot);
  if (hit) finish(true);
  else if (attempts === 0) finish(false);
}

function start() {
  dogScene.hidden = true;
  duck.hidden = false;
  if (modal.open) modal.close();
  attempts = MAX_ATTEMPTS;
  playing = true;
  duck.disabled = false;
  renderAttempts();
  fly();
}

game.addEventListener('click', event => {
  if (event.target.closest('.modal, .hud, .ammo')) return;
  shoot(event.target === duck);
});
sun.addEventListener('click', () => {
  const night = game.classList.toggle('night');
  sun.setAttribute('aria-pressed', String(night));
});
restart.addEventListener('click', start);
modal.addEventListener('cancel', event => event.preventDefault());
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(fly);
});
start();
