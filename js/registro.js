document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const fileInput = document.getElementById('profilePic');
  if (!username || !email || !password || fileInput.files.length === 0) {
    alert('Por favor completa todos los campos y selecciona una foto.');
    return;
  }
  const file = fileInput.files[0];
  if (!file.type.startsWith('image/')) {
    alert('El archivo debe ser una imagen.');
    return;
  }
  if (localStorage.getItem(email)) {
    alert('Ya existe una cuenta con ese correo.');
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    const user = {
      username: username,
      email: email,
      password: password,
      profilePic: e.target.result,
      games: [],
      totalScore: 0,
      totalGames: 0,
      bestScore: 0
    };
    localStorage.setItem(email, JSON.stringify(user));
    alert('Registro exitoso. Ahora puedes iniciar sesión.');
    window.location.href = 'login.html';
  };
  reader.readAsDataURL(file);
});

// Previsualización de la imagen de perfil
const profilePicInput = document.getElementById('profilePic');
const profilePreview = document.getElementById('profilePreview');
profilePicInput.addEventListener('change', function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      profilePreview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

