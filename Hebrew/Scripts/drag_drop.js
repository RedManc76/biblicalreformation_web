/* =====================================================
SHARED DRAG & DROP TEST SCRIPT
===================================================== */

/* =====================================================
PARADIGM CONFIGURATION
===================================================== */

/*

* Each HTML page should define:
*
* window.paradigmSettings = {
*
* 
  audioPrefix: "qal_qatal",
  
*
* 
  paradigmOrder: [
  
* 
      "3ms",
  
* 
      "3fs",
  
* 
      "2ms",
  
* 
      "2fs",
  
* 
      "1cs",
  
* 
      "3p",
  
* 
      "2mp",
  
* 
      "2fp",
  
* 
      "1cp"
  
* 
  ],
  
*
* 
  name: "Qal Qatal"
  
*
* };
*
* The same drag_drop.js can then be used
* for every verbal paradigm.
  */

/* =====================================================
VARIABLES
===================================================== */

let draggedId = null;
let checked = false;

let paradigmAudio = null;
let paradigmAudioIndex = 0;

/* =====================================================
HTML ELEMENTS
===================================================== */

const pronounsEl = document.getElementById("pronouns");
const scoreEl = document.getElementById("score");
const placedEl = document.getElementById("placed");
const messageEl = document.getElementById("message");

/* =====================================================
DEFAULT SETTINGS
===================================================== */

const defaultSettings = {


name: "Hebrew verbal paradigm",

audioPrefix: "",

paradigmOrder: []


};

/*

* Use the settings supplied by the HTML page.
  */

const testSettings = {


...defaultSettings,

...(window.paradigmSettings || {})


};

/* =====================================================
AUDIO
===================================================== */

let formAudio = null;

/*

* Play the audio for one form.
  */

function playFormAudio(type) {


if (!type) return;


/*
 * Stop the whole paradigm.
 */

stopParadigmAudio();


/*
 * Stop previous individual audio.
 */

if (formAudio) {

    formAudio.pause();

    formAudio.currentTime = 0;

    formAudio = null;

}


/*
 * Create the audio filename.
 *
 * Example:
 *
 * ./Audio/qal_qatal_3ms.mp3
 * ./Audio/qal_yiqtol_3ms.mp3
 *
 */

formAudio = new Audio(
    `./Audio/${testSettings.audioPrefix}_${type}.mp3`
);


formAudio.play()
    .catch(error => {

        console.error(
            `Could not play ${testSettings.name} audio for ${type}:`,
            error
        );

    });


}

/* =====================================================
STOP PARADIGM AUDIO
===================================================== */

function stopParadigmAudio() {


if (paradigmAudio) {

    paradigmAudio.pause();

    paradigmAudio.currentTime = 0;

    paradigmAudio = null;

}

paradigmAudioIndex = testSettings.paradigmOrder.length;


}

/* =====================================================
PLAY WHOLE PARADIGM
===================================================== */

function playParadigmAudio() {


/*
 * Stop anything already playing.
 */

stopParadigmAudio();


/*
 * Stop individual form audio.
 */

if (formAudio) {

    formAudio.pause();

    formAudio.currentTime = 0;

    formAudio = null;

}


/*
 * Start from the beginning.
 */

paradigmAudioIndex = 0;

playNextParadigmForm();


}

/* =====================================================
PLAY NEXT PARADIGM FORM
===================================================== */

function playNextParadigmForm() {


/*
 * Finished the paradigm.
 */

if (
    paradigmAudioIndex >=
    testSettings.paradigmOrder.length
) {

    paradigmAudio = null;

    return;

}


/*
 * Get the next type.
 */

const type =
    testSettings.paradigmOrder[
        paradigmAudioIndex
    ];


paradigmAudioIndex++;


/*
 * Create audio.
 */

paradigmAudio = new Audio(
    `./Audio/${testSettings.audioPrefix}_${type}.mp3`
);


/*
 * Move to the next form when this
 * recording finishes.
 */

paradigmAudio.addEventListener(
    "ended",
    playNextParadigmForm
);


/*
 * If one file is missing, continue
 * with the next form.
 */

paradigmAudio.addEventListener(
    "error",
    error => {

        console.error(
            `Could not play ${testSettings.name} audio for ${type}:`,
            error
        );

        playNextParadigmForm();

    }
);


paradigmAudio.play()
    .catch(error => {

        console.error(
            `Could not play ${testSettings.name} paradigm:`,
            error
        );

    });


}

/* =====================================================
PARADIGM SPEAKER BUTTON
===================================================== */

const paradigmSpeaker =
document.getElementById("paradigm-speaker");

if (paradigmSpeaker) {


paradigmSpeaker.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        event.stopPropagation();

        playParadigmAudio();

    }
);


}

/* =====================================================
SHUFFLE
===================================================== */

function shuffle(arr) {


return [...arr].sort(
    () => Math.random() - 0.5
);


}

/* =====================================================
CREATE TEST
===================================================== */

function makeTest() {


checked = false;

messageEl.textContent = "";


/*
 * Clear all existing slots.
 */

document
    .querySelectorAll(".slot")
    .forEach(slot => {

        const dropArea =
            slot.querySelector(".drop-area");


        if (dropArea) {

            dropArea.innerHTML = `

                <span class="drop-text">
                    Drop here
                </span>

                <button
                    class="speaker-button"
                    type="button"
                    aria-label="Read Hebrew">

                    🔊

                </button>

            `;

        }


        slot.classList.remove(
            "correct",
            "wrong"
        );

    });


/*
 * Clear drag bank.
 */

pronounsEl.innerHTML = "";


/*
 * Randomise the data.
 */

shuffle(data).forEach(item => {

    const tile =
        document.createElement("div");


    tile.className = "pronoun";

    tile.draggable = true;

    tile.id = item.id;

    tile.dataset.type = item.type;

    tile.textContent = item.heb;


    tile.setAttribute(
        "aria-label",
        item.english
    );


    addDragHandlers(tile);


    pronounsEl.appendChild(tile);

});


updateStats();


}

/* =====================================================
DRAG HANDLERS
===================================================== */

function addDragHandlers(tile) {


/*
 * Desktop drag.
 */

tile.addEventListener(
    "dragstart",
    e => {

        draggedId = tile.id;

        tile.classList.add(
            "dragging"
        );


        e.dataTransfer.effectAllowed =
            "move";


        e.dataTransfer.setData(
            "text/plain",
            tile.id
        );

    }
);


tile.addEventListener(
    "dragend",
    () => {

        tile.classList.remove(
            "dragging"
        );

    }
);


/*
 * Touch / pointer support.
 */

tile.addEventListener(
    "pointerup",
    e => {

        if (
            e.pointerType === "mouse"
        ) {

            return;

        }


        const el =
            document.elementFromPoint(
                e.clientX,
                e.clientY
            );


        const slot =
            el &&
            el.closest(".slot");


        if (slot) {

            placeTile(
                tile,
                slot
            );

        }

    }
);


}

/* =====================================================
DROP HANDLERS
===================================================== */

function addDropHandlers(slot) {


slot.addEventListener(
    "dragover",
    e => {

        e.preventDefault();

        slot.classList.add(
            "dragover"
        );

    }
);


slot.addEventListener(
    "dragleave",
    () => {

        slot.classList.remove(
            "dragover"
        );

    }
);


slot.addEventListener(
    "drop",
    e => {

        e.preventDefault();

        slot.classList.remove(
            "dragover"
        );


        const id =
            e.dataTransfer.getData(
                "text/plain"
            ) ||
            draggedId;


        const tile =
            document.getElementById(id);


        if (tile) {

            placeTile(
                tile,
                slot
            );

        }

    }
);


}

/* =====================================================
PLACE TILE
===================================================== */

function placeTile(tile, slot) {


/*
 * If another tile is already in this slot,
 * return it to the bank.
 */

const old =
    slot.querySelector(".pronoun");


if (
    old &&
    old !== tile
) {

    old.classList.remove(
        "placed"
    );

    pronounsEl.appendChild(old);

}


/*
 * Remove "Drop here".
 */

const dropArea =
    slot.querySelector(
        ".drop-area"
    );


const dropText =
    dropArea.querySelector(
        ".drop-text"
    );


if (dropText) {

    dropText.remove();

}


/*
 * Move tile into slot.
 */

dropArea.prepend(tile);


tile.classList.add(
    "placed"
);


/*
 * Clear previous result.
 */

slot.classList.remove(
    "correct",
    "wrong"
);


updateStats();


}

/* =====================================================
UPDATE STATS
===================================================== */

function updateStats() {


const placed =
    document.querySelectorAll(
        ".slot .pronoun"
    ).length;


placedEl.textContent =
    placed;


scoreEl.textContent =
    checked

        ? document.querySelectorAll(
            ".slot.correct"
        ).length

        : 0;


}

/* =====================================================
CHECK ANSWERS
===================================================== */

document
.getElementById("check")
.addEventListener(
"click",
() => {


        let correct = 0;


        document
            .querySelectorAll(".slot")
            .forEach(slot => {


                const tile =
                    slot.querySelector(
                        ".pronoun"
                    );


                slot.classList.remove(
                    "correct",
                    "wrong"
                );


                if (tile) {

                    if (
                        tile.dataset.type ===
                        slot.dataset.type
                    ) {

                        slot.classList.add(
                            "correct"
                        );

                        correct++;

                    }

                    else {

                        slot.classList.add(
                            "wrong"
                        );

                    }

                }

            });


        checked = true;


        scoreEl.textContent =
            correct;


        const total =
            data.length;


        const placed =
            document.querySelectorAll(
                ".slot .pronoun"
            ).length;


        if (
            placed < total
        ) {

            messageEl.textContent =
                `You have placed ${placed}/${total}. ` +
                `Fill every space before checking ` +
                `the final result.`;

        }


        else if (
            correct === total
        ) {

            messageEl.textContent =
                `Excellent — all ${total} forms are correct!`;

        }


        else {

            messageEl.textContent =
                `${correct}/${total} correct. ` +
                `Red spaces need another look.`;

        }

    }
);


/* =====================================================
RESET
===================================================== */

document
.getElementById("reset")
.addEventListener(
"click",
() => {


        /*
         * If Flashcard mode is active,
         * create a new flashcard test.
         */

        if (
            typeof flashcardMode !==
            "undefined" &&
            flashcardMode
        ) {

            resetFlashcardMode();

        }

        else {

            makeTest();

        }

    }
);


/* =====================================================
SPEAKER BUTTONS
===================================================== */

document.addEventListener(
"click",
function (event) {


    const button =
        event.target.closest(
            ".speaker-button"
        );


    if (!button) return;


    event.preventDefault();

    event.stopPropagation();


    const dropArea =
        button.closest(
            ".drop-area"
        );


    if (!dropArea) return;


    /*
     * Normal drag-and-drop mode:
     * play the audio belonging to the
     * Hebrew tile.
     */

    const tile =
        dropArea.querySelector(
            ".pronoun"
        );


    if (tile) {

        playFormAudio(
            tile.dataset.type
        );

        return;

    }


    /*
     * Flashcard mode.
     */

    const slot =
        button.closest(
            ".slot"
        );


    if (slot) {

        const type =
            slot.dataset.type;


        if (
            dropArea.classList.contains(
                "flashcard-answer"
            )
        ) {

            playFormAudio(type);

        }

    }

}


);

/* =====================================================
INITIALISE SLOTS
===================================================== */

document
.querySelectorAll(".slot")
.forEach(addDropHandlers);

/* =====================================================
START
===================================================== */

makeTest();
