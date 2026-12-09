const menu = document.querySelector('.mobile-nav');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const track = document.querySelector('[data-carousel]');
const cards = Array.from(track.querySelectorAll('[data-index]'));
const controls = Array.from(document.querySelectorAll('[data-zone]'));
const description = document.querySelector('[data-zone-description]');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let selected = cards.findIndex(card => card.classList.contains('is-selected'));
let scrollTimer;

function setSelected(index) {
  selected = index;
  cards.forEach((card, position) => {
    const active = position === index;
    card.classList.toggle('is-selected', active);
    card.setAttribute('aria-pressed', active);
    controls[position].setAttribute('aria-pressed', active);
  });
  const text = controls[index].dataset.description;
  if (description.textContent !== text) description.textContent = text;
}

function cardCenter(card) {
  return card.offsetLeft + card.offsetWidth / 2;
}

function scrollToCard(index, animate) {
  setSelected(index);
  track.scrollTo({
    left: cardCenter(cards[index]) - track.clientWidth / 2,
    behavior: animate && !motion.matches ? 'smooth' : 'instant',
  });
}

cards.forEach((card, index) => card.addEventListener('click', () => scrollToCard(index, true)));
controls.forEach((control, index) => control.addEventListener('click', () => scrollToCard(index, true)));
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    const nearest = cards.reduce((best, card, index) => (
      Math.abs(cardCenter(card) - viewportCenter) < Math.abs(cardCenter(cards[best]) - viewportCenter)
        ? index
        : best
    ), selected);
    setSelected(nearest);
  }, 140);
}, { passive: true });

scrollToCard(selected, false);
window.addEventListener('resize', () => scrollToCard(selected, false), { passive: true });
window.addEventListener('pageshow', event => {
  if (event.persisted) scrollToCard(selected, false);
});

if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('awaiting-view');
        observer.unobserve(target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('awaiting-view');
      observer.observe(element);
    }
  });
}
