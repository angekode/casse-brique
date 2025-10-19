const canvasElement = document.getElementsByTagName("canvas")[0];
const ctx = canvasElement.getContext("2d");

const ballRadius = 10;
let ballPositionX = canvasElement.width / 2;
let ballPositionY = canvasElement.height - ballRadius;

let ballStepX = 2;
let ballStepY = -2;

setInterval(draw, 10);

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballPositionX, ballPositionY, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();
}

function draw() {
    // Effacement de l'image précédente
    ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Collision de la balle aux bords
    if ((ballPositionX-ballRadius) + ballStepX < 0 || (ballPositionX+ballRadius) + ballStepX > canvasElement.width) {
        ballStepX = - ballStepX;
    }
    if ((ballPositionY-ballRadius) + ballStepY < 0 || (ballPositionY+ballRadius) + ballStepY > canvasElement.height) {
        ballStepY = - ballStepY;
    }

    // Mouvement de la balle
    ballPositionX += ballStepX;
    ballPositionY += ballStepY;

    // Dessin de la balle
    drawBall();
}