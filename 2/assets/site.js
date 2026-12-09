const menu = document.querySelector('.mobile-menu');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

function openLinkedZone(hash = window.location.hash) {
  const zone = document.getElementById(hash.slice(1));
  if (!zone?.classList.contains('zone')) return;
  zone.open = true;
}

document.querySelector('.shortcuts').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link) openLinkedZone(link.hash);
});
window.addEventListener('hashchange', () => openLinkedZone());
openLinkedZone();

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('waiting');
        observer.unobserve(target);
      }
    });
  }, { threshold: .08 });

  document.querySelectorAll('.rise').forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('waiting');
      observer.observe(element);
    }
  });
}
