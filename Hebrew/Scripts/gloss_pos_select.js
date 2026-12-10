/* =====================================================
   HEBREW GLOSS TEST — SPACED REPETITION SELECTION
   ===================================================== */

/*
 * Spaced-repetition intervals.
 *
 * 1st  = 4 hours
 * 2nd  = 8 hours
 * 3rd  = 16 hours
 * 4th  = 1 day
 * 5th  = 2 days
 * 6th  = 4 days
 * 7th  = 7 days
 * 8th+ = 14 days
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

let selectedWords = [];
let maxWords = 5;


/* =====================================================
   SELECTION MODE
   ===================================================== */

/*
 * The selection mode cycles through:
 *
 * Learnt
 * Least Learnt
 * Hardest
 */

const SELECTION_MODES = [
    "Learnt",
    "Least Learnt",
    "Hardest",
    "Most Attempts"
];

let selectionModeIndex = 0;


/* =====================================================
   PROGRESS
   ===================================================== */

function getProgress() {

    const saved =
        localStorage.getItem("glossProgress");

    if (!saved) {
        return {};
    }

    try {

        return JSON.parse(saved);

    }
    catch (error) {

        console.error(
            "Could not read gloss progress:",
            error
        );

        return {};

    }

}


function saveProgress(progress) {

    localStorage.setItem(
        "glossProgress",
        JSON.stringify(progress)
    );

}


/* =====================================================
   GET SUCCESSFUL REVIEWS
   ===================================================== */

function getSuccessfulReviews(stats) {

    if (!stats) {
        return 0;
    }

    /*
     * New SRS system.
     */

    if (
        typeof stats.successfulReviews === "number"
    ) {

        return stats.successfulReviews;

    }

    /*
     * Allow old streak data to continue
     * working if it is still present.
     */

    if (
        typeof stats.streak === "number"
    ) {

        return stats.streak;

    }

    return 0;

}


/* =====================================================
   GET CURRENT INTERVAL
   ===================================================== */

function getCurrentIntervalHours(stats) {

    const successfulReviews =
        getSuccessfulReviews(stats);


    /*
     * New words have not yet been reviewed.
     * Their first interval is 4 hours.
     */

    if (successfulReviews <= 0) {

        return REVIEW_INTERVALS_HOURS[0];

    }


    /*
     * Find the interval reached by the
     * current number of successful reviews.
     */

    const index =
        Math.min(
            successfulReviews - 1,
            REVIEW_INTERVALS_HOURS.length - 1
        );


    return REVIEW_INTERVALS_HOURS[index];

}


/* =====================================================
   FORMAT INTERVAL
   ===================================================== */


function formatInterval(hours) {

    if (hours < 24) {

        return hours + "h";

    }


    return Math.round(hours / 24) + "d";

}


/* =====================================================
   CHECK WHETHER WORD IS DUE
   ===================================================== */

function isDue(
    word,
    progress,
    now = Date.now()
) {

    const stats =
        progress[word.id];


    /*
     * New words are due immediately.
     */

    if (!stats) {
        return true;
    }


    /*
     * No nextReview means due immediately.
     */

    if (!stats.nextReview) {
        return true;
    }


    return stats.nextReview <= now;

}


/* =====================================================
   CREATE WORD GRID
   ===================================================== */

function createWordGrid() {

    const grid =
        document.getElementById("wordGrid");

    grid.innerHTML = "";


    const progress =
        getProgress();


    gloss_pos.forEach(word => {

        const button =
            document.createElement("button");


        button.className =
            "word-choice excluded";


        button.dataset.id =
            word.id;


        /*
         * Hebrew word.
         */

        const hebrew =
            document.createElement("span");


        hebrew.className =
            "hebrew-word";


        hebrew.textContent =
            word.hebrew;


        button.appendChild(
            hebrew
        );


        /*
         * SRS interval/status.
         */

        const status =
            document.createElement("span");


        status.className =
            "word-progress";


        updateProgressDisplay(
            button,
            status,
            progress[word.id]
        );


        button.appendChild(
            status
        );


        /*
         * Manual selection.
         */

        button.onclick = () => {

            if (
                button.classList.contains("selected")
            ) {

                button.classList.remove(
                    "selected"
                );

                button.classList.add(
                    "excluded"
                );

            }
            else {

                button.classList.remove(
                    "excluded"
                );

                button.classList.add(
                    "selected"
                );

            }


            updateSelectedCount();

        };


        grid.appendChild(
            button
        );

    });


    updateSelectedCount();

}


/* =====================================================
   DISPLAY SRS STATUS
   ===================================================== */

function updateProgressDisplay(
    button,
    element,
    stats
) {

    button.classList.remove(
        "progress-correct",
        "progress-red-1",
        "progress-red-2",
        "progress-red-3",
        "progress-red-4",
        "progress-red-5"
    );


    const now =
        Date.now();


    const intervalHours =
        getCurrentIntervalHours(stats);


    const interval =
        formatInterval(
            intervalHours
        );


    /*
     * DUE = RED
     */

    if (
        !stats ||
        !stats.nextReview ||
        stats.nextReview <= now
    ) {

        button.classList.add(
            "progress-red-1"
        );


        element.textContent =
            " " +
            interval;


        return;

    }


    /*
     * NOT DUE = GREEN
     */

    button.classList.add(
        "progress-correct"
    );


    element.textContent =
        " · " +
        interval;

}


/* =====================================================
   GET INCORRECT SINCE LAST CORRECT
   ===================================================== */

function getIncorrectSinceCorrect(stats) {

    if (!stats) {
        return 0;
    }


    if (
        typeof stats.incorrectSinceCorrect === "number"
    ) {

        return stats.incorrectSinceCorrect;

    }


    return 0;

}


/* =====================================================
   GET CURRENT SELECTION MODE
   ===================================================== */

function getSelectionMode() {

    return SELECTION_MODES[
        selectionModeIndex
    ];

}


/* =====================================================
   SORT DUE WORDS
   ===================================================== */

function sortDueWords(
    dueWords,
    progress
) {

    const mode =
        getSelectionMode();


    /* 
     * LEARNT
     *
     * Longest interval first.
     * If intervals are equal, most attempts first.
     */

    if (mode === "Learnt") {

        dueWords.sort((a, b) => {

            const aStats =
                progress[a.id];

            const bStats =
                progress[b.id];


            const aInterval =
                getCurrentIntervalHours(
                    aStats
                );

            const bInterval =
                getCurrentIntervalHours(
                    bStats
                );


            /*
             * Greatest interval first.
             */

            if (
                aInterval !==
                bInterval
            ) {

                return (
                    bInterval -
                    aInterval
                );

            }


            /*
             * If the interval is the same,
             * most attempts first.
             *
             * Attempts = correct + incorrect.
             */

            const aAttempts =
                aStats
                    ? (Number(aStats.correct) || 0) +
                    (Number(aStats.incorrect) || 0)
                    : 0;

            const bAttempts =
                bStats
                    ? (Number(bStats.correct) || 0) +
                    (Number(bStats.incorrect) || 0)
                    : 0;


            if (
                aAttempts !==
                bAttempts
            ) {

                return (
                    bAttempts -
                    aAttempts
                );

            }


            /*
             * If both interval and attempts
             * are equal, oldest due first.
             */

            const aNext =
                aStats &&
                    aStats.nextReview
                    ? aStats.nextReview
                    : 0;

            const bNext =
                bStats &&
                    bStats.nextReview
                    ? bStats.nextReview
                    : 0;


            return (
                aNext -
                bNext
            );

        });


        return dueWords;

    }


    /*
     * LEAST LEARNT
     *
     * Shortest current interval first.
     *
     * Example:
     *
     * 4h
     * 8h
     * 16h
     * 1d
     * 2d
     * 4d
     * 7d
     * 14d
     */

    if (mode === "Least Learnt") {

        dueWords.sort((a, b) => {

            const aStats =
                progress[a.id];

            const bStats =
                progress[b.id];


            const aInterval =
                getCurrentIntervalHours(
                    aStats
                );


            const bInterval =
                getCurrentIntervalHours(
                    bStats
                );


            if (
                aInterval !==
                bInterval
            ) {

                return (
                    aInterval -
                    bInterval
                );

            }


            /*
             * If intervals are equal,
             * use oldest review first.
             */

            const aNext =
                aStats &&
                    aStats.nextReview
                    ? aStats.nextReview
                    : 0;


            const bNext =
                bStats &&
                    bStats.nextReview
                    ? bStats.nextReview
                    : 0;


            return (
                aNext -
                bNext
            );

        });


        return dueWords;

    }


    /*
     * HARDEST
     *
     * Most incorrect answers since the
     * last correct answer first.
     */

    if (mode === "Hardest") {

        dueWords.sort((a, b) => {

            const aStats =
                progress[a.id];

            const bStats =
                progress[b.id];


            const aIncorrect =
                getIncorrectSinceCorrect(
                    aStats
                );


            const bIncorrect =
                getIncorrectSinceCorrect(
                    bStats
                );


            if (
                aIncorrect !==
                bIncorrect
            ) {

                return (
                    bIncorrect -
                    aIncorrect
                );

            }


            /*
             * If equally difficult,
             * use least learnt first.
             */

            const aInterval =
                getCurrentIntervalHours(
                    aStats
                );


            const bInterval =
                getCurrentIntervalHours(
                    bStats
                );


            return (
                aInterval -
                bInterval
            );

        });


        return dueWords;

    }

    /*
 * MOST ATTEMPTS
 *
 * Words with the highest total number
 * of attempts are selected first.
 */

    if (mode === "Most Attempts") {

        dueWords.sort((a, b) => {

            const aStats =
                progress[a.id];

            const bStats =
                progress[b.id];


            const aAttempts =
                aStats
                    ? (Number(aStats.correct) || 0) +
                    (Number(aStats.incorrect) || 0)
                    : 0;

            const bAttempts =
                bStats
                    ? (Number(bStats.correct) || 0) +
                    (Number(bStats.incorrect) || 0)
                    : 0;


            if (
                aAttempts !==
                bAttempts
            ) {

                return (
                    bAttempts -
                    aAttempts
                );

            }


            /*
             * If attempts are equal,
             * put the hardest word first.
             */

            const aIncorrect =
                getIncorrectSinceCorrect(
                    aStats
                );

            const bIncorrect =
                getIncorrectSinceCorrect(
                    bStats
                );


            if (
                aIncorrect !==
                bIncorrect
            ) {

                return (
                    bIncorrect -
                    aIncorrect
                );

            }


            /*
             * If still equal, put the
             * least learnt word first.
             */

            const aInterval =
                getCurrentIntervalHours(
                    aStats
                );

            const bInterval =
                getCurrentIntervalHours(
                    bStats
                );


            return (
                aInterval -
                bInterval
            );

        });


        return dueWords;

    }

    return dueWords;

}


/* =====================================================
   AUTOMATIC SRS SELECTION
   ===================================================== */

function selectDueWords() {

    const progress =
        getProgress();


    const now =
        Date.now();


    /*
     * Find all words which are currently due.
     */

    let dueWords =
        gloss_pos.filter(word =>
            isDue(
                word,
                progress,
                now
            )
        );


    /*
     * Sort according to the current mode.
     */

    dueWords =
        sortDueWords(
            dueWords,
            progress
        );


    /*
     * Clear current selections.
     */

    document
        .querySelectorAll(".word-choice")
        .forEach(button => {

            button.classList.remove(
                "selected"
            );

            button.classList.add(
                "excluded"
            );

        });


    /*
     * Select up to Max Words.
     */

    dueWords
        .slice(
            0,
            maxWords
        )
        .forEach(word => {

            const button =
                document.querySelector(
                    '.word-choice[data-id="' +
                    CSS.escape(
                        String(word.id)
                    ) +
                    '"]'
                );


            if (button) {

                button.classList.remove(
                    "excluded"
                );

                button.classList.add(
                    "selected"
                );

            }

        });


    updateSelectedCount();

}


/* =====================================================
   UPDATE SELECTION INFORMATION
   ===================================================== */

function updateSelectedCount() {

    const selected =
        document.querySelectorAll(
            ".word-choice.selected"
        ).length;


    const progress =
        getProgress();


    const due =
        gloss_pos.filter(word =>
            isDue(
                word,
                progress
            )
        ).length;


    document.getElementById(
        "selectedCount"
    ).textContent =
        selected +
        " selected • " +
        due +
        " due";

}


/* =====================================================
   SELECTION MODE BUTTON
   ===================================================== */

const selectionModeButton =
    document.getElementById(
        "selectionMode"
    );


if (selectionModeButton) {

    selectionModeButton.textContent =
        getSelectionMode();


    selectionModeButton.onclick = () => {

        selectionModeIndex++;


        if (
            selectionModeIndex >=
            SELECTION_MODES.length
        ) {

            selectionModeIndex = 0;

        }


        selectionModeButton.textContent =
            getSelectionMode();


        /*
         * Re-sort and re-select the due words.
         */

        selectDueWords();

    };

}


/* =====================================================
   RANDOM BUTTON
   ===================================================== */

const randomButton =
    document.getElementById(
        "randomWords"
    );


if (randomButton) {

    randomButton.onclick = () => {

        const grid =
            document.getElementById(
                "wordGrid"
            );


        const buttons =
            Array.from(
                grid.querySelectorAll(
                    ".word-choice"
                )
            );


        /*
         * Fisher-Yates shuffle.
         *
         * This randomises the actual order
         * of every word on the grid.
         */

        for (
            let i = buttons.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() *
                    (i + 1)
                );


            [
                buttons[i],
                buttons[j]
            ] = [
                    buttons[j],
                    buttons[i]
                ];

        }


        /*
         * Put the shuffled buttons back
         * into the grid.
         */

        buttons.forEach(button => {

            grid.appendChild(
                button
            );

        });

    };

}


/* =====================================================
   MAX WORDS BUTTON
   ===================================================== */

document.getElementById(
    "maxWords"
).onclick = () => {

            const progress =
        getProgress();


    const now =
        Date.now();
        
        let dueWords =
        gloss_pos.filter(word =>
            isDue(
                word,
                progress,
                now
            )
        );

    if (
        maxWords ==
        dueWords.length
    ) {

        maxWords = 0;
    }

    maxWords += 5;

    if (
        maxWords >
        dueWords.length
    ) {
        maxWords = dueWords.length;
    }


    document.getElementById(
        "maxWords"
    ).textContent =
        "Max Words (" +
        maxWords +
        ")";


    selectDueWords();

};


/* =====================================================
   RESET PROGRESS
   ===================================================== */

document.getElementById(
    "resetProgress"
).onclick = () => {

    const confirmed =
        confirm(
            "Are you sure you want to reset all your Hebrew test progress?"
        );


    if (!confirmed) {
        return;
    }


    localStorage.removeItem(
        "glossProgress"
    );


    createWordGrid();

    selectDueWords();

};


/* =====================================================
   START TEST
   ===================================================== */

document.getElementById(
    "startTest"
).onclick = () => {

    selectedWords = [];


    document
        .querySelectorAll(
            ".word-choice.selected"
        )
        .forEach(button => {

            const word =
                gloss_pos.find(
                    w =>
                        String(w.id) ===
                        String(
                            button.dataset.id
                        )
                );


            if (word) {

                selectedWords.push(
                    word
                );

            }

        });


    if (
        selectedWords.length === 0
    ) {

        alert(
            "There are no words selected for this test."
        );

        return;

    }


    localStorage.setItem(
        "glossSelectedWords",
        JSON.stringify(
            selectedWords.map(
                word => word.id
            )
        )
    );


    window.location.href =
        "gloss_pos_test.html";

};


/* =====================================================
   INITIALISE
   ===================================================== */

createWordGrid();

selectDueWords();