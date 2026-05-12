    
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
const canvasSize = 400;

let snake = [
  { x: 200, y: 200 }
];

let direction = "RIGHT";

let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {

  if (event.key === "ArrowUp" && direction !== "DOWN") {
    direction = "UP";
  }

  else if (event.key === "ArrowDown" && direction !== "UP") {
    direction = "DOWN";
  }

  else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
    direction = "LEFT";
  }

  else if (event.key === "ArrowRight" && direction !== "LEFT") {
    direction = "RIGHT";
  }
}

function drawGame() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw Snake
  for (let i = 0; i < snake.length; i++) {

    ctx.fillStyle = i === 0 ? "#22c55e" : "#86efac";

    ctx.fillRect(
      snake[i].x,
      snake[i].y,
      box,
      box
    );
  }

  // Draw Food
  ctx.fillStyle = "red";

  ctx.fillRect(food.x, food.y, box, box);

  // Snake Head Position
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  // Move Direction
  if (direction === "UP") snakeY -= box;
  if (direction === "DOWN") snakeY += box;
  if (direction === "LEFT") snakeX -= box;
  if (direction === "RIGHT") snakeX += box;

  // Eat Food
  if (snakeX === food.x && snakeY === food.y) {

    score++;
    scoreEl.innerText = score;

    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };

  } else {

    snake.pop();
  }

  const newHead = {
    x: snakeX,
    y: snakeY
  };

  // Game Over Conditions
  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvasSize ||
    snakeY >= canvasSize ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("Game Over!");
  }

  snake.unshift(newHead);
}

function collision(head, array) {

  for (let i = 0; i < array.length; i++) {

    if (
      head.x === array[i].x &&
      head.y === array[i].y
    ) {
      return true;
    }
  }

  return false;
}

const game = setInterval(drawGame, 120);

restartBtn.addEventListener("click", () => {
  location.reload();
});