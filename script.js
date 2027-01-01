// Use the portfolio font kit in local previews and on the protected guide.
if (location.origin === 'https://graphic-syntax.com' ||
    location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)) {
  const kit = document.createElement('script');
  kit.src = 'https://use.typekit.net/tvl7hkg.js';
  kit.onload = () => window.Typekit?.load({kitId:'tvl7hkg', async:true});
  document.head.append(kit);
}
const main = document.querySelector('main');
const sections = [...document.querySelectorAll('section')];
const links = [...document.querySelectorAll('nav a')];
const toggle = document.querySelector('aside button');
function closeMenu() { toggle.setAttribute('aria-expanded','false'); }
toggle.onclick = () => toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!toggle.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
let current = -1;
function update() {
  const edge = main.getBoundingClientRect().top + main.clientHeight * .25;
  let index = Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= edge));
  if (main.scrollTop + main.clientHeight >= main.scrollHeight - 2) index = links.length - 1;
  if (current === index) return;
  current = index;
  links.forEach((link,i) => i === index ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
  toggle.textContent = links[index].innerText.replace(/\s+/g,' ').replace(/^(\d\d)\s*/, '$1　');
}
main.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
window.addEventListener('load',update);
document.querySelectorAll('a[href="#top"]').forEach(link => link.onclick = () => main.scrollTop = 0);
update();
