const cards = document.querySelectorAll('.card');

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;

  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;

    if (top < trigger) {
      card.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();

// Mostrar sección social si existe
const socialSection = document.querySelector('.social-section');
function showSocial() {
  if (!socialSection) return;
  const trigger = window.innerHeight * 0.85;
  const top = socialSection.getBoundingClientRect().top;

  if (top < trigger) {
    socialSection.classList.add('show');
  }
}
window.addEventListener('scroll', showSocial);
showSocial();

// NAV: ocultar al bajar, mostrar al subir
(function(){
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  if (!nav) return;

  window.addEventListener('scroll', () => {
    const current = window.pageYOffset || document.documentElement.scrollTop;

    if (current > lastScroll && current > 100) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }

    lastScroll = current <= 0 ? 0 : current;
  }, { passive: true });

  // El control del menú móvil ahora se hace mediante checkbox (HTML/CSS).
  // Este script solo controla la visibilidad del nav al hacer scroll (ocultar/mostrar).
})();