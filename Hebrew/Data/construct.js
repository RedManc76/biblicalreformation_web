
const questions = [

  // MASCULINE SINGULAR
  { word: "מֶלֶךְ חָכָם", noun: "מֶלֶךְ", category: "Masculine singular", answer: "absolute", explanation: "מֶלֶךְ is absolute. It is followed by an agreeing adjective." },
  { word: "מֶלֶךְ הָאָרֶץ", noun: "מֶלֶךְ", category: "Masculine singular", answer: "construct", explanation: "מֶלֶךְ is construct: king of the land." },
  { word: "סוּס גָּדוֹל", noun: "סוּס", category: "Masculine singular", answer: "absolute", explanation: "סוּס is absolute and is followed by an adjective." },
  { word: "סוּס הַמֶּלֶךְ", noun: "סוּס", category: "Masculine singular", answer: "construct", explanation: "סוּס is construct: the horse of the king." },
  { word: "עֶבֶד יְהוָה", noun: "עֶבֶד", category: "Masculine singular", answer: "construct", explanation: "עֶבֶד is construct: servant of the LORD." },

  // FEMININE SINGULAR
  { word: "תּוֹרָה טוֹבָה", noun: "תּוֹרָה", category: "Feminine singular", answer: "absolute", explanation: "תּוֹרָה is absolute and is followed by an agreeing adjective." },
  { word: "תּוֹרַת מֹשֶׁה", noun: "תּוֹרַת", category: "Feminine singular", answer: "construct", explanation: "תּוֹרַת is the construct form of תּוֹרָה." },
  { word: "מַלְכָּה חֲכָמָה", noun: "מַלְכָּה", category: "Feminine singular", answer: "absolute", explanation: "מַלְכָּה is absolute and is followed by an adjective." },
  { word: "מַלְכַּת שְׁבָא", noun: "מַלְכַּת", category: "Feminine singular", answer: "construct", explanation: "מַלְכַּת is the construct form of מַלְכָּה." },
  { word: "עִיר גְּדוֹלָה", noun: "עִיר", category: "Feminine singular", answer: "absolute", explanation: "עִיר is absolute and is followed by an adjective." },

  // MASCULINE PLURAL
  { word: "סוּסִים גְּדוֹלִים", noun: "סוּסִים", category: "Masculine plural", answer: "absolute", explanation: "סוּסִים is absolute and is followed by an agreeing adjective." },
  { word: "סוּסֵי הַמֶּלֶךְ", noun: "סוּסֵי", category: "Masculine plural", answer: "construct", explanation: "סוּסֵי is the construct form of סוּסִים." },
  { word: "בָּנִים טוֹבִים", noun: "בָּנִים", category: "Masculine plural", answer: "absolute", explanation: "בָּנִים is absolute and is followed by an adjective." },
  { word: "בְּנֵי הָאִישׁ", noun: "בְּנֵי", category: "Masculine plural", answer: "construct", explanation: "בְּנֵי is the construct form of בָּנִים." },
  { word: "עֲבָדֵי הַמֶּלֶךְ", noun: "עֲבָדֵי", category: "Masculine plural", answer: "construct", explanation: "עֲבָדֵי is the construct form of עֲבָדִים." },

  // FEMININE PLURAL
  { word: "בָּנוֹת טוֹבוֹת", noun: "בָּנוֹת", category: "Feminine plural", answer: "absolute", explanation: "בָּנוֹת is absolute and is followed by an adjective." },
  { word: "בְּנוֹת הַמֶּלֶךְ", noun: "בְּנוֹת", category: "Feminine plural", answer: "construct", explanation: "בְּנוֹת is construct: daughters of the king." },
  { word: "עָרִים גְּדוֹלוֹת", noun: "עָרִים", category: "Feminine plural", answer: "absolute", explanation: "עָרִים is absolute and is followed by an adjective." },
  { word: "עָרֵי יְהוּדָה", noun: "עָרֵי", category: "Feminine plural", answer: "construct", explanation: "עָרֵי is the construct form of עָרִים." },
  { word: "נְשֵׁי הַמֶּלֶךְ", noun: "נְשֵׁי", category: "Feminine plural", answer: "construct", explanation: "נְשֵׁי is the construct form of נָשִׁים." },

  // MASCULINE DUAL
  { word: "יוֹמַיִם", noun: "יוֹמַיִם", category: "Masculine dual", answer: "absolute", explanation: "יוֹמַיִם is the absolute dual form of יוֹם." },
  { word: "יוֹמֵי הַמֶּלֶךְ", noun: "יוֹמֵי", category: "Masculine plural construct", answer: "construct", explanation: "יוֹמֵי is the construct plural form of יוֹם, not a dual." },
  { word: "שְׁנֵי יָמִים", noun: "שְׁנֵי", category: "Numeral phrase", answer: "construct", explanation: "שְׁנֵי is the construct form of שְׁנַיִם." },
  { word: "יוֹמַיִם אֲרֻכִּים", noun: "יוֹמַיִם", category: "Masculine dual", answer: "absolute", explanation: "יוֹמַיִם is absolute and is followed by an adjective." },
  { word: "מָתְנַיִם", noun: "מָתְנַיִם", category: "Masculine dual", answer: "absolute", explanation: "מָתְנַיִם is an absolute dual form." },

  // FEMININE DUAL
  { word: "עֵינַיִם יָפוֹת", noun: "עֵינַיִם", category: "Feminine dual", answer: "absolute", explanation: "עֵינַיִם is absolute and is followed by an agreeing adjective." },
  { word: "עֵינֵי הָאִשָּׁה", noun: "עֵינֵי", category: "Feminine dual", answer: "construct", explanation: "עֵינֵי is the construct form of עֵינַיִם." },
  { word: "יָדַיִם חֲזָקוֹת", noun: "יָדַיִם", category: "Feminine dual", answer: "absolute", explanation: "יָדַיִם is absolute and is followed by an agreeing adjective." },
  { word: "יְדֵי הָאִישׁ", noun: "יְדֵי", category: "Feminine dual", answer: "construct", explanation: "יְדֵי is the construct form of יָדַיִם." },
  { word: "רַגְלֵי הָאִישׁ", noun: "רַגְלֵי", category: "Feminine dual", answer: "construct", explanation: "רַגְלֵי is the construct form of רַגְלַיִם." }

];
