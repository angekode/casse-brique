import * as sound from './sound.js';

// Variables
// ----------------------------------------------------------------------------------------------

const canvasElement = document.getElementsByTagName("canvas")[0];
const ctx = canvasElement.getContext("2d");
const messageOverlayElement = document.getElementById("message");

const ballRadius = 10;
let ballPositionX = 0;
let ballPositionY = 0;

let ballStepX = 0;
let ballStepY = 0;

const paddleWidth = 100;
const paddleHeight = 20;
let paddleLeftPositionX = 0;
const paddleStepX = 7;

let isLeftArrowKeyDown = false;
let isRightArrowKeyDown = false;

const bricksLayout = {
    rowCount: 3,
    columnCount: 5,
    brickWidth: 75,
    brickHeight: 20,
    padding: 10,
    offsetTop: 30,
    offsetLeft: 30,
    bricks: [],
};

let score = 0;
let interval = null;

const scoreElement = document.getElementById("score__value");


// Main
// ----------------------------------------------------------------------------------------------

messageOverlayElement.textContent = "Clique pour démarrer";
messageOverlayElement.addEventListener("click", handleOverlayClicked);
window.addEventListener("keydown",handleKeyDown);
window.addEventListener("keyup",handleKeyUp);


// Fonctions
// ----------------------------------------------------------------------------------------------

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballPositionX, ballPositionY, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();
}


function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleLeftPositionX, canvasElement.height - paddleHeight, paddleWidth, paddleHeight);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.closePath();
}

function drawBackground() {
    ctx.beginPath();
    ctx.rect(0, 0, canvasElement.width, canvasElement.height);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
}


function draw() {
    // Effacement de l'image précédente
    ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    drawBackground();
    
    // Collision de la balle aux bords gauche et droite
    if ((ballPositionX-ballRadius) + ballStepX < 0 || (ballPositionX+ballRadius) + ballStepX > canvasElement.width) {
        ballStepX = - ballStepX;
    }

    // Collision de la balle au bord supérieur
    if ((ballPositionY-ballRadius) + ballStepY < 0) {
        ballStepY = - ballStepY;

    // Collision de la balle au bord inférieur
    } else if ((ballPositionY+ballRadius) + ballStepY > canvasElement.height) {
        // Collision avec la raquette
        if (ballPositionX > paddleLeftPositionX && ballPositionX < paddleLeftPositionX + paddleWidth) {
            ballStepY = - ballStepY;
            sound.play(523, 150, 0.01);
        // En dehors de la raquête c'est perdu
        } else {
            sound.playSequence([440, 392, 350, 330], 200, 0.01);
            messageOverlayElement.textContent = "Game Over !";
            clearInterval(interval); // Pour chrome
        }
    } else if (isInCollisionWithBrick()) {
        ballStepY = - ballStepY;
        score++;
        scoreElement.textContent = parseInt(score);
        sound.play(220, 250, 0.01);

        if (score === bricksLayout.columnCount * bricksLayout.rowCount) {
            sound.playSequence([330, 350, 392, 440], 200, 0.01);
            messageOverlayElement.textContent = "Victoire !";
            clearInterval(interval); // Pour chrome
        }
    }

    // Mouvement de la balle
    ballPositionX += ballStepX;
    ballPositionY += ballStepY;

    // Mouvement de la raquette
    if (isLeftArrowKeyDown && 
        paddleLeftPositionX - paddleStepX > 0) // Absence de collision avec le mur gauche
    {
        paddleLeftPositionX -= paddleStepX;

    } else if (isRightArrowKeyDown &&
        paddleLeftPositionX+paddleWidth < canvasElement.width) // Absence de collision avec le mur droite
    {
        paddleLeftPositionX += paddleStepX;
    }

    // Dessin de la balle, de la raquette et des briques
    drawBall();
    drawPaddle();
    drawBricks();
}


// Gestionnaires d'évènements
// ----------------------------------------------------------------------------------------------

function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
        isRightArrowKeyDown = true;
    } else if (event.key === "ArrowLeft") {
        isLeftArrowKeyDown = true;
    }
}


function handleKeyUp(event) {
    if (event.key === "ArrowRight") {
        isRightArrowKeyDown = false;
    } else if (event.key === "ArrowLeft") {
        isLeftArrowKeyDown = false;
    }
}


function buildBricks() {
    for (let columnIndex = 0; columnIndex < bricksLayout.columnCount; columnIndex++) {
        bricksLayout.bricks[columnIndex] = [];
        for (let rowIndex = 0; rowIndex < bricksLayout.rowCount; rowIndex++) {
            bricksLayout.bricks[columnIndex][rowIndex] = {
                x: columnIndex * (bricksLayout.brickWidth + bricksLayout.offsetLeft), 
                y: rowIndex * (bricksLayout.brickHeight + bricksLayout.offsetTop),
                display: true,
            };
        }
    }
}


function drawBricks() {
    for (const column of bricksLayout.bricks) {
        for (const brick of column) {
            if (brick.display) {
                ctx.beginPath();
                ctx.rect(brick.x, brick.y, bricksLayout.brickWidth, bricksLayout.brickHeight);
                ctx.fillStyle = "green";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}


function isInCollisionWithBrick() {
    for (let columnIndex = 0; columnIndex < bricksLayout.columnCount; columnIndex++) {
        for (let rowIndex = 0; rowIndex < bricksLayout.rowCount; rowIndex++) {
            const brick = bricksLayout.bricks[columnIndex][rowIndex];
            if (brick.display &&
                ballPositionX > brick.x && 
                ballPositionX < brick.x + bricksLayout.brickWidth &&
                ballPositionY > brick.y &&
                ballPositionY < brick.y + bricksLayout.brickHeight
            ) {
                brick.display = false;
                return true;
            }
        }
    }
    return false;
}


function handleOverlayClicked() {
    messageOverlayElement.textContent = "";
    initGame();
    startGame();
}


function startGame() {
    interval = setInterval(draw, 10);
}


function initGame() {
    buildBricks();
    ballPositionX = canvasElement.width/2;
    ballPositionY = canvasElement.height - ballRadius;
    paddleLeftPositionX = canvasElement.width/2 - paddleWidth/2;
    ballStepX = 2;
    ballStepY = -2;
    isLeftArrowKeyDown = false;
    isRightArrowKeyDown = false;
    score = 0;

    scoreElement.textContent = "0";
    messageOverlayElement.textContent = "";
}