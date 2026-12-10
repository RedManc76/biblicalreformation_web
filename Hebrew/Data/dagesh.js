const rules = [
  {
    rule: "Weak if begadkefat and at beginning of word",
  },
    {
    rule: "Weak if begadkefat and following shewa",
  },
  {
    rule: "Otherwise strong",
  },
]

const dageshQuestions = [

  // ─────────────────────────────
  // STRONG — non-Begadkephat
  // ─────────────────────────────

  {
    word: "מַלֵּא",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ל is not a Begadkephat letter."
  },

  {
    word: "הִנֵּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: נ is not a Begadkephat letter."
  },

  {
    word: "לָמָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: מ is not a Begadkephat letter."
  },

  {
    word: "נִמּוֹל",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: מ is not a Begadkephat letter."
  },

  {
    word: "גַּם",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ג is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  // ─────────────────────────────
  // STRONG — Begadkephat after vowel
  // ─────────────────────────────

  {
    word: "אַבָּא",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ב is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "סַבָּא",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ב is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "הַגָּדָה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ג is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "מִדָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ד is a Begadkephat letter and the dagesh follows the vowel ִ."
  },

  {
    word: "סִכָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: כ is a Begadkephat letter and the dagesh follows the vowel ִ."
  },

  {
    word: "אֶפֶּס",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: פ is a Begadkephat letter and the dagesh follows the vowel ֶ."
  },

  {
    word: "שָׁתָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ת is a Begadkephat letter and the dagesh follows the vowel ָ."
  },

  {
    word: "מַכָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: כ is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "חַפֵּשׂ",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: פ is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "רַבִּים",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ב is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  // ─────────────────────────────
  // WEAK — Begadkephat
  // ─────────────────────────────

  {
    word: "בַּיִת",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ב is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "גָּדוֹל",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ג is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "דָּג",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ד is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "כֹּהֵן",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: כ is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "פֶּה",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: פ is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "תּוֹרָה",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ת is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "מַלְכָּה",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: כ is a Begadkephat letter and the dagesh follows שְׁוָא, not a vowel."
  },

  {
    word: "מִקְדָּשׁ",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ד is a Begadkephat letter and the dagesh follows שְׁוָא, not a vowel."
  },

  {
    word: "מִשְׁפָּט",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: פ is a Begadkephat letter and the dagesh follows שְׁוָא, not a vowel."
  },

  {
    word: "יִכְתֹּב",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ת is a Begadkephat letter and the dagesh follows שְׁוָא, not a vowel."
  },

  {
    word: "הַכֶּלֶב",
    dageshIndex: 0,
    answer: "Strong",
    rule: "Strong dagesh: כ is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "כְּתֹב",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: כ is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  // ─────────────────────────────
  // MORE STRONG — non-Begadkephat
  // ─────────────────────────────

  {
    word: "שִׁמָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: מ is not a Begadkephat letter."
  },

  {
    word: "קִנֵּא",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: נ is not a Begadkephat letter."
  },

  {
    word: "עִלָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ל is not a Begadkephat letter."
  },

  {
    word: "חִזֵּק",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ז is not a Begadkephat letter."
  },

  {
    word: "סִבָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ב is a Begadkephat letter and the dagesh follows the vowel ִ."
  },

  {
    word: "רַבָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ב is a Begadkephat letter and the dagesh follows the vowel ַ."
  },

  {
    word: "עִקָּר",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: ק is not a Begadkephat letter."
  },

  {
    word: "שִׁנָּה",
    dageshIndex: 0,
    answer: "strong",
    rule: "Strong dagesh: נ is not a Begadkephat letter."
  },

  // ─────────────────────────────
  // MORE WEAK — Begadkephat
  // ─────────────────────────────

  {
    word: "בֶּן",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ב is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "גֶּפֶן",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ג is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "דֶּרֶךְ",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ד is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "כֶּסֶף",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: כ is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "פַּר",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: פ is a Begadkephat letter and the dagesh does not follow a vowel."
  },

  {
    word: "תַּלְמִיד",
    dageshIndex: 0,
    answer: "weak",
    rule: "Weak dagesh: ת is a Begadkephat letter and the dagesh does not follow a vowel."
  }

];