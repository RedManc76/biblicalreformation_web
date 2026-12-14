
const questionBox = document.getElementById("question");
const scoreDisplay = document.getElementById("score");
const streakDisplay = document.getElementById("streak");
const progressDisplay = document.getElementById("progress");
const message = document.getElementById("message");

const absoluteButton = document.getElementById("absolute");
const constructButton = document.getElementById("construct");
const nextButton = document.getElementById("next");
const resetButton = document.getElementById("reset");

let testQuestions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let answered = false;


function shuffle(array) {

  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];

  }

  return result;

}


function startTest() {

  testQuestions = shuffle(questions);

  currentIndex = 0;
  score = 0;
  streak = 0;
  answered = false;

  scoreDisplay.textContent = score;
  streakDisplay.textContent = streak;

  showQuestion();

}


function showQuestion() {

  if (currentIndex >= testQuestions.length) {

    finishTest();
    return;

  }

  const q = testQuestions[currentIndex];

  // Highlight the noun being tested
  const highlightedWord = q.word.replace(
    q.noun,
    `<span class="highlight">${q.noun}</span>`
  );

  questionBox.innerHTML = `
    <div class="number-question">

      <h2 dir="rtl" class="hebrew-word">
        ${highlightedWord}
      </h2>

      <p class="subtitle">
        ${q.category}
      </p>

    </div>
  `;

  progressDisplay.textContent =
    `${currentIndex + 1}/${testQuestions.length}`;

  message.textContent = "";

  absoluteButton.disabled = false;
  constructButton.disabled = false;
  nextButton.disabled = true;

  answered = false;

}


function checkAnswer(answer) {

  if (answered) return;

  answered = true;

  const q = testQuestions[currentIndex];

  absoluteButton.disabled = true;
  constructButton.disabled = true;
  nextButton.disabled = false;

  if (answer === q.answer) {

    score++;
    streak++;

    message.textContent =
      `Correct! ${q.explanation}`;

  } else {

    streak = 0;

    message.textContent =
      `Incorrect. The answer is ${q.answer.toUpperCase()}. ${q.explanation}`;

  }

  scoreDisplay.textContent = score;
  streakDisplay.textContent = streak;

}


absoluteButton.addEventListener("click", function() {

  checkAnswer("absolute");

});


constructButton.addEventListener("click", function() {

  checkAnswer("construct");

});


nextButton.addEventListener("click", function() {

  if (!answered) return;

  currentIndex++;

  showQuestion();

});


function finishTest() {

  questionBox.innerHTML = `
    <h2>Test completed</h2>
    <p>You scored ${score} out of ${testQuestions.length}.</p>
    <p>Percentage: ${Math.round(score / testQuestions.length * 100)}%</p>
  `;

  progressDisplay.textContent =
    `${testQuestions.length}/${testQuestions.length}`;

  absoluteButton.disabled = true;
  constructButton.disabled = true;
  nextButton.disabled = true;

  message.textContent = "Well done!";

}


resetButton.addEventListener("click", startTest);


startTest();
