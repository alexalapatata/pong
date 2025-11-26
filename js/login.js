document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if (!email || !password) {
    alert('Por favor completa todos los campos.');
    return;
  }
  const storedData = localStorage.getItem(email);
  if (!storedData) {
    alert('Usuario no encontrado.');
    return;
  }
  const user = JSON.parse(storedData);
  if (user.password !== password) {
    alert('Contraseña incorrecta.');
    return;
  }
  alert('Inicio de sesión exitoso.');
  localStorage.setItem('currentUser', email);
  window.location.href = 'perfil.html';
});
