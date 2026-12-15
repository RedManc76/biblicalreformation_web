
/* =====================================================
   HEBREW VERB PARSING — DATASET LOADER
   ===================================================== */

const datasetKey = "verbParsingDataset";

let selectedMode = localStorage.getItem(datasetKey) || "standard";

// Validate the saved selection.
if (selectedMode !== "standard" && selectedMode !== "bible") {
  selectedMode = "standard";
  localStorage.setItem(datasetKey, selectedMode);
}

/* =====================================================
   DATASET SWITCH
   ===================================================== */

const standardButton = document.getElementById("standardMode");
const bibleButton = document.getElementById("bibleMode");

function updateDatasetSwitch() {
  if (!standardButton || !bibleButton) return;

  standardButton.classList.toggle(
    "active",
    selectedMode === "standard"
  );

  bibleButton.classList.toggle(
    "active",
    selectedMode === "bible"
  );

  standardButton.setAttribute(
    "aria-pressed",
    selectedMode === "standard"
  );

  bibleButton.setAttribute(
    "aria-pressed",
    selectedMode === "bible"
  );
}

function changeDataset(mode) {
  if (selectedMode === mode) return;

  localStorage.setItem(datasetKey, mode);
  window.location.reload();
}

standardButton?.addEventListener("click", () => {
  changeDataset("standard");
});

bibleButton?.addEventListener("click", () => {
  changeDataset("bible");
});

updateDatasetSwitch();

/* =====================================================
   LOAD SELECTION SCRIPT
   ===================================================== */

function loadSelectionScript() {
  const selectionScript = document.createElement("script");

  selectionScript.src = "./Scripts/verb_parsing_select.js";

  selectionScript.onerror = () => {
    console.error(
      "Could not load verb_parsing_select.js"
    );
  };

  document.body.appendChild(selectionScript);
}

/* =====================================================
   LOAD SELECTED DATASET
   ===================================================== */

if (selectedMode === "standard") {

  // Standard dataset remains a JavaScript file.

  const dataScript = document.createElement("script");

  dataScript.src = "./Data/verb_parsing_standard.js";

  dataScript.onload = () => {
    console.log("Loaded standard dataset");

    loadSelectionScript();
  };

  dataScript.onerror = () => {
    console.error(
      "Could not load standard dataset:",
      dataScript.src
    );
  };

  document.body.appendChild(dataScript);

} else {

  // Bible dataset is JSON.
  // The selection script fetches and parses it.

  console.log(
    "Bible dataset selected — loading JSON through selection script"
  );

  loadSelectionScript();
}
