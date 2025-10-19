const canvasElement = document.getElementsByTagName("canvas")[0];
const ctx = canvasElement.getContext("2d");

const ballRadius = 10;
let ballPositionX = canvasElement.width / 2;
let ballPositionY = canvasElement.height - ballRadius;

drawBall();

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballPositionX, ballPositionY, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();
}