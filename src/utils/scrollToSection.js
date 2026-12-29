export const scrollToSection = (event, href) => {
  const target = document.querySelector(href);
  if (!target) return;

  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  window.history.replaceState(null, '', href);
};
