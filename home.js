let currentScreen = "home";
let screenName = "Fine Motor Skills Games";

let gameMenuButton;
let creditsButton;
let ASULogo;

async function setup() {
  createCanvas(500, 400);
  
  // Loads the ASU logo
  ASULogo = await loadImage("ASU-Emblem.png");
  
  gameMenuButton = createButton("Game Menu");
  gameMenuButton.position(180,250);
  gameMenuButton.style('cursor', 'pointer');
  buttonDefaultStyle(gameMenuButton);
  
  gameMenuButton.mousePressed(function () {
    currentScreen = "menu";
  });

  

  
  creditsButton = createButton("Credits");
  creditsButton.position(180,320);
  creditsButton.style('cursor', 'pointer');
  buttonDefaultStyle(creditsButton);
  
  creditsButton.mousePressed(function () {
    currentScreen = "credits";
  });






  
}

function draw() {
drawHome();

  if (currentScreen === "home") {
    drawHome();
  } else if (currentScreen === "menu") {
    homeHide();
    drawMenu();
  } else if (currentScreen === "credits") {
    homeHide();
    drawCredits();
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
  image(ASULogo, 100, 50, 300, 200);

  screenName = "Fine Motor Skills Games";
  
  gameMenuButton.show();
  creditsButton.show();
  
    // Home page title
  textAlign(LEFT);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(screenName, 100, 38);

  //helps me find center line
  //rect(249, 0, 2, 1000);
}

function homeHide() {
  gameMenuButton.hide();
  creditsButton.hide();
  
}

function buttonDefaultStyle(button) {
  button.style('background-color', '#FFC627');
  button.style('font-weight', 'bold');
  button.style('font-size', '14px');
  button.style('text-align', 'center');
  button.style('width', '140px');
  button.style('padding', '12px 0px');
  button.style('border', '3px solid #8C1D40');
  button.style('border-radius', '10px');
  
  button.mouseOver(function() {
    button.style('background-color', '#d99e1e');
  });
  button.mouseOut(function() {
    button.style('background-color', '#FFC627');
  });
}

function backToHomeStyle(button) {
    button.style('background-color', 'transparent'); 
    button.style('border', 'none');                 
    button.style('color', '#8C1D40');                    
    button.style('text-decoration', 'underline');    
    button.style('cursor', 'pointer');
    button.style('font-size', '18px');
    button.mouseOver(function() {
    button.style('color', '#BE2757');
  });
    button.mouseOut(function() {
    button.style('color', '#8C1D40');
  });
}
