const canvas = document.getElementById("bricksCanvas");
const ctx = canvas.getContext("2d");
const W = 500;
const H = 400;
const MAIN_BRICK_W = 60;
const MAIN_BRICK_H = 20;
canvas.width = W;
canvas.height = H;
/**
 * TODO - Make movement smooooooooth like in Bomberman
 */

class MainBrick extends Position {
  constructor(x, y) {
    super(x, y);
    this.bullets = [];
  }

  draw() {
    ctx.fillStyle = "red";
    ctx.fillRect(this.x, this.y, MAIN_BRICK_W, MAIN_BRICK_H);
  }

  move(key) {
    switch (key) {
      case "d":
        this.x += 8;
        break;
      case "a":
        this.x -= 8;
        break;
      default:
        break;
    }
  }

  shoot(key) {
    if (key === " ") {
      console.log("fire");
      console.log(this.bullets.length);
      this.bullets.push(
        new Bullet(this.x + MAIN_BRICK_W / 2 - 5, H - MAIN_BRICK_H),
      );
    }
  }

  updateBullets() {
    this.bullets.forEach((b) => {
      b.y--;
    });
  }

  deleteBullets() {
    this.bullets.forEach((b, index) => {
      if (b.y < 0) {
        this.bullets.splice(index, 1);
      }
    });
  }

  drawBullets() {
    this.bullets.forEach((b) => {
      b.draw(ctx);
    });
  }
}

const mb = new MainBrick(W / 2 - MAIN_BRICK_W / 2, H - 21);

function animation() {
  ctx.clearRect(0, 0, W, H);
  mb.updateBullets();
  mb.deleteBullets();
  mb.draw();
  mb.drawBullets();
  requestAnimationFrame(animation);
}

animation();

document.addEventListener("keydown", (e) => {
  // console.log(e);
  const k = e.key;
  mb.move(k);
  mb.shoot(k);
});
