const get = selector => document.querySelector(selector);
const frames = [...document.querySelectorAll('.frames button')];
const scenes = [...document.querySelectorAll('.scenes img')];
frames.forEach((button, index) => button.addEventListener('click', () => {
  frames.forEach((item, i) => {
    item.setAttribute('aria-pressed', String(index === i));
    scenes[i].classList.toggle('show', index === i);
  });
}));
const menu = get('#menu'), nav = get('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open && menu.matches(":focus-visible")) nav.querySelector('a').focus({preventScroll:true});
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {if (!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
get('header').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) toggleMenu(false);
});
const dialog = get('dialog'), video = get('video'), play = get('#play');
play.addEventListener('click', e => {
  if (!dialog.showModal) return;
  e.preventDefault();
  dialog.showModal();
  if (!video.src) video.src = play.href;
  video.play().catch(() => { if(video.error) get('#fallback').hidden = false });
});
video.addEventListener('error', () => get('#fallback').hidden = false);
get('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  const b = dialog.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  video.pause();
  video.currentTime = 0;
  play.focus({preventScroll:true});
});
