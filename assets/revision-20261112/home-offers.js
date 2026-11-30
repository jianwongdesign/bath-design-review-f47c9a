(() => {
  const bar = document.querySelector('.tbb15__promo');
  if (!bar || !bar.textContent.trim()) return;

  const source = document.createElement('span');
  source.className = 'tbb-offer-announcement';
  source.append(...bar.childNodes);

  const viewport = document.createElement('div');
  viewport.className = 'tbb-offer-window';
  viewport.setAttribute('aria-hidden', 'true');
  const track = document.createElement('div');
  track.className = 'tbb-offer-track';
  viewport.append(track);
  const phrase = document.createElement('div');
  phrase.className = 'tbb-offer-phrase';
  phrase.append(...Array.from(source.childNodes, node => node.cloneNode(true)));
  track.append(phrase);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tbb-offer-motion';
  function setPaused(paused) {
    bar.classList.toggle('tbb-offer-paused', paused);
    button.textContent = paused ? '▶' : 'Ⅱ';
    button.setAttribute('aria-label', paused ? 'Play scrolling announcement' : 'Pause scrolling announcement');
  }
  setPaused(false);
  button.addEventListener('click', () => setPaused(!bar.classList.contains('tbb-offer-paused')));
  bar.append(source, viewport, button);
  bar.classList.add('tbb-offer-marquee');

  function sizeTrack() {
    const width = phrase.getBoundingClientRect().width;
    if (!width) return;
    const copies = Math.ceil(viewport.clientWidth / width) + 2;
    while (track.children.length < copies) track.append(phrase.cloneNode(true));
    while (track.children.length > copies) track.lastElementChild.remove();
    bar.style.setProperty('--tbb-offer-repeat', String(-width) + 'px');
  }
  sizeTrack();
  const observer = new ResizeObserver(sizeTrack);
  observer.observe(viewport);
  observer.observe(phrase);
})();

(() => {
  const grid = document.querySelector('.tbb-bundle-feature__grid');
  if (!grid) return;
  const featured = grid.querySelector('.tbb-bundle-card--stockup');
  const single = grid.querySelector('.tbb-bundle-card--single');
  if (!featured || !single) return;

  const originalNext = featured.nextElementSibling;
  const hint = grid.parentElement.querySelector('.tbb-bundle-feature__swipe');
  const originalHint = hint?.textContent;
  const phone = window.matchMedia('(max-width:620px)');

  function arrangeCards() {
    if (phone.matches) {
      single.after(featured);
      if (hint) hint.textContent = 'Swipe left or right to explore all three options';
      const card = featured.getBoundingClientRect();
      const rail = grid.getBoundingClientRect();
      grid.scrollTo({
        left: grid.scrollLeft + card.left - rail.left + (card.width - grid.clientWidth) / 2,
        behavior: 'instant'
      });
    } else {
      grid.insertBefore(featured, originalNext);
      if (hint) hint.textContent = originalHint;
    }
  }
  arrangeCards();
  phone.addEventListener('change', arrangeCards);
})();
