# Project 09 · Odin Tic Tac Toe

A two-player browser game built for The Odin Project’s JavaScript course. It uses plain HTML, CSS, and JavaScript to practice organizing game rules and page updates separately. [Odin project assignment](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe)

**GitHub Pages** · [Play Tic Tac Toe](https://gregwrightbjj.github.io/odin-tic-tac-toe/)

## Visual walkthrough

| Before clicking | After clicking the center |
| --- | --- |
| ![Empty board with Player X to move](docs/screenshots/tic-tac-toe-before-browser.png) | ![After clicking the center, the board shows X and Player O is next](docs/screenshots/tic-tac-toe-after-browser.png) |

**How to read it.** Compare the center square and the status above the board. The click updates both.

Click the center of a fresh board and watch the mark and turn label change together. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-tic-tac-toe.md)

## How to play

1. Enter player names if you want to use your own. Empty fields use **Player X** and **Player O**.
2. Choose **Start / Restart** to apply the names and clear the board. X goes first.
3. Take turns selecting an empty square. Three matching marks in a row, column, or diagonal win. A full board with no winning line is a draw.
4. Choose **Start / Restart** to play another round.

The status above the board shows whose turn it is or the final result. Choosing an occupied square keeps the current turn, and the board stops accepting moves when the round ends.

## How the code works

- **Gameboard** keeps the nine squares in a private array. Display code gets a copy to read, while the board itself decides whether a square can be marked.
- **Player factory** creates a separate object for each player with a name and an X or O marker.
- **Game controller** tracks whose turn it is, checks all eight winning lines, and resets the round. It checks for a win before a draw so a win on the ninth move still counts.
- **Display** connects the nine buttons and the player form to the game rules. It updates the same buttons throughout the round, so keyboard focus stays on the selected square when a move is accepted.
- **CSS Grid** arranges the squares into three equal columns. Flexbox lets the name fields and restart button wrap on smaller screens.

Play the finished game with the buttons on the page or use **Tab** to move between squares and **Space** or **Enter** to select one. The Console was used to test the rules during development.

## Project files

| File | What it does |
| --- | --- |
| `index.html` | Holds the name fields, turn message, and nine buttons. Each square has a number so JavaScript knows which spot you chose. |
| `script.js` | Stores the board and the current player, checks wins and draws, and updates the page. |
| `style.css` | Arranges the buttons in a three-by-three grid and makes the focused button easy to see. |

**Try the connection.** On an empty board, click the center. It represents position `4` in the board’s list. JavaScript saves an X there, updates the center button, then tells you it’s O’s turn.

## Run it locally

Open `index.html` in a browser. From the repository folder in WSL, you can use:

```bash
# Open index.html in Windows. Expect nine empty squares, name fields,
# and the Start / Restart button.
explorer.exe "$(wslpath -w "$PWD/index.html")"
```

## Quick game checks

To repeat a known win, count the cells starting at zero, left to right. Restart, then play **0 → 3 → 1 → 4 → 2**. X should win along the top row. Restart before trying another sequence. The game checks the three positions on each possible winning line against the current player’s marker.

```text
Before                After
0 │ 1 │ 2             X │ X │ X
──┼───┼──             ──┼───┼──
3 │ 4 │ 5             O │ O │
──┼───┼──             ──┼───┼──
6 │ 7 │ 8               │   │
```


| Try | Expected result |
| --- | --- |
| Select the same square twice. | The original mark stays in place, and the second attempt leaves the turn as it was. |
| Complete three in a row. | The status names the winner, and the board stays as it is after further clicks. |
| Click **0 → 1 → 2 → 4 → 3 → 5 → 7 → 6 → 8**. | The status announces a draw. |
| Click **0 → 1 → 4 → 2 → 5 → 3 → 6 → 7 → 8**. | X wins along the main diagonal on the ninth move. |
| Enter two names and restart. | All nine squares clear, and the status shows the X player’s new name. |

**What you just did.** You checked that the browser and the game rules stay in sync. Clicking an empty square on a fresh board draws X and passes the turn to O. **Start / Restart** clears those marks so X can start the next game.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| Clicking the center on a new game leaves it blank. | The browser may not be sending the correct square to the game rules. | Check for a Console error and confirm the center cell sends index `4`. |
| A click after a win does nothing. | The completed game blocks more moves. | Check that the winner is still shown, then choose **Start / Restart**. The board clears and X starts again. |

**How to read it.** Start with an empty board. Watch both the square you click and the turn message, because a legal move changes both.
