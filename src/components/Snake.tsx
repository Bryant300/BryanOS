import { useEffect, useRef, useState } from "react";

type Direction = "up" | "down" | "left" | "right";

interface Point {
  x: number;
  y: number;
}

const BOARD_SIZE = 16;
const INITIAL_SNAKE: Point[] = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
  { x: 6, y: 8 },
];

function randomFood(snake: Point[]) {
  const available: Point[] = [];

  for (let y = 0; y < BOARD_SIZE; y += 1) {
    for (let x = 0; x < BOARD_SIZE; x += 1) {
      if (!snake.some((segment) => segment.x === x && segment.y === y)) {
        available.push({ x, y });
      }
    }
  }

  return available[Math.floor(Math.random() * available.length)] ?? {
    x: 0,
    y: 0,
  };
}

function directionVector(direction: Direction) {
  if (direction === "up") return { x: 0, y: -1 };
  if (direction === "down") return { x: 0, y: 1 };
  if (direction === "left") return { x: -1, y: 0 };
  return { x: 1, y: 0 };
}

function Snake() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>(() =>
    randomFood(INITIAL_SNAKE),
  );
  const [status, setStatus] = useState<"playing" | "lost">("playing");
  const [score, setScore] = useState(0);
  const directionRef = useRef<Direction>("right");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const directions: Record<string, Direction> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        z: "up",
        s: "down",
        q: "left",
        d: "right",
      };
      const nextDirection = directions[event.key];

      if (!nextDirection) return;
      event.preventDefault();
      changeDirection(nextDirection);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (status !== "playing") return;

    const intervalId = window.setInterval(() => {
      setSnake((currentSnake) => {
        const vector = directionVector(directionRef.current);
        const head = currentSnake[0];
        const nextHead = {
          x: head.x + vector.x,
          y: head.y + vector.y,
        };
        const ateFood = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = ateFood
          ? currentSnake
          : currentSnake.slice(0, -1);

        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= BOARD_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= BOARD_SIZE;
        const hitSelf = bodyToCheck.some(
          (segment) =>
            segment.x === nextHead.x && segment.y === nextHead.y,
        );

        if (hitWall || hitSelf) {
          setStatus("lost");
          return currentSnake;
        }

        const nextSnake = [nextHead, ...currentSnake];
        if (ateFood) {
          setScore((currentScore) => currentScore + 10);
          setFood(randomFood(nextSnake));
          return nextSnake;
        }

        return nextSnake.slice(0, -1);
      });
    }, 170);

    return () => window.clearInterval(intervalId);
  }, [food, status]);

  function changeDirection(nextDirection: Direction) {
    const oppositeDirections: Record<Direction, Direction> = {
      up: "down",
      down: "up",
      left: "right",
      right: "left",
    };

    if (oppositeDirections[nextDirection] === directionRef.current) return;

    directionRef.current = nextDirection;
  }

  function resetGame() {
    const nextSnake = [...INITIAL_SNAKE];
    setSnake(nextSnake);
    setFood(randomFood(nextSnake));
    directionRef.current = "right";
    setScore(0);
    setStatus("playing");
  }

  const cells = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => {
    const x = index % BOARD_SIZE;
    const y = Math.floor(index / BOARD_SIZE);
    const snakeIndex = snake.findIndex(
      (segment) => segment.x === x && segment.y === y,
    );

    return (
      <span
        key={index}
        className={`snake__cell ${
          snakeIndex === 0
            ? "snake__cell--head"
            : snakeIndex > 0
              ? "snake__cell--body"
              : food.x === x && food.y === y
                ? "snake__cell--food"
                : ""
        }`}
      />
    );
  });

  return (
    <article className="snake">
      <div className="snake__header">
        <div>
          <p className="profile-content__eyebrow">Jeu</p>
          <h3>Snake</h3>
        </div>
        <strong>{score} pts</strong>
      </div>
      <p className="snake__status" aria-live="polite">
        {status === "playing"
          ? "Flèches ou ZQSD pour déplacer."
          : "Collision. Recommencez la partie."}
      </p>
      <div className="snake__board" aria-label="Plateau de Snake">
        {cells}
      </div>
      <div className="snake__controls">
        <button type="button" onClick={() => changeDirection("up")}>
          ↑
        </button>
        <button type="button" onClick={() => changeDirection("left")}>
          ←
        </button>
        <button type="button" onClick={() => changeDirection("down")}>
          ↓
        </button>
        <button type="button" onClick={() => changeDirection("right")}>
          →
        </button>
      </div>
      <button className="snake__reset" type="button" onClick={resetGame}>
        Nouvelle partie
      </button>
    </article>
  );
}

export default Snake;
