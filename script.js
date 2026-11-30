const burger = document.querySelector('#burger');
const menu = document.querySelector('#navMenu');

burger.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    menu.classList.toggle('is-active');
    
    const isOpen = menu.classList.contains('is-active');
    burger.setAttribute('aria-expanded', isOpen);
});
