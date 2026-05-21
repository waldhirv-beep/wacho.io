// === MENÚ RESPONSIVO ===
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('open');
});

// === EFECTO ABANICO AUTOMÁTICO ===
const items = document.querySelectorAll('.carrusel-item');
let indiceActual = 0;
const TIEMPO = 3500; // Cambia cada 3.5 segundos

// Función que acomoda las imágenes
function actualizarAbanico() {
  items.forEach((item, i) => {
    item.classList.remove('active', 'prev', 'prev-2', 'next', 'next-2');
    const posicion = i - indiceActual;

    if (posicion === 0) item.classList.add('active');
    else if (posicion === 1) item.classList.add('next');
    else if (posicion === 2) item.classList.add('next-2');
    else if (posicion === -1) item.classList.add('prev');
    else if (posicion === -2) item.classList.add('prev-2');
  });
}

// Función para cambiar de imagen
function siguiente() {
  indiceActual = (indiceActual + 1) % items.length;
  actualizarAbanico();
}

// ✅ AQUÍ ESTÁ LA LÍNEA QUE VA AL FINAL ✅
window.addEventListener('load', () => {
  actualizarAbanico();
  setInterval(siguiente);
});