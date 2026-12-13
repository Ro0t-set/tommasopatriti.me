const picks = document.querySelectorAll('.controls button');
const it = document.documentElement.lang === 'it';
const result = document.querySelector('output');
function selectWidth(index) {
    const bit = (12 >> index) & 1;
    picks.forEach((element, n) => element.setAttribute('aria-pressed', String(n === index)));
    const note = it ? 'Valore previsto' : 'Predicted value';
    result.textContent = note + ' · (12 >> ' + index + ') & 1 = ' + bit;
}
picks.forEach((button, n) => button.addEventListener('click', () => selectWidth(n)));
const sections = Array.from(document.querySelectorAll('article section'));
const toc = document.querySelectorAll('.toc li a');
function markSection() {
    let current = 0;
    sections.forEach((el, n) => { if (el.getBoundingClientRect().top < innerHeight * 0.35) current = n; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) current = sections.length - 1;
    toc.forEach((el, n) => {
        if (n === current) el.setAttribute('aria-current', 'location');
        else el.removeAttribute('aria-current');
    });
}
addEventListener('scroll', markSection, {passive: true});
addEventListener('load', markSection);
markSection();
