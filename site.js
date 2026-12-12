const indexDialog = document.querySelector('#menu');
const menuOpener = document.querySelector('.toggle');
const indexLinks = [...indexDialog.querySelectorAll('nav a')];
const dismiss = indexDialog.querySelector('button');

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

const coverImage = cover.querySelector(".photo-hero-mobile img");
if (coverImage) {
  const mobileAlt = coverImage.alt;
  const wide = matchMedia('(min-aspect-ratio: 1/1)');
  const describeCover = () => {
    coverImage.alt = wide.matches ? "A basin, wall light and shower in a tiled bathroom." : mobileAlt;
  };
  describeCover();
  wide.addEventListener('change', describeCover);
}
