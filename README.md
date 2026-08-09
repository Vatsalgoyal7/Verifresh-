# Tic-Tac-Toe Game

A modern, fully-functional tic-tac-toe game with both Player vs Player and Player vs AI modes. Built with HTML, CSS, and vanilla JavaScript.

## Features

- **Two Game Modes**: 
  - Player vs Player - Play against a friend
  - Player vs AI - Challenge an intelligent AI opponent
- **Smart AI**: Uses minimax algorithm for unbeatable gameplay
- **Score Tracking**: Keeps track of wins for X, O, and draws
- **Win Detection**: Automatically detects wins and highlights winning cells
- **Modern UI**: Clean, professional interface with gradient styling
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Visual Feedback**: Animated winning cells and clear status updates
- **Game Controls**: Reset current game or start a completely new game

## Files

- `index.html` - HTML structure with game board and controls
- `styles.css` - CSS styling with modern gradient design and responsive layout
- `script.js` - JavaScript for game logic, AI implementation, and state management

## Setup

1. Clone the repository:
```bash
git clone https://github.com/Vatsalgoyal7/Tic-Tac-Toe.git
cd Tic-Tac-Toe
```

2. Open `index.html` in your web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server -p 8000

# Or simply open index.html directly in your browser
```

3. Navigate to `http://localhost:8000` (if using a server)

## How to Play

### Player vs Player Mode
1. Click "Player vs Player" button
2. Player X goes first - click any cell to place X
3. Player O goes next - click any empty cell to place O
4. Alternate turns until someone wins or it's a draw

### Player vs AI Mode
1. Click "Player vs AI" button
2. You play as X - click any cell to place X
3. The AI (O) will automatically respond with a strategic move
4. Try to beat the AI! (Warning: It's quite smart!)

### Game Controls
- **Reset Game**: Clears the board but keeps the scores
- **New Game**: Resets both the board and scores

### Winning
- Get three of your markers in a row (horizontal, vertical, or diagonal)
- Winning cells will be highlighted with a golden animation
- The game announces the winner and updates the score

## AI Algorithm

The AI uses the **minimax algorithm**, which:
- Analyzes all possible moves and their outcomes
- Chooses the optimal move to win or draw
- Is unbeatable in theory (best you can do is draw)
- Adds some randomness on early moves for variety

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, transitions, animations)
- Vanilla JavaScript (ES6+)
- Minimax algorithm for AI

## Customization

You can easily customize the game by modifying:

- **Colors**: Change gradient colors and player colors in `styles.css`
- **AI Difficulty**: Modify the minimax algorithm or add randomness in `script.js`
- **Board Size**: Currently 3x3, but the structure supports expansion
- **Win Conditions**: Add new winning patterns in the `winPatterns` array

## Browser Support

Works in all modern browsers that support:
- CSS Grid and Flexbox
- CSS Transitions and Animations
- ES6 JavaScript features

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Game Logic

The game implements:
- Click handling for user interactions
- State tracking for board positions
- Turn management between players
- Win condition checking for all 8 winning patterns
- Draw detection when board is full
- Score tracking across multiple games
- Mode switching between PvP and AI

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.
