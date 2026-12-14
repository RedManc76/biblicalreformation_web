// ==================================================
// Hebrew Shewa Test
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

const answeredElement =
    document.getElementById("answered");

const nextButton =
    document.getElementById("next");

const rulesButton =
    document.getElementById("rulesButton");

const rulesDialog =
    document.getElementById("rulesDialog");

const closeRules =
    document.getElementById("closeRules");

const rulesList =
    document.getElementById("rulesList");

// ==================================================
// SETTINGS
// ==================================================

const TOTAL_QUESTIONS = 40;


// ==================================================
// TEST STATE
// ==================================================

let questions = [];

let currentQuestion = 0;

let score = 0;

let answered = 0;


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
// SPLIT HEBREW WORD INTO LETTER CLUSTERS
// ==================================================

/*
 * A Hebrew consonant and its vowel points
 * are kept together as one unit.
 *
 * Example:
 *
 * מַלְכָּה
 *
 * becomes roughly:
 *
 * מַ | לְ | כָּ | ה
 */

function splitHebrew(word) {

    return word.match(
        /\P{M}\p{M}*/gu
    ) || [];
}


// ==================================================
// FIND SHEWA IN A LETTER CLUSTER
// ==================================================

function hasShewa(cluster) {

    return cluster.includes("ְ");
}


// ==================================================
// SHOW QUESTION
// ==================================================

function showQuestion() {

    const item =
        questions[currentQuestion];


    // Clear previous question

    questionElement.innerHTML = "";


    // ==================================================
    // QUESTION CARD
    // ==================================================

    const card =
        document.createElement("div");

    card.className =
        "question-card";


    // ==================================================
    // QUESTION NUMBER
    // ==================================================

    const questionNumber =
        document.createElement("div");

    questionNumber.className =
        "question-number";

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    card.appendChild(
        questionNumber
    );


    // ==================================================
    // HEBREW WORD
    // ==================================================

    const wordContainer =
        document.createElement("div");

    wordContainer.className =
        "hebrew-word";


    const letters =
        splitHebrew(item.word);

    let shewaCount = 0;


    letters.forEach((cluster) => {

        const letter =
            document.createElement("span");

        letter.className =
            "hebrew-letter";


        // ----------------------------------------------
        // Highlight target shewa
        // ----------------------------------------------

        if (hasShewa(cluster)) {

            if (
                shewaCount ===
                item.shewaIndex
            ) {

                letter.classList.add(
                    "target-shewa"
                );
            }

            shewaCount++;
        }


        letter.textContent =
            cluster;

        wordContainer.appendChild(
            letter
        );
    });


    card.appendChild(
        wordContainer
    );


    // ==================================================
    // ANSWER BUTTONS
    // ==================================================

    const answerButtonsContainer =
        document.createElement("div");

    answerButtonsContainer.className =
        "multi-choose-buttons-holder";


    const answers = [
        ["vocal", "Vocal"],
        ["silent", "Silent"]
    ];


    answers.forEach(
        ([value, label]) => {

            const button =
                document.createElement("button");

            button.className =
                "multi-choose-buttons";

            button.dataset.answer =
                value;

            button.textContent =
                label;


            button.addEventListener(
                "click",
                () => {

                    checkAnswer(
                        value,
                        button,
                        answerButtonsContainer,
                        card
                    );

                }
            );


            answerButtonsContainer.appendChild(
                button
            );
        }
    );


    card.appendChild(
        answerButtonsContainer
    );


    // ==================================================
    // FEEDBACK
    // ==================================================

    const explanation =
        document.createElement("div");

    explanation.className =
        "explanation";


    card.appendChild(
        explanation
    );


    // ==================================================
    // ADD CARD TO PAGE
    // ==================================================

    questionElement.appendChild(
        card
    );


    // ==================================================
    // RESET OUTSIDE CONTROLS
    // ==================================================

    nextButton.disabled = true;

    nextButton.textContent =
        "Next";

}


// ==================================================
// CHECK ANSWER
// ==================================================

function checkAnswer(
    selectedAnswer,
    selectedButton,
    answerButtons,
    card
) {

    // Prevent answering twice

    if (!nextButton.disabled) {

        return;
    }


    const item =
        questions[currentQuestion];


    const correct =
        selectedAnswer ===
        item.answer;


    const explanation =
        card.querySelector(
            ".explanation"
        );


    // ==================================================
    // DISABLE ANSWER BUTTONS
    // ==================================================

    answerButtons
        .querySelectorAll("button")
        .forEach(button => {

            button.disabled = true;

        });


    // ==================================================
    // CORRECT
    // ==================================================

    if (correct) {

        score++;


        selectedButton.classList.add(
            "correct"
        );


        explanation.innerHTML = `
            <div class="result correct-result">
                <strong>✓ Correct</strong>
            </div>
        `;
    }


    // ==================================================
    // INCORRECT
    // ==================================================

    else {

        selectedButton.classList.add(
            "incorrect"
        );


        const correctButton =
            answerButtons.querySelector(
                `[data-answer="${item.answer}"]`
            );


        if (correctButton) {

            correctButton.classList.add(
                "correct"
            );
        }


        const answerName =
            item.answer === "vocal"
                ? "Vocal"
                : "Silent";


        explanation.innerHTML = `
            <div class="result incorrect-result">

                <strong>✗ Incorrect</strong>

                <p>
                    The correct answer is
                    <strong>${answerName}</strong>.
                </p>

                <p>
                    <strong>Why?</strong>
                    ${item.rule}
                </p>

            </div>
        `;
    }


    // ==================================================
    // UPDATE SCORE
    // ==================================================

    answered++;

    scoreElement.textContent =
        score;

    answeredElement.textContent =
        answered;


    // ==================================================
    // ENABLE NEXT
    // ==================================================

    nextButton.disabled = false;


    if (
        answered ===
        questions.length
    ) {

        nextButton.textContent =
            "Finish";
    }
}


// ==================================================
// NEXT QUESTION
// ==================================================

function nextQuestion() {

    // If all questions have been answered

    if (
        answered >=
        questions.length
    ) {

        showFinalScore();

        return;
    }


    currentQuestion++;


    // Safety check

    if (
        currentQuestion >=
        questions.length
    ) {

        showFinalScore();

        return;
    }


    showQuestion();
}


// ==================================================
// FINAL SCORE
// ==================================================

function showFinalScore() {

    questionElement.innerHTML = `

        <div class="final-score">

            <h2>Test Complete</h2>

            <p>
                You scored
                <strong>${score}</strong>
                out of
                <strong>${questions.length}</strong>.
            </p>

        </div>

    `;


    nextButton.disabled =
        true;


}


// ==================================================
// RESET / START TEST
// ==================================================

function startTest() {

    questions =
        shuffle(data).slice(
            0,
            TOTAL_QUESTIONS
        );


    currentQuestion = 0;

    score = 0;

    answered = 0;


    // Reset score

    scoreElement.textContent =
        "0";

    answeredElement.textContent =
        "0";



    // Reset Next button

    nextButton.disabled =
        true;

    nextButton.textContent =
        "Next";


    showQuestion();
}


// ==================================================
// EVENTS
// ==================================================

nextButton.addEventListener(
    "click",
    nextQuestion
);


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
// START TEST
// ==================================================


startTest();