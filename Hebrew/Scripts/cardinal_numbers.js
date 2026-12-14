
const questionBox = document.getElementById("question");
const answerInput = document.getElementById("answer");
const answerForm = document.getElementById("answerForm");

const scoreDisplay = document.getElementById("score");
const streakDisplay = document.getElementById("streak");
const progressDisplay = document.getElementById("progress");
const message = document.getElementById("message");

const submitButton = document.getElementById("submit");
const nextButton = document.getElementById("next");
const resetButton = document.getElementById("reset");

let testQuestions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let answered = false;


// ======================================================
// SHUFFLE QUESTIONS
// ======================================================

function shuffle(array) {

  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];

  }

  return result;

}


// ======================================================
// START TEST
// ======================================================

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


// ======================================================
// DISPLAY QUESTION
// ======================================================

function showQuestion() {

  if (currentIndex >= testQuestions.length) {

    finishTest();
    return;

  }

  const q = testQuestions[currentIndex];

  questionBox.innerHTML = `
    <div class="number-question">

      <h2 dir="rtl" class="hebrew-word">
        ${q.word}
      </h2>

    </div>
  `;

  progressDisplay.textContent =
    `${currentIndex + 1}/${testQuestions.length}`;

  answerInput.value = "";
  answerInput.disabled = false;

  submitButton.disabled = false;
  nextButton.disabled = true;

  message.textContent = "";

  answered = false;

  answerInput.focus();

}


// ======================================================
// CHECK ANSWER
// ======================================================

answerForm.addEventListener("submit", function(e) {

  e.preventDefault();

  if (answered) return;

  const value = answerInput.value.trim();

  if (value === "") return;

  const numericValue = Number(value);

  if (
    !Number.isInteger(numericValue) ||
    numericValue < 1 ||
    numericValue > 20000
  ) {

    message.textContent = "Enter a whole number between 1 and 20,000.";
    return;

  }

  const q = testQuestions[currentIndex];

  answered = true;

  answerInput.disabled = true;
  submitButton.disabled = true;
  nextButton.disabled = false;

  if (numericValue === q.answer) {

    score++;
    streak++;

    message.textContent = "Correct!";

  } else {

    streak = 0;

    message.textContent =
      `Incorrect. The correct answer is ${q.answer.toLocaleString("en-GB")}.`;

  }

  scoreDisplay.textContent = score;
  streakDisplay.textContent = streak;

});


// ======================================================
// NEXT QUESTION
// ======================================================

nextButton.addEventListener("click", function() {

  if (!answered) return;

  currentIndex++;

  showQuestion();

});


// ======================================================
// FINISH TEST
// ======================================================

function finishTest() {

  questionBox.innerHTML = `
    <h2>Test completed</h2>
    <p>You scored ${score} out of ${testQuestions.length}.</p>
    <p>Percentage: ${Math.round(score / testQuestions.length * 100)}%</p>
  `;

  progressDisplay.textContent =
    `${testQuestions.length}/${testQuestions.length}`;

  answerInput.disabled = true;
  submitButton.disabled = true;
  nextButton.disabled = true;

  message.textContent = "Well done!";

}


// ======================================================
// RESET
// ======================================================

resetButton.addEventListener("click", startTest);


// ======================================================
// INITIALISE
// ======================================================

startTest();
