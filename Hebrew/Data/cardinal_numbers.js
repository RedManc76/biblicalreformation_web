
const questions = [

  // ======================================================
  // 1–10 — SINGULAR AND BASIC NUMBERS
  // ======================================================

  {
    word: "בֵּן אֶחָד",
    gender: "Masculine noun",
    answer: 1
  },
  {
    word: "בַּת אַחַת",
    gender: "Feminine noun",
    answer: 1
  },
  {
    word: "שְׁנֵי בָנִים",
    gender: "Masculine noun",
    answer: 2
  },
  {
    word: "שְׁתֵּי בָּנוֹת",
    gender: "Feminine noun",
    answer: 2
  },
  {
    word: "שְׁלֹשָׁה בָנִים",
    gender: "Masculine noun",
    answer: 3
  },
  {
    word: "שָׁלֹשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 3
  },
  {
    word: "אַרְבָּעָה בָנִים",
    gender: "Masculine noun",
    answer: 4
  },
  {
    word: "אַרְבַּע בָּנוֹת",
    gender: "Feminine noun",
    answer: 4
  },
  {
    word: "חֲמִשָּׁה בָנִים",
    gender: "Masculine noun",
    answer: 5
  },
  {
    word: "חָמֵשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 5
  },

  // ======================================================
  // 6–10
  // ======================================================

  {
    word: "שִׁשָּׁה בָנִים",
    gender: "Masculine noun",
    answer: 6
  },
  {
    word: "שֵׁשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 6
  },
  {
    word: "שִׁבְעָה בָנִים",
    gender: "Masculine noun",
    answer: 7
  },
  {
    word: "שֶׁבַע בָּנוֹת",
    gender: "Feminine noun",
    answer: 7
  },
  {
    word: "שְׁמֹנָה בָנִים",
    gender: "Masculine noun",
    answer: 8
  },
  {
    word: "שְׁמֹנֶה בָּנוֹת",
    gender: "Feminine noun",
    answer: 8
  },
  {
    word: "תִּשְׁעָה בָנִים",
    gender: "Masculine noun",
    answer: 9
  },
  {
    word: "תֵּשַׁע בָּנוֹת",
    gender: "Feminine noun",
    answer: 9
  },
  {
    word: "עֲשָׂרָה בָנִים",
    gender: "Masculine noun",
    answer: 10
  },
  {
    word: "עֶשֶׂר בָּנוֹת",
    gender: "Feminine noun",
    answer: 10
  },

  // ======================================================
  // 11–19
  // ======================================================

  {
    word: "אַחַד עָשָׂר בָּנִים",
    gender: "Masculine noun",
    answer: 11
  },
  {
    word: "אַחַת עֶשְׂרֵה בָּנוֹת",
    gender: "Feminine noun",
    answer: 11
  },
  {
    word: "שְׁנֵים עָשָׂר בָּנִים",
    gender: "Masculine noun",
    answer: 12
  },
  {
    word: "שְׁתֵּים עֶשְׂרֵה בָּנוֹת",
    gender: "Feminine noun",
    answer: 12
  },
  {
    word: "שְׁלֹשָׁה עָשָׂר בָּנִים",
    gender: "Masculine noun",
    answer: 13
  },
  {
    word: "שְׁלֹשׁ עֶשְׂרֵה בָּנוֹת",
    gender: "Feminine noun",
    answer: 13
  },
  {
    word: "אַרְבָּעָה עָשָׂר בָּנִים",
    gender: "Masculine noun",
    answer: 14
  },
  {
    word: "אַרְבַּע עֶשְׂרֵה בָּנוֹת",
    gender: "Feminine noun",
    answer: 14
  },
  {
    word: "חֲמִשָּׁה עָשָׂר בָּנִים",
    gender: "Masculine noun",
    answer: 15
  },
  {
    word: "חָמֵשׁ עֶשְׂרֵה בָּנוֹת",
    gender: "Feminine noun",
    answer: 15
  },

  // ======================================================
  // 20–99 — TENS AND UNITS
  // ======================================================

  {
    word: "עֶשְׂרִים וְאֶחָד בָּנִים",
    gender: "Masculine noun",
    answer: 21
  },
  {
    word: "עֶשְׂרִים וְאַחַת בָּנוֹת",
    gender: "Feminine noun",
    answer: 21
  },
  {
    word: "אֶחָד וְעֶשְׂרִים",
    gender: "Unit before tens",
    answer: 21
  },
  {
    word: "עֶשְׂרִים וּשְׁלֹשָׁה בָנִים",
    gender: "Masculine noun",
    answer: 23
  },
  {
    word: "שְׁלֹשָׁה וְעֶשְׂרִים",
    gender: "Unit before tens",
    answer: 23
  },
  {
    word: "שְׁלֹשִׁים וְאַרְבָּעָה בָנִים",
    gender: "Masculine noun",
    answer: 34
  },
  {
    word: "אַרְבָּעָה וּשְׁלֹשִׁים",
    gender: "Unit before tens",
    answer: 34
  },
  {
    word: "חֲמִשִּׁים וְשֵׁשׁ",
    gender: "Unit after tens",
    answer: 56
  },

  // ======================================================
  // HUNDREDS
  // ======================================================

  {
    word: "מֵאָה",
    gender: "Hundreds",
    answer: 100
  },
  {
    word: "מָאתַיִם",
    gender: "Hundreds",
    answer: 200
  },
  {
    word: "שְׁלֹשׁ מֵאוֹת",
    gender: "Hundreds",
    answer: 300
  },
  {
    word: "אַרְבַּע מֵאוֹת",
    gender: "Hundreds",
    answer: 400
  },
  {
    word: "חָמֵשׁ מֵאוֹת",
    gender: "Hundreds",
    answer: 500
  },
  {
    word: "שֵׁשׁ מֵאוֹת",
    gender: "Hundreds",
    answer: 600
  },
  {
    word: "שֶׁבַע מֵאוֹת",
    gender: "Hundreds",
    answer: 700
  },
  {
    word: "שְׁמֹנֶה מֵאוֹת",
    gender: "Hundreds",
    answer: 800
  },
  {
    word: "תֵּשַׁע מֵאוֹת",
    gender: "Hundreds",
    answer: 900
  },

  // ======================================================
  // THOUSANDS
  // ======================================================

  {
    word: "אֶלֶף",
    gender: "Thousands",
    answer: 1000
  },
  {
    word: "אַלְפַּיִם",
    gender: "Thousands",
    answer: 2000
  },
  {
    word: "שְׁלֹשֶׁת אֲלָפִים",
    gender: "Thousands — construct form",
    answer: 3000
  },
  {
    word: "עֲשֶׂרֶת אֲלָפִים",
    gender: "Thousands — construct form",
    answer: 10000
  },
  {
    word: "שְׁנֵים עָשָׂר אֶלֶף",
    gender: "Thousands",
    answer: 12000
  },
  {
    word: "רִבֹּתַיִם",
    gender: "Twenty thousand",
    answer: 20000
  },


  // ======================================================
  // THOUSANDS + HUNDREDS + TENS + UNITS
  // ======================================================

  {
    word: "שְׁלֹשֶׁת אֲלָפִים וְאַרְבַּע מֵאוֹת וְחֲמִשִּׁים וְשִׁשָּׁה בָנִים",
    gender: "Masculine noun",
    answer: 3456
  },

  {
    word: "אַרְבַּעַת אֲלָפִים וּמָאתַיִם וְשִׁבְעִים וּשְׁמֹנֶה בָּנוֹת",
    gender: "Feminine noun",
    answer: 4278
  },

  {
    word: "חֲמֵשֶׁת אֲלָפִים וְשֵׁשׁ מֵאוֹת וּשְׁלֹשִׁים וְתִשְׁעָה בָנִים",
    gender: "Masculine noun",
    answer: 5639
  },

  {
    word: "שֵׁשֶׁת אֲלָפִים וּשְׁמֹנֶה מֵאוֹת וְעֶשְׂרִים וְאַרְבַּע בָּנוֹת",
    gender: "Feminine noun",
    answer: 6824
  },

  {
    word: "שִׁבְעַת אֲלָפִים וְתֵּשַׁע מֵאוֹת וְעֶשְׂרִים וְשִׁבְעָה בָנִים",
    gender: "Masculine noun",
    answer: 7927
  },

  {
    word: "שְׁמֹנַת אֲלָפִים וּשְׁלֹשׁ מֵאוֹת וְאַרְבָּעִים וְשֵׁשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 8346
  },

  {
    word: "תִּשְׁעַת אֲלָפִים וַחֲמֵשׁ מֵאוֹת וְשְׁמֹנִים וּשְׁלֹשָׁה בָנִים",
    gender: "Masculine noun",
    answer: 9583
  },

  {
    word: "שְׁנֵי אֲלָפִים וְאַרְבַּע מֵאוֹת וְשִׁבְעִים וְאַחַת בָּנוֹת",
    gender: "Feminine noun",
    answer: 2471
  },

  {
    word: "אֶלֶף וּשְׁלֹשׁ מֵאוֹת וַחֲמִשִּׁים וּשְׁמֹנָה בָנִים",
    gender: "Masculine noun",
    answer: 1358
  },

  {
    word: "עֲשֶׂרֶת אֲלָפִים וְשֵׁשׁ מֵאוֹת וְתִשְׁעִים וְאַרְבַּע בָּנוֹת",
    gender: "Feminine noun",
    answer: 10694
  },

  {
    word: "אַחַד עָשָׂר אֶלֶף וּמָאתַיִם וַחֲמִשִּׁים וְשִׁבְעָה בָנִים",
    gender: "Masculine noun",
    answer: 11257
  },

  {
    word: "שְׁנֵים עָשָׂר אֶלֶף וְאַרְבַּע מֵאוֹת וּשְׁמֹנִים וְשָׁלֹשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 12483
  },

  {
    word: "שְׁלֹשָׁה עָשָׂר אֶלֶף וְשְׁבַע מֵאוֹת וְעֶשְׂרִים וְשִׁשָּׁה בָנִים",
    gender: "Masculine noun",
    answer: 13726
  },

  {
    word: "אַרְבָּעָה עָשָׂר אֶלֶף וּשְׁמֹנֶה מֵאוֹת וְתִשְׁעִים וְחָמֵשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 14895
  },

  {
    word: "חֲמִשָּׁה עָשָׂר אֶלֶף וּשְׁלֹשׁ מֵאוֹת וְשִׁשִּׁים וְאַרְבָּעָה בָנִים",
    gender: "Masculine noun",
    answer: 15364
  },

  {
    word: "שִׁשָּׁה עָשָׂר אֶלֶף וְחָמֵשׁ מֵאוֹת וּשְׁלֹשִׁים וּשְׁמֹנֶה בָּנוֹת",
    gender: "Feminine noun",
    answer: 16538
  },

  {
    word: "שִׁבְעָה עָשָׂר אֶלֶף וְשֵׁשׁ מֵאוֹת וְאַרְבָּעִים וּשְׁנַיִם בָנִים",
    gender: "Masculine noun",
    answer: 17642
  },

  {
    word: "שְׁמֹנָה עָשָׂר אֶלֶף וּשְׁבַע מֵאוֹת וַחֲמִשִּׁים וְתֵשַׁע בָּנוֹת",
    gender: "Feminine noun",
    answer: 18759
  },

  {
    word: "תִּשְׁעָה עָשָׂר אֶלֶף וּמָאתַיִם וּשְׁמֹנִים וְאַחַד בָנִים",
    gender: "Masculine noun",
    answer: 19281
  },

  {
    word: "עֶשְׂרִים אֶלֶף וְתֵּשַׁע מֵאוֹת וּשְׁלֹשִׁים וְשֵׁשׁ בָּנוֹת",
    gender: "Feminine noun",
    answer: 20936
  },

];
