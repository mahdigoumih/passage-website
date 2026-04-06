// Passage — shared JS
document.addEventListener('DOMContentLoaded', () => {

  // Nav scroll
  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');
  const heroBg = document.getElementById('heroBg');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle('scrolled', sy > 60);
    if (progress) progress.style.width = (sy / dh * 100) + '%';
    if (heroBg) heroBg.style.transform = `translateY(${sy * 0.25}px)`;
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.07 });
  reveals.forEach(el => observer.observe(el));

  // FAQ accordion
  window.toggleFaq = function(btn) {
    const ans = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-a.open').forEach(a => {
      a.classList.remove('open');
      const ic = a.previousElementSibling?.querySelector('.faq-icon');
      if (ic) ic.style.transform = 'rotate(0deg)';
    });
    if (!isOpen) { ans.classList.add('open'); if (icon) icon.style.transform = 'rotate(180deg)'; }
  };

  // Drag scroll
  document.querySelectorAll('.drag-scroll').forEach(track => {
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; });
    track.addEventListener('mouseleave', () => isDown = false);
    track.addEventListener('mouseup', () => isDown = false);
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX);
    });
  });

});
