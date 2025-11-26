export class Paddle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 10;
    this.height = 100;
  }
  draw(ctx) {
    ctx.fillStyle = '#800080';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
  move(dy) {
    this.y += dy;
    // Limitar dentro del canvas
    if (this.y < 0) this.y = 0;
    if (this.y + this.height > 400) this.y = 400 - this.height;
  }
}

export class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 10;
    this.dx = 3;
    this.dy = 3;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.fillStyle = '#ffffff';
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
  }
  move() {
    this.x += this.dx;
    this.y += this.dy;
  }
}
