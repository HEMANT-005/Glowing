var swiper = new Swiper(".meSwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  loop: true,
  effect: "fade",
});

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1.5,
  spaceBetween: 10,
  freeMode: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});

var swiper = new Swiper(".DisSwiper", {
  slidesPerView: 1.5,
  spaceBetween: 10,
  freeMode: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 30,
    },
  },
});
var swiper = new Swiper(".client-swiper2", {
  spaceBetween: 10,
  slidesPerView: 4,
  watchSlidesProgress: true,
});

var swiper2 = new Swiper(".client-swiper", {
  loop: true,
  spaceBetween: 10,
  thumbs: {
    swiper: swiper,
  },
});

var swiper = new Swiper(".team-swiper", {
  slidesPerView: 1.5,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
  },
});

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");

  if (!header || !backToTop) {
    console.error("Required elements missing: check IDs");
    return;
  }

  let lastScrollY = window.scrollY;
  const scrollThreshold = 15;
  const showBtnAfter = 300;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY + scrollThreshold) {
      header.classList.add("header-hide");
    } else if (currentScrollY < lastScrollY - scrollThreshold) {
      header.classList.remove("header-hide");
    }

    if (currentScrollY > showBtnAfter) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

    lastScrollY = currentScrollY;
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
