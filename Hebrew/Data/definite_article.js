const rules = [
  {
    rule: "הַ + dagesh in the first letter.",
  },
  {
    rule: "א ,ע ,ר takes הָ no doubling (compensatory lengthening)",
  },
  {
    rule: "ה ,ח, takes הַ with no doubling (virtual doubling)",
  },
  {
    rule: "חָ, unstressed עָ, unstressed הָ takes הֶ with no doubling",
  },
  {
    rule: "מְ ,יְ takes הַ with no doubling.",
  },
  {
    rule: "irregular הָעָם הָאָרֶץ הָעָם הָהָר הַגָּן",
  },

]

const questions = [

  // ======================================================
  // RULE 1 — DEFAULT
  // ======================================================

  {
    word: "מֶלֶךְ",

    correct: "הַמֶּלֶךְ",

    options: [
      "הַמֶּלֶךְ",
      "הָמֶלֶךְ",
      "הֶמֶּלֶךְ",
      "הַמְלֶךְ"
    ],

    rule: "Rule 1 — הַ + dagesh in the first letter."
  },


  {
    word: "סֵפֶר",

    correct: "הַסֵּפֶר",

    options: [
      "הַסֵּפֶר",
      "הָסֵּפֶר",
      "הֶסֵּפֶר",
      "הַסֶּפֶר"
    ],

    rule: "Rule 1 — הַ + dagesh in the first letter."
  },


  {
    word: "דָּבָר",

    correct: "הַדָּבָר",

    options: [
      "הַדָּבָר",
      "הָדָבָר",
      "הֶדָּבָר",
      "הַדָבָר"
    ],

    rule: "Rule 1 — הַ + dagesh in the first letter."
  },


  {
    word: "בַּיִת",

    correct: "הַבַּיִת",

    options: [
      "הַבַּיִת",
      "הָבַיִת",
      "הֶבַּיִת",
      "הַבָּיִת"
    ],

    rule: "Rule 1 — הַ + dagesh in the first letter."
  },


  // ======================================================
  // RULE 2 — א ע ר
  // ======================================================

  {
    word: "אִישׁ",

    correct: "הָאִישׁ",

    options: [
      "הָאִישׁ",
      "הַאִישׁ",
      "הֶאִישׁ",
      "הָאֵישׁ"
    ],

    rule: "Rule 2 — א takes הָ instead of הַ."
  },


  {
    word: "עִיר",

    correct: "הָעִיר",

    options: [
      "הָעִיר",
      "הַעִיר",
      "הֶעִיר",
      "הָעֵיר"
    ],

    rule: "Rule 2 — ע takes הָ instead of הַ."
  },


  {
    word: "רֹאשׁ",

    correct: "הָרֹאשׁ",

    options: [
      "הָרֹאשׁ",
      "הַרֹאשׁ",
      "הֶרֹאשׁ",
      "הָרֹּאשׁ"
    ],

    rule: "Rule 2 — ר takes הָ instead of הַ."
  },


  // ======================================================
  // RULE 3 — ה / ח
  // ======================================================

  {
    word: "חֶסֶד",

    correct: "הַחֶסֶד",

    options: [
      "הַחֶסֶד",
      "הַחֶּסֶד",
      "הָחֶסֶד",
      "הֶחֶסֶד"
    ],

    rule: "Rule 3 — ח takes הַ with no dagesh."
  },


  {
    word: "חָכְמָה",

    correct: "הֶחָכְמָה",

    options: [
      "הֶחָכְמָה",
      "הַחָכְמָה",
      "הָחָכְמָה",
      "הַחָּכְמָה"
    ],

    rule: "Rule 4 — חָ takes הֶ with no dagesh."
  },


  // ======================================================
  // RULE 4 — הֶ
  // ======================================================

  {
    word: "חָכָם",

    correct: "הֶחָכָם",

    options: [
      "הֶחָכָם",
      "הַחָכָם",
      "הַחָּכָם",
      "הָחָכָם"
    ],

    rule: "Rule 4 — חָ causes the article to take segol: הֶ."
  },


  {
    word: "עָם",

    correct: "הֶעָם",

    options: [
      "הֶעָם",
      "הָעָם",
      "הַעָם",
      "הֶעַם"
    ],

    rule: "Rule 4 — unstressed עָ causes הֶ."
  },


  // ======================================================
  // RULE 5 — מ / י + VOCAL SHEWA
  // ======================================================

  {
    word: "מְלָכִים",

    correct: "הַמְלָכִים",

    options: [
      "הַמְלָכִים",
      "הַמְּלָכִים",
      "הָמְלָכִים",
      "הֶמְלָכִים"
    ],

    rule: "Rule 5 — מְ takes הַ with no dagesh."
  },


  {
    word: "מְקוֹם",

    correct: "הַמְקוֹם",

    options: [
      "הַמְקוֹם",
      "הַמְּקוֹם",
      "הָמְקוֹם",
      "הֶמְקוֹם"
    ],

    rule: "Rule 5 — מְ takes הַ with no dagesh."
  },


  {
    word: "יְרוּשָׁלַיִם",

    correct: "הַיְרוּשָׁלַיִם",

    options: [
      "הַיְרוּשָׁלַיִם",
      "הַיְּרוּשָׁלַיִם",
      "הָיְרוּשָׁלַיִם",
      "הֶיְרוּשָׁלַיִם"
    ],

    rule: "Rule 5 — יְ takes הַ with no dagesh."
  },


  // ======================================================
  // IRREGULAR
  // ======================================================

  {
    word: "אֲדֹנָי",

    correct: "הָאֲדֹנָי",

    options: [
      "הָאֲדֹנָי",
      "הַאֲדֹנָי",
      "הֶאֲדֹנָי",
      "הָאֲדֹנַי"
    ],

    rule: "Irregular."
  },

  {
    word: "אֶרֶץ",

    correct: "הָאָרֶץ",

    options: [
      "הָאָרֶץ",
      "הַאֶרֶץ",
      "הֶאָרֶץ",
      "הָאֶרֶץ"
    ],

    rule: "Irregular."
  },


  {
    word: "הַר",

    correct: "הָהָר",

    options: [
      "הָהָר",
      "הַהַר",
      "הֶהָר",
      "הָהַר"
    ],

    rule: "Irregularַ."
  },


  {
    word: "גַּן",

    correct: "הַגָּן",

    options: [
      "הַגַּן",
      "הָגַּן",
      "הֶגַּן",
      "הַגָּן"
    ],

    rule: "Irregularַ."
  },


  {
    word: "עַם",

    correct: "הָעָם",

    options: [
      "הָעָם",
      "הַעָם",
      "הֶעָם",
      "הָעַם"
    ],

    rule: "Irregularַ."
  },

];