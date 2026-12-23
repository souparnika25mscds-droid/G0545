const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const GAME_WIDTH = canvas.width;
const GAME_HEIGHT = canvas.height;

function update(deltaTime) {
  // Game state updates will go here
}

function render() {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // Background
  ctx.fillStyle = '#0b1020';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // Placeholder title text
  ctx.fillStyle = '#f9fafb';
  ctx.font = 'bold 28px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HTML5 Canvas Game Ready', GAME_WIDTH / 2, GAME_HEIGHT / 2);
}

let lastTime = 0;

function gameLoop(timestamp) {
  const deltaTime = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
