let random = Math.floor(Math.random() * 100) + 1;
let chances = 10;

function checkGuess() {
  let guess = parseInt(document.getElementById("guessInput").value);
  let message = document.getElementById("message");

  if (!guess) {
    message.innerText = "Enter a valid number!";
    return;
  }

  if (chances <= 0) {
    message.innerText = "❌ Game Over! Number was " + random;
    return;
  }

  chances--;

  if (guess === random) {
    message.innerText = "🎉 Correct! You guessed it!";
    message.style.color = "lightgreen";
  } 
  else if (guess < random) {
    message.innerText = `Too small! ⬆️ Chances left: ${chances}`;
  } 
  else {
    message.innerText = `Too big! ⬇️ Chances left: ${chances}`;
  }

  if (chances === 0 && guess !== random) {
    message.innerText = "❌ Game Over! Number was " + random;
    message.style.color = "red";
  }
}

function resetGame() {
  random = Math.floor(Math.random() * 100) + 1;
  chances = 10;
  document.getElementById("message").innerText = "";
  document.getElementById("guessInput").value = "";
}