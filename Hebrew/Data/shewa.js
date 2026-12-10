const rules = [
   {
    rule: "Vocal if beginning of a word",
  }, 
   {
    rule: "Vocal after a long vowel (tone or historic)",
  }, 
   {
    rule: "Vocal after silent shewa",
  }, 
   {
    rule: "Vocal pointing a strong dagesh",
  }, 
]

const data = [

  // ==================================================
  // VOCAL SHEWA — BEGINNING OF WORD
  // ==================================================

  {
    word: "שְׁמַע",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "בְּרֵאשִׁית",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "מְאֹד",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "כְּתֹב",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "לְכָה",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "וְהוּא",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },


  // ==================================================
  // SILENT SHEWA
  // ==================================================

  {
    word: "מַלְכָּה",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "מִשְׁפָּט",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "יִשְׁמֹר",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "יִקְטֹל",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "נִכְתַּב",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "מִלְחָמָה",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "שִׁבְעָה",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "לִכְתֹּב",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },


  // ==================================================
  // VOCAL SHEWA — AFTER A LONG VOWEL
  // ==================================================

  {
    word: "כָּתְבוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "שָׁמְרוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "עָבְדוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "יָשְׁבוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "יֵלְכוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (tsere)."
  },

  {
    word: "דִּבְרוּ",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not meet one of the conditions for a vocal shewa."
  },


  // ==================================================
  // TWO CONSECUTIVE SHEWAS
  // SECOND SHEWA IS VOCAL
  // ==================================================

  {
    word: "יִשְׁמְעוּ",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },

  {
    word: "תִּשְׁמְעוּ",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },

  {
    word: "מִשְׁמְרוֹת",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },

  {
    word: "וַיְשְׁמְעוּ",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },

  {
    word: "יִכְתְּבוּ",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },


  // ==================================================
  // TWO CONSECUTIVE SHEWAS
  // FIRST SHEWA IS SILENT
  // ==================================================

  {
    word: "יִשְׁמְעוּ",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: this is the first of two consecutive shewas. The second shewa is vocal."
  },

  {
    word: "תִּשְׁמְעוּ",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: this is the first of two consecutive shewas. The second shewa is vocal."
  },

  {
    word: "מִשְׁמְרוֹת",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: this is the first of two consecutive shewas. The second shewa is vocal."
  },

  {
    word: "וַיְשְׁמְעוּ",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: this is the first of two consecutive shewas. The second shewa is vocal."
  },


  // ==================================================
  // STRONG DAGESH
  // ==================================================

  {
    word: "הִנְנִי",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not meet one of the conditions for a vocal shewa."
  },

  {
    word: "לְקַטֵּל",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "מְקַטֵּל",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "הַמְּלָכִים",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: the shewa is under a consonant with a strong dagesh."
  },

  {
    word: "הַמְּשִׁיחַ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: the shewa is under a consonant with a strong dagesh."
  },


  // ==================================================
  // MIXED REVIEW
  // ==================================================

  {
    word: "וְכָתַב",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "בְּנֵי",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it occurs at the beginning of the word."
  },

  {
    word: "מַלְכֵי",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it does not occur at the beginning of the word, after a long vowel, after a silent shewa, or under a strong dagesh."
  },

  {
    word: "קָטְלוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "יִשְׁמֹר",
    shewaIndex: 0,
    answer: "silent",
    rule: "Silent shewa: it closes the preceding syllable and does not meet one of the conditions for a vocal shewa."
  },

  {
    word: "שָׁמְרוּ",
    shewaIndex: 0,
    answer: "vocal",
    rule: "Vocal shewa: it follows a long vowel (qamets)."
  },

  {
    word: "כְּתְבוּ",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  },

  {
    word: "מִשְׁפְּטֵי",
    shewaIndex: 1,
    answer: "vocal",
    rule: "Vocal shewa: it follows a silent shewa."
  }

];