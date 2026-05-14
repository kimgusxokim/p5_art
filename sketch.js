let spacing = 40;
let r = spacing / 2;
let num = 2;

function setup() {
  createCanvas(400, 400, WEBGL);
}

function draw() {
  background(220);

  orbitControl();

  for (let i = 0; i < num; i++) {
    for (let j = 0; j < num; j++) {
      push();
      translate(i * spacing - spacing / 2, j * spacing - spacing / 2);
      sphere(r);
      pop();
    }
  }
}
