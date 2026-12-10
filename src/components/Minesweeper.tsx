import { useState } from "react";

interface Cell {
  isMine: boolean;
  adjacentMines: number;
}

const ROWS = 8;
const COLUMNS = 8;
const MINE_COUNT = 10;

function createBoard() {
  const cells: Cell[] = Array.from({ length: ROWS * COLUMNS }, () => ({
    isMine: false,
    adjacentMines: 0,
  }));
  const mineIndexes = Array.from({ length: cells.length }, (_, index) => index);

  for (let index = mineIndexes.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [mineIndexes[index], mineIndexes[randomIndex]] = [
      mineIndexes[randomIndex],
      mineIndexes[index],
    ];
  }

  mineIndexes.slice(0, MINE_COUNT).forEach((index) => {
    cells[index].isMine = true;
  });

  cells.forEach((cell, index) => {
    if (cell.isMine) return;

    const row = Math.floor(index / COLUMNS);
    const column = index % COLUMNS;
    let adjacentMines = 0;

    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
        if (rowOffset === 0 && columnOffset === 0) continue;

        const neighborRow = row + rowOffset;
        const neighborColumn = column + columnOffset;
        if (
          neighborRow >= 0 &&
          neighborRow < ROWS &&
          neighborColumn >= 0 &&
          neighborColumn < COLUMNS
        ) {
          const neighbor = cells[neighborRow * COLUMNS + neighborColumn];
          if (neighbor.isMine) adjacentMines += 1;
        }
      }
    }

    cell.adjacentMines = adjacentMines;
  });

  return cells;
}

function Minesweeper() {
  const [board, setBoard] = useState(createBoard);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [status, setStatus] = useState<"playing" | "won" | "lost">(
    "playing",
  );

  function revealCell(index: number) {
    if (status !== "playing" || flagged.has(index) || revealed.has(index)) {
      return;
    }

    if (board[index].isMine) {
      setRevealed(
        new Set(board.map((_, cellIndex) => cellIndex)),
      );
      setStatus("lost");
      return;
    }

    const nextRevealed = new Set(revealed);
    const queue = [index];

    while (queue.length > 0) {
      const currentIndex = queue.pop();
      if (currentIndex === undefined || nextRevealed.has(currentIndex)) {
        continue;
      }

      nextRevealed.add(currentIndex);
      const cell = board[currentIndex];
      if (cell.adjacentMines > 0) continue;

      const row = Math.floor(currentIndex / COLUMNS);
      const column = currentIndex % COLUMNS;
      for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
        for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
          const neighborRow = row + rowOffset;
          const neighborColumn = column + columnOffset;
          if (
            neighborRow >= 0 &&
            neighborRow < ROWS &&
            neighborColumn >= 0 &&
            neighborColumn < COLUMNS
          ) {
            const neighborIndex = neighborRow * COLUMNS + neighborColumn;
            if (
              !board[neighborIndex].isMine &&
              !nextRevealed.has(neighborIndex)
            ) {
              queue.push(neighborIndex);
            }
          }
        }
      }
    }

    setRevealed(nextRevealed);
    const safeCells = board.filter((cell) => !cell.isMine).length;
    if (nextRevealed.size === safeCells) {
      setStatus("won");
    }
  }

  function toggleFlag(index: number) {
    if (status !== "playing" || revealed.has(index)) return;

    setFlagged((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function resetGame() {
    setBoard(createBoard());
    setRevealed(new Set());
    setFlagged(new Set());
    setStatus("playing");
  }

  return (
    <article className="minesweeper">
      <div className="minesweeper__header">
        <div>
          <p className="profile-content__eyebrow">Jeu</p>
          <h3>Démineur</h3>
        </div>
        <button type="button" onClick={resetGame}>
          Nouvelle partie
        </button>
      </div>
      <p className="minesweeper__status" aria-live="polite">
        {status === "playing"
          ? "Cliquez pour révéler, clic droit pour placer un drapeau."
          : status === "won"
            ? "Champ nettoyé. Bien joué."
            : "Mine déclenchée. Nouvelle partie ?"}
      </p>
      <div className="minesweeper__board" role="grid">
        {board.map((cell, index) => {
          const isRevealed = revealed.has(index);
          const isFlagged = flagged.has(index);
          const value =
            isFlagged && !isRevealed
              ? "⚑"
              : isRevealed && cell.isMine
                ? "✹"
                : isRevealed && cell.adjacentMines > 0
                  ? cell.adjacentMines
                  : "";

          return (
            <button
              key={index}
              type="button"
              role="gridcell"
              aria-label={
                isRevealed
                  ? `Case ${index + 1}, ${value || "vide"}`
                  : `Case ${index + 1}, ${isFlagged ? "drapeau" : "cachée"}`
              }
              className={`minesweeper__cell ${isRevealed ? "minesweeper__cell--revealed" : ""}`}
              onClick={() => revealCell(index)}
              onContextMenu={(event) => {
                event.preventDefault();
                toggleFlag(index);
              }}
            >
              {value}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default Minesweeper;
