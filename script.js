/* VARIABLES */
let key1, key2, key3, key4;
let stair1, stair2, stair3;
let button, floor, blocker, cloud;
let platform1, platform2, platform3;
let door, door2, door3, door4;
let boj, aaron, yanny, cece, jam, home_boj;
let screen = 1;
let left, right;
let key = false;
let hit_yn = false;
let hit_cc = false;

/* PRELOAD LOADS FILES */
function preload() {
  // Boj
  boj_left = loadImage("assets/boj/boj_left.png");
  boj_right = loadImage("assets/boj/boj_right.png");
  aa_boj_left = loadImage("assets/boj/aa_boj_left.png");
  aa_boj_right = loadImage("assets/boj/aa_boj_right.png");
  yn_boj_left = loadImage("assets/boj/yn_boj_left.png");
  yn_boj_right = loadImage("assets/boj/yn_boj_right.png");
  cc_boj_left = loadImage("assets/boj/cc_boj_left.png");
  cc_boj_right = loadImage("assets/boj/cc_boj_right.png");
  jm_boj_left = loadImage("assets/boj/jm_boj_left.png");
  jm_boj_right = loadImage("assets/boj/jm_boj_right.png");
  // Pieces
  key_img = loadImage("assets/pieces/key.png");
  front_door_with_lock = loadImage("assets/pieces/front_door_with_lock.png");
  front_door = loadImage("assets/pieces/front_door.png");
  // Fam
  aa = loadImage("assets/fam/aaron.png");
  yn = loadImage("assets/fam/yanny.png");
  cc = loadImage("assets/fam/cece.png");
  jm = loadImage("assets/fam/jam.png");
  // Foreground
  fg1 = loadImage("assets/foreground/1_foreground.png");
  fg2 = loadImage("assets/foreground/2_foreground.png");
  fg3 = loadImage("assets/foreground/3_foreground.png");
  fg4 = loadImage("assets/foreground/4_foreground.png");
  fg5 = loadImage("assets/foreground/5_foreground.png");
  // Background
  bg1 = loadImage("assets/background/1_background.png");
  bg2 = loadImage("assets/background/2_background.png");
  bg3 = loadImage("assets/background/3_background.png");
  bg4 = loadImage("assets/background/4_background.png");
  bg5 = loadImage("assets/background/5_background.png");
  // Font
  font = loadFont("assets/Silkscreen-Regular.ttf");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(720, 480);
  background(200);
  textAlign(CENTER);
  textSize(15);
  textFont(font);
  homeScreen();
}

/* DRAW LOOP REPEATS */
function draw() {
  if (screen == 1) {
    homeBojMove();
    fill(0);
    textSize(60);
    text("Boj", width / 2, height / 2 - 100);
    textSize(20);
    text("Finding Home", width / 2, height / 2 - 60)
    textSize(15);
    text("Use the arrow keys or WASD to move. Press space to jump.", width / 2, height / 2 + 50);
  }
  
  // Check button press after drawing
  if (screen == 1 && button.mouse.presses()) {
    console.log("Button Pressed");
    home_boj.pos = { x: -100, y: -100 };
    home_boj.collider = 's';
    screen21();
    screen = 21;
  }
  
  if (screen == 1) {
  if (screen == 21) {
    bojNoEscape();
    bojMove21();
    if (boj.collides(aaron)) {
      aaron.pos = { x: -100, y: -100 };
      boj.img = aa_boj_right;
      left = aa_boj_left;
      right = aa_boj_right;
    }
    to22();
    // Instructions
    fill("white");
    textSize(14);
    text("Collect Aaron", width / 2 - 200, 230);
  }
  if (screen == 22) {
    bojNoEscape();
    bojMove22();
    if (boj.collides(yanny)) {
      yanny.pos = { x: -100, y: -100 };
      boj.img = yn_boj_right;
      left = yn_boj_left;
      right = yn_boj_right;
      hit_yn = true;
    }
    to3();
    // Instructions
    fill("black");
    text("Collect Yanny to climb\nthe box\n(Alternate between\nW & D Keys)", width / 2 - 190, 250);
  }
  if (screen == 3) {
    bojNoEscape();
    bojMove3();
    if (boj.collides(cece)) {
      cece.pos = { x: -100, y: -100 };
      boj.img = cc_boj_right;
      left = cc_boj_left;
      right = cc_boj_right;
      hit_cc = true;
    }
    to41();
    // Instructions
    text("Collect Cece to jump higher", width / 2 + 120, 150);
  }
  if (screen == 41) {
    bojNoEscape();
    bojMove41();
    to42();
    // Instructions
    text("Climb the wall", width / 2 - 200, 300);
  }
  if (screen == 42) {
    bojNoEscape();
    bojMove42();
    if (boj.collides(jam)) {
      jam.pos = { x: -100, y: -100 };
      boj.img = jm_boj_right;
      left = jm_boj_left;
      right = jm_boj_right;
    }
    to5();
    text("Collect Jam", width / 2 - 150, 300);
  }
  if (screen == 5) {
    background(200);
    textSize(30);
    text("Boj is Home!", width / 2, height / 2);
  }
}

/* FUNCTIONS */
function homeScreen() {
  background(200);
  textSize(20);
  button = new Sprite(width / 2, height / 2 + 100, 100, 50, "s");
  button.color = color(0);
  button.stroke = color(255);
  button.strokeWeight = 2;
  button.text = "GO!";
  button.textColor = color(255);
  home_boj = new Sprite(0, 450, "d");
  home_boj.img = boj_right;
}

// Move Boj on Home Screen
function homeBojMove() {
  background(200);
  if (home_boj.x > -50 && home_boj.x < width) {
    home_boj.img = boj_right;
    home_boj.vel.x = 3;
  }
}

function screen21() {
  background(bg1);
  world.gravity.y = 10;
  button.pos = { x: -100, y: -100 };

  // Make Floor
  floor = new Sprite(width / 2, 460, width, 1, "s");
  floor.color = '200';

  // Make Boj
  boj = new Sprite(50, 400, 'd');
  boj.img = boj_right;
  left = boj_left;
  right = boj_right;
  boj.rotationLock = true;

  // Make Aaron
  aaron = new Sprite(265, 360, 's');
  aaron.img = aa;

  // Make Key
  key1 = new Sprite(435, 265, 's');
  key1.img = key_img;
  key1.scale = 0.5;
  if (!key) {
    key1.vel.x
  }

  // Make Stairs
  noStroke();
  fill(0);
  stair1 = new Sprite(width / 2 - 100, 450, 170, 100, 's');
  stair1.color = '0';
  stair2 = new Sprite(width / 2 + 70, 450, 170, 300, 's');
  stair2.color = '0';
  stair3 = new Sprite(width / 2 + 260, 450, 210, 500, 's');
  stair3.color = '0';

  // Make Door
  door = new Sprite(670, 150, "s");
  door.img = front_door_with_lock;

  // Make Foreground
  aa_fg = new Sprite(width / 2, height / 2, "none");
  aa_fg.img = fg1;
}

function bojMove21() {
  background(bg1);
  world.gravity.y = 10;
  if (kb.pressing("left")) {
    boj.img = left;
    boj.vel.x = -5;
  } else if (kb.pressing("right")) {
    boj.img = right;
    boj.vel.x = 5;
  } else if (kb.pressing("space")) {
    boj.vel.y = -30;
    boj.vel.y = 30;
  }
}

function to22() {
  if (boj.collides(key1)) {
    key1.pos = { x: -100, y: -100 };
    key = true;
    door.img = front_door;
  }
  if (boj.collides(door) && key == true) {
    screen22();
    boj.pos = { x: 50, y: 400 };
    door.pos = { x: -100, y: -100 };
    aa_fg.pos = { x: -500, y: -500 };
    screen = 22;
  }
}

function screen22() {
  background(bg2);
  world.gravity.y = 10;

  // Move screen21 Sprites Out
  stair1.pos = { x: -100, y: -100 };
  stair2.pos = { x: -100, y: -100 };
  stair3.pos = { x: -200, y: -100 };

  // Make Yanny
  yanny = new Sprite(400, 440, 's');
  yanny.img = yn;

  // Make Key
  key2 = new Sprite(500, 150, 's');
  key2.img = key_img;
  key2.scale = 0.5;
  key = false;

  // Make Blocker
  blocker = new Sprite(width / 2 + 100, 300, 200, 200, 's');
  blocker.color = '0';

  // Make Door
  door2 = new Sprite(670, 150, "s");
  door2.img = front_door_with_lock;

  // Make Foreground
  yn_fg = new Sprite(width / 2, height / 2, "none");
  yn_fg.img = fg2;
}

function bojMove22() {
  background(bg2);
  world.gravity.y = 10;
  if (kb.pressing("left")) {
    boj.img = left;
    boj.vel.x = -5;
  } else if (kb.pressing("right")) {
    boj.img = right;
    boj.vel.x = 5;
  } else if (kb.pressing("space")) {
    boj.vel.y = -30;
    boj.vel.y = 30;
  } else if (kb.pressing("up") && hit_yn) { // Boj can only stick if he has touched Yanny
    if (boj.collides(blocker)) {
      world.gravity.y = 0;
      boj.vel.y = -5;
    }
  }
}

function to3() {
  if (boj.collides(key2)) {
    key2.pos = { x: -100, y: -100 };
    key = true;
    door2.img = front_door;
  }
  if (boj.collides(door2) && key == true) {
    screen3();
    boj.pos = { x: 50, y: 400 };
    door2.pos = { x: -100, y: -100 };
    yn_fg.pos = { x: -500, y: -500 };
    screen = 3;
  }
}

function screen3() {
  background(bg3);
  world.gravity.y = 10;
  blocker.pos = { x: -100, y: -100 };

  // Make Door
  door3 = new Sprite(670, 400, "s");
  door3.img = front_door_with_lock;

  // Make Cece
  cece = new Sprite(500, 420, 's');
  cece.img = cc;

  // Make Key
  key3 = new Sprite(145, 100, 's');
  key3.img = key_img;
  key3.scale = 0.5;
  key = false;

  // Make Platform
  platform1 = new Sprite(width / 2 + 120, 230, 200, 20, 's');
  platform1.color = '0';
  cloud = new Sprite(width / 2 - 220, 150, 200, 20, 's');
  cloud.color = '0';

  // Make Foreground
  cc_fg = new Sprite(width / 2, height / 2, "none");
  cc_fg.img = fg3;

}

function bojMove3() {
  background(bg3);
  world.gravity.y = 10;
  if (kb.pressing("left")) {
    boj.img = left;
    boj.vel.x = -5;
  } else if (kb.pressing("right")) {
    boj.img = right;
    boj.vel.x = 5;
  } else if (kb.pressing("space")) {
    if (hit_cc) { // Boj can only jump higher if he has touched Cece
      boj.vel.y = -40;
      boj.vel.y = 40;
    } else {
      boj.vel.y = -30;
      boj.vel.y = 30;
    }
  } else if (kb.pressing("up")) {
    if (boj.collides(platform1)) {
      world.gravity.y = 0;
      boj.vel.y = -5;
    }
  }
}

function to41() {
  if (boj.collides(key3)) {
    key3.pos = { x: -100, y: -100 };
    key = true;
    door3.img = front_door;
  }
  if (boj.collides(door3) && key == true) {
    screen41();
    boj.pos = { x: 50, y: 400 };
    door3.pos = { x: -100, y: -100 };
    cc_fg.pos = { x: -500, y: -500 };
    screen = 41;
  }
}

function screen41() {
  background(bg4);
  world.gravity.y = 10;
  platform1.pos = { x: -100, y: -100 };
  cloud.pos = { x: -100, y: -100 };

  // Make Platform
  platform2 = new Sprite(width / 2, 230, 20, 400, 's');
  platform2.color = '0';

  // Make Foreground
  jm_fg_1 = new Sprite(width / 2, height / 2, "none");
  jm_fg_1.img = fg4;
}

function bojMove41() {
  background(bg4);
  world.gravity.y = 10;
  if (kb.pressing("left")) {
    boj.img = left;
    boj.vel.x = -5;
  } else if (kb.pressing("right")) {
    boj.img = right;
    boj.vel.x = 5;
  } else if (kb.pressing("space")) {
    boj.vel.y = -40;
    boj.vel.y = 40;
  } else if (kb.pressing("up")) {
    if (boj.collides(platform2)) {
      world.gravity.y = 0;
      boj.vel.y = -5;
    }
  }
}

function to42() {
  if (boj.x == 660) {
    boj.pos = { x: 65, y: 400 };
    screen42();
    jm_fg_1.pos = { x: -500, y: -500 };
    screen = 42;
  }
}

function screen42() {
  background(bg5);
  world.gravity.y = 10;
  platform2.pos = { x: -100, y: -100 };

  // Make Door
  door4 = new Sprite(670, 400, "s");
  door4.img = front_door_with_lock;

  // Make Jam
  jam = new Sprite(width / 2 + 200, 190, 's');
  jam.img = jm;

  // Make Key
  key4 = new Sprite(420, 180, 's');
  key4.img = key_img;
  key4.scale = 0.5;
  key = false;

  // Make Platform
  platform3 = new Sprite(width / 2 + 120, 230, 200, 20, 's');
  platform3.color = '0';

  // Make Foreground
  jm_fg_2 = new Sprite(width / 2, height / 2, "none");
  jm_fg_2.img = fg5;
}

function bojMove42() {
  background(bg5);
  world.gravity.y = 10;
  if (kb.pressing("left")) {
    boj.img = left;
    boj.vel.x = -5;
  } else if (kb.pressing("right")) {
    boj.img = right;
    boj.vel.x = 5;
  } else if (kb.pressing("space")) {
    boj.vel.y = -40;
    boj.vel.y = 40;
  } else if (kb.pressing("up")) {
    if (boj.collides(platform3)) {
      world.gravity.y = 0;
      boj.vel.y = -5;
    }
  }
}

function to5() {
  if (boj.collides(key4)) {
    key4.pos = { x: -100, y: -100 };
    key = true;
    door4.img = front_door;
  }
  if (boj.collides(door4) && key == true) {
    screen5();
    jm_fg_2.pos = { x: -500, y: -500 };
    screen = 5;
  }
}

function screen5() {
  background(200);
  world.gravity.y = 0;
  door4.pos = { x: -100, y: -100 };
  platform3.pos = { x: -100, y: -100 };
  boj.pos = { x: -100, y: -100 };
}

function bojNoEscape() {
  if (boj.x < 60) {
    boj.x = 60;
  }
  if (boj.x > 660) {
    boj.x = 660;
  }
}