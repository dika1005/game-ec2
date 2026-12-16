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

// Pilihan karakter dan wilayah menerima klik, sentuhan, dan tombol arah.
function setupSelector(section, onChange) {
  const choices = [...section.querySelectorAll('[data-select]')];
  const images = section.querySelectorAll('[data-art]');
  const panels = section.querySelectorAll('[data-copy]');
  const folio = section.querySelector('.folio b');
  const keys = choices.map((button) => button.dataset.select);

  function select(key) {
    const index = keys.indexOf(key);
    if (index === -1 || key === section.dataset.choice) return;
    section.dataset.choice = key;
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button.dataset.select === key));
    }
    for (const panel of panels) panel.hidden = panel.dataset.copy !== key;
    for (const image of images) image.classList.toggle('shown', image.dataset.art === key);
    if (folio) folio.textContent = String(index + 1).padStart(2, '0');
    onChange?.(key);
  }

  function step(amount, from = keys.indexOf(section.dataset.choice)) {
    const index = (from + amount + choices.length) % choices.length;
    select(keys[index]);
    return choices[index];
  }

  choices.forEach((button, index) => {
    button.addEventListener('click', () => select(keys[index]));
    button.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const moves = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: choices.length - 1 - index };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      step(moves[event.key], index).focus({ preventScroll: true });
    });
  });
  section.querySelector('.prev')?.addEventListener('click', () => step(-1));
  section.querySelector('.next')?.addEventListener('click', () => step(1));

  return { select, step };
}

function enableSwipe(section, step) {
  // Geser horizontal pada ilustrasi. Gerakan vertikal tetap menggulir halaman.
  let start;
  section.addEventListener('touchstart', (event) => {
    const control = event.target.closest('button:not(.cameo), a, #codex');
    const touch = event.touches[0];
    start = event.touches.length === 1 && !control
      ? { x: touch.clientX, y: touch.clientY, id: touch.identifier }
      : null;
  }, { passive: true });
  section.addEventListener('touchmove', (event) => {
    if (!start || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = start.x - touch.clientX;
    const dy = start.y - touch.clientY;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.8 && event.cancelable) {
      event.preventDefault();
    }
  }, { passive: false });
  section.addEventListener('touchcancel', () => { start = null; });
  section.addEventListener('touchend', (event) => {
    if (!start || event.touches.length) return;
    const touch = [...event.changedTouches].find((point) => point.identifier === start.id);
    if (!touch) return;
    const dx = start.x - touch.clientX;
    const dy = start.y - touch.clientY;
    start = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
    // Batalkan klik sintetis yang kadang mengikuti gerakan geser.
    if (event.cancelable) event.preventDefault();
    step(Math.sign(dx));
  }, { passive: false });
}

// Setiap pilihan memiliki alamat sendiri. Pergantian profil tidak menambah riwayat browser.
const gallery = document.querySelector('#karakter');
const shortcuts = [...document.querySelectorAll('[data-jump]')];
const portrait = gallery.querySelector('.cameo');
const artwork = document.querySelector('#artwork');
function updateArtwork() {
  const panel = gallery.querySelector('.bio > div:not([hidden])');
  const name = panel.querySelector('h3').textContent;
  portrait.setAttribute('aria-label', 'Perbesar potret ' + name);
  const art = gallery.querySelector('.likeness .shown');
  const large = artwork.querySelector('.large-art');
  large.src = art.src;
  large.alt = art.alt;
  artwork.querySelector('#art-title').textContent = name;
  artwork.querySelector('#art-role').textContent = panel.querySelector('.role').textContent;
}
const characters = setupSelector(gallery, (key) => {
  updateArtwork();
  const hash = '#karakter-' + key;
  if (location.hash !== hash) history.replaceState(history.state, '', hash);
});
updateArtwork();
enableSwipe(gallery, characters.step);
portrait.addEventListener('click', () => artwork.showModal());
artwork.querySelector('.back-art').addEventListener('click', () => characters.step(-1));
artwork.querySelector('.forward-art').addEventListener('click', () => characters.step(1));
artwork.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') characters.step(-1);
  if (event.key === 'ArrowRight') characters.step(1);
});
function followShortcut(instant = false) {
  const shortcut = shortcuts.find((link) => link.hash === location.hash);
  if (!shortcut) return;
  characters.select(shortcut.dataset.jump);
  gallery.focus({ preventScroll: true });
  gallery.scrollIntoView({ behavior: instant ? 'instant' : 'auto' });
}
window.addEventListener('hashchange', () => followShortcut());
for (const link of shortcuts) {
  // Tautan ke profil aktif tidak memicu hashchange untuk kedua kalinya.
  link.addEventListener('click', () => {
    if (link.hash === location.hash) followShortcut();
  });
}
followShortcut(true);
const atlas = document.querySelector('#dunia');
const regions = setupSelector(atlas);
enableSwipe(atlas, regions.step);
document.querySelector('.location').addEventListener('click', () => regions.select('capital'));

// Dialog bawaan browser menangani Escape dan mengembalikan fokus ke tombol asal.
const codex = document.querySelector('#codex');
const query = document.querySelector('#search');
const clearSearch = document.querySelector('.clear-search');
const list = document.querySelector('#people');
const noMatch = codex.querySelector('.empty');
const matches = document.querySelector('#matches');
const people = [...list.children].map((row) => ({
  row,
  name: row.querySelector('strong').textContent.toLowerCase(),
  text: [...row.querySelectorAll('strong, span, p')].map((node) => node.textContent).join(' ').toLowerCase(),
}));
function filterPeople() {
  const search = query.value.trim().toLowerCase();
  const terms = search.split(/\s+/);
  let count = 0;
  // Dahulukan kecocokan nama, lalu tampilkan tokoh lain yang berkaitan.
  const exact = people.find((person) => person.name === search);
  if (list.dataset.first !== (exact?.name || '')) {
    list.replaceChildren(...people.map(({ row }) => row));
    if (exact) list.prepend(exact.row);
    list.dataset.first = exact?.name || '';
  }
  for (const { row, text } of people) {
    row.hidden = !terms.every((term) => text.includes(term));
    if (!row.hidden) count++;
  }
  matches.textContent = count + ' catatan';
  clearSearch.hidden = !query.value;
  list.hidden = count === 0;
  noMatch.hidden = count > 0;
  list.scrollTop = 0;
}
function clearPeople() {
  query.value = '';
  filterPeople();
  query.focus();
}
query.addEventListener('input', filterPeople);
clearSearch.addEventListener('click', clearPeople);
noMatch.querySelector('button').addEventListener('click', clearPeople);
for (const button of document.querySelectorAll('[aria-controls="codex"]')) {
  button.addEventListener('click', () => {
    query.value = button.dataset.person || '';
    filterPeople();
    codex.showModal();
    list.scrollTop = 0;
  });
}
for (const dialog of [codex, artwork]) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { top, bottom, left, right } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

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
