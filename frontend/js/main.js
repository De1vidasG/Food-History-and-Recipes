const hamburgerBtn = document.querySelector(".hamburger-btn");
const hamburgerMenu = document.querySelector("#hamburger-menu");

hamburgerBtn.addEventListener("click", () => {
  const isOpen = hamburgerMenu.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

const swiper = new Swiper(".swiper", {
  centeredSlides: true,
  pagination: {
    el: ".swiper-pagination",
  },
  /* autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  */

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
