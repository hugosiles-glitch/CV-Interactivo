const titulos = document.querySelectorAll('.toggle');

// toggle normal al clicar el títol
titulos.forEach(titulo => {
  titulo.addEventListener('click', () => {
    const detalle = titulo.nextElementSibling;
   if (detalle.style.display === 'block') {
  detalle.style.display = 'none';
} else {
  detalle.style.display = 'block';
}
  });
});

// NAV: obrir el detall quan cliques el navegador
const navLinks = document.querySelectorAll('.home-nav a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const id = link.getAttribute('href').replace('#', '');
    const titulo = document.getElementById(id);
    const detalle = titulo.nextElementSibling;

    // desplega el contingut
    detalle.style.display = 'block';
  });
});

const homeNav = document.querySelector('.home-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    homeNav.classList.add('hidden'); // ocultar menú amb scroll
  } else {
    homeNav.classList.remove('hidden'); // mostrar menú
  }
});

const scrollBtn = document.querySelector('.scroll-btn');

if (scrollBtn) {
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  });
}