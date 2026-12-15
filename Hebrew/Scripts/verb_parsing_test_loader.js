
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

/* =====================================================
   LOAD TEST SCRIPT
   ===================================================== */

function loadTestScript() {
  const testScript = document.createElement("script");

  testScript.src = "./Scripts/verb_parsing.js";

  testScript.onerror = () => {
    console.error("Could not load verb_parsing.js");
  };

  document.body.appendChild(testScript);
}

/* =====================================================
   LOAD SELECTED DATASET
   ===================================================== */

if (selectedMode === "standard") {

  // Standard dataset remains a JavaScript file.

  const dataScript = document.createElement("script");

  dataScript.src = "./Data/verb_parsing_standard.js";

  dataScript.onload = () => {
    console.log("Loaded standard test dataset");

    loadTestScript();
  };

  dataScript.onerror = () => {
    console.error(
      "Unable to load standard dataset:",
      dataScript.src
    );
  };

  document.body.appendChild(dataScript);

} else {

  // Bible dataset is JSON.
  // verb_parsing.js must fetch and parse it.

  console.log("Bible test dataset selected");

  loadTestScript();
}
