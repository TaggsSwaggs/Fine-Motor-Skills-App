currentScreen = "menu";
let menuToHome;
let doOnceMenu = false;

let taggart;
let bella;
let jeevan;
let alejandro;

function drawMenuSetup() {
  if (!doOnceMenu) {

    
    menuToHome = createButton("Back to home");
    menuToHome.position(365,18);
    backToHomeStyle(menuToHome);
      menuToHome.mousePressed(function () {
        currentScreen = "home";
        hideMenu();
      });

    taggart = createButton("Taggart Game");
    taggart.position((displayWidth/20),(windowHeight/10));
    buttonDefaultStyle(taggart);
      taggart.mousePressed(function() {
        currentScreen = "findTheObject";
        hideMenu();
      });

    bella = createButton("Bella Game");
    bella.position((displayWidth/20)*4,(windowHeight/10));
    buttonDefaultStyle(bella);
      bella.mousePressed(function() {
  initMatchingGame();
  switchScreen("game");
  hideMenu();
      });
    
    jeevan = createButton("Jeevan Game");
    jeevan.position((displayWidth/20),(windowHeight/10)*3.25+1);
    buttonDefaultStyle(jeevan);
      jeevan.mousePressed(function() {
        currentScreen = "jeevan";
        hideMenu();
      });
    
    alejandro = createButton("Alejandro Game");
    alejandro.position((displayWidth/20)*4,(windowHeight/10)*3.25+1);
    buttonDefaultStyle(alejandro);
      alejandro.mousePressed(function () {
        currentScreen = "alejandro";
        hideMenu();
});


    


    doOnceMenu = true;
  }
}

function drawMenu() {
drawMenuSetup();

  background(225);
  screenName = "Game Menu";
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

  image(findobjectImage, taggart.x-5, taggart.y + 49, 150, 100);
  image(matchgameImage, bella.x-5, bella.y + 49, 150, 100);
  image(typeImage, alejandro.x-17.5, alejandro.y + 51.5, 175, 125);
  image(tracegameImage, jeevan.x-17.5, jeevan.y + 51.5, 175, 125);
  
  showMenu();
}

function showMenu() {
  menuToHome.show();
  taggart.show();
  bella.show();
  jeevan.show();
  alejandro.show();
}

function hideMenu() {
  menuToHome.hide();
  taggart.hide();
  bella.hide();
  jeevan.hide();
  alejandro.hide();
}