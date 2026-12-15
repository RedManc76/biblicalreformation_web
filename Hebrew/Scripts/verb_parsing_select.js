/* =====================================================
   HEBREW VERB PARSING — TEST SELECTION
   ===================================================== */

/* =====================================================
   DATA — STANDARD OR BIBLE JSON
   ===================================================== */

const datasetMode = localStorage.getItem("verbParsingDataset") || "standard";

let allQuestions = [];
let conjugationOptions = [];
let stemOptions = [];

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
   BIBLE DATA CONVERSION
   ===================================================== */

const stemOrder = [
  "qal",
  "nif",
  "piel",
  "pual",
  "hif",
  "hof",
  "hit",
  "peal",
  "peil",
  "pael",
  "afel",
  "haf",
  "hsht",
  "htpa",
  "htpe",
  "hotp",
  "nit",
  "poal",
  "poel",
  "shaf",
  "tif",
  "pasq",
];

const conjugationOrder = [
  "perf", "wayq", "impf", "coh", "juss",
  "impv", "infa", "infc", "ptca", "ptcp"
];

const stemLabels = {
  qal: "Qal",
  nif: "Niphal",
  piel: "Piel",
  pual: "Pual",
  hif: "Hiphil",
  hof: "Hophal",
  hit: "Hithpael",
  peal: "Peal",
  peil: "Peil",
  pael: "Pael",
  afel: "Aphel",
  haf: "Hophal",
  hsht: "Hishtaphel",
  htpa: "Hithpael",
  htpe: "Hithpael",
  hotp: "Hophal",
  nit: "Nithpael",
  poal: "Poal",
  poel: "Poel",
  shaf: "Shaphel",
  tif: "Tiphel",
  pasq: "Passive",
};

const conjugationLabels = {
  perf: "Perfect",
  impf: "Imperfect",
  wayq: "Wayyiqtol",
  coh: "Cohortative",
  juss: "Jussive",
  impv: "Imperative",
  infc: "Infinitive Construct",
  infa: "Infinitive Absolute",
  ptca: "Active Participle",
  ptcp: "Passive Participle",
};

const rootClassLabels = {
  "1g": "I-guttural",
  "2g": "II-guttural",
  "3g": "III-guttural",
  "3h": "III-ה",
  "3a": "III-א",
  "1a": "I-א",
  "1n": "I-נ",
  "1y": "I-יו",
  h: "Hollow",
  g: "Geminate",
};

function convertPerson(code) {
  return (
    {
      p1: "1st Person",
      p2: "2nd Person",
      p3: "3rd Person",
    }[code] || "N/A"
  );
}

function convertNumber(code) {
  return (
    {
      sg: "Singular",
      pl: "Plural",
    }[code] || "N/A"
  );
}

function convertGender(code) {
  return (
    {
      m: "Masculine",
      f: "Feminine",
    }[code] || "N/A"
  );
}

function convertState(code) {
  return (
    {
      a: "Absolute",
      c: "Construct",
      e: "Emphatic",
    }[code] || "N/A"
  );
}

function convertDefiniteness(code) {
  return (
    {
      det: "Definite",
      und: "Indefinite",
    }[code] || "N/A"
  );
}

function convertPrefixes(code) {
  if (!code || code === "-") return "None";

  const labels = {
    "conj(ו)": "Conjunction (וְ)",
    "prep(ל)": "Preposition (לְ)",
    "prep(ב)": "Preposition (בְּ)",
    "prep(כ)": "Preposition (כְּ)",
    "prep(מן)": "Preposition (מִן)",
    "art(ה)": "Article (הַ)",
    "inrg(ה)": "Interrogative (הֲ)",
    "conj(שׁ)": "Conjunction (שֶׁ)",
  };

  return code
    .split("+")
    .map((part) => labels[part] || part)
    .join(" + ");
}

function convertSuffixes(code) {
  if (!code || code === "-") return "None";

  const match = code.match(/^(p[123])-(sg|pl)-(m|f|unknown)$/);

  if (!match) return code;

  const person = convertPerson(match[1]);
  const number = convertNumber(match[2]);
  const gender = convertGender(match[3]);

  return `${person}, ${number}, ${gender}`;
}

function convertRootClasses(code) {
  if (!code || code === "Strong") return ["Strong"];

  const classes = code
    .split("+")
    .map((part) => rootClassLabels[part])
    .filter(Boolean);

  return classes.length ? [...new Set(classes)] : ["Strong"];
}

function convertPGN(code) {
  if (!code || ["N/A", "NA", "-"].includes(code)) {
    return null;
  }

  const match = code.match(/^([123])([mf])([sp])$/);

  if (!match) return null;

  return {
    person: {
      1: "1st",
      2: "2nd",
      3: "3rd"
    }[match[1]],

    gender: {
      m: "Masculine",
      f: "Feminine"
    }[match[2]],

    number: {
      s: "Singular",
      p: "Plural"
    }[match[3]]
  };
}

function combinePGN(primaryCode, secondaryCode) {
  const primary = convertPGN(primaryCode);
  const secondary = convertPGN(secondaryCode);

  if (!primary) {
    return {
      person: "N/A",
      gender: "N/A",
      number: "N/A",
      primaryPerson: "N/A",
      primaryGender: "N/A",
      primaryNumber: "N/A"
    };
  }

  return {
    person: secondary
      ? `${primary.person}/${secondary.person}`
      : primary.person,

    gender: secondary && primary.gender !== secondary.gender
      ? "M/F"
      : primary.gender,

    number: secondary && primary.number !== secondary.number
      ? "Sing/Plur"
      : primary.number,

    // Retain the primary PGN for translation generation.
    primaryPerson: `${primary.person} Person`,
    primaryGender: primary.gender,
    primaryNumber: primary.number
  };
}

function parseBibleRecord(record) {
  const parts = (record.code || "").split("|");

  if (parts.length !== 9) return null;

  const [
    stemCode,
    conjugationCode,
    primaryPGNCode,
    secondaryPGNCode,
    stateCode,
    definitenessCode,
    prefixesCode,
    suffixesCode,
    rootClassCode
  ] = parts;

  const pgn = combinePGN(primaryPGNCode, secondaryPGNCode);

  return {
    hebrew: record.word,
    translit: "",
    context: `${record.ref || "Reference unavailable"} • Root: ${record.root || "N/A"} • Gloss: ${record.gloss || "N/A"}`,

    gloss: record.gloss || "",
    reference: record.ref || "",
    originalCode: record.code,

    root_classes: convertRootClasses(rootClassCode),

    answers: {
      pos: "Verb",
      stem: stemLabels[stemCode] || stemCode,
      conjugation: conjugationLabels[conjugationCode] || conjugationCode,

      person: pgn.person,
      gender: pgn.gender,
      number: pgn.number,

      primaryPerson: pgn.primaryPerson,
      primaryGender: pgn.primaryGender,
      primaryNumber: pgn.primaryNumber,

      state: convertState(stateCode),
      definiteness: convertDefiniteness(definitenessCode),
      prefixes: convertPrefixes(prefixesCode),
      suffixes: convertSuffixes(suffixesCode),

      root: record.root || ""
    }
  };
}

/* =====================================================
   LOAD THE CORRECT DATASET
   ===================================================== */

async function initialiseSelection() {
  if (datasetMode === "bible") {
    const response = await fetch("./Data/verb_parsing_bible.json");

    if (!response.ok) {
      throw new Error(`Could not load Bible verb data: ${response.status}`);
    }

    const records = await response.json();

    allQuestions = records
      .filter((record) => record.word && record.root && record.code)
      .map(parseBibleRecord)
      .filter(Boolean);

    conjugationOptions = conjugationOrder
      .map((code) => conjugationLabels[code])
      .filter((label) => allQuestions.some((q) => q.answers.conjugation === label));

    stemOptions = [
      ...new Set(stemOrder.map((code) => stemLabels[code]).filter((label) => allQuestions.some((q) => q.answers.stem === label))),
    ];
  } else {
    allQuestions = payload.questions;
    conjugationOptions = payload.dropdownOptions.conjugation;
    stemOptions = payload.dropdownOptions.stem;
  }

  console.log("Total verb records:", allQuestions.length);
  console.log("Conjugations:", conjugationOptions);
  console.log("Stems:", stemOptions);

  // The rest of the selection-page code goes here.

  /* =====================================================
   DATASET-SPECIFIC SELECTION OPTIONS
   ===================================================== */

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

    const includePrefixes = document.getElementById("includePrefixes").checked;

    const includeSuffixes = document.getElementById("includeSuffixes").checked;

    if (!includePrefixes && prefixes !== "None") {
      return false;
    }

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
            q.answers.conjugation === conjugation &&
            q.answers.stem === stem &&
            matchesRootClass(q) &&
            matchesAdditionalFeatures(q),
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
}

initialiseSelection().catch((error) => {
  console.error("Unable to initialise verb selection:", error);
  alert("Unable to load the verb dataset. Check the console for details.");
});
