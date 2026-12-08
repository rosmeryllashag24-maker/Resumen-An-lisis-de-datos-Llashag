// Menú adaptable para dispositivos móviles
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Botones para copiar fragmentos de código y fórmulas
document.querySelectorAll('.copy-btn').forEach((button) => {
  button.addEventListener('click', async () => {
    const targetId = button.getAttribute('data-copy');
    const codeEl = document.getElementById(targetId);
    if (!codeEl) return;

    try {
      await navigator.clipboard.writeText(codeEl.innerText);
      const original = button.textContent;
      button.textContent = '¡Copiado!';
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    } catch {
      button.textContent = 'Error al copiar';
    }
  });
});

// Resaltado activo del enlace de navegación según la sección visible
const sections = document.querySelectorAll('section[id]');
const menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        menuLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-30% 0px -60% 0px' }
);

sections.forEach((section) => observer.observe(section));
