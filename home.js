let currentScreen = "home";
let screenName = "Home Page";

let goToNewScreen;
let ASULogo;

async function setup() {
  createCanvas(500, 400);
  
  // Loads the ASU logo
  ASULogo = await loadImage("ASU-Emblem.png");

  goToNewScreen = createButton("Button");
  goToNewScreen.position(200,200);
  goToNewScreen.mousePressed(function () {
    currentScreen = "yourScreen";
  });
}

function draw() {
drawHome();

  if (currentScreen === "home") {
    drawHome();
  } else if (currentScreen === "yourScreen") {
    homeHide();
    drawYourScreen();
  }
  
}

function drawHome() {
    background(220);

  // Creates the white header at the top of every screen
  fill("white");
  rect(0, 0, 500, 50);

  // Displays the ASU logo in the header
  image(ASULogo, 10, 0, 70, 50);
    // Home page title
  textAlign(LEFT);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(screenName, 100, 38);
}

function homeHide() {
  goToNewScreen.hide();
}
