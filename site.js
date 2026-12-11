const indexDialog = document.querySelector('#menu');
const menuOpener = document.querySelector('.toggle');
const indexLinks = [...indexDialog.querySelectorAll('nav a')];
const dismiss = indexDialog.querySelector('button');

indexLinks.forEach((link, index) => link.style.setProperty('--i', index));
menuOpener.addEventListener('click', () => {
  indexDialog.showModal();
  menuOpener.setAttribute('aria-expanded', 'true');
  document.body.classList.add('locked');
});
dismiss.addEventListener('click', () => indexDialog.close());
indexDialog.addEventListener('close', () => {
  document.body.classList.remove('locked');
  menuOpener.setAttribute('aria-expanded', 'false');
  menuOpener.focus({preventScroll: true});
});
indexDialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const lastLink = indexLinks.at(-1);
  const boundary = event.shiftKey ? dismiss : lastLink;
  if (document.activeElement === boundary) {
    event.preventDefault();
    (event.shiftKey ? lastLink : dismiss).focus();
  }
});

const cover = document.querySelector('.hero');
const contactAction = document.querySelector('.closing .primary');
const contactShortcut = document.querySelector('.float');
const header = document.querySelector('header');
const trackVisibility = new IntersectionObserver(() => {
  const pastCover = cover.getBoundingClientRect().bottom <= 0;
  const contactBounds = contactAction.getBoundingClientRect();
  const atContact = contactBounds.top < innerHeight && contactBounds.bottom > 0;
  header.classList.toggle('past-hero', pastCover);
  contactShortcut.hidden = !pastCover || atContact;
  contactShortcut.inert = contactShortcut.hidden;
});
trackVisibility.observe(cover);
trackVisibility.observe(contactAction);

const coverImage = cover.querySelector('[data-wide-alt]');
if (coverImage) {
  const wide = matchMedia('(min-width: 800px)');
  const describeCover = () => {
    coverImage.alt = wide.matches ? coverImage.dataset.wideAlt : coverImage.dataset.mobileAlt;
  };
  describeCover();
  wide.addEventListener('change', describeCover);
}

const wireRun = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.classList.toggle('current', entry.isIntersecting);
}, {threshold: 0.24});
document.querySelectorAll('.step').forEach(step => wireRun.observe(step));
