var swiper = new Swiper(".swiper", {
  slidesPerView: 1, // القيمة الافتراضية
  spaceBetween: 30,
  autoplay: true,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    992: { // لما الشاشة تكون >= 992px
      slidesPerView: 3,
    },
  },
}); 