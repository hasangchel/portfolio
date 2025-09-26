document.addEventListener("DOMContentLoaded", () => {
  // Viewer.js를 적용할 컨테이너를 선택합니다.
  // 여기서는 'web' 탭의 이미지가 있는 .web div를 선택합니다.
  const webTabContainer = document.querySelector(".web");

  if (webTabContainer) {
    let isMouseOverImage = false;

    // 마우스가 이미지 위에 들어왔을 때 상태를 true로 설정
    webTabContainer.addEventListener("mouseenter", () => {
      isMouseOverImage = true;
    });

    // 마우스가 이미지 밖으로 나갔을 때 상태를 false로 설정
    webTabContainer.addEventListener("mouseleave", () => {
      isMouseOverImage = false;
    });
    const viewer = new Viewer(webTabContainer, {
      inline: false, // 인라인 모드(페이지 내 표시) 대신 전체 화면 모달로 띄웁니다.
      button: true, // 닫기 버튼 표시 여부
      navbar: false, // 하단 썸네일 네비게이션바 표시 여부
      title: true, // 이미지 제목 표시 여부 (alt 속성이나 data-title 속성 사용)
      toolbar: true, // 툴바 (확대/축소, 회전 등) 표시 여부
      tooltip: true, // 툴바 아이콘에 마우스 오버 시 툴팁 표시 여부
      movable: true, // 이미지 이동 가능 여부
      zoomable: true, // 이미지 확대/축소 가능 여부
      rotatable: false, // 이미지 회전 가능 여부
      scalable: false, // 이미지 좌우 반전 가능 여부
      transition: true, // 전환 효과 사용 여부
      fullscreen: false, // 전체 화면 모드 사용 여부
      keyboard: false, // 키보드 탐색 사용 여부

      // Adjust the zoom ratio here
      zoomRatio: 0.5, // Set to a higher value for faster zoom (e.g., 0.3 for 30%)

      // 이미지 클릭 시 Viewer 열림 (기본 동작)
      url(image) {
        return image.src; // 클릭된 이미지의 src 속성을 사용
      },
    });

    // 참고: Viewer.js는 DOMContentLoaded 이후 자동으로 이미지를 스캔하여
    // 클릭 이벤트를 바인딩하므로, 별도의 click 이벤트 리스너를 추가할 필요가 없습니다.
  }
});
