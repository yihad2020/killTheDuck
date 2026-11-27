const game = document.querySelector('.container');
const duck = document.querySelector('.duck');
const sun = document.querySelector('.sun');
const bullets = document.querySelector('.bullets');
const remaining = document.querySelector('#remaining');
const modal = document.querySelector('.modal');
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
    ? '1 intento restante'
    : attempts + ' intentos restantes';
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

function finish(won) {
  playing = false;
  flight?.pause();
  duck.disabled = true;
  if (won) playSound(audio.duck);
  result.textContent = won ? '¡Has ganado!' : '¡Has perdido!';
  modal.showModal();
  restart.focus();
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
