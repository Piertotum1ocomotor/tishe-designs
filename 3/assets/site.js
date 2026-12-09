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

const controls = document.querySelector('.zone-controls');
const zoneButtons = Array.from(controls.querySelectorAll('[data-zone-button]'));
const panels = Array.from(document.querySelectorAll('[data-zone-panel]'));

function selectZone(id) {
  if (!panels.some(panel => panel.dataset.zonePanel === id)) return;
  panels.forEach(panel => {
    panel.hidden = panel.dataset.zonePanel !== id;
  });
  zoneButtons.forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.zoneButton === id);
  });
}

function selectLinkedZone() {
  if (window.location.hash.startsWith('#zone-')) {
    selectZone(window.location.hash.slice(6));
  }
}

selectZone(panels[0].dataset.zonePanel);
selectLinkedZone();
controls.hidden = false;
controls.parentElement.classList.add('is-ready');

controls.addEventListener('click', event => {
  const button = event.target.closest('[data-zone-button]');
  if (!button) return;
  const id = button.dataset.zoneButton;
  selectZone(id);
  if (window.location.hash.startsWith('#zone-')) {
    window.history.replaceState(window.history.state, '', `#zone-${id}`);
  }
});

document.querySelector('.filmstrip')?.addEventListener('click', event => {
  const link = event.target.closest('[data-film]');
  if (link) selectZone(link.dataset.film);
});

window.addEventListener('hashchange', selectLinkedZone);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('waiting');
        observer.unobserve(target);
      }
    });
  }, { threshold: .09 });
  document.querySelectorAll('.rise').forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('waiting');
      observer.observe(element);
    }
  });
}
