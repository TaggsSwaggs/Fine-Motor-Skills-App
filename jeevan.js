currentScreen = "jeevan";
const jeevanLevels = [
  { name: "Circle", buildPath: buildJeevanCircle },
  { name: "Rounded rectangle", buildPath: buildJeevanRectangle },
  { name: "Star", buildPath: buildJeevanStar }
];
let jeevanLevel = 0;
let jeevanRetryButton;
let jeevanNextButton;

let doOnceJeevan = false;
let jeevanBackButton;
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
    jeevanBackButton = createButton("Back to menu");
    jeevanBackButton.position(365, 18);
    backToHomeStyle(jeevanBackButton);
    jeevanBackButton.mouseClicked(function () {
      isDrawing = false;
      wasPressed = false;
      jeevanBackButton.hide();
      jeevanRetryButton.hide();
      jeevanNextButton.hide();
      currentScreen = "menu";
    });

    jeevanRetryButton = createButton("Retry");
    jeevanRetryButton.position(100, 346);
    buttonDefaultStyle(jeevanRetryButton);
    jeevanRetryButton.mouseClicked(() => startJeevanLevel(jeevanLevel));

    jeevanNextButton = createButton("Next level");
    jeevanNextButton.position(260, 346);
    buttonDefaultStyle(jeevanNextButton);
    jeevanNextButton.mouseClicked(() => {
      startJeevanLevel((jeevanLevel + 1) % jeevanLevels.length);
    });

    drawLayer = createGraphics(500, 400);
    startJeevanLevel(0);
    doOnceJeevan = true;
  }
}

function startJeevanLevel(index) {
  jeevanLevel = index;
  target = [];
  checkpoints = [];
  jeevanLevels[index].buildPath();
  checkpoints.push(0); // Finish the outline at its first checkpoint.

  drawLayer.clear();
  currentCP = 0;
  totalPoints = 0;
  goodPoints = 0;
  score = undefined;
  finished = false;
  isDrawing = false;
  wasPressed = mouseIsPressed;
  jeevanRetryButton.hide();
  jeevanNextButton.hide();
  jeevanNextButton.html(index === jeevanLevels.length - 1 ? "Play again" : "Next level");
}

function buildJeevanCircle() {
  for (let a = 0; a < TWO_PI; a += 0.05) {
    target.push({ x: 250 + 100 * cos(a), y: 220 + 100 * sin(a) });
  }
  for (let k = 0; k < 4; k++) {
    checkpoints.push(floor(k * target.length / 4));
  }
}

function buildJeevanRectangle() {
  const radius = 30;
  // Follow each straight edge clockwise, then round its corner.
  const corners = [
    { x: 350, y: 160 }, { x: 350, y: 280 },
    { x: 150, y: 280 }, { x: 150, y: 160 }
  ];
  for (let i = 0; i < corners.length; i++) {
    const corner = corners[i];
    const previous = corners[(i + 3) % 4];
    const angle = (i - 1) * HALF_PI;
    const dx = radius * cos(angle);
    const dy = radius * sin(angle);
    const steps = ceil(dist(previous.x, previous.y, corner.x, corner.y) / 5);
    checkpoints.push(target.length);
    for (let j = 0; j < steps; j++) {
      target.push({
        x: lerp(previous.x, corner.x, j / steps) + dx,
        y: lerp(previous.y, corner.y, j / steps) + dy
      });
    }
    for (let j = 0; j < 10; j++) {
      const a = angle + HALF_PI * j / 10;
      target.push({ x: corner.x + radius * cos(a), y: corner.y + radius * sin(a) });
    }
  }
}

function buildJeevanStar() {
  const corners = [];
  for (let i = 0; i < 10; i++) {
    const angle = -HALF_PI + i * TWO_PI / 10;
    const radius = i % 2 === 0 ? 120 : 55;
    corners.push({ x: 250 + radius * cos(angle), y: 220 + radius * sin(angle) });
  }

  for (let i = 0; i < corners.length; i++) {
    const start = corners[i];
    const end = corners[(i + 1) % corners.length];
    const steps = ceil(dist(start.x, start.y, end.x, end.y) / 5);
    checkpoints.push(target.length);
    for (let j = 0; j < steps; j++) {
      target.push({
        x: lerp(start.x, end.x, j / steps),
        y: lerp(start.y, end.y, j / steps)
      });
    }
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
  jeevanBackButton.show();
  screenName = (jeevanLevel + 1) + " · " + jeevanLevels[jeevanLevel].name;
  background(220);

  // Target path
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
  textSize(22);
  textStyle(BOLD);
  text(screenName, 100, 38);
}

function drawCheckpoints() {
  push();
  if (finished) {
    noStroke();
    fill("green");
    textAlign(CENTER);
    textSize(28);
    text("Level " + (jeevanLevel + 1) + " complete!", 250, 210);
    textSize(20);
    text("Accuracy: " + score + "%", 250, 240);
    jeevanRetryButton.show();
    jeevanNextButton.show();
    pop();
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
        rewardSound.play();
      }
    }
  }
  } else {
    isDrawing = false;
  }

  wasPressed = mouseIsPressed;
}