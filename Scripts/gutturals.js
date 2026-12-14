/* =====================================================
   HEBREW GUTTURAL LETTER CLASSIFICATION TEST
   ===================================================== */

let draggedId = null;
let checked = false;

const bankEl =
    document.getElementById("letter-bank");

const scoreEl =
    document.getElementById("score");

const placedEl =
    document.getElementById("placed");

const messageEl =
    document.getElementById("message");


/* =====================================================
   BIN LABELS
   ===================================================== */

const binMessages = {

    "guttural":
        "Drop gutturals here",

    "half-guttural":
        "Drop the half guttural here"

};


/* =====================================================
   SHUFFLE
   ===================================================== */

function shuffle(arr) {

    return [...arr]
        .sort(() => Math.random() - 0.5);

}


/* =====================================================
   CREATE TEST
   ===================================================== */

function makeTest() {

    checked = false;

    messageEl.textContent = "";

    scoreEl.textContent = "0";


    /* -----------------------------------------------
       Clear bins
       ----------------------------------------------- */

    document
        .querySelectorAll(".letter-bin")
        .forEach(bin => {

            bin.classList.remove(
                "correct",
                "wrong",
                "dragover"
            );

            const dropArea =
                bin.querySelector(".drop-area");

            dropArea.textContent =
                binMessages[bin.dataset.type] ||
                "Drop letters here";

        });


    /* -----------------------------------------------
       Clear bank
       ----------------------------------------------- */

    bankEl.innerHTML = "";


    /* -----------------------------------------------
       Create shuffled letters
       ----------------------------------------------- */

    shuffle(data).forEach(item => {

        const tile =
            document.createElement("div");

        tile.className = "letter-tile";

        tile.draggable = true;

        tile.id = item.id;

        tile.dataset.type = item.type;

        tile.textContent = item.heb;

        tile.setAttribute(
            "aria-label",
            item.label
        );

        addDragHandlers(tile);

        bankEl.appendChild(tile);

    });


    updateStats();

}


/* =====================================================
   DRAG HANDLERS
   ===================================================== */

function addDragHandlers(tile) {


    /* -----------------------------------------------
       Mouse drag
       ----------------------------------------------- */

    tile.addEventListener("dragstart", e => {

        draggedId = tile.id;

        tile.classList.add("dragging");

        e.dataTransfer.effectAllowed = "move";

        e.dataTransfer.setData(
            "text/plain",
            tile.id
        );

    });


    tile.addEventListener("dragend", () => {

        tile.classList.remove("dragging");

    });


    /* -----------------------------------------------
       Touch / pointer support
       ----------------------------------------------- */

    tile.addEventListener("pointerup", e => {

        if (e.pointerType === "mouse") {
            return;
        }

        const el =
            document.elementFromPoint(
                e.clientX,
                e.clientY
            );

        const bin =
            el &&
            el.closest(".letter-bin");

        if (bin) {

            placeTile(tile, bin);

        }

    });

}


/* =====================================================
   DROP HANDLERS
   ===================================================== */

document
    .querySelectorAll(".letter-bin")
    .forEach(bin => {

        bin.addEventListener("dragover", e => {

            e.preventDefault();

            bin.classList.add("dragover");

        });


        bin.addEventListener("dragleave", () => {

            bin.classList.remove("dragover");

        });


        bin.addEventListener("drop", e => {

            e.preventDefault();

            bin.classList.remove("dragover");

            const id =
                e.dataTransfer.getData(
                    "text/plain"
                ) ||
                draggedId;

            const tile =
                document.getElementById(id);

            if (tile) {

                placeTile(tile, bin);

            }

        });

    });


/* =====================================================
   PLACE TILE
   ===================================================== */

function placeTile(tile, bin) {

    const dropArea =
        bin.querySelector(".drop-area");


    /* Move tile into bin */

    dropArea.appendChild(tile);

    tile.classList.add("placed");


    /* Remove previous result */

    bin.classList.remove(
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
            ".letter-bin .letter-tile"
        ).length;

    placedEl.textContent = placed;

    if (!checked) {

        scoreEl.textContent = "0";

    }

}


/* =====================================================
   CHECK GUTTURAL BUCKET
   ===================================================== */

function checkGutturals(bin) {

    const tiles =
        bin.querySelectorAll(
            ".letter-tile"
        );

    const expected = [
        "aleph",
        "he",
        "chet",
        "ayin"
    ];

    const actual =
        [...tiles].map(
            tile => tile.id
        );


    return (
        actual.length === expected.length &&
        expected.every(
            id => actual.includes(id)
        )
    );

}


/* =====================================================
   CHECK HALF GUTTURAL BUCKET
   ===================================================== */

function checkHalfGuttural(bin) {

    const tiles =
        bin.querySelectorAll(
            ".letter-tile"
        );


    return (
        tiles.length === 1 &&
        tiles[0].id === "resh"
    );

}


/* =====================================================
   CHECK ANSWERS
   ===================================================== */

document
    .getElementById("check")
    .addEventListener("click", () => {

        let correct = 0;


        /* -----------------------------------------------
           GUTTURALS
           ----------------------------------------------- */

        const gutturalBin =
            document.querySelector(
                '.letter-bin[data-type="guttural"]'
            );

        if (checkGutturals(gutturalBin)) {

            gutturalBin.classList.add("correct");

            correct += 4;

        }
        else {

            gutturalBin.classList.add("wrong");

        }


        /* -----------------------------------------------
           HALF GUTTURAL
           ----------------------------------------------- */

        const halfGutturalBin =
            document.querySelector(
                '.letter-bin[data-type="half-guttural"]'
            );

        if (checkHalfGuttural(halfGutturalBin)) {

            halfGutturalBin.classList.add("correct");

            correct += 1;

        }
        else {

            halfGutturalBin.classList.add("wrong");

        }


        checked = true;

        scoreEl.textContent = correct;


        /* =================================================
           MESSAGE
           ================================================= */

        if (correct === 5) {

            messageEl.textContent =
                "Excellent — all five guttural letters are correct!";

        }

        else {

            messageEl.textContent =
                `${correct}/5 correct. Look again at the red bucket.`;

        }

    });

/* =====================================================
   RESET
   ===================================================== */

document
    .getElementById("reset")
    .addEventListener(
        "click",
        () => {

            makeTest();

        }
    );


/* =====================================================
   START
   ===================================================== */

makeTest();