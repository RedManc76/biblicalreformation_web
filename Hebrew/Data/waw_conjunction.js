const rules = [
  {
    rule: "וְ is added weak dagesh removed",
  },
  {
    rule: "ב ,מ ,פ + SHEWA → וּ",
  },
  {
    rule: "Any consonant except י + SHEWA → וּ",
  },
  {
    rule: "יְ replaced by וִי",
  },
  {
    rule: "וָ + חֳ (reduced vowel adds waw with same short vowel)",
  },
  {
    rule: "irregular וֵאלֹהִים and וַיהוָה",
  },

]

const questions = [

    // --------------------------------------------------
    // DEFAULT: וְ
    // --------------------------------------------------

    {
        word: "סֵפֶר",
        answer: "וְסֵפֶר",
        options: [
            "וְסֵפֶר",
            "וּסֵפֶר",
            "וִסֵפֶר",
            "וַסֵפֶר"
        ],
        rule: "Default: וְ is added."
    },

    {
        word: "מֶלֶךְ",
        answer: "וּמֶלֶךְ",
        options: [
            "וּמֶלֶךְ",
            "וְמֶלֶךְ",
            "וִמֶלֶךְ",
            "וַמֶלֶךְ"
        ],
        rule: "The waw takes shureq before מ: וּמֶלֶךְ."
    },

    {
        word: "תּוֹרָה",
        answer: "וְתוֹרָה",
        options: [
            "וְתוֹרָה",
            "וּתוֹרָה",
            "וִתּוֹרָה",
            "וַתּוֹרָה"
        ],
        rule: "The weak dagesh is removed after וְ."
    },


    // --------------------------------------------------
    // WEAK DAGESH REMOVED
    // --------------------------------------------------

    {
        word: "דַּג",
        answer: "וְדַג",
        options: [
            "וְדַג",
            "וְדַּג",
            "וּדַג",
            "וִדַג"
        ],
        rule: "A weak dagesh is removed."
    },

    {
        word: "תַּם",
        answer: "וְתַם",
        options: [
            "וְתַם",
            "וְתַּם",
            "וּתַם",
            "וַתַם"
        ],
        rule: "A weak dagesh is removed."
    },


    // --------------------------------------------------
    // ב / מ / פ + SHEWA → וּ
    // --------------------------------------------------

    {
        word: "בְּרִית",
        answer: "וּבְרִית",
        options: [
            "וּבְרִית",
            "וְבְרִית",
            "וִבְרִית",
            "וַבְרִית"
        ],
        rule: "Before בְּ, the waw takes shureq: וּ."
    },

    {
        word: "מְלֶךְ",
        answer: "וּמְלֶךְ",
        options: [
            "וּמְלֶךְ",
            "וְמְלֶךְ",
            "וִמְלֶךְ",
            "וַמְלֶךְ"
        ],
        rule: "Before מְ, the waw takes shureq: וּ."
    },

    {
        word: "פְּרִי",
        answer: "וּפְרִי",
        options: [
            "וּפְרִי",
            "וְפְרִי",
            "וִפְרִי",
            "וַפְרִי"
        ],
        rule: "Before פְּ, the waw takes shureq: וּ."
    },


    // --------------------------------------------------
    // VOCAL SHEWA → וּ
    // --------------------------------------------------

    {
        word: "שְׁמַע",
        answer: "וּשְׁמַע",
        options: [
            "וּשְׁמַע",
            "וְשְׁמַע",
            "וִשְׁמַע",
            "וַשְׁמַע"
        ],
        rule: "Before a vocal shewa, the waw takes shureq."
    },

    {
        word: "לְבַד",
        answer: "וּלְבַד",
        options: [
            "וּלְבַד",
            "וְלְבַד",
            "וִלְבַד",
            "וַלְבַד"
        ],
        rule: "Before a vocal shewa, the waw takes shureq."
    },

    {
        word: "קְטֹן",
        answer: "וּקְטֹן",
        options: [
            "וּקְטֹן",
            "וְקְטֹן",
            "וִקְטֹן",
            "וַקְטֹן"
        ],
        rule: "Before a vocal shewa, the waw takes shureq."
    },


    // --------------------------------------------------
    // יְ → וִי
    // --------------------------------------------------

    {
        word: "יְלָדִים",
        answer: "וִילָדִים",
        options: [
            "וִילָדִים",
            "וּיְלָדִים",
            "וְיְלָדִים",
            "וַיְלָדִים"
        ],
        rule: "Before יְ, the waw takes hireq: וִי."
    },

    {
        word: "יְהוּדָה",
        answer: "וִיהוּדָה",
        options: [
            "וִיהוּדָה",
            "וּיְהוּדָה",
            "וְיְהוּדָה",
            "וַיְהוּדָה"
        ],
        rule: "Before יְ, the waw takes hireq: וִי."
    },

    {
        word: "יְרוּשָׁלַיִם",
        answer: "וִירוּשָׁלַיִם",
        options: [
            "וִירוּשָׁלַיִם",
            "וּיְרוּשָׁלַיִם",
            "וְיְרוּשָׁלַיִם",
            "וַיְרוּשָׁלַיִם"
        ],
        rule: "Before יְ, the waw takes hireq: וִי."
    },


    // --------------------------------------------------
    // REDUCED VOWELS
    // --------------------------------------------------

    {
        word: "חֲלוֹם",
        answer: "וַחֲלוֹם",
        options: [
            "וַחֲלוֹם",
            "וְחֲלוֹם",
            "וֶחֲלוֹם",
            "וָחֲלוֹם"
        ],
        rule: "Before חֲ, the waw takes patah: וַ."
    },

    {
        word: "אֱמֶת",
        answer: "וֶאֱמֶת",
        options: [
            "וֶאֱמֶת",
            "וְאֱמֶת",
            "וַאֱמֶת",
            "וָאֱמֶת"
        ],
        rule: "Before אֱ, the waw takes segol: וֶ."
    },

    {
        word: "חֳלִי",
        answer: "וָחֳלִי",
        options: [
            "וָחֳלִי",
            "וְחֳלִי",
            "וֶחֳלִי",
            "וַחֳלִי"
        ],
        rule: "Before חֳ, the waw takes qamats: וָ."
    },


    // --------------------------------------------------
    // IRREGULAR FORMS
    // --------------------------------------------------

    {
        word: "אֱלֹהִים",
        answer: "וֵאלֹהִים",
        options: [
            "וֵאלֹהִים",
            "וְאֱלֹהִים",
            "וֶאֱלֹהִים",
            "וַאֱלֹהִים"
        ],
        rule: "אֱלֹהִים is irregular: וֵאלֹהִים."
    },

    {
        word: "יְהוָה",
        answer: "וַיהוָה",
        options: [
            "וַיהוָה",
            "וִיהוָה",
            "וּיְהוָה",
            "וְיְהוָה"
        ],
        rule: "יְהוָה is irregular: וַיהוָה."
    }

];