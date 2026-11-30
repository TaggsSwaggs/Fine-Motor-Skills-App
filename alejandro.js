let level = -1;   // -1 = no level picked yet
let words = [];   // words from the wordbank
let typed = "";   // letters typed for the current word
let marks = [];   // true/false for each finished word
let targets = []; // words that fit on screen, with positions
let typingWords;  // word list the targets were built from

function drawYourScreen() {
  background(220);
  drawGameHeader("Your Screen");
}

// Pick a level and load a new set of words
function startLevel(num) {
  level = num;
  words = makeTest(STAGES[num]);
}

// Typing game screen
function drawAlejandro() {
  if (level < 0) startLevel(0);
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
  for (let i = 0; i < 3; i++) drawButton(90 + i * 110, 90, 100, `Level ${i + 1}`, level == i);
  drawButton(400, 10, 80, "Back", false);
  drawTyping();
  pop();
}

// Rounded button; the active one is maroon with white text
function drawButton(x, y, w, label, active) {
  stroke("#8C1D40");
  fill(active ? "#8C1D40" : "#FFC627");
  rect(x, y, w, 30, 8);
  noStroke();
  fill(active ? "white" : "black");
  textAlign(CENTER);
  textSize(18);
  text(label, x + w / 2, y + 21);
}

// Shared header with the ASU logo and a title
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

// Back button and level buttons
function mousePressed() {
  if (currentScreen != "alejandro") return;
  if (mouseX > 400 && mouseX < 480 && mouseY > 10 && mouseY < 40) {
    currentScreen = "menu";
    return;
  }
  for (let i = 0; i < 3; i++) {
    const x = 90 + i * 110;
    if (mouseY > 90 && mouseY < 120 && mouseX > x && mouseX < x + 100) startLevel(i);
  }
}

// Reset progress and find the words that fit onscreen
function resetTyping() {
  typingWords = words;
  typed = "";
  marks = [];
  targets = [];
  push();
  textSize(17);
  let x = 50, y = 170;
  for (const word of words) {
    if (x + textWidth(word) > 450) {
      x = 50;
      y += 40;
    }
    if (y > 350) break; // box is full
    targets.push({ word, x, y });
    x += textWidth(word) + 11;
  }
  pop();
}

// Draw the words with color feedback
function drawTyping() {
  if (typingWords !== words) resetTyping();
  push();
  noStroke();
  textAlign(LEFT);
  textSize(17);
  targets.forEach(({ word, x, y }, i) => {
    if (i < marks.length) {
      fill(marks[i] ? "green" : "#D00000"); // finished word
      text(word, x, y);
    } else {
      for (let j = 0; j < word.length; j++) {
        const cx = x + textWidth(word.slice(0, j)); // x position of this letter
        const isTyped = i === marks.length && j < typed.length;
        if (isTyped && typed[j] !== word[j]) {
          fill("#FFC9C9"); // light red box behind a wrong letter
          rect(cx - 1, y - 16, textWidth(word[j]) + 2, 21, 3);
          fill("#D00000");
        } else fill(isTyped ? "green" : "#777");
        text(word[j], cx, y);
      }
    }
    if (i === marks.length) { // underline the current word
      stroke("black");
      strokeWeight(1);
      line(x, y + 5, x + textWidth(word), y + 5);
      noStroke();
    }
  });
  fill("black");
  if (targets.length && marks.length === targets.length) {
    text(`Correct: ${marks.filter(Boolean).length} / ${targets.length}`, 50, 145);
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
    startLevel(level);
    resetTyping();
  } else if (marks.length < targets.length) {
    if (event.key === "Backspace") typed = typed.slice(0, -1);
    else if (event.key === " ") {
      marks.push(typed === targets[marks.length].word);
      typed = "";
    } else if (event.key.length === 1) typed += event.key;
  }
  if (["Enter", "Backspace", " "].includes(event.key)) return false;
}
