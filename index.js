let randomNumber = Math.trunc(Math.random() * 20) + 1;

let mark = "?";
let life = 20;
let highscore = 0;
document.querySelector(".life").textContent = life;
document.querySelector(".highscore").textContent = highscore;
let message;

// function that displays life
function lifespan(life) {
  document.querySelector(".life").textContent = life;
}

// function that displays message
function msg(word) {
  document.querySelector(".message").textContent = word;
}

// function for highscore
function highsc(highscore) {
  document.querySelector(".highscore").textContent = highscore;
}

// function that displays question mark
function qmark(mark) {
  document.querySelector(".mark").textContent = mark;
}

//main function to do the number comparison
function playGame() {
  let guess = Number(document.querySelector(".guess").value);

  if (life > 1) {
    if (!guess) {
      message = "Enter a number";
    } else if (guess === randomNumber) {
      document.querySelector(".mark").textContent = guess;
      message = "Correct, you win";
      document.querySelector("body").style.backgroundColor = "green";
      document.querySelector(".mark").textContent = randomNumber;
      if (life > highscore) {
        highscore = life;
      }
    } else {
      message = guess > randomNumber ? "It is too big" : "it is too small";
      life--;
    }
  } else {
    life = 0;
    message = "game over";
  }

  lifespan(life);
  msg(message);
  highsc(highscore);
} // end of function play game

//The click to check
document.querySelector(".check").addEventListener("click", function () {
  playGame();
});

// Enter key function
document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    playGame();
  }
});

// the again button function
document.querySelector(".again").addEventListener("click", function () {
  life = 20;
  message = "start guessing";
  mark = "?";
  document.querySelector("body").style.backgroundColor = "#222";

  msg(message);
  lifespan(life);
  qmark(mark);
  randomNumber = Math.trunc(Math.random() * 20) + 1;
});
