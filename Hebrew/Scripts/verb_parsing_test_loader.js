
/* =====================================================
   HEBREW VERB PARSING — TEST DATASET LOADER
   ===================================================== */

const datasetKey = "verbParsingDataset";

let selectedMode = localStorage.getItem(datasetKey) || "standard";

// Validate the saved selection.
if (selectedMode !== "standard" && selectedMode !== "bible") {
  selectedMode = "standard";
  localStorage.setItem(datasetKey, selectedMode);
}

const dataFile =
  selectedMode === "bible"
    ? "./Data/verb_parsing_bible.js"
    : "./Data/verb_parsing_standard.js";

/* Load the selected dataset first */

const dataScript = document.createElement("script");

dataScript.src = dataFile;

dataScript.onload = () => {
  console.log("Loaded test dataset:", selectedMode);

  const testScript = document.createElement("script");

  testScript.src = "./Scripts/verb_parsing.js";

  testScript.onerror = () => {
    console.error("Could not load verb_parsing.js");
  };

  document.body.appendChild(testScript);
};

dataScript.onerror = () => {
  console.error("Unable to load dataset:", dataFile);
};

document.body.appendChild(dataScript);
