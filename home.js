let currentScreen = "home";
let screenName = "Fine Motor Skills Games";

let gameMenuButton;
let creditsButton;
let ASULogo;
let centerLogo;
let redX;
let blackX;
let greenCheck;

async function setup() {
  createCanvas(500, 400);
  background(220);
  
  // Loads the ASU logo
  ASULogo = await loadImage("ASU-Emblem.png");
  redX = await loadImage("redX.png");
  blackX = await loadImage("blackX.png");
  greenCheck = await loadImage("greenCheck.webp");
  
  
  gameMenuButton = createButton("Game Menu");
  gameMenuButton.position(180,250);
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
  } else if (currentScreen === "findTheObject") {
    homeHide();
    drawFindTheObject();
  } else if (currentScreen === "alejandro") {
    homeHide();
    drawAlejandro();
  } else if (currentScreen === "jeevan") {
    homeHide();
    drawJeevan();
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
  
  //centerLogo = image(ASULogo, 100, 50, 300, 200);
  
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
  button.style('cursor', 'pointer');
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

function mousePressed() {
  if (currentScreen == "findTheObject") {
    flag = false;
  for (var i = 0; i < shapes.length; i++) {
    if ((shapes[i].targetShape == true && shapes[i].randomShape == 2) && (abs(mouseX - shapes[i].x) < 30) && (abs(mouseY - shapes[i].y) < 30)) {
      shapes[i].found = true;
      flag = true;
    }
      if ((shapes[i].targetShape == true && shapes[i].randomShape == 1) && (abs(mouseX - shapes[i].x - 20) < 30) && (abs(mouseY - shapes[i].y - 20) < 30)) {
      shapes[i].found = true;
      flag = true;
    }
  }
    if ((flag == false) && (lives > 0)) {
      lives--;
    }
  }

if (currentScreen == "alejandro" && mouseY > 90 && mouseY < 120) {
    if (mouseX > 90 && mouseX < 190) { level = 0; words = makeTest(STAGES[0]); }
    if (mouseX > 200 && mouseX < 300) { level = 1; words = makeTest(STAGES[1]); }
    if (mouseX > 310 && mouseX < 410) { level = 2; words = makeTest(STAGES[2]); }
  }
}