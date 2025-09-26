const tabButtons = document.querySelectorAll(".tab-button li a");
const tabContents = document.querySelectorAll(".tab-contents > ul > li");

tabButtons.forEach((tabButton, index) => {
  tabButton.addEventListener("click", (e) => {
    e.preventDefault();

    tabButtons.forEach((item) => item.classList.remove("active"));
    tabContents.forEach((item) => item.classList.remove("active"));

    tabButton.classList.add("active");
    tabContents[index].classList.add("active");

    // Swiper 업데이트
    projectSwiper.update();
    mediaSwiper.update();
    mediaSwiper.slideTo(0);
  });
});

// Media Swiper 초기화
const mediaSwiper = new Swiper(".media-swiper", {
  slidesPerView: 3,
  spaceBetween: 24,
  loop: true,
  navigation: {
    nextEl: ".media-swiper .swiper-button-next",
    prevEl: ".media-swiper .swiper-button-prev",
  },
  pagination: {
    el: ".media-swiper .swiper-pagination",
    clickable: true,
  },
  noSwiping: true, // 드래그 막기
  noSwipingClass: "swiper-no-swiping",
  slideToClickedSlide: false, // 클릭 시 이동 막기
});

// Project Swiper 초기화
const projectSwiper = new Swiper(".project-swiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".project-swiper .swiper-button-next",
    prevEl: ".project-swiper .swiper-button-prev",
  },
  pagination: {
    el: ".project-pagination",
    clickable: true,
  },
});

// Media Swiper 안의 모든 비디오 선택
const mediaVideos = document.querySelectorAll(".media-swiper video");

mediaVideos.forEach((video) => {
  video.addEventListener("click", (e) => e.stopPropagation());
  video.addEventListener("touchstart", (e) => e.stopPropagation());
  video.addEventListener("mousedown", (e) => e.stopPropagation());
});
