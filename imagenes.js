
document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('[data-carousel]');

  carousels.forEach(carousel => {
    const items = carousel.querySelectorAll('[data-carousel-item]');
    if (items.length === 0) return;

    let current = 0;
    let timerId = null;
    const intervalMs = 1000; // tiempo entre cambios en hover (1s)

    function showItem(index) {
      items.forEach((item, i) => {
        if (i === index) {
          item.classList.remove('hidden');
          item.classList.add('block');
        } else {
          item.classList.add('hidden');
          item.classList.remove('block');
        }
      });
    }

    function startHoverSlide() {
      if (timerId !== null) return; // ya está corriendo
      timerId = setInterval(() => {
        current = (current + 1) % items.length;
        showItem(current);
      }, intervalMs);
    }

    function stopHoverSlide() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      // opcional: regresar a la primera imagen
      current = 0;
      showItem(current);
    }

    // mostrar la primera imagen al inicio
    showItem(current);

    // hover en TODA la card
    carousel.addEventListener('mouseenter', startHoverSlide);
    carousel.addEventListener('mouseleave', stopHoverSlide);
  });
});
