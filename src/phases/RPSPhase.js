import { useState } from "react";

function RPSPhase({ onContinue }) {
  const options = ["rock", "paper", "scissors"];
  const [result, setResult] = useState(null);
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);

  function handleChoice(choice) {
    const compChoice = options[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) {
      setResult("tie");
    } else if (
      (choice === "rock" && compChoice === "scissors") ||
      (choice === "paper" && compChoice === "rock") ||
      (choice === "scissors" && compChoice === "paper")
    ) {
      setResult("player");
    } else {
      setResult("computer");
    }
  }

  function handleContinue() {
    if (result === "tie") {
      // reset only local state → lets player retry without leaving RPSPhase
      setResult(null);
      setPlayerChoice(null);
      setComputerChoice(null);
    } else {
      // send winner up to Game.js
      onContinue(result);
    }
  }

  return (
    <div>
      <h2>Rock Paper Scissors</h2>

      {!result && (
        <div>
          <p>Pick one:</p>
          {options.map((opt) => (
            <button key={opt} onClick={() => handleChoice(opt)}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {result && (
        <div>
          <p>You picked: {playerChoice}</p>
          <p>Computer picked: {computerChoice}</p>

          {result === "tie" && <p>It’s a tie! Play again.</p>}
          {result === "player" && <p>You win! You attack first.</p>}
          {result === "computer" && <p>Computer wins! You defend first.</p>}

          <button onClick={handleContinue}>
            {result === "tie" ? "Play Again" : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}

export default RPSPhase;
