const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");

let currentPlayer = "X";
let gameActive = false;
let board = ["", "", "", "", "", "", "", "", ""];
let playerXName = "X";
let playerOName = "O";

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // صفوف
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // أعمدة
  [0, 4, 8], [2, 4, 6]             // أقطار
];

// بدء اللعبة بعد إدخال الأسماء
startBtn.addEventListener("click", () => {
  const xInput = document.getElementById("playerX").value.trim();
  const oInput = document.getElementById("playerO").value.trim();

  if (xInput !== "") playerXName = xInput;
  if (oInput !== "") playerOName = oInput;

  gameActive = true;
  document.querySelector(".players").classList.add("hidden");
  gameArea.classList.remove("hidden");
  statusText.textContent = `الدور: ${playerXName} (X)`;
});

cells.forEach(cell => cell.addEventListener("click", cellClicked));
resetBtn.addEventListener("click", resetGame);

function cellClicked() {
  const index = this.getAttribute("data-index");
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  this.textContent = currentPlayer;

  checkWinner();
}

function checkWinner() {
  let roundWon = false;
  for (let i = 0; i < winPatterns.length; i++) {
    const [a, b, c] = winPatterns[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    const winnerName = currentPlayer === "X" ? playerXName : playerOName;
    statusText.textContent = `🎉 ${winnerName} (${currentPlayer}) فاز!`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "🤝 تعادل!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  const nextPlayerName = currentPlayer === "X" ? playerXName : playerOName;
  statusText.textContent = `الدور: ${nextPlayerName} (${currentPlayer})`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `الدور: ${playerXName} (${currentPlayer})`;
  cells.forEach(cell => cell.textContent = "");
}