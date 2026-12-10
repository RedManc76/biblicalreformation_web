/* =====================================================
   VARIABLES
   ===================================================== */

let selectedWords = [];

let currentIndex = 0;

let roundNumber = 1;

let roundIncorrectWords = [];

let hintsShown = false;

let currentWord = null;

let answerChecked = false;

let previousProgress = null;

let answerAnimations = [];

let answerAnimationTimeouts = [];

const audioIconEl =
    document.getElementById("audio-icon");

const norm = s =>
    s
        .trim()
        .toLowerCase()
        .replace(
            /[.,;:!?]+$/g,
            ""
        )
        .replace(
            /\s+/g,
            " "
        );


/* =====================================================
   SPACED REPETITION SETTINGS
   ===================================================== */

/*
 * Next review intervals:
 *
 * 1st correct  = 4 hours
 * 2nd correct  = 8 hours
 * 3rd correct  = 16 hours
 * 4th correct  = 24 hours
 * 5th correct  = 48 hours
 * 6th correct  = 96 hours
 * 7th correct  = 168 hours / 7 days
 * 8th+         = 336 hours / 14 days
 */

const REVIEW_INTERVALS_HOURS = [
    20,
    40,
    80,
    120,
    160,
    200,
    250,
    300
];


/* =====================================================
   RESET CHECK BUTTONS
   ===================================================== */

function resetCheckButtons() {

    document.getElementById(
        "check"
    ).style.display =
        "inline-block";


    document.getElementById(
        "markCorrect"
    ).style.display =
        "none";

}


/* =====================================================
   GET PROGRESS
   ===================================================== */

function getProgress() {

    const saved =
        localStorage.getItem(
            "glossOtherProgress"
        );


    if (!saved) {
        return {};
    }


    try {

        return JSON.parse(
            saved
        );

    }
    catch (error) {

        console.error(
            "Could not read gloss progress:",
            error
        );

        return {};

    }

}


/* =====================================================
   SAVE PROGRESS
   ===================================================== */

function saveProgress(progress) {

    localStorage.setItem(
        "glossOtherProgress",
        JSON.stringify(
            progress
        )
    );

}


/* =====================================================
   CREATE / NORMALISE PROGRESS RECORD
   ===================================================== */

/*
 * This also makes the new system compatible with
 * progress created by the old version.
 */

function createProgressRecord(oldStats) {

    if (!oldStats) {

        return {

            correct: 0,

            incorrect: 0,

            successfulReviews: 0,

            incorrectSinceCorrect: 0,

            nextReview: 0,

            lastReviewed: 0

        };

    }


    /*
     * If this is old progress, use its old
     * streak value as the starting number
     * of successful reviews.
     */

    let successfulReviews;


    if (
        typeof oldStats.successfulReviews ===
        "number"
    ) {

        successfulReviews =
            oldStats.successfulReviews;

    }
    else {

        successfulReviews =
            Number(
                oldStats.streak
            ) || 0;

    }


    return {

        correct:
            Number(
                oldStats.correct
            ) || 0,

        incorrect:
            Number(
                oldStats.incorrect
            ) || 0,

        successfulReviews:
            successfulReviews,

        incorrectSinceCorrect:
            Number(
                oldStats.incorrectSinceCorrect
            ) || 0,

        nextReview:
            Number(
                oldStats.nextReview
            ) || 0,

        lastReviewed:
            Number(
                oldStats.lastReviewed
            ) || 0

    };

}


/* =====================================================
   GET REVIEW INTERVAL
   ===================================================== */

function getReviewIntervalHours(
    successfulReviews
) {

    /*
     * successfulReviews will be at least 1
     * when this function is called.
     */

    const index =
        Math.min(
            successfulReviews - 1,
            REVIEW_INTERVALS_HOURS.length - 1
        );


    return REVIEW_INTERVALS_HOURS[
        index
    ];

}


/* =====================================================
   SET NEXT REVIEW
   ===================================================== */

function setNextReview(
    stats,
    successfulReviews
) {

    const hours =
        getReviewIntervalHours(
            successfulReviews
        );


    const milliseconds =
        hours *
        60 *
        60 *
        1000;


    stats.nextReview =
        Date.now() +
        milliseconds;


    stats.lastReviewed =
        Date.now();

}


/* =====================================================
   RECORD TEST RESULT
   ===================================================== */

function recordResult(correct) {

    const progress =
        getProgress();


    /*
     * Create the progress record if
     * necessary.
     */

    const stats =
        createProgressRecord(
            progress[currentWord.id]
        );


    if (correct) {

        /*
         * One successful review.
         */

        stats.correct++;

        stats.successfulReviews++;


        /*
         * A correct answer resets the
         * incorrect-since-correct count.
         */

        stats.incorrectSinceCorrect =
            0;


        /*
         * Move the word forward in
         * the SRS schedule.
         */

        setNextReview(
            stats,
            stats.successfulReviews
        );

    }
    else {

        /*
         * Record the incorrect answer.
         */

        stats.incorrect++;

        stats.incorrectSinceCorrect++;


        /*
         * Reset successful reviews.
         */

        stats.successfulReviews =
            0;


        /*
         * The word is due immediately.
         */

        stats.nextReview =
            0;


        stats.lastReviewed =
            Date.now();

    }


    progress[currentWord.id] =
        stats;


    saveProgress(
        progress
    );

}


/* =====================================================
   GET SELECTED WORDS
   ===================================================== */

const savedSelection =
    localStorage.getItem(
        "glossSelectedWords"
    );


if (!savedSelection) {

    window.location.href =
        "gloss_other_select.html";

}
else {

    const selectedIds =
        JSON.parse(
            savedSelection
        );


    selectedWords =
        selectedIds
            .map(id =>
                gloss_others.find(
                    word =>
                        String(word.id) ===
                        String(id)
                )
            )
            .filter(Boolean);

    roundNumber = 1;

    roundIncorrectWords = [];

    if (
        selectedWords.length === 0
    ) {

        window.location.href =
            "gloss_other_select.html";

    }
    else {

        showWord();

    }

}


/* =====================================================
   SHOW CURRENT WORD
   ===================================================== */

function showWord() {

    stopAnswerAnimations();


    currentWord =
        selectedWords[currentIndex];


    hintsShown = false;

    answerChecked = false;

    previousProgress = null;


    resetCheckButtons();


    document.getElementById(
        "testWord"
    ).textContent =
        currentWord.hebrew;


    document.getElementById(
        "progress"
    ).textContent =
        "Round " +
        roundNumber +
        " — Word " +
        (currentIndex + 1) +
        " of " +
        selectedWords.length;


    document.getElementById(
        "sections"
    ).innerHTML = "";


    document.getElementById(
        "result"
    ).textContent = "";


    document.getElementById(
        "note"
    ).textContent =
        currentWord.notes || "";


    document.getElementById(
        "check"
    ).style.display =
        "inline-block";


    document.getElementById(
        "markCorrect"
    ).style.display =
        "none";


    document.getElementById(
        "hint"
    ).style.display =
        "inline-block";


    document.getElementById(
        "clear"
    ).style.display =
        "inline-block";


    document.getElementById(
        "next"
    ).style.display =
        "inline-block";


    /*
     * Create answer sections.
     */

    Object.entries(
        currentWord.answers
    ).forEach(
        ([group, answers]) => {

            const section =
                document.createElement(
                    "section"
                );


            section.className =
                "section";


            const title =
                document.createElement(
                    "div"
                );


            title.className =
                "title";


            /*
             * Group titles.
             */

            if (group === "prep") {

                title.textContent =
                    "(prep)";

            }
            else if (group === "voc") {

                title.textContent =
                    "(voc)";

            }
            else if (group === "comp") {

                title.textContent =
                    "(comp)";

            }
            else {

                title.textContent =
                    "(" +
                    group +
                    ")";

            }


            /*
             * Answer boxes.
             */

            const boxes =
                document.createElement(
                    "div"
                );


            boxes.className =
                "boxes";


            if (
                answers.length === 2
            ) {

                boxes.classList.add(
                    "two"
                );

            }


            answers.forEach(() => {

                const inputWrapper =
                    document.createElement(
                        "div"
                    );


                inputWrapper.className =
                    "input-wrapper";


                const input =
                    document.createElement(
                        "input"
                    );


                input.type =
                    "text";


                input.autocomplete =
                    "off";


                const answerDisplay =
                    document.createElement(
                        "span"
                    );


                answerDisplay.className =
                    "answer-display";


                inputWrapper.appendChild(
                    input
                );


                inputWrapper.appendChild(
                    answerDisplay
                );


                input.addEventListener(
                    "input",
                    () => {

                        stopAnswerAnimations();


                        input.classList.remove(
                            "correct",
                            "wrong",
                            "cycling"
                        );


                        const display =
                            input.parentElement
                                .querySelector(
                                    ".answer-display"
                                );


                        if (display) {

                            display.classList.remove(
                                "visible"
                            );


                            display.textContent =
                                "";

                        }


                        if (hintsShown) {

                            removeHints();

                            hintsShown =
                                false;


                            document
                                .getElementById(
                                    "result"
                                )
                                .textContent =
                                "";

                        }


                        updateHintVisibility();

                    }
                );


                boxes.appendChild(
                    inputWrapper
                );

            });


            section.appendChild(
                title
            );


            section.appendChild(
                boxes
            );


            document
                .getElementById(
                    "sections"
                )
                .appendChild(
                    section
                );

        }
    );


    updateHintVisibility();

}


/* =====================================================
   CYCLE INCORRECT ANSWERS
   ===================================================== */

function startAnswerAnimations() {

    stopAnswerAnimations();


    const sections = [
        ...document.querySelectorAll(
            "#sections .section"
        )
    ];


    const groups =
        Object.entries(
            currentWord.answers
        );


    sections.forEach(
        (section, index) => {

            const answers =
                groups[index][1];


            const inputs = [
                ...section.querySelectorAll(
                    "input"
                )
            ];


            /*
             * Correct answers already entered.
             */

            const usedAnswers = [];


            inputs.forEach(input => {

                if (
                    input.classList.contains(
                        "correct"
                    )
                ) {

                    const value =
                        norm(
                            input.value
                        );


                    if (value) {

                        usedAnswers.push(
                            value
                        );

                    }

                }

            });


            /*
             * Incorrect boxes.
             */

            const incorrectInputs =
                inputs.filter(input =>
                    input.classList.contains(
                        "wrong"
                    ) &&
                    !input.classList.contains(
                        "hint"
                    )
                );


            /*
             * Remaining correct answers.
             */

            const availableAnswers =
                answers.filter(answer => {

                    const value =
                        norm(answer);


                    const position =
                        usedAnswers.indexOf(
                            value
                        );


                    if (
                        position !== -1
                    ) {

                        usedAnswers.splice(
                            position,
                            1
                        );


                        return false;

                    }


                    return true;

                });


            /*
             * Cycle each incorrect answer.
             */

            incorrectInputs.forEach(
                (
                    input,
                    answerIndex
                ) => {

                    const correctAnswer =
                        availableAnswers[
                        answerIndex
                        ];


                    if (!correctAnswer) {
                        return;
                    }


                    const guessedAnswer =
                        input.value;


                    const wrapper =
                        input.parentElement;


                    const display =
                        wrapper.querySelector(
                            ".answer-display"
                        );


                    if (!display) {
                        return;
                    }


                    let showingCorrect =
                        false;


                    display.textContent =
                        guessedAnswer;


                    display.classList.add(
                        "visible"
                    );


                    input.classList.add(
                        "cycling"
                    );


                    const interval =
                        setInterval(
                            () => {

                                display.classList.remove(
                                    "visible"
                                );


                                const timeout =
                                    setTimeout(
                                        () => {

                                            if (
                                                showingCorrect
                                            ) {

                                                display.textContent =
                                                    guessedAnswer;

                                                showingCorrect =
                                                    false;

                                            }
                                            else {

                                                display.textContent =
                                                    correctAnswer;

                                                showingCorrect =
                                                    true;

                                            }


                                            display.classList.add(
                                                "visible"
                                            );

                                        },
                                        250
                                    );


                                answerAnimationTimeouts.push(
                                    timeout
                                );

                            },
                            2000
                        );


                    answerAnimations.push(
                        interval
                    );

                }
            );

        }
    );

}


/* =====================================================
   STOP ANSWER ANIMATIONS
   ===================================================== */

function stopAnswerAnimations() {

    /*
     * Stop intervals.
     */

    answerAnimations.forEach(
        interval =>
            clearInterval(
                interval
            )
    );


    answerAnimations = [];


    /*
     * Stop waiting timeouts.
     */

    answerAnimationTimeouts.forEach(
        timeout =>
            clearTimeout(
                timeout
            )
    );


    answerAnimationTimeouts = [];


    /*
     * Remove displayed answers.
     */

    document
        .querySelectorAll(
            ".answer-display"
        )
        .forEach(display => {

            display.classList.remove(
                "visible"
            );


            display.textContent =
                "";

        });


    /*
     * Restore normal inputs.
     */

    document
        .querySelectorAll(
            "#sections input"
        )
        .forEach(input => {

            input.classList.remove(
                "cycling"
            );

        });

}


/* =====================================================
   CHECK ONE GROUP
   ===================================================== */

function checkGroup(
    section,
    accepted
) {

    const inputs = [
        ...section.querySelectorAll(
            "input"
        )
    ];


    const remaining =
        accepted.map(
            norm
        );


    let score = 0;


    inputs.forEach(input => {

        input.classList.remove(
            "correct",
            "wrong"
        );


        const value =
            norm(
                input.value
            );


        if (!value) {

            input.classList.add(
                "wrong"
            );


            return;

        }


        const position =
            remaining.indexOf(
                value
            );


        if (
            position >= 0
        ) {

            input.classList.add(
                "correct"
            );


            remaining.splice(
                position,
                1
            );


            score++;

        }
        else {

            input.classList.add(
                "wrong"
            );

        }

    });


    return score;

}


/* =====================================================
   CHECK ANSWERS BUTTON
   ===================================================== */

document.getElementById(
    "check"
).onclick = () => {

    /*
     * Allow Mark Correct after checking.
     */

    document.getElementById(
        "markCorrect"
    ).style.display =
        "inline-block";


    document.getElementById(
        "check"
    ).style.display =
        "none";


    const sections = [
        ...document.querySelectorAll(
            "#sections .section"
        )
    ];


    let score = 0;

    let total = 0;


    sections.forEach(
        (section, index) => {

            const group =
                Object.keys(
                    currentWord.answers
                )[index];


            const accepted =
                currentWord.answers[
                group
                ];


            score +=
                checkGroup(
                    section,
                    accepted
                );


            total +=
                accepted.length;

        }
    );


    const result =
        document.getElementById(
            "result"
        );


    /*
     * Only the first check counts.
     */

    if (!answerChecked) {

        const progress =
            getProgress();


        /*
         * Save the progress BEFORE
         * this question was recorded.
         *
         * Mark Correct uses this to undo
         * the incorrect result if necessary.
         */

        const stats =
            createProgressRecord(
                progress[currentWord.id]
            );


        previousProgress = {

            correct:
                stats.correct,

            incorrect:
                stats.incorrect,

            successfulReviews:
                stats.successfulReviews,

            incorrectSinceCorrect:
                stats.incorrectSinceCorrect,

            nextReview:
                stats.nextReview,

            lastReviewed:
                stats.lastReviewed

        };


        /*
         * Record the actual result.
         */

        recordResult(
            score === total
        );

        if (score !== total) {

            if (
                !roundIncorrectWords.some(
                    word =>
                        String(word.id) ===
                        String(currentWord.id)
                )
            ) {

                roundIncorrectWords.push(
                    currentWord
                );

            }

        }

        answerChecked =
            true;

    }


    /*
     * Correct answer.
     */

    if (
        score === total
    ) {

        result.textContent =
            "Excellent — all " +
            total +
            " glosses are correct!";


        result.style.color =
            "#198754";


        /*
         * Mark Correct is unnecessary because
         * this was already correct.
         */

        document.getElementById(
            "markCorrect"
        ).style.display =
            "none";

    }


    /*
     * Incorrect answer.
     */

    else {

        result.textContent =
            score +
            "/" +
            total +
            " correct. The red boxes need another look.";


        result.style.color =
            "#dc3545";

    }


    startAnswerAnimations();

};


/* =====================================================
   MARK CORRECT BUTTON
   ===================================================== */

document.getElementById(
    "markCorrect"
).onclick = () => {

    stopAnswerAnimations();


    const progress =
        getProgress();


    /*
     * Restore the progress from BEFORE
     * this question was checked.
     */

    if (previousProgress) {

        progress[currentWord.id] = {

            correct:
                previousProgress.correct,

            incorrect:
                previousProgress.incorrect,

            successfulReviews:
                previousProgress.successfulReviews,

            incorrectSinceCorrect:
                previousProgress.incorrectSinceCorrect,

            nextReview:
                previousProgress.nextReview,

            lastReviewed:
                previousProgress.lastReviewed

        };

    }


    /*
     * Now perform exactly ONE normal
     * successful SRS review.
     *
     * This is deliberately the same
     * operation as a genuinely correct
     * answer.
     */

    const stats =
        createProgressRecord(
            progress[currentWord.id]
        );


    stats.correct++;

    stats.successfulReviews++;

    stats.incorrectSinceCorrect =
        0;


    setNextReview(
        stats,
        stats.successfulReviews
    );


    progress[currentWord.id] =
        stats;

    roundIncorrectWords =
        roundIncorrectWords.filter(
            word =>
                String(word.id) !==
                String(currentWord.id)
        );

    saveProgress(
        progress
    );


    /*
     * Hide Mark Correct.
     */

    document.getElementById(
        "markCorrect"
    ).style.display =
        "none";


    /*
     * Restore Check Answers.
     */

    document.getElementById(
        "check"
    ).style.display =
        "inline-block";


    /*
     * Remove cycling answers.
     */

    document
        .querySelectorAll(
            ".answer-display"
        )
        .forEach(display => {

            display.classList.remove(
                "visible"
            );


            display.textContent =
                "";

        });


    /*
     * Make every answer box green.
     */

    document
        .querySelectorAll(
            "#sections input"
        )
        .forEach(input => {

            input.classList.remove(
                "wrong",
                "cycling"
            );


            input.classList.add(
                "correct"
            );

        });


    /*
     * Confirmation.
     */

    const result =
        document.getElementById(
            "result"
        );


    result.textContent =
        "Marked correct — this counts as a normal correct review.";


    result.style.color =
        "#198754";

};


/* =====================================================
   HINT BUTTON
   ===================================================== */

document.getElementById(
    "hint"
).onclick = () => {

    resetCheckButtons();

    stopAnswerAnimations();


    if (!hintsShown) {

        giveHints();


        document.getElementById(
            "result"
        ).textContent =
            "Hint given — the remaining answers have been revealed.";


        document.getElementById(
            "result"
        ).style.color =
            "#b45309";


        hintsShown =
            true;

    }
    else {

        removeHints();


        document.getElementById(
            "result"
        ).textContent =
            "Hints removed.";


        document.getElementById(
            "result"
        ).style.color =
            "#667085";


        hintsShown =
            false;

    }

};


/* =====================================================
   GIVE HINTS
   ===================================================== */

function giveHints() {

    const sections = [
        ...document.querySelectorAll(
            "#sections .section"
        )
    ];


    const groups =
        Object.entries(
            currentWord.answers
        );


    sections.forEach(
        (section, index) => {

            const answers =
                groups[index][1];


            const inputs = [
                ...section.querySelectorAll(
                    "input"
                )
            ];


            /*
             * Find correct answers already entered.
             */

            const correctAnswers = [];


            inputs.forEach(input => {

                if (
                    !input.classList.contains(
                        "hint"
                    )
                ) {

                    const value =
                        norm(
                            input.value
                        );


                    if (
                        value &&
                        answers
                            .map(norm)
                            .includes(value)
                    ) {

                        correctAnswers.push(
                            value
                        );

                    }

                }

            });


            /*
             * Find remaining answers.
             */

            const remaining = [];


            answers.forEach(answer => {

                const value =
                    norm(
                        answer
                    );


                const position =
                    correctAnswers.indexOf(
                        value
                    );


                if (
                    position !== -1
                ) {

                    correctAnswers.splice(
                        position,
                        1
                    );

                }
                else {

                    remaining.push(
                        answer
                    );

                }

            });


            /*
             * Find boxes which are empty
             * or incorrect.
             */

            const availableInputs =
                inputs.filter(input => {

                    if (
                        input.classList.contains(
                            "hint"
                        )
                    ) {

                        return false;

                    }


                    const value =
                        norm(
                            input.value
                        );


                    if (!value) {
                        return true;
                    }


                    return !answers
                        .map(norm)
                        .includes(value);

                });


            /*
             * Fill them with hints.
             */

            let hintIndex =
                0;


            availableInputs.forEach(
                input => {

                    if (
                        hintIndex <
                        remaining.length
                    ) {

                        input.value =
                            remaining[
                            hintIndex
                            ];


                        input.classList.remove(
                            "wrong"
                        );


                        input.classList.add(
                            "hint"
                        );


                        hintIndex++;

                    }

                }
            );

        }
    );

}


/* =====================================================
   REMOVE HINTS
   ===================================================== */

function removeHints() {

    document
        .querySelectorAll(
            "#sections input.hint"
        )
        .forEach(input => {

            input.value =
                "";


            input.classList.remove(
                "hint"
            );

        });


    updateHintVisibility();

}

/* =====================================================
MANUAL AUDIO REPLAY
===================================================== */
audioIconEl.addEventListener("click", (event) => {
    // Stop the click from traveling up and flipping the card
    event.stopPropagation(); 
    
    if (currentWord && currentWord.hebrew) {
        speakHebrew(currentWord.hebrew);
    }
});


/* =====================================================
   UPDATE HINT BUTTON VISIBILITY
   ===================================================== */

function updateHintVisibility() {

    const inputs = [
        ...document.querySelectorAll(
            "#sections input"
        )
    ];


    const anyEmpty =
        inputs.some(
            input =>
                input.value.trim() === ""
        );


    document.getElementById(
        "hint"
    ).style.display =
        anyEmpty
            ? "inline-block"
            : "none";

}


/* =====================================================
   CLEAR ANSWERS BUTTON
   ===================================================== */

document.getElementById(
    "clear"
).onclick = () => {

    stopAnswerAnimations();


    /*
     * Clear entered answers.
     */

    document
        .querySelectorAll(
            "#sections input"
        )
        .forEach(input => {

            input.value =
                "";


            input.classList.remove(
                "correct",
                "wrong",
                "hint",
                "cycling"
            );

        });


    /*
     * Clear answer displays.
     */

    document
        .querySelectorAll(
            ".answer-display"
        )
        .forEach(display => {

            display.textContent =
                "";


            display.classList.remove(
                "visible"
            );

        });


    hintsShown =
        false;


    resetCheckButtons();


    document.getElementById(
        "result"
    ).textContent =
        "";


    updateHintVisibility();

};


/* =====================================================
   NEXT WORD BUTTON
   ===================================================== */

document.getElementById(
    "next"
).onclick = () => {

    stopAnswerAnimations();


    /* -----------------------------------------------
       Move to the next word
       ----------------------------------------------- */

    currentIndex++;


    /* -----------------------------------------------
       More words remain in this round
       ----------------------------------------------- */

    if (
        currentIndex <
        selectedWords.length
    ) {

        showWord();

        return;

    }


    /* =================================================
       END OF ROUND
       ================================================= */

    /* -----------------------------------------------
       All words in this round were correct
       ----------------------------------------------- */

    if (
        roundIncorrectWords.length === 0
    ) {

        document.getElementById(
            "testPage"
        ).style.display =
            "none";

        document.getElementById(
            "finished"
        ).style.display =
            "block";

        return;

    }


    /* -----------------------------------------------
       Start another round with only
       the words that were incorrect
       ----------------------------------------------- */

    selectedWords =
        [...roundIncorrectWords];


    roundIncorrectWords = [];

    roundNumber++;

    currentIndex = 0;


    showWord();

};


/* =====================================================
   EXIT TEST BUTTON
   ===================================================== */

document.getElementById(
    "backToSelection"
).onclick = () => {

    window.location.href =
        "gloss_other_select.html";

};


/* =====================================================
   NEW TEST BUTTON
   ===================================================== */

document.getElementById(
    "newTest"
).onclick = () => {

    localStorage.removeItem(
        "glossSelectedWords"
    );


    window.location.href =
        "gloss_other_select.html";

};