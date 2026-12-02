// Course banner slideshow: scroll-snap carousel with arrows, dots and autoplay.
(() => {
  const gallery = document.querySelector('.hero-carousel');
  const track = gallery.querySelector('.track');
  const slides = [...track.children];
  if (slides.length < 2) { gallery.querySelectorAll('.arrow, .dots').forEach(el => el.hidden = true); return; }
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: (i + slides.length) % slides.length * track.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' });
  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show image ${i + 1} of ${slides.length}`);
    dot.addEventListener('click', () => go(i));
    return gallery.querySelector('.dots').appendChild(dot);
  });
  const mark = () => {
    const at = current();
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === at));
    slides.forEach((slide, i) => slide.inert = i !== at);
  };
  mark();
  track.addEventListener('scroll', mark, { passive: true });
  gallery.querySelector('.prev').addEventListener('click', () => go(current() - 1));
  gallery.querySelector('.next').addEventListener('click', () => go(current() + 1));
  let last = -1, waited = 0;
  setInterval(() => {
    const at = current();
    if (at !== last) { last = at; waited = 0; }
    if (calm.matches || document.hidden || gallery.matches(':hover') || gallery.querySelector(':focus-visible')) return;
    if (++waited >= (at === 0 ? 12 : 5)) go(at + 1); // the cover slide holds the title, so linger longer
  }, 1000);
})();
