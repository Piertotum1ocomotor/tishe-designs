const menu = document.querySelector('.menu');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.remove('waiting');
      observer.unobserve(target);
    });
  }, { threshold: .08 });

  document.querySelectorAll('.service-card, .care-picture').forEach(element => {
    if (element.getBoundingClientRect().top <= window.innerHeight) return;
    element.classList.add('rise', 'waiting');
    observer.observe(element);
  });
}
