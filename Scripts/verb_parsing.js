const dropdownOptions = payload.dropdownOptions;
const savedQuestions = sessionStorage.getItem("selectedVerbQuestions");

let questions = savedQuestions ? JSON.parse(savedQuestions) : [...payload.questions];

sessionStorage.removeItem("selectedVerbQuestions");

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

shuffleArray(questions);

const datasetMode = localStorage.getItem("verbParsingDataset") || "standard";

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

let currentIndex = 0;

let userState = questions.map(() => ({
  values: {},
  results: {},
  checked: false,
  score: 0,
}));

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
      return ["1cs", "1cp", "2ms", "2fs", "2mp", "2fp", "3ms", "3fs", "3mp", "3fp"];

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
    if (ok) correctCount++;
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
  state.score = allFields.length;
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
      if (userState[idx].score === allFields.length) {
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
  const totalEarned = userState.reduce((sum, s) => sum + s.score, 0);
  const maxPossible = questions.length * allFields.length;
  document.getElementById("totalScoreBadge").textContent = `Total Score: ${totalEarned} / ${maxPossible}`;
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
      <td style="font-family: 'SBL Hebrew', 'Times New Roman', serif; font-size: 1.3rem;">${q.hebrew}</td>
      <td>${st.checked ? `${st.score} / ${allFields.length}` : "Not checked"}</td>
      <td>${st.checked ? (st.score === allFields.length ? "Complete (100%)" : "Needs Review") : "Pending"}</td>
    `;
    tbody.appendChild(tr);
  });

  const maxPossible = questions.length * allFields.length;
  const pct = Math.round((totalEarned / maxPossible) * 100);
  document.getElementById("summaryStats").textContent =
    `Words Checked: ${completedCount} of ${questions.length} | Overall Score: ${totalEarned} / ${maxPossible} (${pct}%)`;
}

initStaticDropdowns();
renderQuestion();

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

renderTestDistribution();
