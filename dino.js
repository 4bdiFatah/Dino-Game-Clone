// GAME //
let canvas;
let ctx;
let canvasWidth = 800;
let canvasHeight = 250;
let score = 0;
let bestscore = 0;
let gameOver = false;
let velocityY  = 0;
let gravity = 0.4;

// dino //
let dinoImg = new Image();
dinoImg.src = "dino.png";
let dinoWidth = 88;
let dinoHeight = 94;
let dinoX = canvasWidth / 9;
let dinoY = canvasHeight - dinoHeight;
let dino =  {
    img: dinoImg,
    x: dinoX,
    y: dinoY,
    width: dinoWidth,
    height: dinoHeight
};

// cactus //
let cactusArray = [];
let cactusHeight = 70;
let cactusX = canvasWidth;
let cactusY = canvasHeight - cactusHeight;
let cactus1Width = 34;
let cactus2Width = 69;
let cactus3Width = 102;
let cactus1Img = new Image();
cactus1Img.src = "cactus1.png";
let cactus2Img = new Image();
cactus2Img.src = "cactus2.png";
let cactus3Img = new Image();
cactus3Img.src = "cactus3.png";


window.onload = () => {
    if (gameOver) return;
    canvas = document.querySelector("canvas");
    ctx = canvas.getContext("2d");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    
    requestAnimationFrame(update);
    addEventListener("keydown", move);
    setInterval(createCactus, 1000);
};


function update() {
    if (gameOver) return;
    requestAnimationFrame(update);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw dino //
    dino.y = Math.max(dino.y + velocityY, 0);
    dino.y = Math.min(dino.y + gravity, dinoY);
    velocityY += gravity;
    ctx.drawImage(dino.img, dino.x, dino.y, dino.width, dino.height);



    // draw cactus //
    for (let i = 0; i < cactusArray.length; i++) {
        const cactus = cactusArray[i];
        cactus.x -= 8;
        ctx.drawImage(cactus.img, cactus.x, cactus.y, cactus.width, cactus.height);

        if (detectCollision(dino, cactus)) {
            endGame();
        };

        if (!cactus.passed && dino.x > cactus.x + cactus.width) {
            cactus.passed = true;
            score += 1;
        };
    };



    ctx.fillStyle = "black";
    ctx.font = "bold 15px Arial";
    ctx.fillText("Score: " + score, 5, 20);
    bestscore = parseFloat(localStorage.getItem("bestscore")) || [0];
    if (score > bestscore) {
        bestscore = score;
        localStorage.setItem("bestscore", bestscore);
    }
    ctx.fillStyle = "green";
    ctx.font = "bold 15px Arial";
    ctx.fillText("HighScore: " + bestscore, 680, 20);

};

function move(e) {
    if (e.code == "Space" && dino.y === dinoY) {
        velocityY = -11;
    };
};

function createCactus() {
    let cactus = {
        img: undefined,
        x: cactusX,
        y: cactusY,
        width: undefined,
        height: cactusHeight,
        passed: false
    }

    let randomCactus = Math.random();

    if (randomCactus > .90) {
        cactus.img = cactus3Img;
        cactus.width = cactus3Width;
        cactusArray.push(cactus);
    } else if (randomCactus > .70) {
        cactus.img = cactus2Img;
        cactus.width = cactus2Width;
        cactusArray.push(cactus);
    } else if (randomCactus > .50) {
        cactus.img = cactus1Img;
        cactus.width = cactus1Width;
        cactusArray.push(cactus);
    };
};

function detectCollision(a, b) {
    return          a.x < b.x + b.width &&
                    a.x + a.width > b.x &&
                    a.y < b.y + b.height &&
                    a.y + a.height > b.y
};

function endGame() {
    gameOver = true;
    alert("GAME_OVER");
    location.reload();
};