let level = -1; // -1 = levels 
let words = []; // word from wordbank

function drawYourScreen() {
  background(220);
  drawGameHeader("Your Screen");
}

// Typing game screen/github start
function drawAlejandro() {

    if (level < 0) {
    level = 0;
    words = makeTest(STAGES[0]);
  }
  background("#FFC627");
  drawGameHeader("Typing Game");
  push();
  fill(220);
  stroke("#8C1D40");
  strokeWeight(6);
  rect(25, 75, 450, 300, 12); // maroon outline
  stroke("#FFC627");
  strokeWeight(3);
  rect(28, 78, 444, 294, 9);  // gold outline
  drawButton(0, 90);
  drawButton(1, 200);
  drawButton(2, 310);
  drawBackButton();
  drawWords();
  drawTyping();
  drawWords();
  pop();
}

// Draws one button (num = level number, x = left edge)
function drawButton(num, x) {
  stroke("#8C1D40");
  if (level == num) fill("#8C1D40");
  else fill("#FFC627");
  rect(x, 90, 100, 30, 8);
  noStroke();
  if (level == num) fill("white");
  else fill("black");
  textAlign(CENTER);
  textSize(18);
  text("Level " + (num + 1), x + 50, 111);
}

// Back button in the top right of the header
function drawBackButton() {
  stroke("#8C1D40");
  fill("#FFC627");
  rect(400, 10, 80, 30, 8);
  noStroke();
  fill("black");
  textAlign(CENTER);
  textSize(18);
  text("Back", 440, 31);
}

// calling list.js
function drawWords() {
  fill("black");
  textAlign(LEFT);
  textSize(17);
  let x = 50;
  let y = 170;
  for (let w of words) {
    if (x + textWidth(w) > 450) {
      x = 50;
      y += 40;
    }
    if (y > 350) break; // box is full
    text(w, x, y);
    x += textWidth(w) + 11;
  }
}
// the randomizer
function mousePressed() {
  if (currentScreen == "alejandro" && mouseX > 400 && mouseX < 480 && mouseY > 10 && mouseY < 40) {
    currentScreen = "menu";
    return;
  }
  if (currentScreen == "alejandro" && mouseY > 90 && mouseY < 120) {
    if (mouseX > 90 && mouseX < 190) { level = 0; words = makeTest(STAGES[0]); }
    if (mouseX > 200 && mouseX < 300) { level = 1; words = makeTest(STAGES[1]); }
    if (mouseX > 310 && mouseX < 410) { level = 2; words = makeTest(STAGES[2]); }
  }
}
// github startu
function drawGameHeader(title) {
  push();
  fill("white");
  rect(0, 0, 500, 50);
  if (ASULogo) image(ASULogo, 10, 0, 70, 50);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(title, 100, 38);
  pop();
}
let typed = "";
let marks = [];
let targets = [];
let typingWords;

// Reset progress and find the words that fit onscreen
function resetTyping() {
  typingWords = words;
  typed = "";
  marks = [];
  targets = [];

  push();
  textSize(17);
  let x = 50, y = 170;

  for (let word of words) {
    if (x + textWidth(word) > 450) {
      x = 50;
      y += 40;
    }
    if (y > 350) break;
    targets.push({ word, x, y });
    x += textWidth(word) + 11;
  }
  pop();
}

// Draw typing feedback over the existing words
function drawTyping() {
  if (typingWords !== words) resetTyping();

  push();
  noStroke();
  textAlign(LEFT);
  textSize(17);
  for (let i = 0; i < targets.length; i++) {
    let { word, x, y } = targets[i];
    if (i < marks.length) {
      fill(marks[i] ? "green" : "red");
      text(word, x, y);
    } else {
      for (let j = 0; j < word.length; j++) {
        fill(i === marks.length && j < typed.length
          ? (typed[j] === word[j] ? "green" : "red") : "#777");
        text(word[j], x + textWidth(word.slice(0, j)), y);
      }
    }
    if (i === marks.length) {
      stroke("black");
      strokeWeight(1);
      line(x, y + 5, x + textWidth(word), y + 5);
      noStroke();
    }
  }
  fill("black");
  if (targets.length && marks.length === targets.length) {
    text("Correct: " + marks.filter(Boolean).length
      + " / " + targets.length, 50, 145);
  } else {
    text(typed, 50, 130, 400, 28);
  }
  textSize(12);
  text("Enter to restart", 40, 365);
  pop();
}

// Typing, submitting, deleting, and restarting
function keyPressed(event) {
  if (currentScreen !== "alejandro" || level < 0) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (typingWords !== words) resetTyping();
  if (event.key === "Enter") {
    words = makeTest(STAGES[level]);
    resetTyping();
  } else if (marks.length < targets.length) {
    if (event.key === "Backspace") {
      typed = typed.slice(0, -1);
    } else if (event.key === " ") {
      marks.push(typed === targets[marks.length].word);
      typed = "";
    } else if (event.key.length === 1) {
      typed += event.key;
    }
  }
  if (["Enter", "Backspace", " "].includes(event.key)) return false;
}
