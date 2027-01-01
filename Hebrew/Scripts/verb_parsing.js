const datasetMode = localStorage.getItem("verbParsingDataset") || "standard";

let dropdownOptions = {};
let questions = [];
let allBibleQuestions = [];
let userState = [];

const savedQuestions = sessionStorage.getItem("selectedVerbQuestions");

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

shuffleArray(questions);

function getRandomOptions(correct, pool, count = 3) {
  const alternatives = [...new Set(pool)].filter((value) => value && value !== correct);

  shuffleArray(alternatives);

  return shuffleArray([correct, ...alternatives.slice(0, count)]);
}

// Build a simple English translation from the gloss and parsing.
function makeTranslation(gloss, stem, conjugation, person, gender, number) {
  const verb = (gloss || "").trim().toLowerCase();

  if (!verb) return "Translation unavailable";

  const subjects = {
    "1st Person": number === "Plural" ? "we" : "I",
    "2nd Person": "you",
    "3rd Person": number === "Plural" ? "they" : gender === "Feminine" ? "she" : "he",
  };

  const subject = subjects[person] || "they";

  const irregularPast = {
    be: "was",
    go: "went",
    say: "said",
    see: "saw",
    come: "came",
    do: "did",
    give: "gave",
    take: "took",
    know: "knew",
    make: "made",
    speak: "spoke",
    eat: "ate",
    hear: "heard",
    write: "wrote",
    find: "found",
  };

  const irregularParticiple = {
    be: "been",
    go: "gone",
    see: "seen",
    eat: "eaten",
    write: "written",
    speak: "spoken",
    take: "taken",
    give: "given",
    know: "known",
  };

  const past = irregularPast[verb] || (verb.endsWith("e") ? verb + "d" : verb + "ed");

  const participle = irregularParticiple[verb] || past;

  const base = verb;

  const ing = verb.endsWith("e") ? verb.slice(0, -1) + "ing" : verb + "ing";

  switch (conjugation) {
    case "Perfect":
    case "Wayyiqtol":
      return `${subject} ${past}`;

    case "Imperfect":
      return `${subject} will ${base}`;

    case "Jussive":
      return `Let ${subject} ${base}`;

    case "Imperative":
      return `You ${base}!`;

    case "Infinitive Construct":
      return `to ${base}`;

    case "Infinitive Absolute":
      return `surely ${base}`;

    case "Active Participle":
      return `${subject} ${person === "3rd Person" && number === "Singular" ? "is" : "are"} ${ing}`;

    case "Passive Participle":
      return `${subject} is ${participle}`;

    default:
      return `${subject} ${base}`;
  }
}

function updateDatasetFields() {
  const isStandard = datasetMode === "standard";

  document.querySelectorAll(".standard-only").forEach((field) => {
    field.style.display = isStandard ? "" : "none";
  });

  document.querySelectorAll(".bible-only").forEach((field) => {
    field.style.display = isStandard ? "none" : "";
  });
}

updateDatasetFields();

const fixedFields =
  datasetMode === "standard"
    ? ["stem", "conjugation", "ending"]
    : ["pos", "stem", "conjugation", "person", "gender", "number", "state", "definiteness", "prefixes", "suffixes"];

const allFields = datasetMode === "standard" ? [...fixedFields, "root"] : [...fixedFields, "root", "translation"];

// Fields used for scoring.
// POS is checked but does not contribute to the score.
const scoringFields =
  datasetMode === "standard"
    ? ["stem", "conjugation", "ending"]
    : ["stem", "conjugation", "person", "gender", "number", "state", "definiteness", "prefixes", "suffixes", "root", "translation"];

let currentIndex = 0;

function populateSelect(selectEl, optionsList, placeholderText) {
  selectEl.innerHTML = "";
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = placeholderText;
  selectEl.appendChild(defaultOpt);

  optionsList.forEach((opt) => {
    const el = document.createElement("option");
    el.value = opt;
    el.textContent = opt;
    selectEl.appendChild(el);
  });
}

function initStaticDropdowns() {
  fixedFields.forEach((f) => {
    const el = document.getElementById(f);

    populateSelect(el, dropdownOptions[f], `-- Select ${f.charAt(0).toUpperCase() + f.slice(1)} --`);
  });
}

function getEndingOptions(conjugation) {
  if (datasetMode !== "standard") {
    return dropdownOptions.ending;
  }

  switch (conjugation) {
    case "Perfect (Qatal)":
    case "Weqatal":
      return ["1cs", "1cp", "2ms", "2fs", "2mp", "2fp", "3ms", "3fs", "3cp"];

    case "Imperfect (Yiqtol)":
    case "Wayyiqtol":
      return ["1cs", "1cp", "2ms", "2fs", "2mp", "2fp", "3ms", "3fs", "3mp", "3fp", "3fs/2ms", "3fp/2fp"];

    case "Cohortative":
      return ["1cs", "1cp"];

    case "Imperative":
      return ["2ms", "2fs", "2mp", "2fp"];

    case "Jussive":
      return ["3ms", "3fs"];

    case "Infinitive Construct":
    case "Infinitive Absolute":
      return ["N/A"];

    case "Participle Active":
    case "Participle Passive":
      return ["ms", "fs", "mp", "fp"];

    default:
      return [];
  }
}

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

  const match = code.match(/^([123])([mfc])([sp])$/);

  if (!match) return null;

  return {
    person: {
      1: "1st",
      2: "2nd",
      3: "3rd",
    }[match[1]],

    gender: {
      m: "Masculine",
      f: "Feminine",
      c: "Common",
    }[match[2]],

    number: {
      s: "Singular",
      p: "Plural",
    }[match[3]],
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
      primaryNumber: "N/A",
    };
  }

  return {
    person: secondary ? `${primary.person}/${secondary.person}` : primary.person,

    gender: secondary && primary.gender !== secondary.gender ? "M/F" : primary.gender,

    number: secondary && primary.number !== secondary.number ? "Sing/Plur" : primary.number,

    // Retain the primary PGN for translation generation.
    primaryPerson: `${primary.person} Person`,
    primaryGender: primary.gender,
    primaryNumber: primary.number,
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
    rootClassCode,
  ] = parts;

  const pgn = combinePGN(primaryPGNCode, secondaryPGNCode);

  return {
    hebrew: record.word,
    translit: "",
    context: `${record.ref || "Reference unavailable"}`,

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

      root: record.root || "",
    },
  };
}

function prepareBibleQuestion(q, bibleQuestions) {
  // Root options from the complete Bible dataset.
  const correctRoot = q.answers.root;

  const rootPool = bibleQuestions.map((item) => item.answers.root);

  q.root_options = getRandomOptions(correctRoot, rootPool, 3);

  // Generate the correct translation.
  const gloss = q.gloss || "";

  const correctTranslation = makeTranslation(
    gloss,
    q.answers.stem,
    q.answers.conjugation,
    q.answers.primaryPerson,
    q.answers.primaryGender,
    q.answers.primaryNumber,
  );

  q.answers.translation = correctTranslation;

  // Generate alternative translations using other conjugations.
  const conjugations = [...new Set(bibleQuestions.map((item) => item.answers.conjugation))];

  const otherConjugations = conjugations.filter((conjugation) => conjugation !== q.answers.conjugation);

  shuffleArray(otherConjugations);

  const wrongTranslations = otherConjugations
    .slice(0, 3)
    .map((conjugation) =>
      makeTranslation(
        gloss,
        q.answers.stem,
        conjugation,
        q.answers.primaryPerson,
        q.answers.primaryGender,
        q.answers.primaryNumber,
      ),
    )
    .filter((translation) => translation !== correctTranslation);

  q.translation_options = shuffleArray([...new Set([correctTranslation, ...wrongTranslations])]);

  return q;
}

function saveCurrentInputs() {
  const state = userState[currentIndex];
  allFields.forEach((f) => {
    state.values[f] = document.getElementById(f).value;
  });
}

function renderQuestion() {
  const q = questions[currentIndex];
  const state = userState[currentIndex];

  document.getElementById("progressText").textContent = `Word ${currentIndex + 1} of ${questions.length}`;

  document.getElementById("hebrewWord").textContent = q.hebrew;
  document.getElementById("translitWord").textContent = q.translit || "";
  document.getElementById("contextHint").textContent = q.context || "";

  populateSelect(document.getElementById("root"), shuffleArray([...(q.root_options || [])]), "-- Select Root --");

  if (datasetMode === "bible") {
    populateSelect(
      document.getElementById("translation"),
      shuffleArray([...(q.translation_options || [])]),
      "-- Select Translation --",
    );
  }

  if (datasetMode === "standard") {
    const endingSelect = document.getElementById("ending");

    const endingOptions = getEndingOptions(q.answers.conjugation);

    const savedEnding = state.values.ending || "";

    populateSelect(endingSelect, endingOptions, "-- Select Ending --");

    endingSelect.value = endingOptions.includes(savedEnding) ? savedEnding : "";
  }

  allFields.forEach((f) => {
    const selectEl = document.getElementById(f);
    const noteEl = document.getElementById(`note-${f}`);
    selectEl.value = state.values[f] || "";
    selectEl.classList.remove("is-correct", "is-wrong");
    noteEl.textContent = "";
    noteEl.className = "answer-key-note";

    if (state.checked) {
      if (state.results[f]) {
        selectEl.classList.add("is-correct");
        noteEl.textContent = `✓ Correct`;
        noteEl.classList.add("note-correct");
      } else {
        selectEl.classList.add("is-wrong");
        noteEl.textContent = `✗ Answer: ${q.answers[f]}`;
        noteEl.classList.add("note-wrong");
      }
    }
  });

  renderPills();
  updateTotalScore();
}

function checkCurrentAnswers() {
  saveCurrentInputs();

  const q = questions[currentIndex];
  const state = userState[currentIndex];

  let correctCount = 0;

  allFields.forEach((f) => {
    const ok = (state.values[f] || "") === q.answers[f];

    state.results[f] = ok;

    if (scoringFields.includes(f) && ok) {
      correctCount++;
    }
  });

  state.checked = true;
  state.score = correctCount;

  renderQuestion();
  updateSummaryTable();
}

function fillAndShowAnswers() {
  const q = questions[currentIndex];
  const state = userState[currentIndex];

  allFields.forEach((f) => {
    state.values[f] = q.answers[f];
    state.results[f] = true;
  });

  state.checked = true;
  state.score = scoringFields.length;

  renderQuestion();
  updateSummaryTable();
}

function resetAll() {
  shuffleArray(questions);
  userState = questions.map(() => ({
    values: {},
    results: {},
    checked: false,
    score: 0,
  }));
  currentIndex = 0;
  renderQuestion();
  updateSummaryTable();
}

function prevQuestion() {
  saveCurrentInputs();
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  saveCurrentInputs();
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  }
}

function goToQuestion(idx) {
  saveCurrentInputs();
  currentIndex = idx;
  renderQuestion();
}

function renderPills() {
  const container = document.getElementById("navPills");
  container.innerHTML = "";
  questions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill";
    btn.textContent = idx + 1;

    if (idx === currentIndex) {
      btn.classList.add("active");
    } else if (userState[idx].checked) {
      if (userState[idx].score === scoringFields.length) {
        btn.classList.add("checked-pass");
      } else {
        btn.classList.add("checked-partial");
      }
    }

    btn.onclick = () => goToQuestion(idx);
    container.appendChild(btn);
  });
}

function updateTotalScore() {
  const totalEarned = userState.reduce(
    (sum, state) => sum + state.score,
    0
  );

  const maxPossible = questions.length * scoringFields.length;

  document.getElementById("totalScoreBadge").textContent =
    `Total Score: ${totalEarned} / ${maxPossible}`;
}

function toggleSummary() {
  saveCurrentInputs();
  updateSummaryTable();
  document.getElementById("summaryPanel").classList.toggle("visible");
}

function updateSummaryTable() {
  const tbody = document.getElementById("summaryTableBody");

  tbody.innerHTML = "";

  let totalEarned = 0;
  let completedCount = 0;

  questions.forEach((q, idx) => {
    const st = userState[idx];

    totalEarned += st.score;

    if (st.checked) completedCount++;

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td style="font-family: 'SBL Hebrew', 'Times New Roman', serif; font-size: 1.3rem;">
        ${q.hebrew}
      </td>
      <td>
        ${st.checked
          ? `${st.score} / ${scoringFields.length}`
          : "Not checked"}
      </td>
      <td>
        ${st.checked
          ? (st.score === scoringFields.length
              ? "Complete (100%)"
              : "Needs Review")
          : "Pending"}
      </td>
    `;

    tbody.appendChild(tr);
  });

  const maxPossible = questions.length * scoringFields.length;

  const pct = maxPossible
    ? Math.round((totalEarned / maxPossible) * 100)
    : 0;

  document.getElementById("summaryStats").textContent =
    `Words Checked: ${completedCount} of ${questions.length} | Overall Score: ${totalEarned} / ${maxPossible} (${pct}%)`;
}

/* =====================================================
   TEST DISTRIBUTION
   ===================================================== */

function renderTestDistribution() {
  function countBy(field) {
    const counts = {};

    questions.forEach((q) => {
      const value = q.answers[field];

      counts[value] = (counts[value] || 0) + 1;
    });

    return counts;
  }

  function renderDistribution(containerId, counts) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    Object.entries(counts).forEach(([name, count]) => {
      const row = document.createElement("p");

      row.textContent = `${name}: ${count}`;

      container.appendChild(row);
    });
  }

  renderDistribution("conjugationDistribution", countBy("conjugation"));

  renderDistribution("stemDistribution", countBy("stem"));
}

/* =====================================================
   INITIALISE TEST
   ===================================================== */

async function initialiseQuiz() {
  if (datasetMode === "bible") {
    // Fetch the complete Bible JSON dataset.
    const response = await fetch("./Data/verb_parsing_bible.json");

    if (!response.ok) {
      throw new Error(`Unable to load Bible dataset: ${response.status}`);
    }

    const records = await response.json();

    // Convert every valid Bible record.
    allBibleQuestions = records
      .filter((record) => record.word && record.root && record.code)
      .map(parseBibleRecord)
      .filter(Boolean);

    if (!allBibleQuestions.length) {
      throw new Error("No valid Bible questions were loaded.");
    }

    // Use the selected questions if available.
    if (savedQuestions) {
      const saved = JSON.parse(savedQuestions);

      questions = saved
        .map((selected) => allBibleQuestions.find((q) => q.originalCode === selected.originalCode))
        .filter(Boolean);
    } else {
      questions = [...allBibleQuestions];
    }

    // Generate root and translation options using the full dataset.
    questions = questions.map((q) => prepareBibleQuestion(q, allBibleQuestions));

    // Generate dropdown options from the complete dataset.
    const fields = ["pos", "stem", "conjugation", "person", "gender", "number", "state", "definiteness", "prefixes", "suffixes"];

    dropdownOptions = {};

    fields.forEach((field) => {
      dropdownOptions[field] = [...new Set(allBibleQuestions.map((q) => q.answers[field]))].filter(Boolean).sort();
    });

    // POS has only one possible answer in this dataset.
    dropdownOptions.pos = ["Verb"];

    console.log(`Loaded ${allBibleQuestions.length} Bible records`);
  } else {
    // Standard dataset remains unchanged.
    dropdownOptions = payload.dropdownOptions;

    questions = savedQuestions ? JSON.parse(savedQuestions) : [...payload.questions];
  }

  sessionStorage.removeItem("selectedVerbQuestions");

  shuffleArray(questions);

  // Initialise answer tracking after the questions have loaded.
  userState = questions.map(() => ({
    values: {},
    results: {},
    checked: false,
    score: 0,
  }));

  if (!questions.length) {
    throw new Error("No test questions were selected.");
  }

  currentIndex = 0;

  // Populate dropdowns and render the first question.
  initStaticDropdowns();

  renderQuestion();

  renderTestDistribution();

  updateSummaryTable();

  console.log(`Test initialised: ${questions.length} questions (${datasetMode})`);
}

initialiseQuiz().catch((error) => {
  console.error("Unable to initialise verb parsing test:", error);
});
