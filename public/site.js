const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav-principal');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

menu.hidden = false;
navigation.classList.add('is-enhanced');
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const emblem = document.querySelector('#logo-animado');
const motionToggle = document.querySelector('.motion-toggle');

if (emblem && motionToggle) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function setRotation(playing) {
    if (playing) emblem.classList.add('has-motion');
    emblem.classList.toggle('is-playing', playing);
    motionToggle.setAttribute('aria-label', playing ? 'Pausar animação' : 'Reproduzir animação');
  }

  motionToggle.disabled = false;
  motionToggle.addEventListener('click', () => setRotation(!emblem.classList.contains('is-playing')));
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      setRotation(false);
      emblem.classList.remove('has-motion');
    }
  });
  setRotation(!reducedMotion.matches && !navigator.connection?.saveData);
}
