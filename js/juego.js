import { Paddle, Ball } from './pong.js';

const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');
const userPaddle = new Paddle(10, (canvas.height - 100) / 2);
const aiPaddle = new Paddle(canvas.width - 20, (canvas.height - 100) / 2);
const ball = new Ball(canvas.width / 2, canvas.height / 2);

let score = 0;
let lives = 3;
let gameOver = false;

// Mostrar foto de perfil en nav (si hay usuario logueado)
const currentUserEmail = localStorage.getItem('currentUser');
if (currentUserEmail) {
  const userData = JSON.parse(localStorage.getItem(currentUserEmail));
  const img = document.getElementById('profilePicNav');
  if (img) img.src = userData.profilePic;
}

// Controles del teclado para mover la paleta del usuario
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    userPaddle.move(e.key === 'ArrowUp' ? -20 : 20);
  }
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Mostrar puntaje y vidas
  ctx.font = '20px Arial';
  ctx.fillStyle = 'white';
  ctx.fillText(`Puntaje: ${score}`, 10, 25);
  ctx.fillText(`Vidas: ${lives}`, canvas.width - 100, 25);
  // Dibujar elementos del juego
  userPaddle.draw(ctx);
  aiPaddle.draw(ctx);
  ball.draw(ctx);

  if (!gameOver) {
    update();
    requestAnimationFrame(draw);
  } else {
    // Mostrar mensaje de Game Over o Ganado
    ctx.font = '30px Arial';
    ctx.fillStyle = 'white';
    const text = (score >= 5) ? '¡Has ganado!' : 'Game Over';
    ctx.fillText(text, canvas.width / 2 - 80, canvas.height / 2);
    // Guardar resultado tras detener el juego
    setTimeout(saveResult, 500);
  }
}

function update() {
  ball.move();
  // Rebote con bordes superior/inferior
  if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
    ball.dy = -ball.dy;
  }
  // IA simple: sigue la pelota verticalmente
  if (ball.y < aiPaddle.y + aiPaddle.height / 2) {
    aiPaddle.move(-3);
  } else {
    aiPaddle.move(3);
  }
  // Colisión con paletas
  if (
    ball.x - ball.radius <= userPaddle.x + userPaddle.width &&
    ball.y >= userPaddle.y && ball.y <= userPaddle.y + userPaddle.height
  ) {
    ball.dx = -ball.dx * 1.05;
    ball.dy = ball.dy * 1.05;
  }
  if (
    ball.x + ball.radius >= aiPaddle.x &&
    ball.y >= aiPaddle.y && ball.y <= aiPaddle.y + aiPaddle.height
  ) {
    ball.dx = -ball.dx * 1.05;
    ball.dy = ball.dy * 1.05;
  }
  // Anotar o perder vida
  if (ball.x + ball.radius > canvas.width) {
    score++;
    if (score >= 5) {
      gameOver = true;
      return;
    }
    resetBall();
  }
  if (ball.x - ball.radius < 0) {
    lives--;
    if (lives <= 0) {
      gameOver = true;
    } else {
      resetBall();
    }
  }
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.dx = -ball.dx;
}

function saveResult() {
  const currentUser = localStorage.getItem('currentUser');
  if (currentUser) {
    const userData = JSON.parse(localStorage.getItem(currentUser));
    userData.games = userData.games || [];
    const result = {
      date: new Date().toLocaleString(),
      score: score,
      status: (score >= 5) ? 'Ganado' : 'Perdido'
    };
    userData.games.push(result);
    userData.totalGames = (userData.totalGames || 0) + 1;
    userData.totalScore = (userData.totalScore || 0) + score;
    if (!userData.bestScore || score > userData.bestScore) {
      userData.bestScore = score;
    }
    localStorage.setItem(currentUser, JSON.stringify(userData));
  }
  window.location.href = 'historial.html';
}

draw();

