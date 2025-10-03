import { useState, useEffect } from "react";

function AttackPhase({ attacker, onRoundEnd }) {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [streak, setStreak] = useState(0);

  // Track used directions for current streak
  const [attackerUsed, setAttackerUsed] = useState([]);
  const [defenderUsed, setDefenderUsed] = useState([]);

  const [currentAttacker, setCurrentAttacker] = useState(attacker);

  const directions = ["up", "down", "left", "right"];

  useEffect(() => {
    function handleKeyDown(e) {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        const playerDir = e.key.replace("Arrow", "").toLowerCase();

        // defender (computer) picks a direction not in defenderUsed
        let availableDirs = directions.filter((d) => !defenderUsed.includes(d));
        if (availableDirs.length === 0) {
          availableDirs = [...directions];
          setDefenderUsed([]);
        }
        let compDir =
          availableDirs[Math.floor(Math.random() * availableDirs.length)];

        // --- prevent repeats for attackers ---
        if (currentAttacker === "player" && attackerUsed.includes(playerDir)) {
          return; // ignore repeat attacker guess
        }
        if (currentAttacker === "computer" && attackerUsed.includes(compDir)) {
          let newDirs = directions.filter((d) => !attackerUsed.includes(d));
          compDir = newDirs[Math.floor(Math.random() * newDirs.length)];
        }

        // --- prevent repeats for defenders ---
        if (
          currentAttacker === "computer" &&
          defenderUsed.includes(playerDir)
        ) {
          return; // ignore repeat defense input
        }

        setPlayerChoice(playerDir);
        setComputerChoice(compDir);

        // --- resolve turn ---
        if (currentAttacker === "player") {
          // Player attacking
          if (playerDir === compDir) {
            setResult("hit");
            setStreak((prev) => prev + 1);
            setAttackerUsed((prev) => [...prev, playerDir]);
            setDefenderUsed((prev) => [...prev, compDir]);
          } else {
            setResult("miss");
            setStreak(0);
            setAttackerUsed([]);
            setDefenderUsed([]);
            setCurrentAttacker("computer");
          }
        } else {
          // Computer attacking
          if (compDir === playerDir) {
            setResult("hit"); // computer guessed correctly
            setStreak((prev) => prev + 1);
            setAttackerUsed((prev) => [...prev, compDir]);
            setDefenderUsed((prev) => [...prev, playerDir]);
          } else {
            setResult("miss"); // computer failed
            setStreak(0);
            setAttackerUsed([]);
            setDefenderUsed([]);
            setCurrentAttacker("player");
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentAttacker, attackerUsed, defenderUsed]);

  // ✅ End round if attacker reaches 3 streak
  useEffect(() => {
    if (streak >= 3) {
      onRoundEnd(currentAttacker === "player" ? "player-win" : "computer-win");
    }
  }, [streak, currentAttacker, onRoundEnd]);

  return (
    <div className="attack-phase">
      <h2>Attack Phase!</h2>
      <p>
        {currentAttacker === "player"
          ? "You are attacking!"
          : "Computer is attacking!"}
      </p>

      <p>Streak: {streak} / 3</p>
      <p>Press ↑ ↓ ← → (arrow keys)</p>

      {result && (
        <div className="result-section">
          <p>
            You picked: {playerChoice} | Computer picked: {computerChoice}
          </p>

          {currentAttacker === "player" ? (
            <>
              {result === "hit" && (
                <p className="result-text result-hit">You landed a hit!</p>
              )}
              {result === "miss" && (
                <p className="result-text result-miss">
                  You missed! Roles swap.
                </p>
              )}
            </>
          ) : (
            <>
              {result === "hit" && (
                <p className="result-text result-miss">
                  Computer guessed your move!
                </p>
              )}
              {result === "miss" && (
                <p className="result-text result-hit">
                  Missed! Your turn to attack.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default AttackPhase;
