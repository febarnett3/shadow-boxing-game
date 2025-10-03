function StartScreen({ onStart }) {
  return (
    <div>
      <h1>Shadow Boxing Game</h1>
      <button onClick={onStart}>Play</button>
    </div>
  );
}
export default StartScreen;
