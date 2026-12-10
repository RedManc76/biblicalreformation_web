const rules = [
  {
    rule: "לְְ is added weak dagesh removed",
  },
  {
    rule: "Any consonant except י + SHEWA → לִ",
  },
  {
    rule: "יְ replaced by לִי",
  },
  {
    rule: "לָ + חֳ (reduced vowel adds waw with same short vowel)",
  },
  {
    rule: "irregular לֵאלֹהִים and לַיהוָה",  
  },

]

const inseparablePrepositionsData = [

    // =========================================================
    // RULE 1
    // Default: preposition receives shewa.
    // Weak dagesh on the first letter is removed.
    // =========================================================

    {
        word: "מֶלֶךְ",
        answer: "בְּמֶלֶךְ",
        options: [
            "בְּמֶלֶךְ",
            "בִּמֶלֶךְ",
            "בַּמֶלֶךְ",
            "בָּמֶלֶךְ"
        ],
        rule: "Rule 1: Default — the preposition takes a shewa."
    },

    {
        word: "דָּוִד",
        answer: "כְּדָוִד",
        options: [
            "כְּדָוִד",
            "כִּדָוִד",
            "כַּדָוִד",
            "כָּדָוִד"
        ],
        rule: "Rule 1: Default — the preposition takes a shewa."
    },

    {
        word: "בַּיִת",
        answer: "לְבַיִת",
        options: [
            "לְבַיִת",
            "לִבַיִת",
            "לַבַּיִת",
            "לָבַיִת"
        ],
        rule: "Rule 1: Default — the weak dagesh of the first letter is removed."
    },

    {
        word: "כֹּהֵן",
        answer: "בְּכֹהֵן",
        options: [
            "בְּכֹהֵן",
            "בִּכֹהֵן",
            "בַּכֹהֵן",
            "בָּכֹהֵן"
        ],
        rule: "Rule 1: Default — the weak dagesh is removed."
    },

    {
        word: "סֵפֶר",
        answer: "כְּסֵפֶר",
        options: [
            "כְּסֵפֶר",
            "כִּסֵפֶר",
            "כַּסֵפֶר",
            "כָּסֵפֶר"
        ],
        rule: "Rule 1: Default — the preposition takes a shewa."
    },

    {
        word: "תּוֹרָה",
        answer: "לְתוֹרָה",
        options: [
            "לְתוֹרָה",
            "לִתּוֹרָה",
            "לַתּוֹרָה",
            "לָתוֹרָה"
        ],
        rule: "Rule 1: Default — the weak dagesh is removed."
    },

    // =========================================================
    // RULE 2
    // Consonant other than yod + vocal shewa:
    // preposition takes hireq.
    // =========================================================

    {
        word: "מְלָכִים",
        answer: "בִּמְלָכִים",
        options: [
            "בִּמְלָכִים",
            "בְּמְלָכִים",
            "בַּמְלָכִים",
            "בָּמְלָכִים"
        ],
        rule: "Rule 2: Before a consonant with a vocal shewa, the preposition takes hireq."
    },

    {
        word: "שְׁמוּאֵל",
        answer: "כִּשְׁמוּאֵל",
        options: [
            "כִּשְׁמוּאֵל",
            "כְּשְׁמוּאֵל",
            "כַּשְׁמוּאֵל",
            "כָּשְׁמוּאֵל"
        ],
        rule: "Rule 2: Before a consonant with a vocal shewa, the preposition takes hireq."
    },

    {
        word: "דְּבָרִים",
        answer: "לִדְבָרִים",
        options: [
            "לִדְבָרִים",
            "לְדְבָרִים",
            "לַדְבָרִים",
            "לָדְבָרִים"
        ],
        rule: "Rule 2: Before a consonant with a vocal shewa, the preposition takes hireq."
    },

    {
        word: "פְּרִי",
        answer: "בִּפְרִי",
        options: [
            "בִּפְרִי",
            "בְּפְרִי",
            "בַּפְרִי",
            "בָּפְרִי"
        ],
        rule: "Rule 2: Before a consonant with a vocal shewa, the preposition takes hireq."
    },

    // =========================================================
    // RULE 3
    // Yod + shewa:
    // preposition takes hireq and shewa disappears from yod.
    // =========================================================

    {
        word: "יְהוּדָה",
        answer: "בִּיהוּדָה",
        options: [
            "בִּיהוּדָה",
            "בְּיְהוּדָה",
            "בַּיְהוּדָה",
            "בָּיְהוּדָה"
        ],
        rule: "Rule 3: Before יְ, the preposition takes hireq and the shewa disappears."
    },

    {
        word: "יְרוּשָׁלַיִם",
        answer: "לִירוּשָׁלַיִם",
        options: [
            "לִירוּשָׁלַיִם",
            "לְיְרוּשָׁלַיִם",
            "לַיְרוּשָׁלַיִם",
            "לָיְרוּשָׁלַיִם"
        ],
        rule: "Rule 3: Before יְ, the preposition takes hireq and the shewa disappears."
    },

    {
        word: "יְשַׁעְיָהוּ",
        answer: "כִּישַׁעְיָהוּ",
        options: [
            "כִּישַׁעְיָהוּ",
            "כְּיְשַׁעְיָהוּ",
            "כַּיְשַׁעְיָהוּ",
            "כָּיְשַׁעְיָהוּ"
        ],
        rule: "Rule 3: Before יְ, the preposition takes hireq and the shewa disappears."
    },

    // =========================================================
    // RULE 4
    // Reduced vowel:
    // preposition takes corresponding short vowel.
    // =========================================================

    // Hateph-patah → patah

    {
        word: "אֲרִי",
        answer: "בַּאֲרִי",
        options: [
            "בַּאֲרִי",
            "בִּאֲרִי",
            "בְּאֲרִי",
            "בָּאֲרִי"
        ],
        rule: "Rule 4: Hateph-patah אֲ → preposition takes patah."
    },

    {
        word: "חֲלוֹם",
        answer: "כַּחֲלוֹם",
        options: [
            "כַּחֲלוֹם",
            "כִּחֲלוֹם",
            "כְּחֲלוֹם",
            "כָּחֲלוֹם"
        ],
        rule: "Rule 4: Hateph-patah חֲ → preposition takes patah."
    },

    {
        word: "עֲבָדִים",
        answer: "לַעֲבָדִים",
        options: [
            "לַעֲבָדִים",
            "לִעֲבָדִים",
            "לְעֲבָדִים",
            "לָעֲבָדִים"
        ],
        rule: "Rule 4: Hateph-patah עֲ → preposition takes patah."
    },

    // Hateph-segol → segol

    {
        word: "אֱמֶת",
        answer: "בֶּאֱמֶת",
        options: [
            "בֶּאֱמֶת",
            "בַּאֱמֶת",
            "בִּאֱמֶת",
            "בְּאֱמֶת"
        ],
        rule: "Rule 4: Hateph-segol אֱ → preposition takes segol."
    },

    {
        word: "אֱדוֹם",
        answer: "כֶּאֱדוֹם",
        options: [
            "כֶּאֱדוֹם",
            "כַּאֱדוֹם",
            "כִּאֱדוֹם",
            "כְּאֱדוֹם"
        ],
        rule: "Rule 4: Hateph-segol אֱ → preposition takes segol."
    },

    // Hateph-qamats → qamats

    {
        word: "חֳלִי",
        answer: "בָּחֳלִי",
        options: [
            "בָּחֳלִי",
            "בַּחֳלִי",
            "בֶּחֳלִי",
            "בִּחֳלִי"
        ],
        rule: "Rule 4: Hateph-qamats חֳ → preposition takes qamats."
    },

    {
        word: "עֳנִי",
        answer: "לָעֳנִי",
        options: [
            "לָעֳנִי",
            "לַעֳנִי",
            "לֶעֳנִי",
            "לִעֳנִי"
        ],
        rule: "Rule 4: Hateph-qamats עֳ → preposition takes qamats."
    },

    // =========================================================
    // RULE 5
    // אֱלֹהִים and אֲדֹנָי are irregular.
    // =========================================================

    {
        word: "אֱלֹהִים",
        answer: "בֵּאלֹהִים",
        options: [
            "בֵּאלֹהִים",
            "בֶּאֱלֹהִים",
            "בַּאֱלֹהִים",
            "בְּאֱלֹהִים"
        ],
        rule: "Rule 5: אֱלֹהִים is irregular: בֵּאלֹהִים."
    },

    {
        word: "אֱלֹהִים",
        answer: "כֵּאלֹהִים",
        options: [
            "כֵּאלֹהִים",
            "כֶּאֱלֹהִים",
            "כַּאֱלֹהִים",
            "כְּאֱלֹהִים"
        ],
        rule: "Rule 5: אֱלֹהִים is irregular: כֵּאלֹהִים."
    },

    {
        word: "אֱלֹהִים",
        answer: "לֵאלֹהִים",
        options: [
            "לֵאלֹהִים",
            "לֶאֱלֹהִים",
            "לַאֱלֹהִים",
            "לְאֱלֹהִים"
        ],
        rule: "Rule 5: אֱלֹהִים is irregular: לֵאלֹהִים."
    },

    {
        word: "אֲדֹנָי",
        answer: "בַּאדֹנָי",
        options: [
            "בַּאדֹנָי",
            "בֶּאֲדֹנָי",
            "בִּאֲדֹנָי",
            "בְּאֲדֹנָי"
        ],
        rule: "Rule 5: אֲדֹנָי is irregular: בַּאדֹנָי."
    },

    {
        word: "אֲדֹנָי",
        answer: "כַּאדֹנָי",
        options: [
            "כַּאדֹנָי",
            "כֶּאֲדֹנָי",
            "כִּאֲדֹנָי",
            "כְּאֲדֹנָי"
        ],
        rule: "Rule 5: אֲדֹנָי is irregular: כַּאדֹנָי."
    },

    {
        word: "אֲדֹנָי",
        answer: "לַאדֹנָי",
        options: [
            "לַאדֹנָי",
            "לֶאֲדֹנָי",
            "לִאֲדֹנָי",
            "לְאֲדֹנָי"
        ],
        rule: "Rule 5: אֲדֹנָי is irregular: לַאדֹנָי."
    },

    // =========================================================
    // RULE 6
    // Definite article הַ / הָ / הֶ is removed.
    // Preposition takes the article's vowel.
    // =========================================================

    {
        word: "הַמֶּלֶךְ",
        answer: "בַּמֶּלֶךְ",
        options: [
            "בַּמֶּלֶךְ",
            "בְּהַמֶּלֶךְ",
            "בִּמֶּלֶךְ",
            "בָּמֶּלֶךְ"
        ],
        rule: "Rule 6: The ה of the definite article disappears and its patah goes to the preposition."
    },

    {
        word: "הַבַּיִת",
        answer: "כַּבַּיִת",
        options: [
            "כַּבַּיִת",
            "כְּהַבַּיִת",
            "כִּבַּיִת",
            "כָּבַּיִת"
        ],
        rule: "Rule 6: The ה of the definite article disappears."
    },

    {
        word: "הַדָּבָר",
        answer: "לַדָּבָר",
        options: [
            "לַדָּבָר",
            "לְהַדָּבָר",
            "לִדָּבָר",
            "לָדָּבָר"
        ],
        rule: "Rule 6: The ה of the definite article disappears."
    },

    {
        word: "הָאִישׁ",
        answer: "בָּאִישׁ",
        options: [
            "בָּאִישׁ",
            "בַּאִישׁ",
            "בְּהָאִישׁ",
            "בִּאִישׁ"
        ],
        rule: "Rule 6: The ה of the definite article disappears and its qamats remains on the preposition."
    },

    {
        word: "הָאָרֶץ",
        answer: "כָּאָרֶץ",
        options: [
            "כָּאָרֶץ",
            "כַּאָרֶץ",
            "כְּהָאָרֶץ",
            "כִּאָרֶץ"
        ],
        rule: "Rule 6: The ה of the definite article disappears and its qamats remains on the preposition."
    },

    {
        word: "הֶחָכָם",
        answer: "לֶחָכָם",
        options: [
            "לֶחָכָם",
            "לַחָכָם",
            "לְהֶחָכָם",
            "לִחָכָם"
        ],
        rule: "Rule 6: The ה of the definite article disappears and its segol remains on the preposition."
    }

];