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