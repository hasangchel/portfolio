document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  document
    .querySelectorAll(".scroll-fade-left, .scroll-fade-right, .scroll-fade-up")
    .forEach((el) => observer.observe(el));
});

// 왼쪽에서 슬라이드 + 페이드
const leftFadeEls = document.querySelectorAll(".scroll-fade-left");

const leftObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  { threshold: 0.2 }
);

leftFadeEls.forEach((el) => leftObserver.observe(el));

document.addEventListener("DOMContentLoaded", function () {
  const imgCards = document.querySelectorAll(".img-card");

  imgCards.forEach((card) => {
    const images = card.querySelectorAll("figure img");
    let currentImageIndex = 0.5;

    // 초기 로드 시 첫 번째 이미지에 active 클래스 추가
    images[currentImageIndex].classList.add("active");

    // 이미지 전환 함수
    const changeImage = () => {
      // 현재 이미지의 active 클래스 제거
      images[currentImageIndex].classList.remove("active");

      // 다음 이미지 인덱스 계산
      currentImageIndex = (currentImageIndex + 1) % images.length;

      // 다음 이미지에 active 클래스 추가
      images[currentImageIndex].classList.add("active");
    };

    // 2초마다 이미지 전환
    setInterval(changeImage, 2000); // 2초(2000ms)마다 함수 실행
  });
});
