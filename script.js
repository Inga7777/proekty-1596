// Плавная прокрутка по ссылкам меню
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
    menu.classList.remove('open'); // закрываем меню на телефоне
  });
});

// Мобильное меню (кнопка ☰)
const burger = document.getElementById('burger');
const menu = document.querySelector('.nav');
burger.addEventListener('click', () => menu.classList.toggle('open'));

// Плавное появление карточек при прокрутке
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });
document.querySelectorAll('.card').forEach(card => observer.observe(card));