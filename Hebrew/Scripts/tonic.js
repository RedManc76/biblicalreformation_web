// ==================================================
// Hebrew Tonic Syllable Test
// ==================================================

const questionsElement = document.getElementById("questions");
const scoreElement = document.getElementById("score");
const answeredElement = document.getElementById("answered");
const resetButton = document.getElementById("reset");
const messageElement = document.getElementById("message");

const TOTAL_QUESTIONS = 30;

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = 0;


// ==================================================
// Shuffle
// ==================================================

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}


// ==================================================
// Determine position of target syllable
// relative to tonic syllable
// ==================================================

function getAnswer(item) {

    const difference = item.targetIndex - item.tonicIndex;

    if (difference === -2) {
        return "propretonic";
    }

    if (difference === -1) {
        return "pretonic";
    }

    if (difference === 0) {
        return "tonic";
    }

    if (difference === 1) {
        return "posttonic";
    }

    return null;
}


// ==================================================
// Display question
// ==================================================

function showQuestion() {

    questionsElement.innerHTML = "";

    const item = questions[currentQuestion];

    const card = document.createElement("div");
    card.className = "question-card";


    // --------------------------------------------------
    // Question number
    // --------------------------------------------------

    const questionNumber = document.createElement("div");

    questionNumber.className = "question-number";

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    card.appendChild(questionNumber);


    // --------------------------------------------------
    // Hebrew word
    // --------------------------------------------------

    const hebrew = document.createElement("div");

    hebrew.className = "hebrew";


    const syllables = document.createElement("div");

    syllables.className = "syllables";


    item.syllables.forEach((syllable, index) => {

        const wrapper = document.createElement("span");

        wrapper.className = "syllable";


        // ----------------------------------------------
        // Marker area
        // ----------------------------------------------

        const markerArea = document.createElement("span");

        markerArea.className = "marker-area";


        // Tonic marker
        if (index === item.tonicIndex) {

            const tonicMarker = document.createElement("span");

            tonicMarker.className = "tonic-marker";
            tonicMarker.textContent = "<";

            markerArea.appendChild(tonicMarker);
        }


        // Test marker
        if (index === item.targetIndex) {

            const targetMarker = document.createElement("span");

            targetMarker.className = "target-marker";
            targetMarker.textContent = "▼";

            markerArea.appendChild(targetMarker);
        }


        wrapper.appendChild(markerArea);


        // ----------------------------------------------
        // Hebrew syllable
        // ----------------------------------------------

        const text = document.createElement("span");

        text.className = "syllable-text";

        text.textContent = syllable;

        wrapper.appendChild(text);


        syllables.appendChild(wrapper);
    });


    hebrew.appendChild(syllables);

    card.appendChild(hebrew);


    // --------------------------------------------------
    // Meaning
    // --------------------------------------------------

    const meaning = document.createElement("div");

    meaning.className = "meaning";

    meaning.textContent = item.meaning;

    card.appendChild(meaning);


    // --------------------------------------------------
    // Answer buttons
    // --------------------------------------------------

    const answerButtons = document.createElement("div");

    answerButtons.className = "multi-choose-buttons-holder";


    const answers = [
        ["propretonic", "Propretonic"],
        ["pretonic", "Pretonic"],
        ["tonic", "Tonic"],
        ["posttonic", "Posttonic"]
    ];


    answers.forEach(([value, label]) => {

        const button = document.createElement("button");

        button.className = "multi-choose-buttons";

        button.dataset.answer = value;

        button.textContent = label;


        button.addEventListener("click", () => {

            checkAnswer(
                value,
                button,
                answerButtons,
                card
            );

        });


        answerButtons.appendChild(button);
    });


    card.appendChild(answerButtons);


    // --------------------------------------------------
    // Feedback
    // --------------------------------------------------

    const feedback = document.createElement("div");

    feedback.className = "feedback";

    card.appendChild(feedback);


    questionsElement.appendChild(card);
}


// ==================================================
// Check answer
// ==================================================

function checkAnswer(
    selectedAnswer,
    selectedButton,
    answerButtons,
    card
) {

    const item = questions[currentQuestion];

    const correctAnswer = getAnswer(item);

    const feedback = card.querySelector(".feedback");


    // Prevent another answer
    answerButtons.querySelectorAll("button").forEach(button => {
        button.disabled = true;
    });


    answered++;

    answeredElement.textContent = answered;


    // --------------------------------------------------
    // Correct
    // --------------------------------------------------

    if (selectedAnswer === correctAnswer) {

        score++;

        scoreElement.textContent = score;

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct!";

        feedback.className =
            "feedback correct-feedback";
    }


    // --------------------------------------------------
    // Incorrect
    // --------------------------------------------------

    else {

        selectedButton.classList.add("wrong");


        const correctButton =
            answerButtons.querySelector(
                `[data-answer="${correctAnswer}"]`
            );


        if (correctButton) {
            correctButton.classList.add("correct");
        }


        feedback.textContent =
            `Incorrect — the answer is ${formatAnswer(correctAnswer)}.`;

        feedback.className =
            "feedback wrong-feedback";
    }


    // --------------------------------------------------
    // Next button
    // --------------------------------------------------

    if (currentQuestion < questions.length - 1) {

        const nextButton = document.createElement("button");

        nextButton.className = "next-button";

        nextButton.textContent = "Next";


        nextButton.addEventListener("click", () => {

            currentQuestion++;

            showQuestion();

        });


        card.appendChild(nextButton);

    }

    else {

        finishTest();
    }
}


// ==================================================
// Format answer
// ==================================================

function formatAnswer(answer) {

    return answer.charAt(0).toUpperCase() +
        answer.slice(1);
}


// ==================================================
// Finish test
// ==================================================

function finishTest() {

    messageElement.textContent =
        `Test complete — you scored ${score} out of ${questions.length}.`;

    messageElement.className = "test-complete";
}


// ==================================================
// Start new test
// ==================================================

function startTest() {

    questions = shuffle(tonicData).slice(0, TOTAL_QUESTIONS);

    currentQuestion = 0;

    score = 0;

    answered = 0;


    scoreElement.textContent = "0";

    answeredElement.textContent = "0";

    messageElement.textContent = "";

    messageElement.className = "";


    showQuestion();
}


// ==================================================
// New test button
// ==================================================

resetButton.addEventListener("click", startTest);


// ==================================================
// Start
// ==================================================

startTest();