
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
  standardButton.classList.toggle("active", selectedMode === "standard");
  bibleButton.classList.toggle("active", selectedMode === "bible");

  standardButton.setAttribute("aria-pressed", selectedMode === "standard");
  bibleButton.setAttribute("aria-pressed", selectedMode === "bible");
}

function changeDataset(mode) {
  if (selectedMode === mode) return;

  localStorage.setItem(datasetKey, mode);
  window.location.reload();
}

standardButton.addEventListener("click", () => {
  changeDataset("standard");
});

bibleButton.addEventListener("click", () => {
  changeDataset("bible");
});

updateDatasetSwitch();

/* =====================================================
   LOAD SELECTED DATASET
   ===================================================== */

const dataScript = document.createElement("script");

if (selectedMode === "bible") {
  dataScript.src = "./Data/verb_parsing_bible.js";
} else {
  dataScript.src = "./Data/verb_parsing_standard.js";
}

dataScript.onload = () => {
  console.log("Loaded dataset:", selectedMode);

  // Load the selection page JavaScript only after
  // the selected dataset has finished loading.

  const selectionScript = document.createElement("script");

  selectionScript.src = "./Scripts/verb_parsing_select.js";

  selectionScript.onerror = () => {
    console.error("Could not load verb_parsing_select.js");
  };

  document.body.appendChild(selectionScript);
};

dataScript.onerror = () => {
  console.error("Could not load dataset:", dataScript.src);
};

document.body.appendChild(dataScript);

