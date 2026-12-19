
const puzzle = document.getElementById("puzzle");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval;
let draggedTile = null;

function createPuzzle() {
    puzzle.innerHTML = "";
    tiles = Array.from({ length: 9 }, (_, i) => i);

    tiles.forEach((number) => {
        const tile = document.createElement("div");

        tile.className = "tile";
        tile.dataset.number = number;

        const row = Math.floor(number / 3);
        const col = number % 3;

        tile.style.backgroundPosition =
            `${col * 50}% ${row * 50}%`;

        tile.draggable = true;

        tile.addEventListener("dragstart", () => {
            draggedTile = tile;
        });

        tile.addEventListener("dragover", (e) => {
            e.preventDefault();
        });

        tile.addEventListener("drop", () => {
            if (!draggedTile || draggedTile === tile) return;

            const first = tiles.indexOf(
                Number(draggedTile.dataset.number)
            );

            const second = tiles.indexOf(
                Number(tile.dataset.number)
            );

            [tiles[first], tiles[second]] =
                [tiles[second], tiles[first]];

            moves++;
            movesDisplay.textContent = moves;

            renderPuzzle();
            checkWin();
        });

        puzzle.appendChild(tile);
    });
}

function renderPuzzle() {
    puzzle.innerHTML = "";

    tiles.forEach((number) => {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.dataset.number = number;

        const row = Math.floor(number / 3);
        const col = number % 3;

        tile.style.backgroundPosition =
            `${col * 50}% ${row * 50}%`;

        tile.draggable = true;

        tile.addEventListener("dragstart", () => {
            draggedTile = tile;
        });

        tile.addEventListener("dragover", e => e.preventDefault());

        tile.addEventListener("drop", () => {
            if (!draggedTile || draggedTile === tile) return;

            const a = tiles.indexOf(
                Number(draggedTile.dataset.number)
            );
            const b = tiles.indexOf(
                Number(tile.dataset.number)
            );

            [tiles[a], tiles[b]] = [tiles[b], tiles[a]];

            moves++;
            movesDisplay.textContent = moves;

            renderPuzzle();
            checkWin();
        });

        puzzle.appendChild(tile);
    });
}

function shufflePuzzle() {
    do {
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
    } while (tiles.every((n, i) => n === i));

    moves = 0;
    seconds = 0;
    movesDisplay.textContent = moves;
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    startTimer();
    renderPuzzle();
}

function checkWin() {
    if (tiles.every((n, i) => n === i)) {
        clearInterval(timerInterval);
        message.textContent = "🎉 Congratulations! Puzzle Completed!";
    }
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        seconds++;

        const min = String(
            Math.floor(seconds / 60)
        ).padStart(2, "0");

        const sec = String(
            seconds % 60
        ).padStart(2, "0");

        timerDisplay.textContent = `${min}:${sec}`;
    }, 1000);
}

function restartGame() {
    createPuzzle();
    shufflePuzzle();
}

createPuzzle();
shufflePuzzle();
