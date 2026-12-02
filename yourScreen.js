// ============================================================
// BELLA'S TILE MATCHING GAME
// Integrated with the main project controlled by home.js
// ============================================================


// -------------------- GAME VARIABLES --------------------

let cards = [];
let selectedCards = [];
let canClick = true;
let matchesFound = 0;
let attempts = 0;

const TOTAL_PAIRS = 6;

let matchingGameInitialized = false;
let matchingBackButton;
let matchingRestartButton;


// Each object represents one pair of matching cards
const CARD_DATA = [
  { id: 1, color: "#E74C3C", shape: "circle" },
  { id: 2, color: "#3498DB", shape: "square" },
  { id: 3, color: "#2ECC71", shape: "triangle" },
  { id: 4, color: "#9B59B6", shape: "star" },
  { id: 5, color: "#E67E22", shape: "diamond" },
  { id: 6, color: "#1ABC9C", shape: "ring" }
];


// ============================================================
// SCREEN SWITCHING
// ============================================================

/*
  menu.js currently uses:

      initMatchingGame();
      switchScreen("game");

  home.js, however, recognizes the matching-game screen as:

      "yourScreen"

  This function keeps menu.js compatible without requiring
  menu.js or home.js to be changed.
*/
function switchScreen(newScreen) {

  if (newScreen === "game") {
    currentScreen = "yourScreen";
  } else {
    currentScreen = newScreen;
  }

  // Hide matching-game buttons whenever changing screens.
  hideMatchingGameButtons();
}


// ============================================================
// MATCHING GAME INITIALIZATION
// ============================================================

function initMatchingGame() {

  cards = [];
  selectedCards = [];

  matchesFound = 0;
  attempts = 0;

  canClick = true;

  // Duplicate the six cards so every card has a matching pair.
  let deck = [...CARD_DATA, ...CARD_DATA];

  // Randomize the card positions.
  deck = shuffle(deck);


  // -------------------- CARD GRID --------------------

  let cols = 4;

  let cardW = 75;
  let cardH = 75;

  let gap = 15;

  let startX =
    (width - (cols * cardW + (cols - 1) * gap)) / 2;

  let startY = 90;


  for (let i = 0; i < deck.length; i++) {

    let col = i % cols;
    let row = floor(i / cols);

    cards.push({

      x: startX + col * (cardW + gap),
      y: startY + row * (cardH + gap),

      w: cardW,
      h: cardH,

      data: deck[i],

      isFlipped: false,
      isMatched: false

    });
  }


  // Create the DOM buttons only once.
  createMatchingGameButtons();

  matchingGameInitialized = true;
}


// ============================================================
// BUTTON SETUP
// ============================================================

function createMatchingGameButtons() {

  // Do not create duplicate buttons when the game restarts.
  if (!matchingBackButton) {

    matchingBackButton = createButton("Back to menu");

    matchingBackButton.position(365, 18);

    backToHomeStyle(matchingBackButton);

    matchingBackButton.mousePressed(function () {

      hideMatchingGameButtons();

      currentScreen = "menu";
    });

    matchingBackButton.hide();
  }


  if (!matchingRestartButton) {

    matchingRestartButton = createButton("Restart Game");

    matchingRestartButton.position(365, 355);

    buttonDefaultStyle(matchingRestartButton);

    matchingRestartButton.style("width", "120px");
    matchingRestartButton.style("padding", "6px 0px");

    matchingRestartButton.mousePressed(function () {
      initMatchingGame();
    });

    matchingRestartButton.hide();
  }
}


// ============================================================
// BUTTON VISIBILITY
// ============================================================

function showMatchingGameButtons() {

  if (matchingBackButton) {
    matchingBackButton.show();
  }

  if (matchingRestartButton) {
    matchingRestartButton.show();
  }
}


function hideMatchingGameButtons() {

  if (matchingBackButton) {
    matchingBackButton.hide();
  }

  if (matchingRestartButton) {
    matchingRestartButton.hide();
  }
}


// ============================================================
// MAIN MATCHING GAME SCREEN
// ============================================================

/*
  home.js already contains:

      else if (currentScreen === "yourScreen") {
          homeHide();
          drawYourScreen();
      }

  Therefore this is the main entry point for the matching game.
*/
function drawYourScreen() {

  // Safety check:
  // If this screen was entered without calling
  // initMatchingGame(), initialize it automatically.
  if (!matchingGameInitialized || cards.length === 0) {
    initMatchingGame();
  }


  background(240);

  showMatchingGameButtons();


  // -------------------- HEADER --------------------

  push();

  fill("white");
  noStroke();

  rect(0, 0, 500, 50);

  if (ASULogo) {
    image(ASULogo, 10, 0, 70, 50);
  }

  textAlign(LEFT);

  fill("black");

  textSize(32);
  textStyle(BOLD);

  text("Tile Match Game", 100, 38);

  pop();


  // -------------------- GAME INFORMATION --------------------

  push();

  textAlign(LEFT, CENTER);

  fill(50);

  textSize(14);
  textStyle(BOLD);

  text(
    "Matches: " + matchesFound + " / " + TOTAL_PAIRS,
    20,
    68
  );

  text(
    "Attempts: " + attempts,
    180,
    68
  );

  pop();


  // -------------------- DRAW CARDS --------------------

  for (let card of cards) {
    drawMatchingCard(card);
  }


  // -------------------- CHECK FOR MOUSE CLICK --------------------

  /*
    We do not create another global mousePressed() function.

    home.js already owns mousePressed(), so mouse clicks for
    this game are detected here using mouseIsPressed.

    matchingMouseWasPressed prevents one physical click from
    being processed on every frame.
  */

  handleMatchingGameMouse();


  // -------------------- WIN SCREEN --------------------

  if (matchesFound === TOTAL_PAIRS) {
    drawMatchingWinScreen();
  }
}


// ============================================================
// DRAW INDIVIDUAL CARD
// ============================================================

function drawMatchingCard(card) {

  push();

  strokeWeight(2);


  // -------------------- FACE UP --------------------

  if (card.isFlipped || card.isMatched) {

    fill(255);

    if (card.isMatched) {
      stroke("#2ECC71");
    } else {
      stroke("#8C1D40");
    }

    rect(
      card.x,
      card.y,
      card.w,
      card.h,
      10
    );


    drawMatchingCardShape(
      card.x + card.w / 2,
      card.y + card.h / 2,
      card.data
    );
  }


  // -------------------- FACE DOWN --------------------

  else {

    fill("#8C1D40");
    stroke("#FFC627");

    rect(
      card.x,
      card.y,
      card.w,
      card.h,
      10
    );


    fill("#FFC627");
    noStroke();

    ellipse(
      card.x + card.w / 2,
      card.y + card.h / 2,
      22,
      22
    );


    fill("#8C1D40");

    textSize(13);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);

    text(
      "?",
      card.x + card.w / 2,
      card.y + card.h / 2
    );
  }

  pop();
}


// ============================================================
// DRAW CARD SYMBOL
// ============================================================

function drawMatchingCardShape(cx, cy, item) {

  push();

  translate(cx, cy);

  fill(item.color);

  stroke(0, 50);
  strokeWeight(1);


  // Circle
  if (item.shape === "circle") {

    ellipse(0, 0, 36, 36);
  }


  // Square
  else if (item.shape === "square") {

    rectMode(CENTER);

    rect(
      0,
      0,
      32,
      32,
      5
    );
  }


  // Triangle
  else if (item.shape === "triangle") {

    triangle(
      0, -18,
      -18, 14,
      18, 14
    );
  }


  // Star
  else if (item.shape === "star") {

    drawMatchingStar(
      0,
      0,
      9,
      20,
      5
    );
  }


  // Diamond
  else if (item.shape === "diamond") {

    quad(
      0, -20,
      18, 0,
      0, 20,
      -18, 0
    );
  }


  // Ring
  else if (item.shape === "ring") {

    strokeWeight(5);

    stroke(item.color);

    noFill();

    ellipse(
      0,
      0,
      28,
      28
    );
  }


  pop();
}


// ============================================================
// STAR DRAWING FUNCTION
// ============================================================

function drawMatchingStar(
  x,
  y,
  radius1,
  radius2,
  npoints
) {

  let angle = TWO_PI / npoints;

  let halfAngle = angle / 2.0;


  beginShape();


  for (
    let a = -HALF_PI;
    a < TWO_PI - HALF_PI;
    a += angle
  ) {

    let sx =
      x + cos(a) * radius2;

    let sy =
      y + sin(a) * radius2;


    vertex(sx, sy);


    sx =
      x + cos(a + halfAngle) * radius1;

    sy =
      y + sin(a + halfAngle) * radius1;


    vertex(sx, sy);
  }


  endShape(CLOSE);
}


// ============================================================
// MOUSE HANDLING
// ============================================================

let matchingMouseWasPressed = false;


function handleMatchingGameMouse() {

  // Only run mouse logic while this game is active.
  if (currentScreen !== "yourScreen") {
    matchingMouseWasPressed = mouseIsPressed;
    return;
  }


  /*
    Detect the beginning of a click instead of continuously
    detecting the mouse while it is held down.
  */
  if (
    mouseIsPressed &&
    !matchingMouseWasPressed
  ) {

    matchingCardClicked();
  }


  matchingMouseWasPressed = mouseIsPressed;
}


// ============================================================
// CARD CLICK LOGIC
// ============================================================

function matchingCardClicked() {

  // Prevent clicking while two incorrect cards
  // are waiting to flip back over.
  if (!canClick) {
    return;
  }


  for (let card of cards) {

    // Ignore cards already flipped or matched.
    if (
      !card.isFlipped &&
      !card.isMatched
    ) {

      // Check whether mouse is inside this card.
      if (
        mouseX >= card.x &&
        mouseX <= card.x + card.w &&
        mouseY >= card.y &&
        mouseY <= card.y + card.h
      ) {

        card.isFlipped = true;

        selectedCards.push(card);


        // Two cards have now been selected.
        if (selectedCards.length === 2) {

          attempts++;

          canClick = false;


          // -------------------- MATCH --------------------

          if (
            selectedCards[0].data.id ===
            selectedCards[1].data.id
          ) {

            selectedCards[0].isMatched = true;
            selectedCards[1].isMatched = true;

            matchesFound++;
            rewardSound.play();

            selectedCards = [];

            canClick = true;
          }


          // -------------------- NOT A MATCH --------------------

          else {

            /*
              Store references to the two selected cards.

              This prevents a later restart from changing
              selectedCards before the timeout finishes.
            */
            let firstCard = selectedCards[0];
            let secondCard = selectedCards[1];


            setTimeout(function () {

              firstCard.isFlipped = false;
              secondCard.isFlipped = false;

              selectedCards = [];

              punishSound.play();

              canClick = true;

            }, 800);
          }
        }


        // Only one card can be clicked at a time.
        break;
      }
    }
  }
}


// ============================================================
// WIN SCREEN
// ============================================================

function drawMatchingWinScreen() {

  push();


  // Dark transparent background.
  fill(0, 150);
  noStroke();

  rect(
    0,
    50,
    width,
    height - 50
  );


  // Win message box.
  fill("#FFC627");

  stroke("#8C1D40");
  strokeWeight(3);

  rect(
    100,
    140,
    300,
    130,
    12
  );


  noStroke();


  // Win text.
  textAlign(CENTER, CENTER);

  fill("#8C1D40");

  textSize(24);
  textStyle(BOLD);

  text(
    "You Win!",
    250,
    180
  );


  textSize(16);

  text(
    "Completed in " +
      attempts +
      " attempts!",
    250,
    215
  );


  pop();
}