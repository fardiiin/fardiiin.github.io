const theme=document.querySelector('#theme');
try{theme.value=localStorage.getItem('portfolio-theme')||'system'}catch{}
function setTheme(){document.documentElement.dataset.theme=theme.value;try{localStorage.setItem('portfolio-theme',theme.value)}catch{}}
setTheme();theme.addEventListener('change',setTheme);

const track = document.querySelector('.projects');
const cards = [...track.querySelectorAll('.project')];
const filters = [...document.querySelectorAll('[data-filter]')];
const controls = document.querySelector('.project-nav');
const previous = document.querySelector('#project-prev');
const next = document.querySelector('#project-next');
const position = document.querySelector('#project-position');
const statusText = document.querySelector('#filter-status');
const desktop = matchMedia('(min-width: 651px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let visible = cards;

function stepSize() {
  return visible.length > 1 ? visible[1].offsetLeft - visible[0].offsetLeft : 1;
}

function firstIndex() {
  return Math.max(0, Math.min(visible.length - 2, Math.round(track.scrollLeft / stepSize())));
}

function updateNavigation() {
  const count = visible.length;
  const moving = desktop.matches && count > 2;
  controls.hidden = !moving;
  const start = moving ? firstIndex() : 0;
  previous.disabled = start === 0;
  next.disabled = start + 2 >= count;
  position.textContent = (start + 1) + '–' + (start + 2) + ' of ' + count;
  const message = moving ? 'Showing projects ' + position.textContent + '.' : 'Showing ' + count + ' projects.';
  if (statusText.textContent !== message) statusText.textContent = message;
}

function moveByCard(direction) {
  const index = Math.max(0, Math.min(visible.length - 2, firstIndex() + direction));
  track.scrollTo({left: index * stepSize(), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
}

previous.addEventListener('click', () => moveByCard(-1));
next.addEventListener('click', () => moveByCard(1));
track.addEventListener('scroll', updateNavigation, {passive: true});
track.addEventListener('keydown', event => {
  if (!desktop.matches || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const direction = event.key === 'ArrowRight' ? 1 : -1;
  const card = event.target.closest('.project');
  const adjacent = visible[visible.indexOf(card) + direction];
  if (card && adjacent) adjacent.querySelector('a').focus();
  else if (!card) moveByCard(direction);
});

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  const category = button.dataset.filter;
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  visible = cards.filter(card => !card.hidden);
  track.scrollLeft = 0;
  updateNavigation();
}));

window.addEventListener('resize', updateNavigation);
updateNavigation();
