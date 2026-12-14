// ==================================================
// Hebrew Definite Article Test
// ==================================================


// ==================================================
// ELEMENTS
// ==================================================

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

// ==================================================
// TEST STATE
// ==================================================

let currentQuestion;

let answered = false;

let score = 0;

let streak = 0;


// ==================================================
// SHUFFLE
// ==================================================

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


// ==================================================
// SHOW QUESTION
// ==================================================

function showQuestion() {

    // Clear previous question

    questionElement.innerHTML = "";


    // Select random question

    currentQuestion =
        questions[
        Math.floor(
            Math.random() *
            questions.length
        )
        ];


    answered = false;


    // ==================================================
    // QUESTION CARD
    // ==================================================

    const card =
        document.createElement("div");

    card.className =
        "question-card";


    // ==================================================
    // QUESTION
    // ==================================================

    const questionNumber =
        document.createElement("div");

    questionNumber.className =
        "question-number";

    questionNumber.textContent =
        "Choose the correctly formed definite article.";

    card.appendChild(
        questionNumber
    );


    // ==================================================
    // HEBREW WORD
    // ==================================================

    const word =
        document.createElement("div");

    word.className =
        "hebrew";

    word.textContent =
        currentQuestion.word;

    card.appendChild(
        word
    );


    // ==================================================
    // ANSWER BUTTONS
    // ==================================================

    const answerButtons =
        document.createElement("div");

    answerButtons.className =
        "multi-choose-buttons-holder";


    const shuffledOptions =
        shuffle(
            currentQuestion.options
        );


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


    // ==================================================
    // FEEDBACK
    // ==================================================

    const feedback =
        document.createElement("div");

    feedback.className =
        "feedback";

    card.appendChild(
        feedback
    );


    // ==================================================
    // RULE / EXPLANATION
    // ==================================================

    const rule =
        document.createElement("div");

    rule.className =
        "rule";

    card.appendChild(
        rule
    );


    // ==================================================
    // NEXT BUTTON
    // ==================================================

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

            showQuestion();

        }
    );


    card.appendChild(
        nextButton
    );


    // ==================================================
    // ADD CARD
    // ==================================================

    questionElement.appendChild(
        card
    );


    // ==================================================
    // RESET MESSAGE
    // ==================================================

    messageElement.textContent =
        "";

}


// ==================================================
// CHECK ANSWER
// ==================================================

function checkAnswer(
    selectedAnswer,
    selectedButton,
    answerButtons,
    feedback,
    rule,
    nextButton
) {

    // Prevent answering twice

    if (answered) {

        return;
    }


    answered = true;


    // ==================================================
    // DISABLE ALL ANSWERS
    // ==================================================

    answerButtons
        .querySelectorAll("button")
        .forEach(button => {

            button.disabled = true;

        });


    // ==================================================
    // CHECK ANSWER
    // ==================================================

    const correct =
        selectedAnswer ===
        currentQuestion.correct;


    // ==================================================
    // CORRECT
    // ==================================================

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


    // ==================================================
    // INCORRECT
    // ==================================================

    else {

        streak = 0;


        selectedButton.classList.add(
            "wrong"
        );


        const correctButton =
            answerButtons.querySelector(
                `[data-answer="${currentQuestion.correct}"]`
            );


        if (correctButton) {

            correctButton.classList.add(
                "correct"
            );

        }


        feedback.textContent =
            `Incorrect — the answer is ${currentQuestion.correct}.`;

        feedback.className =
            "feedback wrong-feedback";
    }


    // ==================================================
    // RULE
    // ==================================================

    rule.textContent =
        currentQuestion.rule;


    // ==================================================
    // UPDATE STATS
    // ==================================================

    updateStats();


    // ==================================================
    // SHOW NEXT
    // ==================================================

    nextButton.style.display =
        "block";

}


// ==================================================
// UPDATE STATS
// ==================================================

function updateStats() {

    scoreElement.textContent =
        score;

    streakElement.textContent =
        streak;
}


// ==================================================
// START NEW TEST
// ==================================================

function startTest() {

    score = 0;

    streak = 0;

    answered = false;


    updateStats();


    messageElement.textContent =
        "";


    showQuestion();

}


// ==================================================
// BUTTONS
// ==================================================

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

// ==================================================
// START
// ==================================================

startTest();