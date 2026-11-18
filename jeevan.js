currentScreen = "jeevan";
let newName = "Your Screen";

let doOnceJeevan = false;
let drawLayer;
let target = [];
let lastX, lastY;   // where the previous line segment ended

let checkpoints = [];     // indexes into target
let currentCP = 0;        // which checkpoint is the current start
let isDrawing = false;    // true once a stroke legally began at the start
let wasPressed = false;   // was the mouse down last frame?
let finished = false;
const HIT_RADIUS = 25;    // how close counts as "on" a checkpoint
let totalPoints = 0;      // how many points the user has drawn
let goodPoints = 0;       // how many of those were close to the target
let score;           // set once when finished
const TOLERANCE = 15;       // how far off (in pixels) still counts as "on the line"

function drawJeevanSetup() {
  if (!doOnceJeevan) {
    screenName = newName;
    drawLayer = createGraphics(500, 400);

    for (let a = 0; a < TWO_PI; a += 0.05) {
      target.push({ x: 250 + 100 * cos(a), y: 220 + 100 * sin(a) });
    }

    // Build evenly spaced checkpoints (4 segments around the circle).
    // The last one wraps back to index 0, so the circle ends where it began.
    let segments = 4;
    for (let k = 0; k <= segments; k++) {
      checkpoints.push(floor(k * target.length / segments) % target.length);
    }

    doOnceJeevan = true;
  }
}

function distToTarget(x, y) {
  let closest = Infinity;
  for (let t of target) {
    let d = dist(x, y, t.x, t.y);
    if (d < closest) closest = d;
  }
  return closest;
}

function colorForDistance(d) {
  if (d <= TOLERANCE)     return [0, 170, 0];     // green
  if (d <= TOLERANCE * 2) return [240, 200, 0];   // yellow
  if (d <= TOLERANCE * 3) return [255, 140, 0];   // orange
  return [220, 0, 0];                             // red
}

function drawJeevan() {
  drawJeevanSetup();
  background(220);

  // Target circle
  push();
  noFill();
  stroke(150);
  strokeWeight(12);
  beginShape();
  for (let t of target) vertex(t.x, t.y);
  endShape(CLOSE);
  pop();

  // User's strokes
  drawStroke();
  image(drawLayer, 0, 0);

  drawCheckpoints();

  // Header
  fill("white");
  rect(0, 0, 500, 50);
  image(ASULogo, 10, 0, 70, 50);

  textAlign(LEFT);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(screenName, 100, 38);
}

function addSegmentPoints(x1, y1, x2, y2) {
  let steps = max(1, ceil(dist(x1, y1, x2, y2) / 5));  // one point every ~5px
  for (let i = 1; i <= steps; i++) {
    userPoints.push({
      x: lerp(x1, x2, i / steps),
      y: lerp(y1, y2, i / steps)
    });
  }
}


function drawCheckpoints() {
  push();
  if (finished) {
    noStroke();
    fill("green");
    textAlign(CENTER);
    textSize(28);
    text("Complete!", 250, 220);
    
    text(score, 250, 300);
    pop();
    finished = true;
    isDrawing = false;
    return;
  }

  let startPt = target[checkpoints[currentCP]];
  let goalPt  = target[checkpoints[currentCP + 1]];

  strokeWeight(2);
  stroke("black");

  fill("green");                              // START
  circle(startPt.x, startPt.y, 12);

  fill("gold");                               // GOAL
  circle(goalPt.x, goalPt.y, 12);
  pop();
}

function drawStroke() {
   if (finished) return;

  let startPt = target[checkpoints[currentCP]];
  let goalPt  = target[checkpoints[currentCP + 1]];

  if (mouseIsPressed) {
    let justStarted = false;

    // A stroke may only BEGIN on the frame the mouse goes down,
    // and only if that press is within range of the start point.
    if (!wasPressed && dist(mouseX, mouseY, startPt.x, startPt.y) <= HIT_RADIUS) {
      isDrawing = true;
      justStarted = true;
      lastX = startPt.x;     // snap: the line begins at the exact start point
      lastY = startPt.y;
    }

    if (isDrawing) {
    let d = distToTarget(mouseX, mouseY);
    let c = colorForDistance(d);
  
    drawLayer.stroke(c[0], c[1], c[2]);
    drawLayer.strokeWeight(10);
    drawLayer.strokeCap(ROUND);
    drawLayer.line(lastX, lastY, mouseX, mouseY);
  
    // Keep count for the score
    totalPoints++;
    if (d <= TOLERANCE) goodPoints++;
  
    lastX = mouseX;
    lastY = mouseY;
  
    // Reached the goal? It becomes the new start.
    if (dist(mouseX, mouseY, goalPt.x, goalPt.y) <= HIT_RADIUS) {
      currentCP++;
      if (currentCP >= checkpoints.length - 1) {
        finished = true;
        isDrawing = false;
        score = round(goodPoints / totalPoints * 100);
      }
    }
  }
  } else {
    isDrawing = false;
  }

  wasPressed = mouseIsPressed;
}
