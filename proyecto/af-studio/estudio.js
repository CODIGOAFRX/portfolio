'use strict';
const video = document.querySelector('#video');
const play = document.querySelector('.play');
play.hidden = false;
video.controls = false;
function showVideo() {
  play.hidden = true;
  video.controls = true;
}
play.addEventListener('click', () => {
  showVideo();
  video.focus({preventScroll:true});
  video.play().catch(() => { video.controls = true; });
});
video.addEventListener('play', showVideo);
video.addEventListener('ended', () => {
  video.controls = false;
  play.hidden = false;
});

const shots = [...document.querySelectorAll('.shots a')];
const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  let index = 0;
  function show(n) {
    index = (n + shots.length) % shots.length;
    const link = shots[index];
    const image = viewer.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    viewer.querySelector('strong').textContent = link.textContent.trim();
    viewer.querySelector('span').textContent = (index + 1) + ' de ' + shots.length;
  }
  shots.forEach((link, n) => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    show(n);
    viewer.showModal();
  }));
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.querySelector('[data-prev]').onclick = () => show(index - 1);
  viewer.querySelector('[data-next]').onclick = () => show(index + 1);
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
}

const links = [...document.querySelectorAll('.tabs a')];
function markSection() {
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 56).pop() || links[0];
  for (const a of links) {
    if (a === active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
markSection();
window.addEventListener('scroll', markSection, {passive:true});
