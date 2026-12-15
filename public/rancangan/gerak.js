'use strict';

const root = document.documentElement;
const hero = document.querySelector('.hero');
const header = document.querySelector('.masthead');
const horizon = document.querySelector('.horizon');
const overlook = document.querySelector('.overlook');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const precision = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
const pause = document.querySelector('#motion-button');
const music = document.querySelector('#music-button');
const times = document.querySelector('.times');
const skyLabel = document.querySelector('#sky-name');
const navigation = [...document.querySelectorAll('.chapters a, .download')];

function setControl(button, label, icon) {
  button.setAttribute('aria-label', label);
  button.title = label;
  button.querySelector('use').setAttribute('href', '#i-' + icon);
}

function resetView() {
  horizon.style.removeProperty('transform');
  overlook.style.removeProperty('transform');
}

function setPaused(value) {
  root.classList.toggle('paused', value);
  setControl(pause, value ? 'Lanjutkan animasi' : 'Jeda animasi', value ? 'play' : 'pause');
  if (value) resetView();
}

setPaused(reduce.matches);
pause.hidden = false;
pause.addEventListener('click', () => setPaused(!root.classList.contains('paused')));
reduce.addEventListener('change', () => setPaused(reduce.matches));
precision.addEventListener('change', resetView);

// Parallax hanya berjalan saat penunjuk bergerak di atas beranda.
hero.addEventListener('pointermove', (event) => {
  if (root.classList.contains('paused') || !precision.matches || reduce.matches) return;
  const x = event.clientX / hero.clientWidth - .5;
  const y = event.clientY / hero.clientHeight - .5;
  horizon.style.transform = 'translate(' + x * -8 + 'px,' + y * -6 + 'px)';
  overlook.style.transform = 'translate(' + x * 21 + 'px,' + y * 13 + 'px)';
});
hero.addEventListener('pointerleave', resetView);

const sparks = document.querySelector('.embers');
for (let i = 0; i < 32; i++) {
  const spark = document.createElement('i');
  spark.style.left = ((i * 73.3 + 3) % 99) + '%';
  spark.style.top = (31 + i * 13.7 % 63) + '%';
  spark.style.setProperty('--size', (1.25 + i * 3.3 % 3) + 'px');
  spark.style.animationDuration = (9 + i * 6.7 % 13) + 's';
  spark.style.animationDelay = -(i * 2.3 % 16) + 's';
  sparks.append(spark);
}

times.hidden = false;
const skyControls = [...times.querySelectorAll('button')];
for (const option of skyControls) {
  option.addEventListener('click', () => {
    hero.dataset.sky = option.dataset.sky;
    skyLabel.textContent = option.getAttribute('aria-label');
    skyControls.forEach((control) => control.setAttribute('aria-pressed', String(option === control)));
  });
}

const sections = navigation.map((link) => document.querySelector(link.hash));
let current = 0;
function syncPosition() {
  header.classList.toggle('solid', window.scrollY > 22);
  root.classList.toggle('away', window.scrollY >= hero.offsetHeight || document.hidden);
  const next = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= window.innerHeight * .44);
  if (current === next || next < 0) return;
  navigation[current].removeAttribute('aria-current');
  navigation[next].setAttribute('aria-current', 'location');
  current = next;
}
window.addEventListener('scroll', syncPosition, { passive: true });
window.addEventListener('resize', syncPosition);
document.addEventListener('visibilitychange', syncPosition);
syncPosition();

// Tema orisinal diputar hanya setelah ada tindakan dari pengunjung.
const theme = document.querySelector('#theme');
music.hidden = false;
function syncAudio() {
  music.setAttribute('aria-pressed', String(!theme.paused));
  setControl(music, theme.paused ? 'Aktifkan musik' : 'Matikan musik', theme.paused ? 'muted' : 'audio');
}
music.addEventListener('click', async () => {
  if (theme.paused) {
    try {
      await theme.play();
    } catch {
      setControl(music, 'Musik tidak tersedia, coba lagi', 'muted');
    }
  } else {
    theme.pause();
  }
});
theme.addEventListener('play', syncAudio);
theme.addEventListener('pause', syncAudio);

// Kedua bab menggunakan pemilih yang sama. Tombol dan teks tetap bisa diakses saat gambar berganti.
function setupSelector(section) {
  const choices = [...section.querySelectorAll('[data-select]')];
  const images = section.querySelectorAll('[data-art]');
  const panels = section.querySelectorAll('[data-copy]');

  function select(key) {
    if (section.dataset.choice === key) return;
    section.dataset.choice = key;
    for (const option of choices) {
      option.setAttribute('aria-pressed', String(option.dataset.select === key));
    }
    for (const panel of panels) panel.hidden = panel.dataset.copy !== key;
    for (const image of images) image.classList.toggle('shown', image.dataset.art === key);
  }

  for (const button of choices) {
    button.addEventListener('click', () => select(button.dataset.select));
  }

  // Geser horizontal pada ilustrasi. Gerakan vertikal tetap menggulir halaman.
  let start;
  section.addEventListener('touchstart', (e) => {
    start = e.touches.length === 1 && !e.target.closest('button, a') ? e.touches[0] : null;
  }, { passive: true });
  section.addEventListener('touchcancel', () => { start = null; });
  section.addEventListener('touchend', (e) => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    start = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
    const index = choices.findIndex((option) => option.dataset.select === section.dataset.choice);
    const next = (index + Math.sign(dx) + choices.length) % choices.length;
    select(choices[next].dataset.select);
  }, { passive: true });
  return select;
}

setupSelector(document.querySelector('#karakter'));
const showRegion = setupSelector(document.querySelector('#dunia'));
document.querySelector('.location').addEventListener('click', () => showRegion('capital'));

// Simulasi hanya menghitung poin bebas, tanpa menyimpan data apa pun.
const rows = [...document.querySelectorAll('.attribute')];
const reset = document.querySelector('#reset');
const remaining = document.querySelector('#remaining');
const result = document.querySelector('#result');
const initialHint = result.textContent;
const budget = Number(remaining.textContent);
const points = rows.map(() => 0);
const indonesian = new Intl.ListFormat('id', { type: 'conjunction' });

function distribute() {
  const used = points.reduce((total, value) => total + value, 0);
  const left = budget - used;
  const focused = document.activeElement;
  remaining.textContent = String(left);
  reset.disabled = used === 0;
  const effects = [];
  rows.forEach((row, index) => {
    const value = points[index];
    row.querySelector('output').value = String(value);
    row.querySelector('.less').disabled = value === 0;
    row.querySelector('.more').disabled = left === 0;
    row.querySelectorAll('.dots i').forEach((gem, i) => gem.classList.toggle('lit', i < value));
    if (value) effects.push(row.dataset.effect);
  });
  result.textContent = used ? 'Kamu meningkatkan ' + indonesian.format(effects) + '. Sisa ' + left + ' poin.' : initialHint;
  // Pertahankan fokus keyboard ketika batas poin menonaktifkan tombol terakhir.
  if (focused.disabled) {
    const target = focused === reset ? rows[0] : focused.closest('.attribute');
    target?.querySelector('button:enabled')?.focus({ preventScroll: true });
  }
}

rows.forEach((row, index) => {
  row.querySelector('.more').addEventListener('click', () => { points[index]++; distribute(); });
  row.querySelector('.less').addEventListener('click', () => { points[index]--; distribute(); });
});
reset.addEventListener('click', () => { points.fill(0); distribute(); });
