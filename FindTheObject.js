currentScreen = "findTheObject";
let newNameFind = "Find The Object";

let FTOToHome;
let findAgainButton;

let doOnceFind = false;
let shapes = [];
let colorRangeCir = ["red","yellow","green","blue","cyan","lime","pink","mediumpurple"];
let colorRangeRect = ["red","yellow","green","blue","cyan","lime","pink","mediumpurple"];
let shape;
let shapeColor;
let shapeX;
let shapeY;
let validLocation = true;
let targetShape = false;
let lives;
let flag = false;

function drawFindTheObjectSetup() {
  if (!doOnceFind) {
    background(220);
    lives = 3;
    flag = false;
    shapes = [];
    colorRangeCir = ["red","yellow","green","blue","cyan","lime","pink","mediumpurple"];
    colorRangeRect = ["red","yellow","green","blue","cyan","lime","pink","mediumpurple"];
    
    for (var i = 0; i < 9; i++) {
      shape = random([1,2]);

      if (shape == 1) {
        shapeColor = random(colorRangeRect);
        colorRangeRect.splice(colorRangeRect.indexOf(shapeColor),1);
      }

      if (shape == 2) {
        shapeColor = random(colorRangeCir);
        colorRangeCir.splice(colorRangeCir.indexOf(shapeColor),1);
      }

      shapeX = random(50,435);
      shapeY = random(100,315);

      while (!validSpawnLocation(shapeX,shapeY,shape)) {
        shapeX = random(50,435);
        shapeY = random(100,315);
      }

      if((i%2 == 1) && i < 7) {
        targetShape = true;
      } else {
        targetShape = false;
      }

      shapes.push(new Shape(shapeX,shapeY,shape,shapeColor,targetShape));
    }

    FTOToHome = createButton("Back to home");
    FTOToHome.position(300,150);
      FTOToHome.mousePressed(function () {
        currentScreen = "home";
        hideFindTheObject();
        doOnceFind = false;
      });
    FTOToHome.hide();

    findAgainButton = createButton("Play Again");
    findAgainButton.position(300,200);
      findAgainButton.mousePressed(function () {
        hideFindTheObject();
        doOnceFind = false;
      });
    findAgainButton.hide();

    
    doOnceFind = true;
  }
}


function drawFindTheObject() {
  drawFindTheObjectSetup();
  background(220);

  for (let i = 0; i < shapes.length; i++) {
    shapes[i].update();
    shapes[i].create();
  }

  screenName = newNameFind;

  fill("white");
  rect(0,0,500,50);
  rect(0,340,500,60);

  image(ASULogo,10,0,70,50);

  textAlign(LEFT);
  fill("black");
  textSize(32);
  textStyle(BOLD);
  text(screenName,100,38);

  checkCollision();
  drawLowerDisplay();
  checkGameEnd();
}

function hideFindTheObject() {
  FTOToHome.hide();
  findAgainButton.hide();
}

class Shape {
  constructor(x,y,shape,color,target) {
    this.x = x;
    this.y = y;
    this.xVel = random(-1,1);
    this.yVel = random(-1,1);
    this.randomShape = shape;
    this.color = color;
    this.targetShape = target;
    this.found = false;
  }

update() {
  this.x += this.xVel;
  this.y += this.yVel;

  if (this.randomShape == 1) {
    if (this.x <= 0 || this.x >= 460) {
      this.xVel = -this.xVel;
      this.x += this.xVel;
    }

    if (this.y <= 50 || this.y >= 300) {
      this.yVel = -this.yVel;
      this.y += this.yVel;
    }
  }

  else if (this.randomShape == 2) {
    if (this.x <= 20 || this.x >= 480) {
      this.xVel = -this.xVel;
      this.x += this.xVel;
    }

    if (this.y <= 70 || this.y >= 320) {
      this.yVel = -this.yVel;
      this.y += this.yVel;
    }
  }
}

  create() {
    if (this.randomShape == 1) {
      strokeWeight(0.5);
      fill(this.color);
      rect(this.x,this.y,40,40);
    }

    else if (this.randomShape == 2) {
      strokeWeight(0.5);
      fill(this.color);
      circle(this.x,this.y,40);
    }

    else if (this.randomShape == 3) {
      triangle();
    }
  }
}

function checkCollision() {
  for (let i = 0; i < shapes.length; i++) {
    for (let j = i + 1; j < shapes.length; j++) {
      let shape1 = shapes[i];
      let shape2 = shapes[j];
      let collision = false;

      if (shape1.randomShape == 1 && shape2.randomShape == 1) {
        if (shape1.x < shape2.x + 40 && shape1.x + 40 > shape2.x && shape1.y < shape2.y + 40 && shape1.y + 40 > shape2.y) {
          collision = true;
        }
      }

      else if (shape1.randomShape == 2 && shape2.randomShape == 2) {
        let distance = dist(shape1.x,shape1.y,shape2.x,shape2.y);

        if (distance < 40) {
          collision = true;
        }
      }

      else {
        let rectangle;
        let circle;

        if (shape1.randomShape == 1) {
          rectangle = shape1;
          circle = shape2;
        }

        else {
          rectangle = shape2;
          circle = shape1;
        }

        let closestX = constrain(circle.x,rectangle.x,rectangle.x + 40);
        let closestY = constrain(circle.y,rectangle.y,rectangle.y + 40);
        let distance = dist(circle.x,circle.y,closestX,closestY);

        if (distance < 20) {
          collision = true;
        }
      }

if (collision) {
  let tempXVel = shape1.xVel;
  let tempYVel = shape1.yVel;

  shape1.xVel = shape2.xVel;
  shape1.yVel = shape2.yVel;

  shape2.xVel = tempXVel;
  shape2.yVel = tempYVel;

  shape1.x += shape1.xVel * 2;
  shape1.y += shape1.yVel * 2;
  shape2.x += shape2.xVel * 2;
  shape2.y += shape2.yVel * 2;
}
    }
  }
}

function validSpawnLocation(x,y,newShapeType) {
  if (newShapeType == 1 && y + 40 >= 340) {
    return false;
  }

  if (newShapeType == 2 && y + 20 >= 340) {
    return false;
  }

  for (let i = 0; i < shapes.length; i++) {
    let otherShape = shapes[i];

    if (newShapeType == 1 && otherShape.randomShape == 1) {
      if (x < otherShape.x + 45 && x + 45 > otherShape.x && y < otherShape.y + 45 && y + 45 > otherShape.y) {
        return false;
      }
    }

    else if (newShapeType == 2 && otherShape.randomShape == 2) {
      let distance = dist(x,y,otherShape.x,otherShape.y);

      if (distance < 45) {
        return false;
      }
    }

    else {
      let rectX;
      let rectY;
      let circleX;
      let circleY;

      if (newShapeType == 1) {
        rectX = x;
        rectY = y;
        circleX = otherShape.x;
        circleY = otherShape.y;
      }

      else {
        rectX = otherShape.x;
        rectY = otherShape.y;
        circleX = x;
        circleY = y;
      }

      let closestX = constrain(circleX,rectX,rectX + 40);
      let closestY = constrain(circleY,rectY,rectY + 40);
      let distance = dist(circleX,circleY,closestX,closestY);

      if (distance < 25) {
        return false;
      }
    }
  }

  return true;
}


function drawLowerDisplay() {
  
  fill("black");
  textSize(22);
  text("Find:", 10,380);
  text("Lives:", 270, 380);
  
  for (var i = 0; i < shapes.length; i++) {
    if (shapes[i].targetShape == true) {
      if (shapes[i].randomShape == 1) {
        fill(shapes[i].color);
        rect(45 + i*30,350,40);
      } else if (shapes[i].randomShape == 2) {
        fill(shapes[i].color);
        circle(65 + i*30, 370, 40);
      }
    }
  }

  if (shapes[1].found == true) {
    image(greenCheck, 75, 340, 50, 50);
  }
    if (shapes[3].found == true) {
    image(greenCheck, 135, 340, 50, 50);
  }
    if (shapes[5].found == true) {
    image(greenCheck, 195, 340, 50, 50);
  }
  

  
  if(lives == 3) {
  image(blackX, 350, 350, 40, 40);
  image(blackX, 400, 350, 40, 40);
  image(blackX, 450, 350, 40, 40);
  } else if (lives == 2) {
  image(redX, 350, 350, 40, 40);
  image(blackX, 400, 350, 40, 40);
  image(blackX, 450, 350, 40, 40);
  } else if (lives == 1) {
  image(redX, 350, 350, 40, 40);
  image(redX, 400, 350, 40, 40);
  image(blackX, 450, 350, 40, 40);    
  } else if (lives == 0) {
  image(redX, 350, 350, 40, 40);
  image(redX, 400, 350, 40, 40);
  image(redX, 450, 350, 40, 40);    
  }
}

function checkGameEnd() {
  if ((lives < 1) || ((shapes[1].found == true) && (shapes[3].found == true) && (shapes[5].found == true))) {

    //removes all shapes
    for (var i = 0; i < shapes.length; i++) {
      shapes[i].randomShape = 0;
    }

    //game end pop up
    fill("white");
    rect(50,50, 400, 290);
    fill("black");
    textAlign(CENTER);
    textSize(32);
    text("Game Over", 245, 90);
    //center line to help me align text and stuff
    //rect(249, 0, 2, 1000);
    textSize(24);
    text("Lives left: " + lives, 150, 250);
    FTOToHome.show();
    findAgainButton.show()
    if (lives < 1) {
      text("You lost!", 150, 150);
    } else {
      text("You won!", 150, 150);
    }
  }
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
}