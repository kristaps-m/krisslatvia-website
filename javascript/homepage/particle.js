class Particle {
  constructor(x = 50, y = 50) {
    this.pos = new Position(x, y);
    this.rays = [];
    for (let a = 0; a < 360; a+=1) {
      this.rays.push(new Ray(this.pos, degreesToRads(a), a));
    }
    this.rightAngleRaysColor = "rgba(255, 238, 0, 0.4)";
    this.startingAngle = 0;
    // this.redRayIndex = 15;
  }

  update(x,y) {
    this.pos.x = x;
    this.pos.y = y;
  }

  checkHitRayTrigger(rayTriggerList, boundries){
    for (let theObject of rayTriggerList){
      let hit = false; // Reset hit tracking for each test object
      for (let ray of this.rays) {
        if (theObject.doesSingleRayHitRayTrigger(ray, boundries)) {
          hit = true; // If at least one ray hits, mark as hit
          break; // No need to check more rays for this object
        }
      }
      theObject.color = hit ? "red" : "green";
      theObject.questionMarkColor = hit ? "yellow" : "white";
    }
  }

  look(boundries, angleSize) {
    // ctx.fillText(`a - ${this.rays.length}`, 380, 370);
    this.startingAngle += 3;
    // this.redRayIndex += 3;
    if(this.startingAngle >= 360){
      this.startingAngle = 0;
      // this.redRayIndex = 15;
    }
    // first loop goes through all rays
    for (let ray of this.rays) {
      let closest = null;
      let record = Infinity;
      // second loop goes through all boundries and checks if ray intersects with each boundary
      for (let b of boundries){
        const pt = ray.intersect(b);
        if(pt){
          const distance = distanceBetween2Points(this.pos.x, this.pos.y, pt.x, pt.y);
          if (distance < record) {
            closest = pt; record = distance;
          };
        }
      }
      if(closest){
        this.drawYellowRays(closest, ray, angleSize);
      }
    }
  }

  drawYellowRays(closest, ray, angleSize){
    // optimised Radar effect by chatgpt.com
    // mine was to much nested coditionals (if statements)
    let endAngle = (this.startingAngle + angleSize) % 360;

    let withinRange = false;
    if (this.startingAngle <= endAngle) {
        withinRange = ray.angleInDegrees >= this.startingAngle && ray.angleInDegrees <= endAngle;
    } else { // Case when it wraps around 360
        withinRange = ray.angleInDegrees >= this.startingAngle || ray.angleInDegrees <= endAngle;
    }

    if (withinRange) {       
        ctx.strokeStyle = "rgba(251, 255, 0, 0.4)";
      if (ray.angleInDegrees + 15 === this.startingAngle + 15) {
        ctx.strokeStyle = "red";
      }
    }
    else {
        ctx.strokeStyle = ray.angleInDegrees % 90 === 0 ? this.rightAngleRaysColor : "rgba(249, 255, 0, 0.6)";
    }

    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(this.pos.x, this.pos.y);
    ctx.lineTo(closest.x, closest.y);
    ctx.stroke();
    // ctx.font = "20px Georgia";
    // ctx.fillText(`a - ${this.startingAngle}`, 50, 30);
  }

  canIdrawRedLine(boundries){
    // console.log(boundries);
    // this.startingAngle+=3;
    // if(this.startingAngle >= 360){
    //   this.startingAngle = 0;
    // }
    // first loop goes through all rays
    for (let i = 0; i < this.rays.length; i++) {
      const ray = this.rays[i];
      let closest = null;
      let record = Infinity;
      // second loop goes through all boundries and checks if ray intersects with each boundary
      for (let b of boundries){
        const pt = ray.intersect(b);
        if(pt){
          const distance = distanceBetween2Points(this.pos.x, this.pos.y, pt.x, pt.y);
          if (distance < record) {
            closest = pt; record = distance;
          };
        }
      }
      if(closest){
        // this.drawYellowRays(closest, ray, angleSize, this.redRayIndex);
        // if (ray.angleInDegrees === this.startingAngle) {
        //   ctx.strokeStyle = "red";
        // }
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.pos.x, this.pos.y);
        ctx.lineTo(closest.x, closest.y);
        ctx.stroke();
      }
    }
  }
};