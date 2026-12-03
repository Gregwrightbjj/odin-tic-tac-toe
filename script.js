// Each number is an index in the board array.
//  0 | 1 | 2
// ---+---+---
//  3 | 4 | 5
// ---+---+---
//  6 | 7 | 8
//
// For example, Game.play(4) plays the center square.

const Game = (() => {
    // This function runs once and creates one board.
    const gameboard = (() => {
        // Nine empty strings represent nine unplayed squares.
        const cells = Array(9).fill("");

        function mark(index, marker) {
            // Reject invalid indexes before reading or changing the board.
            if (!Number.isInteger(index) || index < 0 || index >= cells.length) {
                return false;
            }

            // An occupied square already contains "X" or "O".
            if (cells[index] !== "") {
                return false;
            }

            cells[index] = marker;
            return true;
        }

        return {
            mark,
            // Return a copy so the display can read the board safely.
            snapshot: () => [...cells],
            clear: () => cells.fill(""),
        };
    })();

    const winningLines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Three rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Three columns
        [0, 4, 8], [2, 4, 6],            // Two diagonals
    ];

    // Calling this factory twice creates two separate player objects.
    const createPlayer = (name, marker) => ({ name, marker });

    let players;
    let turn;
    let result;

    function start(xName = "", oName = "") {
        // Use a default when a name is empty or contains only spaces.
        players = [
            createPlayer(xName.trim() || "Player X", "X"),
            createPlayer(oName.trim() || "Player O", "O"),
        ];

        turn = 0; // Player X is at index 0 and goes first.
        result = "";
        gameboard.clear();
    }

    function play(index) {
        const player = players[turn];

        // Stop when the game is over or the board rejects the move.
        // Returning here keeps the current player from losing their turn.
        if (result || !gameboard.mark(index, player.marker)) {
            return false;
        }

        const cells = gameboard.snapshot();

        // some() asks whether any winning line qualifies.
        // every() checks that all three squares on that line match.
        const won = winningLines.some(line =>
            line.every(place => cells[place] === player.marker)
        );

        if (won) {
            result = `${player.name} wins!`;
        } else if (cells.every(cell => cell !== "")) {
            // Check for a draw after checking for a win. Move nine can still win.
            result = "It's a draw!";
        } else {
            // Switch from index 0 to 1, or from index 1 back to 0.
            turn = 1 - turn;
        }

        return true;
    }

    function getStatus() {
        const player = players[turn];
        return result || `${player.name} (${player.marker}) to move.`;
    }

    // Set up an empty board as soon as the script loads.
    start();

    // These are the four methods other code can call.
    return { start, play, getStatus, getBoard: gameboard.snapshot };
})();

// Run the display setup once and keep its variables inside this function.
(() => {
    const board = document.querySelector("#board");
    const status = document.querySelector("#status");
    const form = document.querySelector("#players");
    const xInput = document.querySelector("#player-x");
    const oInput = document.querySelector("#player-o");

    // Create one button for each board index, from 0 through 8.
    const squares = Array.from({ length: 9 }, (_, index) => {
        const square = document.createElement("button");
        square.type = "button";
        square.className = "square";

        square.addEventListener("click", () => {
            // The top-left button calls Game.play(0), just like you did in Chrome.
            // If Game accepts the move, update the display.
            if (Game.play(index)) {
                render();
            }
        });

        board.append(square);
        return square;
    });

    function render() {
        // Read the current board. The Game object still owns the marks.
        const cells = Game.getBoard();

        squares.forEach((square, index) => {
            const marker = cells[index];
            square.textContent = marker;
            square.dataset.marker = marker;
            square.setAttribute("aria-label", `Square ${index + 1}: ${marker || "empty"}`);
        });

        // Show the same turn or result you used to get from the Console.
        status.textContent = Game.getStatus();
    }

    form.addEventListener("submit", (event) => {
        // Keep the page open, read both names, and start a fresh game.
        event.preventDefault();
        Game.start(xInput.value, oInput.value);
        render();
        squares[0].focus();
    });

    // Draw the empty board and first turn when the page opens.
    render();
})();