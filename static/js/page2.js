// Firebase 초기화 (중복 방지 포함)
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
// 로그인상태확인
auth.onAuthStateChanged(user => {
    
 if (user) {
  document.getElementById('welcome-msg').textContent =
   user.email + ' 님, 환영합니다!';
 } 
});
// 로그아웃기능
function logout() {
 auth.signOut().then(() => {
  alert('로그아웃되었습니다.');
  location.href = 'index.html';
 });
}

async function sendMessage() {
    
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();
    if (!message) return;

    appendMessage("user", message);
    input.value = "";

    const loadingEl = appendMessage("ai", "입력 중...");

    try {
        const response = await fetch("http://127.0.0.1:5000/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message })
        });

        // 🔥 응답 상태 체크
        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        const data = await response.json();

        loadingEl.remove();
        appendMessage("ai", data.reply || "응답이 비어 있습니다.");

    } catch (error) {
        loadingEl.remove();

        appendMessage(
            "ai",
            "서버에 연결할 수 없습니다.\nserver.py가 실행 중인지 확인하세요."
        );

        console.error(error); // 디버깅용
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

function appendMessage(role, text) {
    const chatBox = document.getElementById("chatBox");

    const div = document.createElement("div");
    div.className = `message ${role}`;
    div.textContent = text;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;

    return div;
}