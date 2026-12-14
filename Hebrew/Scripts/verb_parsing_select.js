/* =====================================================
   HEBREW VERB PARSING — TEST SELECTION
   ===================================================== */

/* =====================================================
   DATA
   ===================================================== */

const allQuestions = payload.questions;

const conjugationOptions = payload.dropdownOptions.conjugation;

const stemOptions = payload.dropdownOptions.stem;

const rootClassOptions = [
  "Strong",
  "I-guttural",
  "II-guttural",
  "III-guttural",
  "III-א",
  "III-ה",
  "I-א",
  "I-נ",
  "I-יו",
  "Hollow",
  "Geminate",
];

/* =====================================================
   DATASET-SPECIFIC SELECTION OPTIONS
   ===================================================== */

const datasetMode = localStorage.getItem("verbParsingDataset") || "standard";

if (datasetMode === "standard") {
  document.querySelectorAll(".selection-section").forEach((section) => {
    if (section.querySelector("#additionalOptions")) {
      section.style.display = "none";
    }
  });
}

/* =====================================================
   ADDITIONAL OPTIONS
   ===================================================== */

const additionalOptions = [
  {
    id: "includePrefixes",
    label: "Include prefixes",
  },
  {
    id: "includeSuffixes",
    label: "Include suffixes",
  },
];

function renderAdditionalOptions() {
  const container = document.getElementById("additionalOptions");

  container.innerHTML = "";

  additionalOptions.forEach((option) => {
    const label = document.createElement("label");

    label.className = "selection-option";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.id = option.id;

    checkbox.addEventListener("change", updateSelectionSummary);

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + option.label));

    container.appendChild(label);
  });
}

renderAdditionalOptions();

function matchesRootClass(q) {
  const classes = q.root_classes || [];

  // Treat unclassified roots as Strong in both datasets.
  if (classes.length === 0) {
    return selectedRootClasses.includes("Strong");
  }

  return classes.some((rootClass) => selectedRootClasses.includes(rootClass));
}

/* =====================================================
   ADDITIONAL FEATURE FILTERING
   ===================================================== */

/* =====================================================
   ADDITIONAL FEATURE FILTERING
   ===================================================== */

function matchesAdditionalFeatures(q) {
  if (datasetMode === "standard") return true;

  const prefixes = q.answers.prefixes;
  const suffixes = q.answers.suffixes;
  const conjugation = q.answers.conjugation;

  const includePrefixes = document.getElementById("includePrefixes").checked;

  const includeSuffixes = document.getElementById("includeSuffixes").checked;

  // PREFIX FILTER

  if (!includePrefixes && prefixes !== "None") {
    return false;
  }

  // Exclude conjunction-only Weqatal and Wayyiqtol.

  if (
    includePrefixes &&
    (conjugation === "Weqatal" || conjugation === "Wayyiqtol") &&
    prefixes === "Conjunction (וְ)" &&
    suffixes === "None"
  ) {
    return false;
  }

  // SUFFIX FILTER

  if (!includeSuffixes && suffixes !== "None") {
    return false;
  }

  return true;
}

/* =====================================================
   SELECTION STATE
   ===================================================== */

let selectedConjugations = [];

let selectedStems = [];

let availableQuestions = [];

let selectedQuestions = [];

let selectedRootClasses = [];

/* =====================================================
   CHECK DATA
   ===================================================== */

console.log("Total verb records:", allQuestions.length);

console.log("Conjugations:", conjugationOptions);

console.log("Stems:", stemOptions);

/* =====================================================
   GENERATE CONJUGATION OPTIONS
   ===================================================== */

function renderConjugationOptions() {
  const container = document.getElementById("conjugationOptions");

  container.innerHTML = "";

  conjugationOptions.forEach((conjugation) => {
    const count = allQuestions.filter((q) => q.answers.conjugation === conjugation).length;

    const label = document.createElement("label");

    label.className = "selection-option";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = conjugation;
    checkbox.name = "conjugation";

    const text = document.createElement("span");

    text.textContent = `${conjugation} (${count})`;

    label.appendChild(checkbox);
    label.appendChild(text);

    container.appendChild(label);
  });
}

renderConjugationOptions();

/* =====================================================
   GENERATE STEM OPTIONS
   ===================================================== */

function renderStemOptions() {
  const container = document.getElementById("stemOptions");

  container.innerHTML = "";

  stemOptions.forEach((stem) => {
    const count = allQuestions.filter((q) => q.answers.stem === stem).length;

    const label = document.createElement("label");

    label.className = "selection-option";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = stem;
    checkbox.name = "stem";

    const text = document.createElement("span");

    text.textContent = `${stem} (${count})`;

    label.appendChild(checkbox);
    label.appendChild(text);

    container.appendChild(label);
  });

  // =====================================================
  // ROOT CLASS CHECKBOXES
  // =====================================================

  const rootClassContainer = document.getElementById("rootClassOptions");

  rootClassOptions.forEach((rootClass) => {
    const label = document.createElement("label");

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = rootClass;
    checkbox.checked = false;

    checkbox.addEventListener("change", updateSelectionSummary);

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + rootClass));

    rootClassContainer.appendChild(label);
  });
}

renderStemOptions();

// =====================================================
// ROOT CLASS SELECT ALL / CLEAR ALL
// =====================================================

document.getElementById("selectAllRootClasses").addEventListener("click", () => {
  document.querySelectorAll("#rootClassOptions input").forEach((checkbox) => {
    checkbox.checked = true;
  });

  updateSelectionSummary();
});

document.getElementById("clearAllRootClasses").addEventListener("click", () => {
  document.querySelectorAll("#rootClassOptions input").forEach((checkbox) => {
    checkbox.checked = false;
  });

  updateSelectionSummary();
});

/* =====================================================
   SELECT ALL / CLEAR ALL
   ===================================================== */

function setAllCheckboxes(name, checked) {
  document.querySelectorAll(`input[name="${name}"]`).forEach((checkbox) => {
    checkbox.checked = checked;
  });

  updateSelectionSummary();
}

/* =====================================================
   CONJUGATION BUTTONS
   ===================================================== */

document.getElementById("selectAllConjugations").addEventListener("click", () => {
  setAllCheckboxes("conjugation", true);
});

document.getElementById("clearConjugations").addEventListener("click", () => {
  setAllCheckboxes("conjugation", false);
});

/* =====================================================
   STEM BUTTONS
   ===================================================== */

document.getElementById("selectAllStems").addEventListener("click", () => {
  setAllCheckboxes("stem", true);
});

document.getElementById("clearStems").addEventListener("click", () => {
  setAllCheckboxes("stem", false);
});

document.getElementById("includePrefixes").addEventListener("change", updateSelectionSummary);

document.getElementById("includeSuffixes").addEventListener("change", updateSelectionSummary);

/* =====================================================
   UPDATE SELECTION SUMMARY
   ===================================================== */

function updateSelectionSummary() {
  selectedConjugations = Array.from(document.querySelectorAll('input[name="conjugation"]:checked')).map((el) => el.value);

  selectedStems = Array.from(document.querySelectorAll('input[name="stem"]:checked')).map((el) => el.value);

  selectedRootClasses = Array.from(document.querySelectorAll("#rootClassOptions input:checked")).map((el) => el.value);

  availableQuestions = allQuestions.filter(
    (q) =>
      selectedConjugations.includes(q.answers.conjugation) &&
      selectedStems.includes(q.answers.stem) &&
      matchesRootClass(q) &&
      matchesAdditionalFeatures(q),
  );

  document.getElementById("availableCount").textContent = `Available questions: ${availableQuestions.length}`;

  const requestedCount = getRequestedQuestionCount();

  const actualCount = Math.min(requestedCount, availableQuestions.length);

  document.getElementById("selectedCount").textContent = `Questions selected: ${actualCount}`;

  document.getElementById("selectionWarning").textContent = "";
}

/* =====================================================
   QUESTION COUNT
   ===================================================== */

function getRequestedQuestionCount() {
  const selected = document.querySelector('input[name="questionCount"]:checked');

  if (!selected) return 0;

  if (selected.value === "all") {
    return availableQuestions.length;
  }

  return Number(selected.value);
}

/* =====================================================
   SELECTION CHANGE EVENTS
   ===================================================== */

document.querySelectorAll('input[name="conjugation"], input[name="stem"]').forEach((input) => {
  input.addEventListener("change", updateSelectionSummary);
});

updateSelectionSummary();

/* =====================================================
   QUESTION COUNT CHANGE EVENTS
   ===================================================== */

document.querySelectorAll('input[name="questionCount"]').forEach((input) => {
  input.addEventListener("change", updateSelectionSummary);
});

/* =====================================================
   BALANCED RANDOM QUESTION SELECTION
   ===================================================== */

function generateBalancedQuestions(questionCount) {
  const pools = {};

  // Create a separate pool for each conjugation and stem.

  selectedConjugations.forEach((conjugation) => {
    pools[conjugation] = {};

    selectedStems.forEach((stem) => {
      pools[conjugation][stem] = allQuestions.filter(
        (q) =>
          q.answers.conjugation === conjugation && q.answers.stem === stem && matchesRootClass(q) && matchesAdditionalFeatures(q),
      );
    });
  });

  const generatedQuestions = [];

  while (generatedQuestions.length < questionCount) {
    // Find conjugations that still have available records.

    const availableConjugations = selectedConjugations.filter((conjugation) =>
      selectedStems.some((stem) => pools[conjugation][stem].length > 0),
    );

    if (availableConjugations.length === 0) break;

    // Randomly choose a conjugation.

    const conjugation = availableConjugations[Math.floor(Math.random() * availableConjugations.length)];

    // Find available stems within that conjugation.

    const availableStems = selectedStems.filter((stem) => pools[conjugation][stem].length > 0);

    // Randomly choose a stem.

    const stem = availableStems[Math.floor(Math.random() * availableStems.length)];

    // Randomly choose a question from that combination.

    const pool = pools[conjugation][stem];

    const randomIndex = Math.floor(Math.random() * pool.length);

    const question = pool.splice(randomIndex, 1)[0];

    generatedQuestions.push(question);
  }

  return generatedQuestions;
}

/* =====================================================
   START TEST
   ===================================================== */

document.getElementById("startTest").addEventListener("click", () => {
  updateSelectionSummary();

  if (selectedConjugations.length === 0 || selectedStems.length === 0 || selectedRootClasses.length === 0) {
    alert("Please select at least one conjugation, stem, and root class.");
    return;
  }

  const questionCount = Math.min(getRequestedQuestionCount(), availableQuestions.length);

  if (questionCount < 1) {
    alert("No questions are available for your selection.");
    return;
  }

  selectedQuestions = generateBalancedQuestions(questionCount);

  sessionStorage.setItem("selectedVerbQuestions", JSON.stringify(selectedQuestions));

  window.location.href = "./verb_parsing.html";
});
