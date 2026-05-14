let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');

menu.addEventListener('click', () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
    menu.setAttribute('aria-expanded', navbar.classList.contains('active'));
});

window.addEventListener('scroll', () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    menu.setAttribute('aria-expanded', 'false');
});

document.querySelectorAll('.image-slider img').forEach(images => {
    images.addEventListener('click', () => {
        var src = images.getAttribute('src');
        document.querySelector('.main-home-image').src = src;
    });
});

var swiper = new Swiper(".review-slider", {
    spaceBetween: 20,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    loop: true,
    grabCursor: true,
    autoplay: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : {
        delay: 7500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        }
    },
});
