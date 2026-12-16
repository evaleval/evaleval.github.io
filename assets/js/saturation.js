(() => {
  const figure = document.querySelector('.sat');
  const choice = figure.querySelector('select');
  const plot = figure.querySelector('.sat-dots');
  const dots = plot.children;
  const value = figure.querySelector('.sat-value');
  const level = figure.querySelector('.sat-level');
  const gap = figure.querySelector('.sat-gap');
  let current;

  function show(index) {
    if (current === index) return;
    if (current != null) dots[current].classList.remove('selected');
    current = index;
    dots[current].classList.add('selected');
    choice.selectedIndex = current;
    const row = choice.options[current].dataset;
    const score = Number(row.score);
    value.textContent = score > 0 && score < 0.001 ? '<0.001' : score.toFixed(4);
    level.textContent = row.level;
    gap.textContent = row.gap + (Number(row.gap) === 1 ? ' pt' : ' pts');
  }

  // Full-height columns let small dots share a continuous pointer target.
  // The native select provides the same choices on touchscreens and keyboards.
  function pick(event) {
    const column = event.target.closest('.sat-column');
    if (column) show(Array.prototype.indexOf.call(dots, column));
  }

  choice.addEventListener('input', () => show(choice.selectedIndex));
  plot.addEventListener('click', pick);
  plot.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const column = event.target.closest('.sat-column');
    if (!column) return;
    const dot = column.firstElementChild.getBoundingClientRect();
    if (Math.abs(event.clientY - (dot.top + dot.bottom) / 2) < 18) pick(event);
  });
  show(choice.selectedIndex);
  figure.querySelector('.sat-detail').hidden = false;
  figure.querySelector('.sat-hint').hidden = false;
})();
