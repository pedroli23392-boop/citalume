const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
const year = document.querySelector('#year');

if (year) year.textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    const message = document.querySelector('textarea[name="mensaje"]');
    if (message) message.value = `Me interesa el plan ${link.dataset.plan}.`;
  });
});

const form = document.querySelector('#lead-form');
const status = document.querySelector('.form-status');

form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Diagnóstico CitaLume — ${data.get('negocio')}`);
  const body = encodeURIComponent([
    `Nombre: ${data.get('nombre')}`,
    `Clínica/negocio: ${data.get('negocio')}`,
    `Web: ${data.get('web') || 'No indicada'}`,
    `Email: ${data.get('email')}`,
    `Teléfono: ${data.get('telefono') || 'No indicado'}`,
    '',
    'Objetivo:',
    data.get('mensaje') || 'Solicita diagnóstico general.'
  ].join('\n'));

  if (status) status.textContent = 'Abriendo tu correo con la solicitud preparada…';
  window.location.href = `mailto:hola@citalume.es?subject=${subject}&body=${body}`;
});
