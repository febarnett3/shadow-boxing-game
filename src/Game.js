import { useState } from "react";
import StartScreen from "./phases/StartScreen";
import RPSPhase from "./phases/RPSPhase";
import AttackPhase from "./phases/AttackPhase";
import ResultScreen from "./phases/ResultScreen";
import "./styles/App.css"; // your CSS file

function Game() {
  const [phase, setPhase] = useState("start");
  const [roles, setRoles] = useState({ attacker: null, defender: null });
  const [winner, setWinner] = useState(null);

  // Handle result from RPS
  function handleRPSResult(result) {
    if (result === "player") {
      setRoles({ attacker: "player", defender: "computer" });
      setPhase("attack");
    } else if (result === "computer") {
      setRoles({ attacker: "computer", defender: "player" });
      setPhase("attack");
    } else {
      // Tie → RPSPhase will handle replay
      setPhase("rps");
    }
  }

  // Handle end of AttackPhase (streak win)
  function handleAttackEnd(result) {
    if (result === "player-win") {
      setWinner("player");
      setPhase("result");
    } else if (result === "computer-win") {
      setWinner("computer");
      setPhase("result");
    }
  }

  // Restart the game
  function restartGame() {
    setRoles({ attacker: null, defender: null });
    setWinner(null);
    setPhase("start");
  }

  return (
    <div className="game-container">
      {phase === "start" && <StartScreen onStart={() => setPhase("rps")} />}

      {phase === "rps" && <RPSPhase onContinue={handleRPSResult} />}

      {phase === "attack" && (
        <AttackPhase attacker={roles.attacker} onRoundEnd={handleAttackEnd} />
      )}

      {phase === "result" && (
        <ResultScreen winner={winner} onRestart={restartGame} />
      )}
    </div>
  );
}

export default Game;
