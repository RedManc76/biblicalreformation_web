/* =====================================================
   HEBREW SYLLABLE COUNTING TEST
   ===================================================== */

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = 0;


/* =====================================================
   ELEMENTS
   ===================================================== */

const questionsEl = document.getElementById("questions");
const scoreEl = document.getElementById("score");
const answeredEl = document.getElementById("answered");
const messageEl = document.getElementById("message");

/* =====================================================
   SHUFFLE
   ===================================================== */

function shuffle(arr) {

  return [...arr].sort(() => Math.random() - 0.5);

}


/* =====================================================
   START TEST
   ===================================================== */

function makeTest() {

  questions = shuffle(data);

  currentQuestion = 0;
  score = 0;
  answered = 0;

  scoreEl.textContent = "0";
  answeredEl.textContent = "0";

  messageEl.textContent = "";

  showQuestion();

}


/* =====================================================
   SHOW QUESTION
   ===================================================== */

function showQuestion() {

  if (currentQuestion >= questions.length) {

    showFinalResult();

    return;

  }


  const item = questions[currentQuestion];


  questionsEl.innerHTML = `

    <div class="question-card">

      <div class="question-number">
        Word ${currentQuestion + 1} of ${questions.length}
      </div>

      <div class="hebrew-word">
        ${item.heb}
      </div>

      <div class="transliteration">
        ${item.transliteration}
      </div>

      <div class="meaning">
        ${item.meaning}
      </div>

      <p id="question-text" class="question-text">
        How many syllables?
      </p>

      <div class="syllable-buttons-holder">

        <button data-answer="1">1</button>
        <button data-answer="2">2</button>
        <button data-answer="3">3</button>
        <button data-answer="4">4</button>
        <button data-answer="5">5</button>

      </div>

    </div>

  `;


  messageEl.textContent = "";


  document
    .querySelectorAll(".syllable-buttons-holder button")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => checkAnswer(
          Number(button.dataset.answer)
        )
      );

    });

}


/* =====================================================
   CHECK ANSWER
   ===================================================== */

function checkAnswer(answer) {

  const item = questions[currentQuestion];

  const questionText =
    document.getElementById("question-text");

  const buttons =
    document.querySelectorAll(
      ".syllable-buttons-holder button"
    );


  /* Disable all answer buttons */

  buttons.forEach(button => {

    button.disabled = true;

  });


  /* Find selected button */

  const selectedButton =
    [...buttons].find(
      button =>
        Number(button.dataset.answer) === answer
    );


  /* Find correct button */

  const correctButton =
    [...buttons].find(
      button =>
        Number(button.dataset.answer) === item.syllables
    );


  /* ===================================================
     CORRECT
     =================================================== */

  if (answer === item.syllables) {

    score++;

    selectedButton.classList.add("correct");

    questionText.textContent = "Correct!";
    questionText.classList.add("correct");

    messageEl.textContent = "";

  }

  else {

    selectedButton.classList.add("wrong");

    correctButton.classList.add("correct");

    questionText.textContent = "Incorrect";
    questionText.classList.add("wrong");

    messageEl.textContent =
      `The correct answer is ${item.syllables} syllable` +
      `${item.syllables === 1 ? "" : "s"}.`;

  }

  answered++;

  scoreEl.textContent = score;
  answeredEl.textContent = answered;


  /* ===================================================
     SHOW SYLLABLES
     =================================================== */

  showSyllables(item);


  /* ===================================================
     REPLACE NUMBER BUTTONS WITH NEXT BUTTON
     =================================================== */

  const answerArea =
    document.querySelector(".syllable-buttons-holder");


  answerArea.innerHTML = `

    <button
      id="next-word"
      class="next-word-button">

      ${currentQuestion === questions.length - 1
      ? "Finish test"
      : "Next word"}

    </button>

  `;


  document
    .getElementById("next-word")
    .addEventListener(
      "click",
      nextWord
    );

}


/* =====================================================
   SHOW SYLLABLES
   ===================================================== */

function showSyllables(item) {

  /*
    The data file should contain a
    "syllables" array for each word.

    Example:

    syllables: [
      "בְּ",
      "רֵאשִׁית"
    ]
  */


  if (!item.syllablesList) {

    return;

  }


  const wordEl =
    document.querySelector(".hebrew-word");


  wordEl.innerHTML = `

    <div class="syllable-breakdown">

      ${item.syllablesList.map(
    syllable => `
          <span class="syllable">
            ${syllable}
          </span>
        `
  ).join("")}

    </div>

  `;

}


/* =====================================================
   NEXT WORD
   ===================================================== */

function nextWord() {

  currentQuestion++;

  showQuestion();

}


/* =====================================================
   FINAL RESULT
   ===================================================== */

function showFinalResult() {

  const percentage =
    Math.round(
      (score / questions.length) * 100
    );


  let result;


  if (percentage === 100) {

    result =
      "Excellent — you counted every word correctly!";

  }

  else if (percentage >= 90) {

    result =
      "Excellent work. Your syllable recognition is very strong.";

  }

  else if (percentage >= 75) {

    result =
      "Very good. A little more practice should make this secure.";

  }

  else if (percentage >= 60) {

    result =
      "Good effort. Pay particular attention to shewa and reduced vowels.";

  }

  else {

    result =
      "Keep practising. Try pronouncing each syllable slowly before counting.";

  }


  questionsEl.innerHTML = `

    <div class="question-card final-card">

      <h2>Test complete</h2>

      <div class="final-score">
        ${score}/${questions.length}
      </div>

      <div class="percentage">
        ${percentage}%
      </div>

      <p>
        ${result}
      </p>

    </div>

  `;

}


/* =====================================================
   NEW TEST
   ===================================================== */

document
  .getElementById("reset")
  .addEventListener(
    "click",
    makeTest
  );



/* =====================================================
   START
   ===================================================== */

makeTest();