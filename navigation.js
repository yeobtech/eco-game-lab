function showRoute() {
  const lesson = /^#(?:step[1-5]|run-guide)$/.test(location.hash) && document.querySelector(location.hash);
  document.documentElement.classList.toggle('landing', !lesson);
  if (lesson) lesson.scrollIntoView();
  else window.scrollTo(0, 0);
}
addEventListener('hashchange', showRoute);
addEventListener('pageshow', showRoute);
showRoute();
