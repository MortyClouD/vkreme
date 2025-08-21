document.addEventListener('DOMContentLoaded', () => {
  // Минимальные улучшения UX
  const header = document.querySelector('.vkreme-header');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 20 && y > lastY) {
      header.style.boxShadow = '0 6px 20px rgba(0,0,0,.05)';
    } else if (y <= 20) {
      header.style.boxShadow = 'none';
    }
    lastY = y;
  });
});


