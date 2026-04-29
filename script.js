// Firebase auth 객체
const auth = firebase.auth();

// 요소 가져오기
const mainCloud = document.getElementById("mainCloud");
const leftCloud = document.querySelector(".cloud-left");
const rightCloud = document.querySelector(".cloud-right");
const textBox = document.querySelector(".text-box");
const headline = document.querySelector(".headline");

let isOpened = false;


// 🔹 중앙 구름 클릭 → UI 펼치기
mainCloud.addEventListener("click", () => {
  if (isOpened) return;
  isOpened = false;

  // 헤드라인 숨김
  headline.classList.add("hide");

  // 구름 표시 준비
  leftCloud.classList.remove("hidden");
  rightCloud.classList.remove("hidden");

  // 애니메이션 트리거
  void leftCloud.offsetWidth;

  leftCloud.classList.add("show");
  rightCloud.classList.add("show");

  // 텍스트 박스 등장 (딜레이)
  setTimeout(() => {
    textBox.classList.remove("hidden");
    textBox.classList.add("show");
  }, 250);
});




// 🔥 Firebase 로그인 상태 기반 처리
function handleNavigation(targetPage) {
  const user = auth.currentUser;

  if (!user) {
    // 로그인 안 되어 있으면 이동 경로 저장
    localStorage.setItem("redirectAfterLogin", targetPage);
    location.href = "login.html";
    return;
  }

  // 로그인 상태 → 바로 이동
  location.href = targetPage;
}



// 🔹 왼쪽 구름 클릭
leftCloud.addEventListener("click", () => {
  handleNavigation("http://127.0.0.1:5000/chat-page");
});


// 🔹 오른쪽 구름 클릭
rightCloud.addEventListener("click", () => {
  handleNavigation("http://127.0.0.1:5000");
});


// 🔥 페이지 로드 시 로그인 상태 확인 (선택)
auth.onAuthStateChanged(user => {
  if (user) {
    console.log("로그인 유지 상태:", user.email);
  }
});