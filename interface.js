'use strict';
// Small, locally bundled interface icons keep the workbook usable offline.
const iconPaths = {
  "plus": "M12 5v14M5 12h14",
  "x": "m6 6 12 12M18 6 6 18",
  "menu": "M4 6h16M4 12h16M4 18h16",
  "sprout": "M12 21v-8m0 2C5 15 3 11 3 6c5 0 9 2 9 7m0-2c0-5 4-8 9-8 0 5-3 9-9 9",
  "sparkles": "m12 2 2 6 6 2-6 2-2 6-2-6-6-2 6-2z M20 14v6m-3-3h6 M4 2v4M2 4h4",
  "arrow-up-right": "M6 18 18 6M7 6h11v11",
  "arrow-right": "M4 12h16m-7-7 7 7-7 7",
  "chevron-right": "m9 5 7 7-7 7",
  "chevron-down": "m5 9 7 7 7-7",
  "play": "m7 3 14 9-14 9z",
  "layout-grid": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "gamepad-2": "M7.5 6h9c2.6 0 4 2.4 4.6 5.8l.8 4.6c.5 3.3-2.5 4.8-4.6 2.5l-2.2-2.5H8.9l-2.2 2.5c-2.1 2.3-5.1.8-4.6-2.5l.8-4.6C3.5 8.4 4.9 6 7.5 6z M7.5 9v5M5 11.5h5m6 1h.01m2.5-2.5h.01",
  "route": "M6 18a2 2 0 1 0 0 .1z M19 5a2 2 0 1 0 0 .1z M8 18h9a3.5 3.5 0 0 0 0-7H7a3 3 0 0 1 0-6h8",
  "compass": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M16.5 7.5l-3 6-6 3 3-6z",
  "pencil-ruler": "m4 15 11-11 5 5L9 20l-6 1z M13 6l5 5M5 14l5 5",
  "image": "M3 3h18v18H3z M3 16l5-5 4 4 3-3 6 6M16 7a1 1 0 1 0 0 .1z",
  "flag": "M5 22V3c5-4 9 4 15 0v11c-6 4-10-4-15 0",
  "copy": "M8 8h12v13H8z M16 5V3H3v13h2",
  "trash-2": "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  "refresh-cw": "M3 9a9 9 0 0 1 15-4l3 3m0-6v6h-6M21 15a9 9 0 0 1-15 4l-3-3m0 6v-6h6",
  "rotate-ccw": "M3 4v6h6M4 10a8.5 8.5 0 1 1 0 6",
  "upload": "M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5",
  "check": "m4 12 5 5 11-11",
  "clipboard-list": "M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8m-8 4h6",
  "wand-sparkles": "m3 19 12-12 3 3L6 22zM12 10l3 3M19 1v5m-2.5-2.5h5M5 2v5M2.5 4.5h5",
  "file-text": "M5 2h9l5 5v15H5z M14 2v6h5M8 12h8m-8 4h7",
  "pencil": "m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4",
  "lightbulb": "M9 17v-2a7 7 0 1 1 6 0v2zM9 21h6",
  "hard-drive": "M3 13l3-8h12l3 8v6H3zM3 13h18M16 16h2",
  "code": "m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-2 18",
  "list-checks": "m2 6 2 2 4-4m-6 12 2 2 4-4m4-8h9m-9 10h9",
  "check-circle": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M7 12l3 3 7-7",
  "info": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 11v6m0-10v.1",
  "palette": "M21 12c0-6-5-10-10-9C5 3 1 8 2 14c1 5 5 8 10 7 3 0 1-3 1-4 0-3 3-3 5-3 2 0 3-1 3-2zM6 10v.1M9 6.5v.1M14 6v.1M18 9v.1",
  "x": "m5 5 14 14M19 5 5 19"
};
window.icon = function icon(name, size = 20) {
  return '<svg aria-hidden="true" class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + (iconPaths[name] || iconPaths['file-text']) + '"/></svg>';
};
document.querySelectorAll('[data-icon]').forEach(placeholder => {
  placeholder.innerHTML = window.icon(placeholder.dataset.icon);
});
const menuLinks = [...document.querySelectorAll('.main-nav a')];
function showCurrentArea() {
  if (!document.getElementById("work1")) return;
  const offset = document.querySelector('.site-head').offsetHeight + 100;
  const active = [...document.querySelectorAll('.lesson')].filter(section => section.getBoundingClientRect().top <= offset).at(-1);
  const page = !active ? '#home' : active.id === 'step4' ? '#step4' : '#step1';
  menuLinks.forEach(link => {
    if (link.hash === page) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let scrollQueued = false;
addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    showCurrentArea();
    scrollQueued = false;
  });
}, { passive: true });
showCurrentArea();
const sectionMenu = document.querySelector('.section-menu');
document.addEventListener('click', event => {
  if (!sectionMenu.contains(event.target) || event.target.closest('.section-menu a')) sectionMenu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sectionMenu.open) {
    sectionMenu.open = false;
    sectionMenu.querySelector('summary').focus();
  }
});
