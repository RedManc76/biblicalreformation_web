// ==================================================
// Hebrew Inseparable Prepositions Test
// ==================================================


// --------------------------------------------------
// ELEMENTS
// --------------------------------------------------

const questionElement =
    document.getElementById("question");

const resetButton =
    document.getElementById("reset");

const scoreElement =
    document.getElementById("score");

const streakElement =
    document.getElementById("streak");

const messageElement =
    document.getElementById("message");

const rulesButton =
    document.getElementById("rulesButton");

const rulesDialog =
    document.getElementById("rulesDialog");

const closeRules =
    document.getElementById("closeRules");

const rulesList =
    document.getElementById("rulesList");

// --------------------------------------------------
// TEST STATE
// --------------------------------------------------

let currentQuestion = 0;
let score = 0;
let streak = 0;

let questions = [];

let answered = false;


// --------------------------------------------------
// SHUFFLE
// --------------------------------------------------

function shuffle(array) {

    const shuffled = [...array];

    for (
        let i = shuffled.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            shuffled[i],
            shuffled[j]
        ] =
            [
                shuffled[j],
                shuffled[i]
            ];

    }

    return shuffled;

}


// --------------------------------------------------
// SHOW QUESTION
// --------------------------------------------------

function showQuestion() {

    questionElement.innerHTML = "";

    answered = false;

    const question =
        questions[currentQuestion];


    // ------------------------------------------------
    // QUESTION CARD
    // ------------------------------------------------

    const card =
        document.createElement("div");

    card.className =
        "question-card";


    // ------------------------------------------------
    // QUESTION NUMBER
    // ------------------------------------------------

    const questionNumber =
        document.createElement("div");

    questionNumber.className =
        "question-number";

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    card.appendChild(
        questionNumber
    );


    // ------------------------------------------------
    // WORD
    // ------------------------------------------------

    const word =
        document.createElement("div");

    word.className =
        "hebrew";

    word.textContent =
        question.word;

    card.appendChild(
        word
    );


    // ------------------------------------------------
    // ANSWER BUTTONS
    // ------------------------------------------------

    const answerButtons =
        document.createElement("div");

    answerButtons.className =
        "multi-choose-buttons-holder";


    const shuffledOptions =
        shuffle(question.options);


    shuffledOptions.forEach(option => {

        const button =
            document.createElement("button");

        button.className =
            "multi-choose-buttons";

        button.dataset.answer =
            option;

        button.textContent =
            option;


        button.addEventListener(
            "click",
            () => {

                checkAnswer(
                    option,
                    button,
                    answerButtons,
                    feedback,
                    rule,
                    nextButton
                );

            }
        );


        answerButtons.appendChild(
            button
        );

    });


    card.appendChild(
        answerButtons
    );


    // ------------------------------------------------
    // FEEDBACK
    // ------------------------------------------------

    const feedback =
        document.createElement("div");

    feedback.className =
        "feedback";

    card.appendChild(
        feedback
    );


    // ------------------------------------------------
    // RULE
    // ------------------------------------------------

    const rule =
        document.createElement("div");

    rule.className =
        "rule";

    card.appendChild(
        rule
    );


    // ------------------------------------------------
    // NEXT BUTTON
    // ------------------------------------------------

    const nextButton =
        document.createElement("button");

    nextButton.className =
        "next-button";

    nextButton.textContent =
        "Next";

    nextButton.style.display =
        "none";


    nextButton.addEventListener(
        "click",
        () => {

            currentQuestion++;

            if (
                currentQuestion >=
                questions.length
            ) {

                finishTest();

                return;
            }

            showQuestion();

        }
    );


    card.appendChild(
        nextButton
    );


    questionElement.appendChild(
        card
    );


    messageElement.textContent =
        "";

}


// --------------------------------------------------
// CHECK ANSWER
// --------------------------------------------------

function checkAnswer(
    selectedAnswer,
    selectedButton,
    answerButtons,
    feedback,
    rule,
    nextButton
) {

    if (answered) {
        return;
    }

    answered = true;


    const question =
        questions[currentQuestion];


    // Disable all answer buttons
    answerButtons
        .querySelectorAll("button")
        .forEach(button => {

            button.disabled = true;

        });


    const correct =
        selectedAnswer ===
        question.answer;


    // ------------------------------------------------
    // CORRECT
    // ------------------------------------------------

    if (correct) {

        score++;
        streak++;


        selectedButton.classList.add(
            "correct"
        );


        feedback.textContent =
            "Correct!";

        feedback.className =
            "feedback correct-feedback";

    }


    // ------------------------------------------------
    // INCORRECT
    // ------------------------------------------------

    else {

        streak = 0;


        selectedButton.classList.add(
            "wrong"
        );


        const correctButton =
            answerButtons.querySelector(
                `[data-answer="${question.answer}"]`
            );


        if (correctButton) {

            correctButton.classList.add(
                "correct"
            );

        }


        feedback.textContent =
            `Incorrect — the answer is ${question.answer}.`;

        feedback.className =
            "feedback wrong-feedback";

    }


    // ------------------------------------------------
    // RULE
    // ------------------------------------------------

    rule.textContent =
        question.rule;


    // ------------------------------------------------
    // UPDATE SCORE
    // ------------------------------------------------

    updateStats();


    // ------------------------------------------------
    // SHOW NEXT
    // ------------------------------------------------

    nextButton.style.display =
        "block";

}


// --------------------------------------------------
// UPDATE STATS
// --------------------------------------------------

function updateStats() {

    scoreElement.textContent =
        score;

    streakElement.textContent =
        streak;

}


// --------------------------------------------------
// FINISH TEST
// --------------------------------------------------

function finishTest() {

    questionElement.innerHTML = "";


    const card =
        document.createElement("div");

    card.className =
        "question-card";


    const heading =
        document.createElement("div");

    heading.className =
        "question-number";

    heading.textContent =
        "Test Complete";

    card.appendChild(
        heading
    );


    const result =
        document.createElement("div");

    result.className =
        "feedback correct-feedback";

    result.textContent =
        `You scored ${score} out of ${questions.length}.`;

    card.appendChild(
        result
    );


    questionElement.appendChild(
        card
    );


    messageElement.textContent =
        "Test complete.";

    messageElement.className =
        "test-complete";

}


// --------------------------------------------------
// START TEST
// --------------------------------------------------

function startTest() {

    questions =
        shuffle(inseparablePrepositionsData);


    currentQuestion = 0;

    score = 0;

    streak = 0;

    answered = false;


    updateStats();


    messageElement.textContent =
        "";

    messageElement.className =
        "";


    showQuestion();

}


// --------------------------------------------------
// NEW TEST
// --------------------------------------------------

resetButton.addEventListener(
    "click",
    startTest
);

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


// --------------------------------------------------
// START
// --------------------------------------------------

startTest();