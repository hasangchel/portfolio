const swHero = new Swiper(".sw-hero", {
  // slidesPerView: 3,
  // spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

let fadeInterval; // 전역 변수

function startFade(tab) {
  clearInterval(fadeInterval);
  const cards = tab.querySelectorAll(".card figure");
  if (!cards.length) return;

  const imgCount = cards[0].querySelectorAll("img").length;
  let current = 0;

  cards.forEach((card) => {
    card.querySelectorAll("img").forEach((img, idx) => {
      img.classList.toggle("active", idx === 0);
    });
  });

  fadeInterval = setInterval(() => {
    const next = (current + 1) % imgCount;

    cards.forEach((card) => {
      card.querySelectorAll("img").forEach((img, idx) => {
        img.classList.toggle("active", idx === next);
      });
    });

    current = next;
  }, 5000);
}

// 초기 실행
const initialTab = document.querySelector(".tab-contents > ul > li.active");
startFade(initialTab);

// 탭 버튼 및 링크 처리
const tabButtons = document.querySelectorAll(".tab-button li");
const tabContents = document.querySelectorAll(".tab-contents > ul > li");

tabButtons.forEach((btn, idx) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault(); // a 태그 이동 막음

    // 탭 전환
    tabButtons.forEach((item) => item.classList.remove("active"));
    tabContents.forEach((item) => item.classList.remove("active"));

    btn.classList.add("active");
    tabContents[idx].classList.add("active");

    startFade(tabContents[idx]); // 선택한 탭 fade 시작

    // 해당 섹션으로 부드럽게 스크롤
    const targetId = btn.querySelector("a").getAttribute("href");
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  });
});

function startFadeForSection(sectionSelector) {
  const section = document.querySelector(sectionSelector);
  if (!section) return;

  const cards = section.querySelectorAll(".img-card figure");
  if (!cards.length) return;

  let current = 0;
  const imgCount = cards[0].querySelectorAll("img").length;

  // 초기 이미지 세팅
  cards.forEach((card) => {
    card.querySelectorAll("img").forEach((img, idx) => {
      img.classList.toggle("active", idx === 0);
    });
  });

  setInterval(() => {
    const next = (current + 1) % imgCount;

    cards.forEach((card) => {
      card.querySelectorAll("img").forEach((img, idx) => {
        img.classList.toggle("active", idx === next);
      });
    });

    current = next;
  }, 5000);
}

// 실행
startFadeForSection(".work-section .img-carousel");

// Web 탭 Swiper
// 프로젝트 Swiper
const projectSwiper = new Swiper(".project-swiper", {
  slidesPerView: 3, // 한 번에 3장 보이게
  spaceBetween: 50,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".project-pagination", // 👈 여기 지정
    clickable: true,
  },
});

// Media Swiper 초기화
// Media Swiper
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
});

// ✅ 모든 video에 이벤트 걸기
document.querySelectorAll(".media-swiper video").forEach((video) => {
  // 비디오 눌렀을 때 -> 스와이프 비활성화
  video.addEventListener("pointerdown", () => {
    mediaSwiper.allowTouchMove = false;
  });

  // 손가락 떼거나 클릭 끝나면 -> 다시 활성화
  video.addEventListener("pointerup", () => {
    mediaSwiper.allowTouchMove = true;
  });
  video.addEventListener("pointercancel", () => {
    mediaSwiper.allowTouchMove = true;
  });

  // 혹시 몰라서 mouse / touch 이벤트도 추가
  video.addEventListener("touchstart", () => {
    mediaSwiper.allowTouchMove = false;
  });
  video.addEventListener("touchend", () => {
    mediaSwiper.allowTouchMove = true;
  });
});
// 👇 비디오에서만 터치 이벤트 전파 차단
document.querySelectorAll(".media-swiper video").forEach((video) => {
  [
    "touchstart",
    "touchmove",
    "touchend",
    "mousedown",
    "mouseup",
    "click",
    "pointerdown",
  ].forEach((evt) => {
    video.addEventListener(
      evt,
      (e) => {
        e.stopPropagation(); // Swiper 쪽으로 전달 안 함
      },
      { passive: false }
    );
  });
});

const mediaVideos = document.querySelectorAll(".media-swiper video");

mediaVideos.forEach((video) => {
  const stop = (e) => e.stopPropagation();
  video.addEventListener("click", stop);
  video.addEventListener("mousedown", stop);
  video.addEventListener("touchstart", stop, { passive: false });
  video.addEventListener("touchend", stop, { passive: false });
  video.addEventListener("pointerdown", stop, { passive: false }); // ✅ 추가
});

document.addEventListener("DOMContentLoaded", function () {
  const tabButtons = document.querySelectorAll(".tab-button ul li");
  const tabContents = document.querySelectorAll(".tab-contents > ul > li");

  // 미디어 탭 클릭 시 동영상 기능 추가
  const mediaContainer = document.querySelector(".media-container");
  if (mediaContainer) {
    const mainVideo = mediaContainer.querySelector(".main-video-player video");
    const mainTitle = mediaContainer.querySelector(".video-info h2");
    const mainSubtitle = mediaContainer.querySelector(".video-info p");
    const thumbnailCards = mediaContainer.querySelectorAll(".thumbnail-card");

    thumbnailCards.forEach((card) => {
      card.addEventListener("click", () => {
        // 기존 active 클래스 제거
        thumbnailCards.forEach((c) => c.classList.remove("active"));
        // 클릭한 썸네일에 active 클래스 추가
        card.classList.add("active");

        const videoSrc = card.getAttribute("data-video-src");
        const videoTitle = card.getAttribute("data-video-title");
        const videoSubtitle = card.getAttribute("data-video-subtitle");

        // 메인 동영상 업데이트
        mainVideo.src = videoSrc;
        mainVideo.load(); // 새로운 소스를 로드
        mainVideo.play(); // 자동 재생

        // 메인 동영상 정보 업데이트
        mainTitle.textContent = videoTitle;
        mainSubtitle.textContent = videoSubtitle;
      });
    });
  }

  // 탭 메뉴 클릭 이벤트
  tabButtons.forEach((button, index) => {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      // 모든 탭 버튼과 컨텐츠의 active 클래스 제거
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // 클릭된 탭 버튼과 해당 컨텐츠에 active 클래스 추가
      this.classList.add("active");
      tabContents[index].classList.add("active");

      // 동영상 재생 로직 (탭 전환 시)
      tabContents.forEach((content, i) => {
        const video = content.querySelector("video");
        if (video) {
          if (content.classList.contains("active")) {
            // 현재 활성화된 탭의 동영상 재생
            video.play();
          } else {
            // 비활성화된 탭의 동영상 정지
            video.pause();
            video.currentTime = 0;
          }
        }
      });
    });
  });

  // 초기 로드 시 첫 번째 탭의 동영상 재생
  const initialVideo = tabContents[0].querySelector("video");
  if (initialVideo) {
    initialVideo.play();
  }
});
