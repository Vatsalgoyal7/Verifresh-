// Game state variables
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let gameMode = 'pvp'; // 'pvp' or 'ai'
let scores = { X: 0, O: 0, draw: 0 };

// Winning combinations
const winPatterns = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal
    [2, 4, 6]  // Anti-diagonal
];

// DOM elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const newGameBtn = document.getElementById('newGameBtn');
const pvpModeBtn = document.getElementById('pvpMode');
const aiModeBtn = document.getElementById('aiMode');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');

// Initialize game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    updateStatus();
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (board[index] !== '' || !gameActive) {
        return;
    }

    makeMove(index, currentPlayer);

    if (gameActive && gameMode === 'ai' && currentPlayer === 'O') {
        setTimeout(makeAIMove, 500);
    }
}

// Make a move
function makeMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add('taken', player.toLowerCase());

    if (checkWin(player)) {
        gameActive = false;
        highlightWinningCells(player);
        updateStatus(`${player} wins!`);
        scores[player]++;
        updateScores();
        return;
    }

    if (checkDraw()) {
        gameActive = false;
        updateStatus("It's a draw!");
        scores.draw++;
        updateScores();
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

// Check for win
function checkWin(player) {
    return winPatterns.some(pattern => {
        return pattern.every(index => board[index] === player);
    });
}

// Highlight winning cells
function highlightWinningCells(player) {
    winPatterns.forEach(pattern => {
        if (pattern.every(index => board[index] === player)) {
            pattern.forEach(index => {
                cells[index].classList.add('winning');
            });
        }
    });
}

// Check for draw
function checkDraw() {
    return board.every(cell => cell !== '');
}

// Update status display
function updateStatus(message) {
    if (message) {
        statusDisplay.textContent = message;
    } else {
        statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
    }
}

// Update scores
function updateScores() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}

// Reset game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winning');
    });

    updateStatus();
}

// New game (reset scores)
function newGame() {
    scores = { X: 0, O: 0, draw: 0 };
    updateScores();
    resetGame();
}

// Switch game mode
function switchMode(mode) {
    gameMode = mode;
    
    if (mode === 'pvp') {
        pvpModeBtn.classList.add('active');
        aiModeBtn.classList.remove('active');
    } else {
        aiModeBtn.classList.add('active');
        pvpModeBtn.classList.remove('active');
    }
    
    newGame();
}

// AI Move using minimax algorithm
function makeAIMove() {
    if (!gameActive) return;

    // If it's the first move, make a random move to add variety
    const availableSpots = [];
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            availableSpots.push(i);
        }
    }

    if (availableSpots.length === 0) return;

    // On first move or when board is mostly empty, make a random move
    if (availableSpots.length >= 7) {
        const randomMove = availableSpots[Math.floor(Math.random() * availableSpots.length)];
        makeMove(randomMove, 'O');
        return;
    }

    // Use minimax for strategic moves
    try {
        const bestMove = minimax(board, 'O').index;
        if (bestMove !== undefined && board[bestMove] === '') {
            makeMove(bestMove, 'O');
        } else {
            // Fallback to random move if minimax fails
            const randomMove = availableSpots[Math.floor(Math.random() * availableSpots.length)];
            makeMove(randomMove, 'O');
        }
    } catch (error) {
        // Fallback to random move if there's an error
        const randomMove = availableSpots[Math.floor(Math.random() * availableSpots.length)];
        makeMove(randomMove, 'O');
    }
}

// Minimax algorithm for AI
function minimax(newBoard, player) {
    const availableSpots = [];
    
    // Get indices of available spots
    for (let i = 0; i < newBoard.length; i++) {
        if (newBoard[i] === '') {
            availableSpots.push(i);
        }
    }

    // Terminal states
    if (checkWinForBoard(newBoard, 'X')) {
        return { score: -10 };
    }
    if (checkWinForBoard(newBoard, 'O')) {
        return { score: 10 };
    }
    if (availableSpots.length === 0) {
        return { score: 0 };
    }

    const moves = [];

    for (let i = 0; i < availableSpots.length; i++) {
        const move = {};
        move.index = availableSpots[i];

        newBoard[availableSpots[i]] = player;

        if (player === 'O') {
            const result = minimax(newBoard, 'X');
            move.score = result.score;
        } else {
            const result = minimax(newBoard, 'O');
            move.score = result.score;
        }

        newBoard[availableSpots[i]] = '';
        moves.push(move);
    }

    let bestMove;
    if (player === 'O') {
        let bestScore = -Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score > bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score < bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    }

    return moves[bestMove];
}

// Check win for a specific board state
function checkWinForBoard(boardState, player) {
    return winPatterns.some(pattern => {
        return pattern.every(index => boardState[index] === player);
    });
}

// Event listeners
resetBtn.addEventListener('click', resetGame);
newGameBtn.addEventListener('click', newGame);
pvpModeBtn.addEventListener('click', () => switchMode('pvp'));
aiModeBtn.addEventListener('click', () => switchMode('ai'));

// Initialize the game
initGame();
