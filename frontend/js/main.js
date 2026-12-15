document.addEventListener("DOMContentLoaded", async () => {
  const header = document.querySelector("#header-placeholder");

  if (header) {
    try {
      const response = await fetch("../templates/header.html");

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      header.innerHTML = await response.text();

      const hamburgerBtn = document.querySelector(".hamburger-btn");
      const hamburgerMenu = document.querySelector("#hamburger-menu");

      if (hamburgerBtn && hamburgerMenu) {
        hamburgerBtn.addEventListener("click", () => {
          const isOpen = hamburgerMenu.classList.toggle("open");
          hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        });
      }
    } catch (error) {
      console.error("Could not load header:", error);
    }
  }
});

const swiperContainer = document.getElementById("main-swiper");
/* global Swiper */
if (swiperContainer) {
  new Swiper(swiperContainer, {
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
}
