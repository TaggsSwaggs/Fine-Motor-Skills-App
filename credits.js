currentScreen = "credits";
let creditsToHome;
let doOnceCredits = false;

function drawCreditsSetup() {
  if (!doOnceCredits) {
    console.log("random()");
    
    creditsToHome = createButton("Back to home");
    creditsToHome.position(365,18);
    backToHomeStyle(creditsToHome);
    creditsToHome.mousePressed(function () {
      currentScreen = "home";
      hideCredits();
    });

    
    doOnceCredits = true;
  }
}

function drawCredits() {
drawCreditsSetup();

  background(220);
  screenName = "Credits Page";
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

  creditsToHome.show();
}

function hideCredits() {
  creditsToHome.hide();
}