const answer = Math.floor(Math.random() * 100) + 1;
function checkGuess() {
  const guess = parseInt(document.getElementById("guess").value);
  const result = document.getElementById("result");
  if (guess > answer) result.textContent = "Too high!";
  else if (guess < answer) result.textContent = "Too low!";
  else result.textContent = "Correct! 🎉";
}
