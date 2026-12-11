const botones = document.querySelectorAll('.btn-agregar');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    boton.textContent = '✓';
    boton.classList.remove('btn-outline-secondary');
    boton.classList.add('btn-marron');
    boton.disabled = true;
  });
});