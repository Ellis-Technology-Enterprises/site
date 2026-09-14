const sections = document.querySelectorAll('main .band, main .hero');
const links = document.querySelectorAll('.toplinks a');

const setActive = (id) => {
  links.forEach(l => l.style.color = l.getAttribute('href') === `#${id}` ? 'var(--ink)' : '');
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => {
  if (section.id) observer.observe(section);
});
