/* =====================================================
   BIBLE VOCABULARY — SPACED REPETITION SELECTION
   ===================================================== */


/* =====================================================
   ALL BIBLE VOCABULARY WORDS
   ===================================================== */

/*
 * bible_Data contains separate arrays for each story.
 *
 * Flatten them into one array so this page can work
 * with individual vocabulary words.
 */

const allBibleWords =
    bible_Data.flat();


/* =====================================================
   SRS
   ===================================================== */

/*
 * 1st  = 20 hours
 * 2nd  = 40 hours
 * 3rd  = 80 hours
 * 4th  = 120 hours
 * 5th  = 160 hours
 * 6th  = 200 hours
 * 7th  = 250 hours
 * 8th+ = 300 hours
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


const REVIEW_STORAGE_KEY =
    "bibleVocabReview";


const PROGRESS_STORAGE_KEY =
    "bibleVocabProgress";


const SELECTED_STORAGE_KEY =
    "bibleVocabSelectedWords";


/* =====================================================
   STATE
   ===================================================== */

let selectedWords = [];

let maxWords = 5;

let deleteMode = false;


/* =====================================================
   SELECTION MODE
   ===================================================== */

const SELECTION_MODES = [
    "Learnt",
    "Least Learnt",
    "Hardest",
    "Most Attempts"
];


let selectionModeIndex = 0;


/* =====================================================
   REVIEW WORD LIST
   ===================================================== */

function getReviewWords() {

    try {

        const saved =
            localStorage.getItem(
                REVIEW_STORAGE_KEY
            );


        if (!saved) {
            return [];
        }


        const parsed =
            JSON.parse(saved);


        return Array.isArray(parsed)
            ? parsed
            : [];

    } catch (error) {

        console.error(
            "Could not read Bible vocabulary:",
            error
        );

        return [];

    }

}


function saveReviewWords(ids) {

    localStorage.setItem(
        REVIEW_STORAGE_KEY,
        JSON.stringify(ids)
    );

}


/* =====================================================
   PROGRESS
   ===================================================== */

function getProgress() {

    const saved =
        localStorage.getItem(
            PROGRESS_STORAGE_KEY
        );


    if (!saved) {
        return {};
    }


    try {

        return JSON.parse(saved);

    } catch (error) {

        console.error(
            "Could not read Bible vocabulary progress:",
            error
        );

        return {};

    }

}


function saveProgress(progress) {

    localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(progress)
    );

}


/* =====================================================
   SUCCESSFUL REVIEWS
   ===================================================== */

function getSuccessfulReviews(stats) {

    if (!stats) {
        return 0;
    }


    if (
        typeof stats.successfulReviews ===
        "number"
    ) {

        return stats.successfulReviews;

    }


    if (
        typeof stats.streak ===
        "number"
    ) {

        return stats.streak;

    }


    return 0;

}


/* =====================================================
   CURRENT SRS INTERVAL
   ===================================================== */

function getCurrentIntervalHours(stats) {

    const successfulReviews =
        getSuccessfulReviews(stats);


    if (successfulReviews <= 0) {

        return REVIEW_INTERVALS_HOURS[0];

    }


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
   IS DUE
   ===================================================== */

function isDue(
    word,
    progress,
    now = Date.now()
) {

    const stats =
        progress[word.id];


    if (!stats) {
        return true;
    }


    if (!stats.nextReview) {
        return true;
    }


    return stats.nextReview <= now;

}


/* =====================================================
   INCORRECT SINCE CORRECT
   ===================================================== */

function getIncorrectSinceCorrect(stats) {

    if (!stats) {
        return 0;
    }


    if (
        typeof stats.incorrectSinceCorrect ===
        "number"
    ) {

        return stats.incorrectSinceCorrect;

    }


    return 0;

}


/* =====================================================
   SELECTION MODE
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


    /* =================================================
       LEARNT
       ================================================= */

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


            if (
                aInterval !==
                bInterval
            ) {

                return (
                    bInterval -
                    aInterval
                );

            }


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


            return aNext - bNext;

        });


        return dueWords;

    }


    /* =================================================
       LEAST LEARNT
       ================================================= */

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


            return aNext - bNext;

        });


        return dueWords;

    }


    /* =================================================
       HARDEST
       ================================================= */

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


    /* =================================================
       MOST ATTEMPTS
       ================================================= */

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
   CREATE WORD GRID
   ===================================================== */

function createWordGrid() {

    const grid =
        document.getElementById(
            "wordGrid"
        );


    grid.innerHTML = "";


    const reviewIds =
        getReviewWords();


    const progress =
        getProgress();


    /*
     * Only words that have been marked
     * for vocabulary review appear here.
     */

    const reviewWords =
        allBibleWords.filter(word =>
            reviewIds.some(
                id =>
                    String(id) ===
                    String(word.id)
            )
        );


    reviewWords.forEach(word => {

        const button =
            document.createElement(
                "button"
            );


        button.className =
            "word-choice excluded";


        button.dataset.id =
            word.id;


        /* =================================================
           HEBREW
           ================================================= */

        const hebrew =
            document.createElement(
                "span"
            );


        hebrew.className =
            "hebrew-word";


        hebrew.textContent =
            word.root || word.heb;


        button.appendChild(
            hebrew
        );


        /* =================================================
           SRS STATUS
           ================================================= */

        const status =
            document.createElement(
                "span"
            );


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


        /* =================================================
           DELETE CROSS
           ================================================= */

        if (deleteMode) {

            const cross =
                document.createElement(
                    "span"
                );


            cross.className =
                "delete-cross";


            cross.textContent =
                "×";


            cross.title =
                "Delete word";


            cross.onclick =
                event => {

                    event.stopPropagation();

                    deleteWord(
                        word.id
                    );

                };


            button.appendChild(
                cross
            );

        }


        /* =================================================
           MANUAL SELECTION
           ================================================= */

        button.onclick = () => {

            if (deleteMode) {
                return;
            }


            if (
                button.classList.contains(
                    "selected"
                )
            ) {

                button.classList.remove(
                    "selected"
                );

                button.classList.add(
                    "excluded"
                );

            } else {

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


    const intervalHours =
        getCurrentIntervalHours(
            stats
        );


    const interval =
        formatInterval(
            intervalHours
        );


    const due =
        !stats ||
        !stats.nextReview ||
        stats.nextReview <= Date.now();


    if (due) {

        button.classList.add(
            "progress-red-1"
        );


        element.textContent =
            " " + interval;


        return;

    }


    button.classList.add(
        "progress-correct"
    );


    element.textContent =
        " " + interval;

}


/* =====================================================
   SELECT DUE WORDS
   ===================================================== */

function selectDueWords() {

    const progress =
        getProgress();


    const reviewIds =
        getReviewWords();


    const now =
        Date.now();


    let dueWords =
        allBibleWords.filter(word => {

            const isInReview =
                reviewIds.some(
                    id =>
                        String(id) ===
                        String(word.id)
                );


            return (
                isInReview &&
                isDue(
                    word,
                    progress,
                    now
                )
            );

        });


    dueWords =
        sortDueWords(
            dueWords,
            progress
        );


    /*
     * Clear current selections.
     */

    document
        .querySelectorAll(
            ".word-choice"
        )
        .forEach(button => {

            button.classList.remove(
                "selected"
            );

            button.classList.add(
                "excluded"
            );

        });


    /*
     * Automatically select up to Max Words.
     */

    dueWords
        .slice(
            0,
            maxWords
        )
        .forEach(word => {

            const button =
                Array.from(
                    document.querySelectorAll(
                        ".word-choice"
                    )
                ).find(
                    element =>
                        String(
                            element.dataset.id
                        ) ===
                        String(word.id)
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
   UPDATE SELECTION COUNT
   ===================================================== */

function updateSelectedCount() {

    const selected =
        document.querySelectorAll(
            ".word-choice.selected"
        ).length;


    const reviewIds =
        getReviewWords();


    const progress =
        getProgress();


    const due =
        allBibleWords.filter(word => {

            const inReview =
                reviewIds.some(
                    id =>
                        String(id) ===
                        String(word.id)
                );


            return (
                inReview &&
                isDue(
                    word,
                    progress
                )
            );

        }).length;


    document.getElementById(
        "selectedCount"
    ).textContent =
        selected +
        " selected • " +
        due +
        " due";

}


/* =====================================================
   SELECTION MODE
   ===================================================== */

const selectionModeButton =
    document.getElementById(
        "selectionMode"
    );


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


    selectDueWords();

};


/* =====================================================
   RANDOM
   ===================================================== */

document.getElementById(
    "randomWords"
).onclick = () => {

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


    buttons.forEach(button => {

        grid.appendChild(
            button
        );

    });

};


/* =====================================================
   MAX WORDS
   ===================================================== */

document.getElementById(
    "maxWords"
).onclick = () => {

    const progress =
        getProgress();


    const now =
        Date.now();


    const reviewIds =
        getReviewWords();


    const dueCount =
        allBibleWords.filter(word => {

            const isInReview =
                reviewIds.some(
                    id =>
                        String(id) ===
                        String(word.id)
                );


            return (
                isInReview &&
                isDue(
                    word,
                    progress,
                    now
                )
            );

        }).length;


    /* No due words */

    if (dueCount === 0) {

        maxWords = 0;

    }


    /* Already at the maximum — reset to 5 */

    else if (maxWords >= dueCount) {

        maxWords =
            Math.min(
                5,
                dueCount
            );

    }


    /* Increase by 5, but never exceed due count */

    else {

        maxWords =
            Math.min(
                maxWords + 5,
                dueCount
            );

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
            "Are you sure you want to reset all Bible vocabulary progress?"
        );


    if (!confirmed) {
        return;
    }


    /*
     * Reset SRS progress only.
     *
     * The vocabulary review list remains.
     */

    localStorage.removeItem(
        PROGRESS_STORAGE_KEY
    );


    createWordGrid();

    selectDueWords();

};


/* =====================================================
   DELETE WORD
   ===================================================== */

function deleteWord(wordId) {

    let reviewIds =
        getReviewWords();


    reviewIds =
        reviewIds.filter(
            id =>
                String(id) !==
                String(wordId)
        );


    saveReviewWords(
        reviewIds
    );


    /*
     * Remove SRS progress.
     */

    const progress =
        getProgress();


    delete progress[wordId];


    saveProgress(
        progress
    );


    /*
     * Rebuild the page.
     */

    createWordGrid();

    selectDueWords();

}


/* =====================================================
   DELETE MODE
   ===================================================== */

document.getElementById(
    "deleteWords"
).onclick =
    enableDeleteMode;


function enableDeleteMode() {

    deleteMode =
        !deleteMode;


    const deleteButton =
        document.getElementById(
            "deleteWords"
        );


    if (deleteMode) {

        deleteButton.classList.add(
            "active"
        );


        deleteButton.textContent =
            "Done";

    } else {

        deleteButton.classList.remove(
            "active"
        );


        deleteButton.textContent =
            "Delete";

    }


    createWordGrid();

}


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
                allBibleWords.find(
                    item =>
                        String(item.id) ===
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


    /*
     * Save only the IDs.
     *
     * The test page will reconstruct
     * the words from all Bible data files.
     */

    localStorage.setItem(
        SELECTED_STORAGE_KEY,
        JSON.stringify(
            selectedWords.map(
                word =>
                    word.id
            )
        )
    );


    window.location.href =
        "bible_vocab_test.html";

};


/* =====================================================
   INITIALISE
   ===================================================== */

createWordGrid();

selectDueWords();