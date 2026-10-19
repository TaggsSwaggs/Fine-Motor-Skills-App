currentScreen = "yourScreen";
let newName = "Your Screen";

let doOnce = false;

function drawYourScreenSetup() {
  if (!doOnce) {
  screenName = newName;
  




    
  }
}

function drawYourScreen() {
drawYourScreenSetup();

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