// Use the portfolio font kit in local previews and on the public guide.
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

// Keep the selected point in view when changing scale.
const viewer = document.querySelector('#viewer');
const canvas = viewer.querySelector('.canvas');
const picture = canvas.querySelector('img');
const [minus, fit, plus, dismiss] = viewer.querySelectorAll('button');
function scaleImage(width, point) {
  if (!viewer.open || !picture.naturalWidth) return;
  const rect = picture.getBoundingClientRect();
  const x = point ? point.clientX - rect.left : canvas.scrollLeft + canvas.clientWidth / 2 - Math.max(0,(canvas.clientWidth-rect.width)/2);
  const y = point ? point.clientY - rect.top : canvas.scrollTop + canvas.clientHeight / 2 - Math.max(0,(canvas.clientHeight-rect.height)/2);
  const minimum = Math.min(canvas.clientWidth,canvas.clientHeight * picture.naturalWidth / picture.naturalHeight,picture.naturalWidth);
  const size = Math.min(picture.naturalWidth * 2, Math.max(minimum,width));
  picture.style.width = size + 'px';
  picture.classList.toggle('original',size >= picture.naturalWidth);
  canvas.scrollLeft = x * size / rect.width - canvas.clientWidth / 2;
  canvas.scrollTop = y * picture.clientHeight / rect.height - canvas.clientHeight / 2;
}
document.querySelectorAll('.anatomy a').forEach(link => {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    viewer.querySelector('strong').textContent = link.querySelector('span').textContent;
    const preview = link.querySelector('img');
    picture.alt = preview.alt;
    picture.classList.remove('original');
    picture.src = link.href;
    viewer.showModal();
    const ratio = preview.getAttribute('width') / preview.getAttribute('height');
    picture.style.width = Math.min(canvas.clientWidth, canvas.clientHeight * ratio) + 'px';
    canvas.scrollTo(0,0);
    dismiss.focus();
  };
});
picture.onclick = event => scaleImage(picture.classList.contains('original') ? 0 : picture.naturalWidth,event);
minus.onclick = () => scaleImage(picture.width / 1.5);
plus.onclick = () => scaleImage(picture.width * 1.5);
fit.onclick = () => scaleImage(0);
dismiss.onclick = () => viewer.close();
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
window.addEventListener('resize', () => scaleImage(0));
