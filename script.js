// Tre i Rad - JavaScript
// Steg 1: Grundläggande variabler och element

// Spelvariabler
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

// Hämta HTML-element
const cells = document.querySelectorAll('.cell');
const currentPlayerDisplay = document.getElementById('current-player');
const gameStatusDisplay = document.getElementById('game-status');
const resetBtn = document.getElementById('reset-btn');
const resetScoreBtn = document.getElementById('reset-score-btn');
const scoreXDisplay = document.getElementById('score-x');
const scoreODisplay = document.getElementById('score-o');

// Vinnarkombinationer (index för 3x3 grid)
const winningCombinations = [
  [0, 1, 2], // Första raden
  [3, 4, 5], // Andra raden
  [6, 7, 8], // Tredje raden
  [0, 3, 6], // Första kolumnen
  [1, 4, 7], // Andra kolumnen
  [2, 5, 8], // Tredje kolumnen
  [0, 4, 8], // Diagonal från vänster till höger
  [2, 4, 6]  // Diagonal från höger till vänster
];

// Steg 2: Event listeners och grundläggande spellogik

// Lägg till klick-event för alla celler
cells.forEach((cell, index) => {
  cell.addEventListener('click', () => handleCellClick(index));
});

// Lägg till klick-events för knappar
resetBtn.addEventListener('click', resetGame);
resetScoreBtn.addEventListener('click', resetScore);

// Funktion för att hantera klick på en cell
function handleCellClick(index) {
  // Kontrollera om cellen är tom och spelet är aktivt
  if (gameBoard[index] !== '' || !gameActive) {
    return; // Avbryt om cellen är upptagen eller spelet är över
  }

  // Placera spelarens symbol
  gameBoard[index] = currentPlayer;
  updateCellDisplay(index);

  // Kontrollera om någon har vunnit
  if (checkWin()) {
    handleWin();
    return;
  }

  // Kontrollera om det är oavgjort
  if (checkDraw()) {
    handleDraw();
    return;
  }

  // Byt spelare
  switchPlayer();
}

// Funktion för att uppdatera cellens display
function updateCellDisplay(index) {
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.classList.add('disabled');
}

// Funktion för att byta spelare
function switchPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  currentPlayerDisplay.textContent = currentPlayer;
}

// Steg 3: Vinnarkontroll och spelhantering

// Funktion för att kontrollera om någon har vunnit
function checkWin() {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;

    if (gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]) {

      // Markera vinnande celler
      cells[a].classList.add('winning-line');
      cells[b].classList.add('winning-line');
      cells[c].classList.add('winning-line');

      return true;
    }
  }
  return false;
}

// Funktion för att kontrollera om det är oavgjort
function checkDraw() {
  return gameBoard.every(cell => cell !== '');
}

// Funktion för att hantera vinst
function handleWin() {
  gameActive = false;
  gameStatusDisplay.textContent = `🎉 Spelare ${currentPlayer} vann! 🎉`;
  gameStatusDisplay.classList.add('winner');

  // Uppdatera poäng
  if (currentPlayer === 'X') {
    scoreX++;
    scoreXDisplay.textContent = scoreX;
  } else {
    scoreO++;
    scoreODisplay.textContent = scoreO;
  }

  // Inaktivera alla celler
  cells.forEach(cell => cell.classList.add('disabled'));
}

// Funktion för att hantera oavgjort
function handleDraw() {
  gameActive = false;
  gameStatusDisplay.textContent = '🤝 Oavgjort! 🤝';
  gameStatusDisplay.classList.add('draw');

  // Inaktivera alla celler
  cells.forEach(cell => cell.classList.add('disabled'));
}

// Funktion för att starta nytt spel
function resetGame() {
  currentPlayer = 'X';
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;

  // Uppdatera display
  currentPlayerDisplay.textContent = currentPlayer;
  gameStatusDisplay.textContent = '';
  gameStatusDisplay.classList.remove('winner', 'draw');

  // Rensa alla celler
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'disabled', 'winning-line');
  });
}

// Funktion för att nollställa poäng
function resetScore() {
  scoreX = 0;
  scoreO = 0;
  scoreXDisplay.textContent = scoreX;
  scoreODisplay.textContent = scoreO;
  resetGame(); // Starta också nytt spel
}

console.log('Steg 3 klart! Vinnarkontroll och spelhantering tillagd.');