'use strict';

// All links remain usable with JavaScript disabled, including the six original screenshots.
const find = selector => document.querySelector(selector);
const quay = find('.quay');
const year = find('#year');
find('.time-machine').hidden = false;
year.addEventListener('click', () => {
  const later = quay.dataset.year !== '2023';
  const now = later ? '2023' : '2008';
  quay.dataset.year = now;
  find('.stamp time').dateTime = now + '-08-16';
  find('.stamp time').textContent = now + '.08.16';
  find('#year span').textContent = later ? '回到十五年前' : '看十五年后';
  find('#year-note').textContent = later
    ? '2023 年的北栈，渡船停航了，江对岸是高楼。'
    : '2008 年的北栈，夕阳下的渡船正在等人上船。';
});

const thumbs = [...document.querySelectorAll('.strip a')];
const viewer = find('#viewer');
const enlarge = find('#enlarge');
let current = 0;
const twoDigits = value => String(value).padStart(2, '0');

function select(index) {
  current = (index + thumbs.length) % thumbs.length;
  const thumb = thumbs[current];
  const image = thumb.querySelector('img');
  const number = twoDigits(current + 1) + ' / ' + twoDigits(thumbs.length);
  thumbs.forEach(link => link.removeAttribute('aria-current'));
  thumb.setAttribute('aria-current', 'true');
  enlarge.href = thumb.href;
  find('#main-shot').src = thumb.href;
  find('#main-shot').alt = image.alt;
  find('#number').textContent = number;
  find('#caption').textContent = thumb.dataset.caption;
  if (viewer.open) {
    find('#large-shot').src = thumb.href;
    find('#large-shot').alt = image.alt;
    find('#viewer-title').textContent = number + '　' + thumb.textContent.trim();
  }
}

function keyStep(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  switch (event.key) {
    case 'ArrowLeft': return current - 1;
    case 'ArrowRight': return current + 1;
    case 'Home': return 0;
    case 'End': return thumbs.length - 1;
    default: return;
  }
}

function onKey(event) {
  const index = keyStep(event);
  if (index === undefined) return;
  event.preventDefault();
  select(index);
  if (!viewer.open) thumbs[current].focus();
}

const modified = event => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
thumbs.forEach((link, i) => {
  link.setAttribute('aria-label', link.textContent.trim());
  link.addEventListener('click', event => {
    if (modified(event)) return;
    event.preventDefault();
    select(i);
  });
});
find('.strip').addEventListener('keydown', onKey);
viewer.addEventListener('keydown', onKey);
enlarge.addEventListener('click', event => {
  if (modified(event) || !viewer.showModal) return;
  event.preventDefault();
  viewer.showModal();
  select(current);
});
find('#prev').addEventListener('click', () => select(current - 1));
find('#next').addEventListener('click', () => select(current + 1));
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

// Leave vertical scrolling and pinch zoom to the browser.
for (const frame of [enlarge, find('#large-shot')]) {
  let start;
  frame.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  frame.addEventListener('touchend', event => {
    if (!start) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - start.clientX;
    const dy = point.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) select(current + (dx < 0 ? 1 : -1));
  }, {passive:true});
}
