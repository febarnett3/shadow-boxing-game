import React from "react";

function ResultScreen({ winner, onRestart }) {
  return (
    <div className="result-screen">
      <h2>Round Over!</h2>

      {winner === "player" ? (
        <>
          <p className="result-text result-hit">You win the round!</p>
          <p className="result-text result-miss">Computer loses.</p>
        </>
      ) : (
        <>
          <p className="result-text result-miss">You lose the round.</p>
          <p className="result-text result-hit">Computer wins!</p>
        </>
      )}

      <button onClick={onRestart}>Restart Game</button>
    </div>
  );
}

export default ResultScreen;
