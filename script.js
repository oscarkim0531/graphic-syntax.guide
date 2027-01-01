const menu = document.querySelector('nav');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const output = document.querySelector('output');
let timeout;

function updateSection() {
  const top = menu.parentElement.getBoundingClientRect().top +
    (matchMedia('(max-width: 900px)').matches ? menu.offsetHeight : 0);
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? links.length - 1 :
    Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= top + 12));
  const link = links[current];
  if (link.hasAttribute('aria-current')) return;
  menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
  link.setAttribute('aria-current', 'location');
  if (menu.scrollWidth > menu.clientWidth) {
    menu.scrollLeft = link.offsetLeft - (menu.clientWidth - link.offsetWidth) / 2;
  }
}
window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
window.addEventListener('pageshow', updateSection);
new ResizeObserver(updateSection).observe(document.querySelector('main'));

document.querySelectorAll('[data-color], [data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const { color, copy } = button.dataset;
    const text = color || document.getElementById(copy).textContent;
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(timeout);
      output.textContent = (color || '소개 문구') + ' 복사 완료';
      timeout = setTimeout(() => { output.textContent = ''; }, 1800);
    } catch {
      window.prompt('선택한 내용을 복사하세요.', text);
    }
  });
});

// Keep the wordmark on one line when the system substitutes a wider font.
const wordmark = document.querySelector('h1');
new ResizeObserver(([entry]) => {
  wordmark.style.fontSize = '';
  if (wordmark.scrollWidth > entry.contentRect.width) {
    wordmark.style.fontSize = (15 * entry.contentRect.width / wordmark.scrollWidth) + 'cqw';
  }
}).observe(document.querySelector('main'));
