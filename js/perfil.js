const currentUser = localStorage.getItem('currentUser');
if (!currentUser) {
  window.location.href = 'login.html';
} else {
  const userData = JSON.parse(localStorage.getItem(currentUser));
  document.getElementById('userName').textContent = userData.username;
  document.getElementById('userEmail').textContent = userData.email;
  document.getElementById('totalScore').textContent = userData.totalScore;
  document.getElementById('totalGames').textContent = userData.totalGames;
  document.getElementById('bestScore').textContent = userData.bestScore;
  // Mostrar foto en la barra de navegación y en la página de perfil
  const imgNav = document.getElementById('profilePicNav');
  if (imgNav && userData.profilePic) imgNav.src = userData.profilePic;
  const imgProfile = document.getElementById('profilePic');
  if (imgProfile && userData.profilePic) imgProfile.src = userData.profilePic;
}
document.getElementById('newGameBtn').addEventListener('click', () => {
  window.location.href = 'index.html';
});
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
});

