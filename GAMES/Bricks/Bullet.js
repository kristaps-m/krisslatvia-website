class Bullet extends Position {
  constructor(x, y) {
    super(x, y);
  }

  draw(ctx) {
    ctx.fillStyle = "white";
    ctx.fillRect(this.x, this.y, 10, 10);
  }
}
