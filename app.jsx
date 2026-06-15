import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [winner, setWinner] = useState(null);

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (currentBoard) => {
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }

    if (!currentBoard.includes("")) return "Draw";
    return null;
  };

  const minimax = (newBoard, isAI) => {
    const result = checkWinner(newBoard);

    if (result === "O") return 1;
    if (result === "X") return -1;
    if (result === "Draw") return 0;

    if (isAI) {
      let bestScore = -Infinity;

      for (let i = 0; i < 9; i++) {
        if (newBoard[i] === "") {
          newBoard[i] = "O";
          let score = minimax(newBoard, false);
          newBoard[i] = "";
          bestScore = Math.max(score, bestScore);
        }
      }

      return bestScore;
    } else {
      let bestScore = Infinity;

      for (let i = 0; i < 9; i++) {
        if (newBoard[i] === "") {
          newBoard[i] = "X";
          let score = minimax(newBoard, true);
          newBoard[i] = "";
          bestScore = Math.min(score, bestScore);
        }
      }

      return bestScore;
    }
  };

  const aiMove = (currentBoard) => {
    let bestScore = -Infinity;
    let move = -1;

    for (let i = 0; i < 9; i++) {
      if (currentBoard[i] === "") {
        currentBoard[i] = "O";
        let score = minimax(currentBoard, false);
        currentBoard[i] = "";

        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    }

    if (move !== -1) {
      currentBoard[move] = "O";
    }

    return [...currentBoard];
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = "X";

    let result = checkWinner(newBoard);

    if (!result) {
      const aiBoard = aiMove(newBoard);
      result = checkWinner(aiBoard);

      setBoard(aiBoard);
      if (result) setWinner(result);
    } else {
      setBoard(newBoard);
      setWinner(result);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setWinner(null);
  };

  return (
    <div className="container">
      <h1>Tic Tac Toe AI</h1>

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className="cell"
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      <h2>
        {winner
          ? winner === "Draw"
            ? "It's a Draw!"
            : `${winner} Wins!`
          : "Your Turn (X)"}
      </h2>

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;