currentScreen = "jeevan";
let newName = "Your Screen";

let doOnceJeevan = false;
let drawLayer;
let target = [];
let start  ;


function drawJeevanSetup() {
  if (!doOnceJeevan) {
    screenName = newName;
    drawLayer = createGraphics(500, 400);
    for (let a = 0; a < TWO_PI; a += 0.05) {
    target.push({x: 250 + 100 * cos(a), y: 220 + 100 * sin(a) });
    
  }
    
    
    doOnceJeevan = true;   
  }
  
}

function drawJeevan() {
  drawJeevanSetup();

  background(220);

  push();
  noFill()
  stroke(150);
  strokeWeight(12);          // thick, high-contrast for visibility
  beginShape();
  for (let t of target) vertex(t.x, t.y);
  endShape(CLOSE);
  pop();


  // Draw the persistent layer under the header
  drawStroke();
  image(drawLayer, 0, 0);
  

  // Header
  fill("white");
  rect(0, 0, 500, 50);
  image(ASULogo, 10, 0, 70, 50);

  textAlign(LEFT);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(screenName, 100, 38);

  start = target[0];
  push();
  noFill();
  stroke("Green");
  strokeWeight(12);
  circle(start.x, start.y, 5);
  //console.log(start.x, start.y, 20);
  pop();

}

function drawStroke() {
  if (mouseIsPressed) {
    drawLayer.stroke("Black");
    drawLayer.strokeWeight(10);
    drawLayer.line(pmouseX, pmouseY, mouseX, mouseY);
    
  }
}