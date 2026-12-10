const TOTAL_QUESTIONS = 40;

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

const questionsEl = document.getElementById("questions");
const scoreEl = document.getElementById("score");
const answeredEl = document.getElementById("answered");
const resetEl = document.getElementById("reset");

const rulesButton =
    document.getElementById("rulesButton");

const rulesDialog =
    document.getElementById("rulesDialog");

const closeRules =
    document.getElementById("closeRules");

const rulesList =
    document.getElementById("rulesList");

// ─────────────────────────────
// Hebrew cluster handling
// ─────────────────────────────

function splitHebrew(word) {
  return word.match(/\P{M}\p{M}*/gu) || [];
}


// ─────────────────────────────
// Find dagesh clusters
// ─────────────────────────────

function findDageshClusters(clusters) {

  return clusters
    .map((cluster, index) => ({
      cluster,
      index
    }))
    .filter(item => item.cluster.includes("ּ"));

}


// ─────────────────────────────
// Display word
// ─────────────────────────────

function displayWord(item) {

  const clusters = splitHebrew(item.word);

  const dageshClusters = findDageshClusters(clusters);

  let targetClusterIndex = -1;

  if (dageshClusters[item.dageshIndex]) {
    targetClusterIndex =
      dageshClusters[item.dageshIndex].index;
  }

  return clusters.map((cluster, index) => {

    const classes = ["hebrew-letter"];

    if (index === targetClusterIndex) {
      classes.push("target-dagesh");
    }

    return `
      <span class="${classes.join(" ")}">
        ${cluster}
      </span>
    `;

  }).join("");

}


// ─────────────────────────────
// Show question
// ─────────────────────────────

function showQuestion() {

  answered = false;

  const item = questions[currentQuestion];

  questionsEl.innerHTML = `

    <div class="question-card">

      <div class="question-number">
        Question ${currentQuestion + 1}
      </div>

      <div class="hebrew-word">
        ${displayWord(item)}
      </div>

      <div class="multi-choose-buttons-holder">

        <button
          class="multi-choose-buttons"
          data-answer="strong">
          Strong
        </button>

        <button
          class="multi-choose-buttons"
          data-answer="weak">
          Weak
        </button>

      </div>

      <div id="feedback"></div>

      <div id="next-container"></div>

    </div>

  `;


  document
    .querySelectorAll(".multi-choose-buttons")
    .forEach(button => {

      button.addEventListener("click", () => {

        checkAnswer(button.dataset.answer);

      });

    });


  updateScore();

}


// ─────────────────────────────
// Check answer
// ─────────────────────────────

function checkAnswer(answer) {

  if (answered) {
    return;
  }

  answered = true;

  const item = questions[currentQuestion];

  const buttons =
    document.querySelectorAll(".multi-choose-buttons");

  buttons.forEach(button => {

    button.disabled = true;

    // Show the correct answer
    if (button.dataset.answer === item.answer) {
      button.classList.add("correct-answer");
    }

    // Show the user's incorrect answer
    if (
      button.dataset.answer === answer &&
      answer !== item.answer
    ) {
      button.classList.add("wrong-answer");
    }

  });


  const feedback =
    document.getElementById("feedback");


  // ─────────────────────────────
  // Correct answer
  // ─────────────────────────────

  if (answer === item.answer) {

    score++;

    feedback.innerHTML = `

      <div class="result correct-message">
        <strong>Correct!</strong>
        <div class="explanation">
          ${item.rule}
        </div>
      </div>

    `;

  }


  // ─────────────────────────────
  // Incorrect answer
  // ─────────────────────────────

  else {

    feedback.innerHTML = `

      <div class="result wrong-message">
        <strong>Incorrect</strong>
        <div class="explanation">
          ${item.rule}
        </div>
      </div>

    `;

  }


  updateScore();


  // ─────────────────────────────
  // Next button
  // ─────────────────────────────

  const nextContainer =
    document.getElementById("next-container");


  const isLastQuestion =
    currentQuestion >= questions.length - 1;


  nextContainer.innerHTML = `

    <button
      id="next"
      class="next-button"
      type="button">

      ${isLastQuestion ? "Finish" : "Next"}

    </button>

  `;


  document
    .getElementById("next")
    .addEventListener("click", nextQuestion);

}


// ─────────────────────────────
// Next question
// ─────────────────────────────

function nextQuestion() {

  currentQuestion++;

  if (currentQuestion >= questions.length) {

    showFinalScore();

  } else {

    showQuestion();

  }

}


// ─────────────────────────────
// Update score
// ─────────────────────────────

function updateScore() {

  scoreEl.textContent =
    `Score: ${score} / ${currentQuestion}`;

  answeredEl.textContent =
    `Answered: ${Math.min(
      currentQuestion + 1,
      questions.length
    )} / ${questions.length}`;

}


// ─────────────────────────────
// Final score
// ─────────────────────────────

function showFinalScore() {

  questionsEl.innerHTML = `

    <div class="final-card">

      <h2>Test complete</h2>

      <div class="final-score">
        ${score} / ${questions.length}
      </div>

      <p>
        ${getFinalMessage()}
      </p>

    </div>

  `;

  scoreEl.textContent =
    `Score: ${score} / ${questions.length}`;

  answeredEl.textContent =
    `Question: ${questions.length} / ${questions.length}`;

}


// ─────────────────────────────
// Final message
// ─────────────────────────────

function getFinalMessage() {

  const percentage =
    (score / questions.length) * 100;

  if (percentage === 100) {
    return "Excellent — you identified every dagesh correctly.";
  }

  if (percentage >= 90) {
    return "Excellent work.";
  }

  if (percentage >= 75) {
    return "Good work — keep practising the distinction.";
  }

  if (percentage >= 60) {
    return "A good start. Review the criteria and try again.";
  }

  return "Keep practising. The distinction will become clearer with repetition.";

}


// ─────────────────────────────
// Reset test
// ─────────────────────────────

function resetTest() {

  questions =
    shuffle([...dageshQuestions])
      .slice(0, TOTAL_QUESTIONS);

  currentQuestion = 0;
  score = 0;

  showQuestion();

}


// ─────────────────────────────
// Shuffle
// ─────────────────────────────

function shuffle(array) {

  for (let i = array.length - 1; i > 0; i--) {

    const j =
      Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] =
      [array[j], array[i]];

  }

  return array;

}

// ==================================================
// RULES DIALOG
// ==================================================

rulesButton.addEventListener("click", () => {

  rulesList.innerHTML = "";

  rules.forEach((item, index) => {

    const rule = document.createElement("div");

    rule.className = "rule-item";

    rule.innerHTML = `
            <div class="rule-number">
                Rule ${index + 1}
            </div>

            <div>
                ${item.rule}
            </div>
        `;

    rulesList.appendChild(rule);

  });

  rulesDialog.style.display = "flex";
});


closeRules.addEventListener("click", () => {

  rulesDialog.style.display = "none";

});


rulesDialog.addEventListener("click", (event) => {

  if (event.target === rulesDialog) {
    rulesDialog.style.display = "none";
  }

});

resetEl.addEventListener("click", resetTest);

resetTest();