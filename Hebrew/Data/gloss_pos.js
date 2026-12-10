const gloss_pos = [
  {
    id: "el",
    hebrew: "אֶל",
    answers: {
      Preposition: [
        "unto",
        "into",
        "to",
        "towards"
      ]
    }
  },
  {
    id: "asher",
    hebrew: "אֲשֶׁר",
    answers: {
      Relative_Pronoun: [
        "who",
        "which",
        "that"
      ]
    }
  },
  {
    id: "et_with",
    hebrew: "אֵת",
    answers: {
      Preposition: [
        "with",
        "together with"
      ]
    },
    notes: "Distinguished from the accusative picle."
  },
  {
    id: "be",
    hebrew: "בְּ־",
    answers: {
      Preposition: [
        "in",
        "with",
        "by",
        "among",
        "through",
        "as"
      ]
    },
    notes: "Prefix Preposition."
  },
  {
    id: "waw",
    hebrew: "וְ־",
    answers: {
      Conjunction: [
        "and",
        "even",
        "also"
      ]
    },
    notes: "Prefix Conjunction."
  },
  {
    id: "ke",
    hebrew: "כְּ־",
    answers: {
      Preposition: [
        "like",
        "as",
        "about",
        "according to"
      ]
    },
    notes: "Prefix Preposition."
  },
  {
    id: "ki",
    hebrew: "כִּי",
    answers: {
      Conjunction: [
        "for",
        "because",
        "that",
        "indeed",
        "surely",
        "when"
      ]
    }
  },
  {
    id: "le",
    hebrew: "לְ־",
    answers: {
      Preposition: [
        "to",
        "for",
        "with regard to",
        "with reference to",
        "toward"
      ],
      vocative: [
        "Do!",
        "Yes!"
      ]
    },
    notes: "Prefix Preposition."
  },
  {
    id: "al",
    hebrew: "עַל",
    answers: {
      Preposition: [
        "upon",
        "on",
        "over",
        "concerning",
        "beside",
        "against"
      ]
    }
  },
  {
    id: "im",
    hebrew: "אִם",
    answers: {
      Conjunction: [
        "if",
        "then"
      ]
    }
  },
  {
    id: "ani_anoki",
    hebrew: "אֲנִי ; אָנֹכִי",
    answers: {
      Personal_Pronoun: [
        "I"
      ]
    }
  },
  {
    id: "hu",
    hebrew: "הוּא",
    answers: {
      Personal_Pronoun: [
        "he"
      ]
    }
  },
  {
    id: "hem_hemmah",
    hebrew: "הֵם ; הֵמָּה",
    answers: {
      Personal_Pronoun: [
        "they"
      ]
    },
    notes: "Plural masculine / feminine."
  },
  {
    id: "hinneh",
    hebrew: "הִנֵּה",
    answers: {
      demonstrative_interjection: [
        "behold!",
        "lo!"
      ]
    }
  },
  {
    id: "zeh_zot",
    hebrew: "זֶה ; זֹּאת",
    answers: {
      Demonstrative_Pronoun: [
        "this"
      ]
    },
    notes: "Singular masculine / feminine forms."
  },
  {
    id: "lipne",
    hebrew: "לִפְנֵי",
    answers: {
      Preposition: [
        "before"
      ]
    }
  },
  {
    id: "min",
    hebrew: "מִן",
    answers: {
      Preposition: [
        "from",
        "away from",
        "out of",
        "some of",
        "because of"
      ],
      Comparative: [
        "than"
      ]
    }
  },
  {
    id: "ad",
    hebrew: "עַד",
    answers: {
      Preposition: [
        "to",
        "unto",
        "as far as",
        "until",
        "while"
      ]
    },
    notes: "Spacial and temporal uses."
  },
  {
    id: "im_prep",
    hebrew: "עִם",
    answers: {
      Preposition: [
        "with"
      ]
    }
  },
  {
    id: "en_ayin",
    hebrew: "אֵין ; אַ֫יִן",
    answers: {
      Particle: [
        "there is not",
        "there are not"
      ]
    },
    notes: "Absolute and construct forms."
  },
  {
    id: "elleh",
    hebrew: "אֵ֫לֶּה",
    answers: {
      Demonstrative_Pronoun: [
        "these"
      ]
    },
    notes: "Common plural."
  },
  {
    id: "attah_at",
    hebrew: "אַתָּה ; אַתְּ",
    answers: {
      Personal_Pronoun: [
        "you"
      ]
    },
    notes: "Singular masculine and feminine forms."
  },
  {
    id: "gam",
    hebrew: "גַּם",
    answers: {
      adverb: [
        "also",
        "even",
        "moreover",
        "yea"
      ],
      Conjunction: [
        "although"
      ]
    }
  },
  {
    id: "mah",
    hebrew: "מָה , מֶה , מָה",
    answers: {
      Interrogative_Pronoun: [
        "what?",
        "how?"
      ]
    }
  },
  {
    id: "sham",
    hebrew: "שָׁם",
    answers: {
      Adverb: [
        "there"
      ]
    }
  },
  {
    id: "gadol",
    hebrew: "גָּדוֹל",
    answers: {
      Adjective: [
        "great",
        "big",
        "large"
      ]
    }
  },
  {
    id: "hi",
    hebrew: "הִיא",
    answers: {
      Personal_Pronoun: [
        "she"
      ]
    }
  },
  {
    id: "kaasher",
    hebrew: "כַּאֲשֶׁר",
    answers: {
      Conjunction: [
        "as",
        "even as",
        "when",
        "just as"
      ]
    }
  },
  {
    id: "koh",
    hebrew: "כֹּה",
    answers: {
      Adverb: [
        "thus",
        "so"
      ]
    }
  },
  {
    id: "ken",
    hebrew: "כֵּן",
    answers: {
      Adjective: [
        "rightly",
        "upright",
        "right",
      ],
      Adverb: [
        "thus",
        "so"
      ],
    }
  },
  {
    id: "beqereb_alt",
    hebrew: "בְּקֶ֫רֶב",
    answers: {
      Noun: [
        "midst",
        "middle"
      ],
      Preposition: [
        "within",
        "through"
      ]
    },
    notes: "Identical usage to qereb."
  },
  {
    id: "na",
    hebrew: "נָא",
    answers: {
      Particle: [
        "pray",
        "now",
        "please"
      ]
    },
    notes: "Particle of entreaty."
  },
  {
    id: "peh",
    hebrew: "פֶּה ; פִּי , לְפִי",
    answers: {
      Noun: [
        "mouth"
      ],
      Conjunction: [
        "according to"
      ]
    }
  },
  {
    id: "tawek",
    hebrew: "תָּ֫וֶךְ",
    answers: {
      Noun: [
        "midst",
        "middle"
      ],
      Preposition: [
        "within",
        "through"
      ]
    }
  },
  {
    id: "tachat",
    hebrew: "תַּ֫חַת",
    answers: {
      Preposition: [
        "under",
        "beneath",
        "instead of",
        "in place of"
      ]
    }
  },
  {
    id: "o",
    hebrew: "אוֹ",
    answers: {
      Conjunction: [
        "or"
      ]
    }
  },
  {
    id: "attem_atten",
    hebrew: "אַתֶּם ; אַתֶּן",
    answers: {
      Personal_Pronoun: [
        "you"
      ]
    },
    notes: "Plural masculine and feminine forms."
  },
  {
    id: "ben_benot",
    hebrew: "בֵּין ; בֵּינוֹת",
    answers: {
      Preposition: [
        "between"
      ],
      Noun: [
        "interval"
      ]
    },
    notes: "Construct Preposition."
  },
  {
    id: "leman",
    hebrew: "לְמַ֫עַן",
    answers: {
      Preposition: [
        "for the sake of",
        "on account of"
      ],
      Conjunction: [
        "in order that"
      ]
    }
  },
  {
    id: "qereb",
    hebrew: "קֶ֫רֶב ; בְּקֶ֫רֶב",
    answers: {
      Noun: [
        "inward part",
        "midst"
      ],
      Preposition: [
        "in the midst of"
      ]
    }
  },
  {
    id: "low",
    hebrew: "לֹא",
    answers: {
      Negation: [
        "no",
        "not"
      ]
    }
  },
  {
    id: "hey",
    hebrew: "הַ־ ּ",
    answers: {
      Article: [
        "the"
      ]
    }
  },
  {
    id: "hee",
    hebrew: "הֲ־",
    answers: {
      Particle: [
        "Question"
      ]
    }
  }
];

