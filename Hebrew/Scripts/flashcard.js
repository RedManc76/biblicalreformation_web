
/* =====================================================
   GENERIC FLASHCARD MODE
   ===================================================== */

let flashcardMode = false;


/* =====================================================
   FLASHCARD BUTTON
   ===================================================== */

const flashcardButton =
    document.getElementById("flashcard");


flashcardButton.addEventListener("click", () => {

    if (flashcardMode) {

        exitFlashcardMode();

    } else {

        enterFlashcardMode();

    }

});


/* =====================================================
   CREATE FLASHCARD CONTENT
   ===================================================== */

function setFlashcardContent(dropArea, text, isAnswer = false) {

    dropArea.innerHTML = `
        <span class="drop-text">${text}</span>
        <button class="speaker-button" type="button" aria-label="Read Hebrew">
            🔊
        </button>
    `;

    dropArea.classList.remove(
        "flashcard-front",
        "flashcard-answer"
    );

    dropArea.classList.add(
        isAnswer
            ? "flashcard-answer"
            : "flashcard-front"
    );

}


/* =====================================================
   ENTER FLASHCARD MODE
   ===================================================== */

function enterFlashcardMode() {

    flashcardMode = true;
    checked = false;

    scoreEl.textContent = "0";
    placedEl.textContent = "0";

    flashcardButton.textContent =
        "Drag and Drop";


    /* Hide the drag bank */

    pronounsEl.style.display = "none";


    /*
     * Turn every slot into a flashcard.
     */

    document
        .querySelectorAll(".slot")
        .forEach(slot => {

            slot.classList.remove(
                "correct",
                "wrong"
            );

            slot.classList.add(
                "flashcard-slot"
            );


            const dropArea =
                slot.querySelector(".drop-area");


            if (!dropArea) return;


            setFlashcardContent(
                dropArea,
                "Click to reveal",
                false
            );


            /*
             * Add flashcard click.
             */

            slot.addEventListener(
                "click",
                flashcardClick
            );

        });

}


/* =====================================================
   FLASHCARD CLICK
   ===================================================== */

function flashcardClick(e) {

    /*
     * Do not flip the card when
     * the speaker button is clicked.
     */

    if (e.target.closest(".speaker-button")) {
        return;
    }


    const slot =
        e.currentTarget;


    const dropArea =
        slot.querySelector(".drop-area");


    if (!dropArea) return;


    /*
     * Find the correct answer
     * from the test's data.js.
     */

    const type =
        slot.dataset.type;


    const answer =
        data.find(item =>
            item.type === type
        );


    if (!answer) return;


    /*
     * Turn the card back over.
     */

    if (
        slot.classList.contains(
            "flashcard-flipped"
        )
    ) {

        setFlashcardContent(
            dropArea,
            "Click to reveal",
            false
        );


        slot.classList.remove(
            "flashcard-flipped"
        );


        return;

    }


    /*
     * Reveal the Hebrew answer.
     */

    setFlashcardContent(
        dropArea,
        answer.heb,
        true
    );


    slot.classList.add(
        "flashcard-flipped"
    );

}


/* =====================================================
   RESET FLASHCARD TEST
   ===================================================== */

function resetFlashcardMode() {

    /*
     * Remove any revealed answers.
     */

    document
        .querySelectorAll(".slot")
        .forEach(slot => {

            slot.classList.remove(
                "correct",
                "wrong",
                "flashcard-flipped"
            );


            const dropArea =
                slot.querySelector(".drop-area");


            if (dropArea) {

                setFlashcardContent(
                    dropArea,
                    "Click to reveal",
                    false
                );

            }

        });


    /*
     * Make sure all slots remain
     * in flashcard mode.
     */

    pronounsEl.style.display = "none";


    /*
     * Clear any previous message.
     */

    messageEl.textContent = "";

}


/* =====================================================
   EXIT FLASHCARD MODE
   ===================================================== */

function exitFlashcardMode() {

    flashcardMode = false;

    flashcardButton.textContent =
        "Flashcard";


    /*
     * Show the drag bank.
     */

    pronounsEl.style.display = "";


    /*
     * Remove flashcard mode
     * from every slot.
     */

    document
        .querySelectorAll(".slot")
        .forEach(slot => {

            slot.classList.remove(
                "flashcard-slot",
                "flashcard-flipped"
            );


            const dropArea =
                slot.querySelector(".drop-area");


            if (dropArea) {

                dropArea.innerHTML = `
                    <span class="drop-text">Drop here</span>
                    <button class="speaker-button" type="button" aria-label="Read Hebrew">
                        🔊
                    </button>
                `;


                dropArea.classList.remove(
                    "flashcard-front",
                    "flashcard-answer"
                );

            }


            slot.removeEventListener(
                "click",
                flashcardClick
            );

        });


    /*
     * Start a new drag-and-drop test.
     */

    makeTest();

}
