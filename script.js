// Variables
// ----------------------------------------------------------------------------------------------

const canvasElement = document.getElementsByTagName("canvas")[0];
const ctx = canvasElement.getContext("2d");

const ballRadius = 10;
let ballPositionX = canvasElement.width / 2;
let ballPositionY = canvasElement.height - ballRadius;

let ballStepX = 2;
let ballStepY = -2;

const paddleWidth = 100;
const paddleHeight = 20;
let paddleLeftPositionX = canvasElement.width/2 - paddleWidth/2;
const paddleStepX = 7;

let isLeftArrowKeyDown = false;
let isRightArrowKeyDown = false;


// Main
// ----------------------------------------------------------------------------------------------

const interval = setInterval(draw, 10);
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


function draw() {
    // Effacement de l'image précédente
    ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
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
        // En dehors de la raquête c'est perdu
        } else {
            alert("Game Over !");
            document.location.reload();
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

    // Dessin de la balle et de la raquette
    drawBall();
    drawPaddle();
}


// Gestionnaires d'évènements
// ----------------------------------------------------------------------------------------------

function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
        console.log("keydown")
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