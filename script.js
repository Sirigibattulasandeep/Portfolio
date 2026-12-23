(() => {
  const portrait = document.querySelector('.portrait');
  const frame = document.querySelector('.portrait-frame');
  const button = document.getElementById('motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  function update() {
    portrait.classList.toggle('paused', paused);
    button.textContent = paused ? '▷ Play' : 'Ⅱ Pause';
    button.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    if (paused) frame.style.transform = '';
  }
  button.addEventListener('click', () => { paused = !paused; update(); });
  portrait.addEventListener('pointermove', event => {
    if (paused || event.pointerType !== 'mouse') return;
    const rect = portrait.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    frame.style.transform = 'rotateX(' + (-y * 10) + 'deg) rotateY(' + (x * 10) + 'deg)';
  });
  portrait.addEventListener('pointerleave', () => { frame.style.transform = ''; });
  reduced.addEventListener('change', () => { paused = reduced.matches; update(); });
  document.getElementById('year').textContent = new Date().getFullYear();
  update();
})();
