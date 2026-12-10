/* =====================================================
   HEBREW VOWEL CLASSIFICATION TEST
   ===================================================== */

let draggedId = null;
let checked = false;

const bankEl = document.getElementById("vowel-bank");
const scoreEl = document.getElementById("score");
const placedEl = document.getElementById("placed");
const messageEl = document.getElementById("message");


/* =====================================================
   BIN LABELS
   ===================================================== */

const binMessages = {
  "short": "Drop short vowels here",
  "tone-long": "Drop tone long vowels here",
  "historic-long": "Drop historic long vowels here"
};


/* =====================================================
   SHUFFLE
   ===================================================== */

function shuffle(arr) {

  return [...arr].sort(() => Math.random() - 0.5);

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

  document.querySelectorAll(".vowel-bin").forEach(bin => {

    bin.classList.remove(
      "correct",
      "wrong",
      "dragover"
    );


    const dropArea =
      bin.querySelector(".drop-area");


    dropArea.textContent =
      binMessages[bin.dataset.type] ||
      "Drop vowels here";

  });


  /* -----------------------------------------------
     Clear bank
     ----------------------------------------------- */

  bankEl.innerHTML = "";


  /* -----------------------------------------------
     Create shuffled tiles
     ----------------------------------------------- */

  shuffle(data).forEach(item => {

    const tile =
      document.createElement("div");


    tile.className = "vowel-tile";

    tile.draggable = true;

    tile.id = item.id;

    tile.dataset.type = item.type;

    tile.textContent = item.heb;


    tile.setAttribute(
      "aria-label",
      `${item.label}, ${item.english}`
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
      el && el.closest(".vowel-bin");


    if (bin) {

      placeTile(tile, bin);

    }

  });

}


/* =====================================================
   DROP HANDLERS
   ===================================================== */

document
  .querySelectorAll(".vowel-bin")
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
        e.dataTransfer.getData("text/plain") ||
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
      ".vowel-bin .vowel-tile"
    ).length;


  placedEl.textContent = placed;


  if (!checked) {

    scoreEl.textContent = "0";

  }

}


/* =====================================================
   CHECK ANSWERS
   ===================================================== */

document
  .getElementById("check")
  .addEventListener("click", () => {


    let correct = 0;


    document
      .querySelectorAll(".vowel-bin")
      .forEach(bin => {


        bin.classList.remove(
          "correct",
          "wrong"
        );


        const tiles =
          bin.querySelectorAll(
            ".vowel-tile"
          );


        /* -----------------------------------------
           Empty bin
           ----------------------------------------- */

        if (tiles.length === 0) {

          bin.classList.add("wrong");

          return;

        }


        let binCorrect = true;


        /* -----------------------------------------
           Check each tile
           ----------------------------------------- */

        tiles.forEach(tile => {


          if (
            tile.dataset.type ===
            bin.dataset.type
          ) {

            correct++;

          }

          else {

            binCorrect = false;

          }

        });


        /* -----------------------------------------
           Mark bin
           ----------------------------------------- */

        if (binCorrect) {

          bin.classList.add("correct");

        }

        else {

          bin.classList.add("wrong");

        }

      });


    checked = true;


    scoreEl.textContent = correct;


    const total = data.length;


    const placed =
      document.querySelectorAll(
        ".vowel-bin .vowel-tile"
      ).length;


    /* =================================================
       MESSAGE
       ================================================= */

    if (placed < total) {

      messageEl.textContent =
        `You have placed ${placed}/${total}. ` +
        `Place every vowel before checking ` +
        `the final result.`;

    }


    else if (correct === total) {

      messageEl.textContent =
        `Excellent — all ${total} vowels are correct!`;

    }


    else {

      messageEl.textContent =
        `${correct}/${total} correct. ` +
        `Look again at the red bin.`;

    }

  });


/* =====================================================
   RESET
   ===================================================== */

document
  .getElementById("reset")
  .addEventListener("click", () => {

    makeTest();

  });


/* =====================================================
   START
   ===================================================== */

makeTest();