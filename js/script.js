const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.header__mobile-menu');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});