(() => {
  const portrait = document.querySelector('.portrait');
  const button = document.getElementById('motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  function update() {
    portrait.classList.toggle('paused', paused);
    button.textContent = paused ? '▷ Play' : 'Ⅱ Pause';
    button.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  }
  button.addEventListener('click', () => { paused = !paused; update(); });
  reduced.addEventListener('change', () => { paused = reduced.matches; update(); });
  document.getElementById('year').textContent = new Date().getFullYear();
  update();
})();
