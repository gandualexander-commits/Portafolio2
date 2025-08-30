// Acciones básicas - script.js

// Año automático
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Menú hamburguesa
const burger = document.querySelector('.burger');
const header = document.querySelector('.site-header');

burger?.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  burger.setAttribute('aria-expanded', String(open));
});

// Radiales de habilidades
function setRadials() {
  document.querySelectorAll('.radial').forEach(el => {
    const v = Number(el.getAttribute('data-value')) || 0;
    el.style.setProperty('--val', v);
    const span = el.querySelector('span');
    if (span) span.textContent = `${v}%`;
  });
}
setRadials();

// Formulario simulado (sin backend)
function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById('form-status');
  if (!status) return;
  
  status.textContent = 'Enviando…';
  setTimeout(() => {
    status.textContent = '¡Gracias! Tu mensaje se envió correctamente.';
    e.target.reset();
  }, 800);
}

// Modal de imágenes
document.querySelectorAll('.project.card img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', function() {
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('modal-img');
    modalImg.src = this.src;
    modal.style.display = 'flex';

    // Agrega esto cuando abras el modal
    document.body.classList.add('img-modal-open');
  });
});

document.getElementById('close-modal').onclick = function() {
  document.getElementById('img-modal').style.display = 'none';

  // Y esto cuando cierres el modal
  document.body.classList.remove('img-modal-open');
};

document.getElementById('img-modal').onclick = function(e) {
  if (e.target === this) this.style.display = 'none';
};
