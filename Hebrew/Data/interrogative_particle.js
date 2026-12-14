
const rules = [

  {
    rule: "Default הֲ־ no degesh."
  },

  {
    rule: " א ,ע ,ח ,ה takes הַ־ with no dagesh."
  },

  {
    rule: "Consonants with vocal sheva take הַ־ with no dagesh."
  },

  {
    rule: " א ,ע ,ח ,ה with qamets or qames hatuftakes הֶ־ with no dagesh."
  },

];


const questions = [

  // ======================================================
  // RULE 1 — DEFAULT הֲ־
  // ======================================================

  {
    word: "מִי",

    correct: "הֲמִי",

    options: [
      "הֲמִי",
      "הַמִּי",
      "הָמִי",
      "הֶמִי"
    ],

    rule: "Rule 1 — Default הֲ־ with no dagesh."
  },

  {
    word: "מַה",

    correct: "הֲמַה",

    options: [
      "הֲמַה",
      "הַמַּה",
      "הָמַה",
      "הֶמַה"
    ],

    rule: "Rule 1 — Default הֲ־ with no dagesh."
  },

  {
    word: "כֵּן",

    correct: "הֲכֵן",

    options: [
      "הֲכֵן",
      "הַכֵּן",
      "הָכֵן",
      "הֶכֵּן"
    ],

    rule: "Rule 1 — Default הֲ־ with no dagesh."
  },

  {
    word: "אֵלֶּה",

    correct: "הֲאֵלֶּה",

    options: [
      "הֲאֵלֶּה",
      "הַאֵלֶּה",
      "הָאֵלֶּה",
      "הֶאֵלֶּה"
    ],

    rule: "Rule 1 — Default הֲ־."
  },

  {
    word: "כֹּה",

    correct: "הֲכֹּה",

    options: [
      "הֲכֹּה",
      "הַכֹּה",
      "הָכֹּה",
      "הֶכֹּה"
    ],

    rule: "Rule 1 — Default הֲ־ with no dagesh."
  },


  // ======================================================
  // RULE 2 — GUTTURALS א ע ח ה
  // הַ־ WITH NO DAGESH
  // ======================================================

  {
    word: "אִם",

    correct: "הַאִם",

    options: [
      "הַאִם",
      "הֲאִם",
      "הָאִם",
      "הֶאִם"
    ],

    rule: "Rule 2 — א takes הַ־ with no dagesh."
  },

  {
    word: "אֵיךְ",

    correct: "הַאֵיךְ",

    options: [
      "הַאֵיךְ",
      "הֲאֵיךְ",
      "הָאֵיךְ",
      "הֶאֵיךְ"
    ],

    rule: "Rule 2 — א takes הַ־ with no dagesh."
  },

  {
    word: "עִיר",

    correct: "הַעִיר",

    options: [
      "הַעִיר",
      "הֲעִיר",
      "הָעִיר",
      "הֶעִיר"
    ],

    rule: "Rule 2 — ע takes הַ־ with no dagesh."
  },

  {
    word: "חֶסֶד",

    correct: "הַחֶסֶד",

    options: [
      "הַחֶסֶד",
      "הֲחֶסֶד",
      "הָחֶסֶד",
      "הֶחֶסֶד"
    ],

    rule: "Rule 2 — ח takes הַ־ with no dagesh."
  },

  {
    word: "הֵם",

    correct: "הַהֵם",

    options: [
      "הַהֵם",
      "הֲהֵם",
      "הָהֵם",
      "הֶהֵם"
    ],

    rule: "Rule 2 — ה takes הַ־ with no dagesh."
  },


  // ======================================================
  // RULE 3 — CONSONANTS WITH VOCAL SHEWA
  // הַ־ WITH NO DAGESH
  // ======================================================

  {
    word: "מְלָכִים",

    correct: "הַמְלָכִים",

    options: [
      "הַמְלָכִים",
      "הֲמְלָכִים",
      "הַמְּלָכִים",
      "הֶמְלָכִים"
    ],

    rule: "Rule 3 — מְ with vocal shewa takes הַ־."
  },

  {
    word: "מְקוֹם",

    correct: "הַמְקוֹם",

    options: [
      "הַמְקוֹם",
      "הֲמְקוֹם",
      "הַמְּקוֹם",
      "הֶמְקוֹם"
    ],

    rule: "Rule 3 — מְ with vocal shewa takes הַ־."
  },

  {
    word: "יְלָדִים",

    correct: "הַיְלָדִים",

    options: [
      "הַיְלָדִים",
      "הֲיְלָדִים",
      "הַיְּלָדִים",
      "הֶיְלָדִים"
    ],

    rule: "Rule 3 — יְ with vocal shewa takes הַ־."
  },

  {
    word: "שְׁמוֹ",

    correct: "הַשְׁמוֹ",

    options: [
      "הַשְׁמוֹ",
      "הֲשְׁמוֹ",
      "הַשְּׁמוֹ",
      "הֶשְׁמוֹ"
    ],

    rule: "Rule 3 — שְׁ with vocal shewa takes הַ־."
  },

  {
    word: "בְּרִית",

    correct: "הַבְּרִית",

    options: [
      "הַבְּרִית",
      "הֲבְּרִית",
      "הַבְרִית",
      "הֶבְּרִית"
    ],

    rule: "Rule 3 — בְּ with vocal shewa takes הַ־."
  },


  // ======================================================
  // RULE 4 — GUTTURALS WITH QAMETS / QAMETS HATUF
  // הֶ־ WITH NO DAGESH
  // ======================================================

  {
    word: "עָם",

    correct: "הֶעָם",

    options: [
      "הֶעָם",
      "הֲעָם",
      "הַעָם",
      "הָעָם"
    ],

    rule: "Rule 4 — עָ takes הֶ־ with no dagesh."
  },

  {
    word: "חָכָם",

    correct: "הֶחָכָם",

    options: [
      "הֶחָכָם",
      "הֲחָכָם",
      "הַחָכָם",
      "הָחָכָם"
    ],

    rule: "Rule 4 — חָ takes הֶ־ with no dagesh."
  },

  {
    word: "אָדָם",

    correct: "הֶאָדָם",

    options: [
      "הֶאָדָם",
      "הֲאָדָם",
      "הַאָדָם",
      "הָאָדָם"
    ],

    rule: "Rule 4 — א with qamets takes הֶ־."
  },

  {
    word: "חָכְמָה",

    correct: "הֶחָכְמָה",

    options: [
      "הֶחָכְמָה",
      "הֲחָכְמָה",
      "הַחָכְמָה",
      "הָחָכְמָה"
    ],

    rule: "Rule 4 — חָ takes הֶ־."
  },

  {
    word: "עָפָר",

    correct: "הֶעָפָר",

    options: [
      "הֶעָפָר",
      "הֲעָפָר",
      "הַעָפָר",
      "הָעָפָר"
    ],

    rule: "Rule 4 — עָ takes הֶ־ with no dagesh."
  },

];
