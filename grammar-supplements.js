/* Original supplemental A2–B1 topics, based on curriculum cross-check. */
const EXTRA_GRAMMAR_TOPICS=[
  {
    "title": "Personalpronomen: Nominativ, Akkusativ, Dativ",
    "explanation": "Personal pronouns replace a person or noun, not a possessive relationship. Choose the form by its role: ich is a subject, mich is a direct object, mir is a dative recipient. The verb or preposition may require a particular case: jemanden anrufen (Akk.), jemandem helfen (Dat.), mit jemandem sprechen (Dat.). When both normal objects are nouns, dative often precedes accusative: Ich schicke meiner Mutter den Brief. An unstressed pronoun normally comes before a noun object: Ich schicke ihr den Brief; ich schicke ihn meiner Mutter. When both are unstressed object pronouns, neutral order is accusative before dative: Ich schicke ihn ihr. Pronouns sit early after the finite verb. Formal Sie/Ihnen are capitalised; plural sie/ihnen are not.",
    "examples": [
      {
        "de": "Er sieht mich, aber ich helfe ihm.",
        "en": "He sees me, but I help him."
      },
      {
        "de": "Kannst du mir den Schlüssel geben?",
        "en": "Can you give me the key?"
      },
      {
        "de": "Ich gebe ihn dir morgen.",
        "en": "I will give it to you tomorrow."
      },
      {
        "de": "Vielen Dank, dass Sie mir geholfen haben.",
        "en": "Thank you for helping me (formal)."
      },
      {
        "de": "Die Lehrerin erklärt es den Schülern.",
        "en": "The teacher explains it to the students."
      }
    ],
    "mistake": "Ich helfe dich → Ich helfe dir. In a neutral sentence, Ich schicke ihr sie (die Unterlagen) → Ich schicke sie ihr. Do not select pronouns based only on English word order.",
    "tables": [
      {
        "title": "Personalpronomen",
        "headers": [
          "Person",
          "Nom.",
          "Akk.",
          "Dat."
        ],
        "rows": [
          [
            "I",
            "ich",
            "mich",
            "mir"
          ],
          [
            "you (sg.)",
            "du",
            "dich",
            "dir"
          ],
          [
            "he",
            "er",
            "ihn",
            "ihm"
          ],
          [
            "she",
            "sie",
            "sie",
            "ihr"
          ],
          [
            "it",
            "es",
            "es",
            "ihm"
          ],
          [
            "we",
            "wir",
            "uns",
            "uns"
          ],
          [
            "you (pl.)",
            "ihr",
            "euch",
            "euch"
          ],
          [
            "they",
            "sie",
            "sie",
            "ihnen"
          ],
          [
            "you (formal)",
            "Sie",
            "Sie",
            "Ihnen"
          ]
        ]
      },
      {
        "title": "Neutrale Reihenfolge der Objekte",
        "headers": [
          "Objekte",
          "Reihenfolge",
          "Beispiel"
        ],
        "rows": [
          [
            "Two nouns",
            "Dat. → Akk.",
            "Ich gebe dem Kind das Buch."
          ],
          [
            "One pronoun",
            "pronoun first",
            "Ich gebe ihm das Buch."
          ],
          [
            "One pronoun",
            "pronoun first",
            "Ich gebe es dem Kind."
          ],
          [
            "Two pronouns",
            "Akk. → Dat.",
            "Ich gebe es ihm."
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Ich sehe ___ jeden Morgen. (du, Akk.)",
        "a": "dich",
        "alternatives": [],
        "why": "Sehen takes an accusative object."
      },
      {
        "q": "Kannst du ___ bitte helfen? (ich)",
        "a": "mir",
        "alternatives": [],
        "why": "Helfen requires dative."
      },
      {
        "q": "Das ist Thomas. Ich habe ___ gestern angerufen.",
        "a": "ihn",
        "alternatives": [],
        "why": "Thomas → masculine accusative ihn."
      },
      {
        "q": "Die Nachbarin ist nett. Ich spreche oft mit ___.",
        "a": "ihr",
        "alternatives": [],
        "why": "Mit requires dative; feminine dative ihr."
      },
      {
        "q": "Wir sind neu hier. Können Sie ___ den Weg zeigen? (wir)",
        "a": "uns",
        "alternatives": [],
        "why": "The recipient of zeigen is dative."
      },
      {
        "q": "Die Kinder warten. Ich bringe ___ etwas zu essen. (sie, plural, Dat.)",
        "a": "ihnen",
        "alternatives": [],
        "why": "Plural dative is ihnen."
      },
      {
        "q": "Sehr geehrte Frau Beck, ich danke ___ herzlich. (formal you)",
        "a": "Ihnen",
        "alternatives": [],
        "why": "Danken takes dative; formal pronoun capitalised."
      },
      {
        "q": "Ich gebe ___ den Brief. (er, recipient)",
        "a": "ihm",
        "alternatives": [],
        "why": "The recipient of geben takes dative."
      },
      {
        "q": "Ich gebe ___ morgen. (es + dir, neutral order; two words)",
        "a": "es dir",
        "alternatives": [],
        "why": "The accusative pronoun precedes the dative pronoun."
      },
      {
        "q": "Wo ist das Handy? Ich finde ___ nicht.",
        "a": "es",
        "alternatives": [],
        "why": "Neuter accusative pronoun es."
      }
    ],
    "slug": "personal"
  },
  {
    "title": "Feste Präpositionen: Ort, Verkehr und Zeit",
    "explanation": "Learn the preposition together with its case. Mit, nach, aus, zu, von, bei, seit, außer and gegenüber govern dative; für, ohne, durch, gegen and um govern accusative. Some prepositions, like an/in/vor, vary by context; time phrases such as am Montag, im Mai and vor einer Woche use dative. Nach is conventional with cities and countries without an article (nach Berlin, nach Deutschland); in with countries that have an article (in die Schweiz). Zu expresses movement to a person, institution or location; bei expresses being at someone's place or at work; aus often marks movement out of an enclosed place or origin, von marks coming from a person, place or activity. Seit means an ongoing period starting in the past (usually present tense); vor gives a finished past time; ab sets a starting point, bis an ending point, um a clock time. Certain time phrases use accusative directly, without a preposition: letzte Nacht, letzten Montag, jeden Tag, nächstes Jahr. Do not add am to letzte Nacht.",
    "examples": [
      {
        "de": "Ich fahre mit dem Bus zur Sprachschule.",
        "en": "I travel to the language school by bus."
      },
      {
        "de": "Seit einem Jahr wohne ich in Stuttgart.",
        "en": "I have lived in Stuttgart for a year (still living there)."
      },
      {
        "de": "Vor einem Jahr bin ich nach Stuttgart gezogen.",
        "en": "I moved to Stuttgart one year ago."
      },
      {
        "de": "Ich komme vom Arzt und gehe jetzt zu meiner Mutter.",
        "en": "I am coming from the doctor's and going to my mother's."
      },
      {
        "de": "Der Kurs ist für Erwachsene ohne Vorkenntnisse.",
        "en": "The course is for adults without prior knowledge."
      }
    ],
    "mistake": "Ich fahre mit den Bus → mit dem Bus. Ich lerne Deutsch von zwei Jahren → seit zwei Jahren, if still learning.",
    "tables": [
      {
        "title": "Feste Kasus",
        "headers": [
          "Kasus",
          "Präpositionen",
          "Beispiel"
        ],
        "rows": [
          [
            "Dativ",
            "mit, aus, bei, nach",
            "mit dem Zug"
          ],
          [
            "Dativ",
            "von, zu, seit, außer, gegenüber",
            "seit einem Monat"
          ],
          [
            "Akkusativ",
            "für, ohne, durch",
            "für meinen Bruder"
          ],
          [
            "Akkusativ",
            "gegen, um",
            "gegen die Tür"
          ]
        ]
      },
      {
        "title": "Zeit und Ort",
        "headers": [
          "Expression",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "seit + Dat.",
            "since/for, ongoing",
            "seit sechs Monaten"
          ],
          [
            "vor + Dat.",
            "ago",
            "vor einer Woche"
          ],
          [
            "ab / bis",
            "from / until",
            "ab Montag, bis Freitag"
          ],
          [
            "um",
            "exact clock time",
            "um acht Uhr"
          ],
          [
            "am / im",
            "day/date / month or season",
            "am Dienstag, im Juli"
          ],
          [
            "zu / bei",
            "to / at a person or institution",
            "zum Arzt, beim Arzt"
          ],
          [
            "aus / von",
            "out of/origin / from",
            "aus Indien, vom Bahnhof"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Ich fahre mit ___ Bus. (der)",
        "a": "dem",
        "alternatives": [],
        "why": "Mit governs dative."
      },
      {
        "q": "Ich kaufe das Geschenk für ___ Bruder. (mein)",
        "a": "meinen",
        "alternatives": [],
        "why": "Für governs accusative, Bruder is masculine."
      },
      {
        "q": "Ich wohne ___ drei Monaten hier. (ongoing: for)",
        "a": "seit",
        "alternatives": [],
        "why": "Seit is used with a continuing period."
      },
      {
        "q": "Ich bin ___ drei Monaten angekommen. (ago)",
        "a": "vor",
        "alternatives": [],
        "why": "Vor + dative marks a past time relative to now."
      },
      {
        "q": "Der Unterricht beginnt ___ neun Uhr.",
        "a": "um",
        "alternatives": [],
        "why": "Um is conventional for clock times."
      },
      {
        "q": "Morgen fahre ich ___ Hamburg. (to the city)",
        "a": "nach",
        "alternatives": [],
        "why": "Nach with cities."
      },
      {
        "q": "Wir fahren ___ Schweiz. (in + appropriate article)",
        "a": "in die",
        "alternatives": [],
        "why": "Switzerland takes die; movement into it takes accusative."
      },
      {
        "q": "Ich gehe zum Arzt und bin später ___ Arzt. (bei + dem, contraction)",
        "a": "beim",
        "alternatives": [
          "bei dem"
        ],
        "why": "Bei expresses the location at a person or service."
      },
      {
        "q": "Ohne ___ Ausweis geht es nicht. (mein)",
        "a": "meinen",
        "alternatives": [],
        "why": "Ohne takes accusative; Ausweis is masculine."
      },
      {
        "q": "Ich komme gerade ___ Arbeit. (von + der)",
        "a": "von der",
        "alternatives": [],
        "why": "Von governs dative and can mark coming from a work activity."
      }
    ],
    "slug": "fixed"
  },
  {
    "title": "Wechselpräpositionen: Wo? oder Wohin?",
    "explanation": "Nine prepositions can express either a fixed position (dative) or a target/change of location (accusative): an, auf, hinter, in, neben, über, unter, vor, zwischen. Ask Wo? for location; Wohin? for placement or movement into a new relation. Do not use the shortcut 'movement = accusative': Ich laufe im Park has movement within a place, so im is dative. Ich laufe in den Park identifies the destination. Learn the verb pairs stehen/stellen, liegen/legen and sitzen/setzen. Hängen can express being suspended (Das Bild hängt...) or placing something (Ich hänge das Bild...). In common spatial contractions im=in dem, ins=in das, am=an dem, ans=an das.",
    "examples": [
      {
        "de": "Das Handy liegt auf dem Tisch. Ich lege es auf den Tisch.",
        "en": "The phone lies on the table. I put it on the table."
      },
      {
        "de": "Die Kinder laufen im Garten. Dann laufen sie in die Küche.",
        "en": "The children run in the garden. Then they run into the kitchen."
      },
      {
        "de": "Ich setze mich neben meinen Kollegen. Jetzt sitze ich neben meinem Kollegen.",
        "en": "I sit down next to my colleague. Now I am sitting next to him."
      },
      {
        "de": "Das Bild hängt an der Wand. Ich hänge ein neues Bild an die Wand.",
        "en": "The picture hangs on the wall. I hang a new picture on the wall."
      }
    ],
    "mistake": "Ich sitze auf den Stuhl → Ich sitze auf dem Stuhl (position). Ich setze mich auf den Stuhl (change to that position) is correct.",
    "tables": [
      {
        "title": "Alle neun Wechselpräpositionen",
        "headers": [
          "Präp.",
          "Wo? Dativ",
          "Wohin? Akk."
        ],
        "rows": [
          [
            "an",
            "an der Wand",
            "an die Wand"
          ],
          [
            "auf",
            "auf dem Tisch",
            "auf den Tisch"
          ],
          [
            "hinter",
            "hinter dem Haus",
            "hinter das Haus"
          ],
          [
            "in",
            "in der Küche",
            "in die Küche"
          ],
          [
            "neben",
            "neben dem Stuhl",
            "neben den Stuhl"
          ],
          [
            "über",
            "über dem Bett",
            "über das Bett"
          ],
          [
            "unter",
            "unter dem Regal",
            "unter das Regal"
          ],
          [
            "vor",
            "vor der Tür",
            "vor die Tür"
          ],
          [
            "zwischen",
            "zwischen den Kisten",
            "zwischen die Kisten"
          ]
        ]
      },
      {
        "title": "Verben: Position und Aktion",
        "headers": [
          "Position",
          "Platzierung"
        ],
        "rows": [
          [
            "stehen",
            "stellen"
          ],
          [
            "liegen",
            "legen"
          ],
          [
            "sitzen",
            "(sich) setzen"
          ],
          [
            "hängen",
            "hängen"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Das Buch liegt auf ___ Tisch. (der)",
        "a": "dem",
        "alternatives": [],
        "why": "Location, wo? dative."
      },
      {
        "q": "Ich lege das Buch auf ___ Tisch. (der)",
        "a": "den",
        "alternatives": [],
        "why": "Destination/change of position, wohin? accusative."
      },
      {
        "q": "Wir laufen gerade in ___ Park herum. (der, location)",
        "a": "dem",
        "alternatives": [],
        "why": "Running within a place is a location, not a new destination."
      },
      {
        "q": "Wir gehen jetzt in ___ Park hinein. (der)",
        "a": "den",
        "alternatives": [],
        "why": "Movement into the park, accusative."
      },
      {
        "q": "Ich hänge die Lampe über ___ Bett. (das)",
        "a": "das",
        "alternatives": [],
        "why": "New position above a bed, neuter accusative."
      },
      {
        "q": "Die Lampe hängt über ___ Bett. (das)",
        "a": "dem",
        "alternatives": [],
        "why": "Fixed position, neuter dative."
      },
      {
        "q": "Das Fahrrad steht vor ___ Tür. (die)",
        "a": "der",
        "alternatives": [],
        "why": "Feminine dative der."
      },
      {
        "q": "Ich stelle es vor ___ Tür. (die)",
        "a": "die",
        "alternatives": [],
        "why": "Feminine accusative die."
      },
      {
        "q": "Der Schrank steht zwischen ___ Fenstern. (die Fenster, plural)",
        "a": "den",
        "alternatives": [],
        "why": "Dative plural article den."
      },
      {
        "q": "Setz dich neben ___! (ich, direction)",
        "a": "mich",
        "alternatives": [],
        "why": "Change of position with neben → accusative."
      }
    ],
    "slug": "two-way"
  },
  {
    "title": "Negation: nicht, kein, nichts, niemand",
    "explanation": "Use kein to negate a noun that would otherwise have ein or no article (kein Auto, keine Zeit, keine Kinder). Decline it like ein/possessive articles, including plural. Nicht negates a verb, adjective, prepositional phrase or a noun phrase with a definite article/possessive; its position depends on focus. In normal whole-clause negation, put nicht after ordinary object pronouns or noun objects and before the final infinitive/participle, predicate adjective or location complement: Ich kenne ihn nicht; ich kann nicht kommen; ich habe den Brief nicht gelesen; das ist nicht teuer; ich wohne nicht in Köln. Put nicht immediately before the specific detail when contrasting it with another. Nichts negates something; niemand negates a person; nie means never. Noch nicht means not yet, nicht mehr means no longer; kein ... mehr means no more of a noun. Avoid unnecessary double negation. Answer a negative yes/no question with doch to contradict the negative.",
    "examples": [
      {
        "de": "Ich habe heute keine Zeit.",
        "en": "I have no time today."
      },
      {
        "de": "Ich kenne den neuen Kollegen noch nicht.",
        "en": "I do not know the new colleague yet."
      },
      {
        "de": "Ich fahre nicht nach Köln, sondern nach Bonn.",
        "en": "I am not travelling to Cologne, but to Bonn."
      },
      {
        "de": "Er arbeitet hier nicht mehr.",
        "en": "He no longer works here."
      },
      {
        "de": "Kommst du nicht? – Doch, ich komme.",
        "en": "Aren't you coming? – Actually, yes, I am."
      }
    ],
    "mistake": "Ich habe nicht Geld → Ich habe kein Geld. Ich kenne nicht ihn is only appropriate when specifically contrasting him with someone else; neutral negation is Ich kenne ihn nicht.",
    "tables": [
      {
        "title": "Deklination von kein",
        "headers": [
          "Fall",
          "M.",
          "F.",
          "N.",
          "Pl."
        ],
        "rows": [
          [
            "Nom.",
            "kein",
            "keine",
            "kein",
            "keine"
          ],
          [
            "Akk.",
            "keinen",
            "keine",
            "kein",
            "keine"
          ],
          [
            "Dat.",
            "keinem",
            "keiner",
            "keinem",
            "keinen"
          ],
          [
            "Gen.",
            "keines",
            "keiner",
            "keines",
            "keiner"
          ]
        ]
      },
      {
        "title": "Verneinungen",
        "headers": [
          "Deutsch",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "nicht",
            "not",
            "nicht teuer"
          ],
          [
            "kein",
            "no / not any",
            "keinen Termin"
          ],
          [
            "nichts",
            "nothing",
            "Ich weiß nichts."
          ],
          [
            "niemand",
            "nobody",
            "Niemand wartet."
          ],
          [
            "nie",
            "never",
            "Ich rauche nie."
          ],
          [
            "noch nicht",
            "not yet",
            "Er ist noch nicht da."
          ],
          [
            "nicht mehr",
            "no longer",
            "Er arbeitet nicht mehr."
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Ich habe heute ___ Termin. (no appointment)",
        "a": "keinen",
        "alternatives": [],
        "why": "Negate ein Termin with keinen in masculine accusative."
      },
      {
        "q": "Wir haben ___ Geld mehr. (no money left)",
        "a": "kein",
        "alternatives": [],
        "why": "Geld is neuter; kein ... mehr."
      },
      {
        "q": "Der Computer funktioniert ___. (does not work)",
        "a": "nicht",
        "alternatives": [],
        "why": "Negate the verb with nicht."
      },
      {
        "q": "Das ist ___ mein Buch, sondern deins.",
        "a": "nicht",
        "alternatives": [],
        "why": "The possessive article mein makes nicht appropriate."
      },
      {
        "q": "___ hat angerufen. (Nobody)",
        "a": "Niemand",
        "alternatives": [],
        "why": "Niemand means nobody."
      },
      {
        "q": "Ich habe ___ gegessen. (nothing)",
        "a": "nichts",
        "alternatives": [],
        "why": "Nichts is a pronoun meaning nothing."
      },
      {
        "q": "Der Bus ist ___ ___ angekommen. (not yet; two words)",
        "a": "noch nicht",
        "alternatives": [],
        "why": "Noch nicht marks an expected event not completed yet."
      },
      {
        "q": "Sie arbeitet hier ___ ___. (no longer; two words)",
        "a": "nicht mehr",
        "alternatives": [],
        "why": "Nicht mehr marks a discontinued activity."
      },
      {
        "q": "Ich rauche ___. (never)",
        "a": "nie",
        "alternatives": [
          "niemals"
        ],
        "why": "Nie means never."
      },
      {
        "q": "Hast du keine Zeit? – ___, ich habe Zeit. (Contradict the negative.)",
        "a": "Doch",
        "alternatives": [],
        "why": "Doch contradicts the negative question."
      }
    ],
    "slug": "negation"
  },
  {
    "title": "Modalverben und Konjunktiv II Gegenwart",
    "explanation": "Modal verbs change the meaning of the accompanying action: können (ability/possibility), müssen (obligation), dürfen (permission), sollen (instruction or expectation), wollen (intention), mögen (liking). Möchten is a polite wish derived from mögen. The conjugated modal occupies position two in a main clause, with a bare infinitive at the end; in a subordinate clause the main infinitive comes before the conjugated modal: weil ich arbeiten muss. Negating müssen means it is not necessary; negating dürfen means it is not permitted. Learn common past forms (musste, konnte, durfte, sollte, wollte, mochte); these are often more practical than Perfekt with modal verbs. The present Konjunktiv II helps soften requests or express unreal situations: könnte, sollte, hätte, wäre and würde + infinitive. Möchte is a polite present desire; würde gern + infinitive expresses a similar wish. Do not confuse would with werde (future). The finite modal usually has no -t ending for er/sie/es. For the present hypothetical, use hätte/wäre directly, and würde with most other lexical verbs. In a wenn-clause the finite verb is at the end; the main clause can begin with würde. Dürfte and müsste also express hypothetical permission and necessity.",
    "examples": [
      {
        "de": "Sie dürfen hier nicht parken.",
        "en": "You are not allowed to park here."
      },
      {
        "de": "Sie müssen heute nicht kommen.",
        "en": "You do not have to come today."
      },
      {
        "de": "Ich wollte früher Medizin studieren, aber jetzt möchte ich arbeiten.",
        "en": "I previously wanted to study medicine, but now I would like to work."
      },
      {
        "de": "Könnten Sie mir bitte helfen?",
        "en": "Could you please help me?"
      },
      {
        "de": "Wenn ich mehr Zeit hätte, würde ich öfter Deutsch sprechen.",
        "en": "If I had more time, I would speak German more often."
      }
    ],
    "mistake": "Ich muss nicht rauchen means I don't have to smoke, not smoking is forbidden. Hier darf ich nicht rauchen = I am not allowed to smoke here.",
    "tables": [
      {
        "title": "Modalverben im Präsens",
        "headers": [
          "Infinitiv",
          "ich / er",
          "du",
          "wir / sie",
          "ihr"
        ],
        "rows": [
          [
            "können",
            "kann",
            "kannst",
            "können",
            "könnt"
          ],
          [
            "müssen",
            "muss",
            "musst",
            "müssen",
            "müsst"
          ],
          [
            "dürfen",
            "darf",
            "darfst",
            "dürfen",
            "dürft"
          ],
          [
            "sollen",
            "soll",
            "sollst",
            "sollen",
            "sollt"
          ],
          [
            "wollen",
            "will",
            "willst",
            "wollen",
            "wollt"
          ],
          [
            "mögen",
            "mag",
            "magst",
            "mögen",
            "mögt"
          ],
          [
            "möchten",
            "möchte",
            "möchtest",
            "möchten",
            "möchtet"
          ]
        ]
      },
      {
        "title": "Konjunktiv II Präsens",
        "headers": [
          "Verb",
          "ich / er",
          "du",
          "wir / sie",
          "ihr"
        ],
        "rows": [
          [
            "haben",
            "hätte",
            "hättest",
            "hätten",
            "hättet"
          ],
          [
            "sein",
            "wäre",
            "wärst",
            "wären",
            "wärt"
          ],
          [
            "können",
            "könnte",
            "könntest",
            "könnten",
            "könntet"
          ],
          [
            "müssen",
            "müsste",
            "müsstest",
            "müssten",
            "müsstet"
          ],
          [
            "dürfen",
            "dürfte",
            "dürftest",
            "dürften",
            "dürftet"
          ],
          [
            "sollen",
            "sollte",
            "solltest",
            "sollten",
            "solltet"
          ],
          [
            "werden",
            "würde",
            "würdest",
            "würden",
            "würdet"
          ]
        ]
      },
      {
        "title": "Modalverben im Präteritum",
        "headers": [
          "Infinitiv",
          "ich / er",
          "du",
          "wir / sie",
          "ihr"
        ],
        "rows": [
          [
            "können",
            "konnte",
            "konntest",
            "konnten",
            "konntet"
          ],
          [
            "müssen",
            "musste",
            "musstest",
            "mussten",
            "musstet"
          ],
          [
            "dürfen",
            "durfte",
            "durftest",
            "durften",
            "durftet"
          ],
          [
            "sollen",
            "sollte",
            "solltest",
            "sollten",
            "solltet"
          ],
          [
            "wollen",
            "wollte",
            "wolltest",
            "wollten",
            "wolltet"
          ],
          [
            "mögen",
            "mochte",
            "mochtest",
            "mochten",
            "mochtet"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Du ___ heute noch arbeiten. (müssen, Präsens)",
        "a": "musst",
        "alternatives": [],
        "why": "Second-person singular musst."
      },
      {
        "q": "Er ___ gut Deutsch sprechen. (können, Präsens)",
        "a": "kann",
        "alternatives": [],
        "why": "Third-person singular kann, not kannt."
      },
      {
        "q": "Hier ___ man nicht rauchen. (dürfen, Präsens)",
        "a": "darf",
        "alternatives": [],
        "why": "Nicht dürfen expresses prohibition."
      },
      {
        "q": "Ich ___ heute nicht kommen, aber ich darf. (müssen, Präsens)",
        "a": "muss",
        "alternatives": [],
        "why": "Nicht müssen expresses absence of obligation."
      },
      {
        "q": "Als Kind ___ ich noch nicht schwimmen. (können, Präteritum)",
        "a": "konnte",
        "alternatives": [],
        "why": "Common modal past form konnte."
      },
      {
        "q": "Ich bleibe heute zu Hause, weil ich arbeiten ___. (müssen, Präsens)",
        "a": "muss",
        "alternatives": [],
        "why": "The conjugated modal closes the subordinate clause."
      },
      {
        "q": "___ Sie mir bitte helfen? (können, Konjunktiv II)",
        "a": "Könnten",
        "alternatives": [],
        "why": "Polite plural/formal Konjunktiv II."
      },
      {
        "q": "Wenn ich mehr Geld ___, würde ich reisen. (haben, Konjunktiv II)",
        "a": "hätte",
        "alternatives": [],
        "why": "Unreal condition uses hätte."
      },
      {
        "q": "Ich ___ gerne ein Glas Wasser. (haben, Konjunktiv II)",
        "a": "hätte",
        "alternatives": [],
        "why": "Ich hätte gerne is a polite request."
      },
      {
        "q": "Sie ___ gern in Berlin arbeiten. (würde-Form, singular she)",
        "a": "würde",
        "alternatives": [],
        "why": "The hypothetical auxiliary would agrees in singular."
      }
    ],
    "slug": "modal"
  },
  {
    "title": "Imperativ: Aufforderungen und Anleitungen",
    "explanation": "Instructions and requests often use the imperative. For informal singular du, use the imperative stem, normally omitting du: Komm!, Mach!; some verbs also allow an -e. Stem-change e→i/ie is retained in common forms such as Gib!, Lies!, Nimm! but umlaut a→ä is NOT retained: Fahr!, Schlaf! Informal plural ihr uses its present-tense verb form without ihr: Kommt!, Macht!. Formal Sie uses infinitive + Sie: Kommen Sie!. Separable prefixes move to the end of the imperative, and reflexive pronouns remain (Setz dich!, Setzt euch!, Setzen Sie sich!). Sein is irregular: Sei!, Seid!, Seien Sie!. Add bitte or doch mal to soften a request; in conversation, Könnten Sie ...? or Kannst du ...? is often even more polite.",
    "examples": [
      {
        "de": "Ruf mich bitte morgen an!",
        "en": "Please call me tomorrow (du)."
      },
      {
        "de": "Bringt eure Hefte mit!",
        "en": "Bring your notebooks (ihr)."
      },
      {
        "de": "Füllen Sie das Formular bitte aus.",
        "en": "Please fill out the form (formal)."
      },
      {
        "de": "Setz dich bitte hierhin.",
        "en": "Please sit down here (du)."
      },
      {
        "de": "Seien Sie vorsichtig!",
        "en": "Be careful (formal)."
      }
    ],
    "mistake": "Nehmen du bitte Platz → Nimm bitte Platz! Formal: Nehmen Sie bitte Platz. Do not add a bare du to an ordinary imperative.",
    "tables": [
      {
        "title": "Imperativformen",
        "headers": [
          "Verb",
          "du",
          "ihr",
          "Sie"
        ],
        "rows": [
          [
            "machen",
            "Mach!",
            "Macht!",
            "Machen Sie!"
          ],
          [
            "lesen",
            "Lies!",
            "Lest!",
            "Lesen Sie!"
          ],
          [
            "nehmen",
            "Nimm!",
            "Nehmt!",
            "Nehmen Sie!"
          ],
          [
            "fahren",
            "Fahr!",
            "Fahrt!",
            "Fahren Sie!"
          ],
          [
            "sein",
            "Sei!",
            "Seid!",
            "Seien Sie!"
          ],
          [
            "sich setzen",
            "Setz dich!",
            "Setzt euch!",
            "Setzen Sie sich!"
          ],
          [
            "anrufen",
            "Ruf an!",
            "Ruft an!",
            "Rufen Sie an!"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "___ bitte die Tür zu! (machen, du)",
        "a": "Mach",
        "alternatives": [
          "Mache"
        ],
        "why": "Imperative stem of machen."
      },
      {
        "q": "___ Sie bitte Ihren Namen ein! (tragen, formal)",
        "a": "Tragen",
        "alternatives": [],
        "why": "Formal imperative uses infinitive then Sie."
      },
      {
        "q": "___ den Text laut! (lesen, du)",
        "a": "Lies",
        "alternatives": [],
        "why": "Irregular du imperative retains ie."
      },
      {
        "q": "___ bitte auf Seite zwanzig! (schauen, ihr)",
        "a": "Schaut",
        "alternatives": [],
        "why": "Informal plural retains -t."
      },
      {
        "q": "___ dich hierhin! (setzen, du)",
        "a": "Setz",
        "alternatives": [
          "Setze"
        ],
        "why": "Du imperative plus reflexive dich."
      },
      {
        "q": "___ nicht so schnell! (fahren, du)",
        "a": "Fahr",
        "alternatives": [
          "Fahre"
        ],
        "why": "The a does not gain an umlaut in the imperative."
      },
      {
        "q": "___ Sie geduldig! (sein, formal)",
        "a": "Seien",
        "alternatives": [],
        "why": "Sein is irregular in the formal imperative."
      },
      {
        "q": "Ruf mich bitte heute Abend ___! (anrufen)",
        "a": "an",
        "alternatives": [],
        "why": "A separable prefix stands at the end."
      },
      {
        "q": "___ euch bitte! (sich setzen, ihr)",
        "a": "Setzt",
        "alternatives": [],
        "why": "Ihr imperative is setzt; reflexive euch."
      },
      {
        "q": "___ bitte deine Schlüssel mit! (mitnehmen, du)",
        "a": "Nimm",
        "alternatives": [],
        "why": "Nehmen → nimm; the prefix remains separate."
      }
    ],
    "slug": "imperative"
  },
  {
    "title": "Komparativ und Superlativ: als, wie, am ...sten",
    "explanation": "Use the base form for a quality, add -er for the comparative and use am ...-sten/-esten for a predicative/adverbial superlative. Many short adjectives add an umlaut (alt → älter → am ältesten); after some final sounds, add e before -sten for ease of pronunciation (heiß → am heißesten). Learn irregular gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten, groß/größer/am größten and hoch/höher/am höchsten. Als introduces a difference (größer als); wie follows so/genauso for equality. When a comparative or superlative comes before a noun it also takes the relevant adjective ending: ein größeres Zimmer, den besten Termin. For comparisons of people, the case depends on the understood construction: Er ist älter als ich [bin].",
    "examples": [
      {
        "de": "Diese Wohnung ist größer als meine alte Wohnung.",
        "en": "This apartment is larger than my old apartment."
      },
      {
        "de": "Das Zimmer ist genauso hell wie das andere.",
        "en": "The room is just as bright as the other one."
      },
      {
        "de": "Ich fahre lieber mit dem Zug als mit dem Auto.",
        "en": "I prefer travelling by train to travelling by car."
      },
      {
        "de": "Die günstigste Verbindung fährt am Montag.",
        "en": "The cheapest connection leaves on Monday."
      },
      {
        "de": "Von allen Tagen passt mir Freitag am besten.",
        "en": "Of all days Friday suits me best."
      }
    ],
    "mistake": "Die Wohnung ist größer wie deine → größer als deine. For equality use genauso groß wie deine. A predicative adjective has no additional case ending: Sie ist größer.",
    "tables": [
      {
        "title": "Steigerungsformen",
        "headers": [
          "Positiv",
          "Komparativ",
          "Superlativ"
        ],
        "rows": [
          [
            "schnell",
            "schneller",
            "am schnellsten"
          ],
          [
            "alt",
            "älter",
            "am ältesten"
          ],
          [
            "heiß",
            "heißer",
            "am heißesten"
          ],
          [
            "teuer",
            "teurer",
            "am teuersten"
          ],
          [
            "groß",
            "größer",
            "am größten"
          ],
          [
            "hoch",
            "höher",
            "am höchsten"
          ],
          [
            "gut",
            "besser",
            "am besten"
          ],
          [
            "viel",
            "mehr",
            "am meisten"
          ],
          [
            "gern",
            "lieber",
            "am liebsten"
          ]
        ]
      },
      {
        "title": "Vergleichsmuster",
        "headers": [
          "Bedeutung",
          "Muster"
        ],
        "rows": [
          [
            "Equal",
            "genauso warm wie"
          ],
          [
            "Different",
            "wärmer als"
          ],
          [
            "Highest degree",
            "am wärmsten"
          ],
          [
            "Before a noun",
            "ein wärmerer Tag"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Der neue Tisch ist ___ als der alte. (groß, comparative)",
        "a": "größer",
        "alternatives": [],
        "why": "Groß forms comparative größer."
      },
      {
        "q": "Meine Wohnung ist genauso hell ___ deine.",
        "a": "wie",
        "alternatives": [],
        "why": "Equality with genauso ... wie."
      },
      {
        "q": "Das Ticket ist billiger ___ gestern.",
        "a": "als",
        "alternatives": [],
        "why": "Comparative uses als."
      },
      {
        "q": "Ich spreche jetzt ___ Deutsch als vor einem Jahr. (gut, comparative)",
        "a": "besser",
        "alternatives": [],
        "why": "Gut has irregular comparative besser."
      },
      {
        "q": "Am Freitag passt es mir am ___. (gut, superlative form after am)",
        "a": "besten",
        "alternatives": [],
        "why": "Gut → besser → am besten."
      },
      {
        "q": "Ich trinke ___ Tee als Kaffee. (gern, comparative)",
        "a": "lieber",
        "alternatives": [],
        "why": "Gern uses lieber for preferences."
      },
      {
        "q": "Das ist die ___ Verbindung. (schnell, superlative adjective)",
        "a": "schnellste",
        "alternatives": [],
        "why": "Attributive superlative after die."
      },
      {
        "q": "Ich möchte ein ___ Zimmer. (groß, comparative with ending)",
        "a": "größeres",
        "alternatives": [],
        "why": "Neuter after ein takes -es."
      },
      {
        "q": "Wir brauchen ___ Zeit als gestern. (viel, comparative)",
        "a": "mehr",
        "alternatives": [],
        "why": "Irregular: viel → mehr."
      },
      {
        "q": "Im Juli war es am ___. (heiß, superlative form after am)",
        "a": "heißesten",
        "alternatives": [],
        "why": "Heiß adds -esten."
      }
    ],
    "slug": "comparison"
  },
  {
    "title": "Passiv: werden, sein und Modalverben",
    "explanation": "Use process passive (Vorgangspassiv) to focus on what happens, not who does it: werden + Partizip II. In the active sentence Der Techniker repariert das Gerät, the accusative object becomes the nominative subject of the passive: Das Gerät wird repariert. The agent can be expressed with von + dative when useful, but often is omitted. In Präteritum, use wurde/wurden + participle; in Perfekt use sein + participle + worden (not geworden). For instructions requiring an action, use modal + participle + werden: Der Antrag muss ausgefüllt werden. A state passive uses sein + participle for an existing result, not an ongoing process: Die Tür ist geöffnet. In subordinate clauses the finite passive auxiliary comes at the end. Passive forms are especially useful in letters, official notices and instructions.",
    "examples": [
      {
        "de": "Die Firma liefert die Ware heute. Die Ware wird heute geliefert.",
        "en": "The company delivers the goods today. The goods are delivered today."
      },
      {
        "de": "Die Straße wurde gestern gesperrt.",
        "en": "The road was closed yesterday (action)."
      },
      {
        "de": "Der Brief ist bereits verschickt worden.",
        "en": "The letter has already been sent."
      },
      {
        "de": "Die Unterlagen müssen unterschrieben werden.",
        "en": "The documents must be signed."
      },
      {
        "de": "Ich weiß, dass der Antrag geprüft wird.",
        "en": "I know that the application is being reviewed."
      }
    ],
    "mistake": "Die Rechnung wird bezahlen → Die Rechnung wird bezahlt. Die Rechnung ist bezahlt geworden → Die Rechnung ist bezahlt worden (process in Perfekt).",
    "tables": [
      {
        "title": "Vorgang und Zustand",
        "headers": [
          "Form",
          "Muster",
          "Beispiel"
        ],
        "rows": [
          [
            "Präsens",
            "wird + Partizip II",
            "Das Gerät wird geprüft."
          ],
          [
            "Präteritum",
            "wurde + Partizip II",
            "Das Gerät wurde geprüft."
          ],
          [
            "Perfekt",
            "ist + Part. II + worden",
            "Das Gerät ist geprüft worden."
          ],
          [
            "Modal",
            "muss + Part. II + werden",
            "Das Gerät muss geprüft werden."
          ],
          [
            "Zustand/result",
            "ist + Partizip II",
            "Das Gerät ist geprüft."
          ]
        ]
      },
      {
        "title": "Singular und Plural",
        "headers": [
          "Subjekt",
          "Präsens",
          "Präteritum"
        ],
        "rows": [
          [
            "die Tür",
            "wird",
            "wurde"
          ],
          [
            "die Türen",
            "werden",
            "wurden"
          ],
          [
            "der Antrag",
            "wird",
            "wurde"
          ],
          [
            "die Anträge",
            "werden",
            "wurden"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Der Antrag ___ gerade bearbeitet. (werden, Präsens)",
        "a": "wird",
        "alternatives": [],
        "why": "Singular subject takes wird."
      },
      {
        "q": "Die Pakete ___ heute geliefert. (werden, Präsens)",
        "a": "werden",
        "alternatives": [],
        "why": "Plural subject takes werden."
      },
      {
        "q": "Das Formular wird ___. (ausfüllen, Partizip II)",
        "a": "ausgefüllt",
        "alternatives": [],
        "why": "Separable prefix aus + ge + füllt."
      },
      {
        "q": "Die Straße ___ gestern gesperrt. (werden, Präteritum)",
        "a": "wurde",
        "alternatives": [],
        "why": "Singular process passive past."
      },
      {
        "q": "Die Fenster ___ letzte Woche repariert. (werden, Präteritum)",
        "a": "wurden",
        "alternatives": [],
        "why": "Plural process passive past."
      },
      {
        "q": "Das Paket ist bereits verschickt ___. (process passive Perfekt)",
        "a": "worden",
        "alternatives": [],
        "why": "Process passive Perfekt ends with worden, not geworden."
      },
      {
        "q": "Der Vertrag muss unterschrieben ___.",
        "a": "werden",
        "alternatives": [],
        "why": "Passive infinitive follows modal."
      },
      {
        "q": "Ich hoffe, dass der Antrag bald bearbeitet ___. (present passive)",
        "a": "wird",
        "alternatives": [],
        "why": "Subordinate clause ends with finite auxiliary wird."
      },
      {
        "q": "Die Tür ___ geöffnet; sie ist jetzt offen. (result/state, present)",
        "a": "ist",
        "alternatives": [],
        "why": "Result state uses sein + participle."
      },
      {
        "q": "Das Fahrrad wird von ___ Mechaniker repariert. (der)",
        "a": "dem",
        "alternatives": [],
        "why": "Von expresses the agent with dative."
      }
    ],
    "slug": "passive"
  },
  {
    "title": "Verben mit festen Präpositionen",
    "explanation": "Some verbs require a fixed preposition even when the English verb uses a different pattern: warten auf, teilnehmen an, sich interessieren für. Memorise each as a single chunk including case and reflexive pronoun where necessary. With two-way an and auf, this lexical case does not depend on physical location: Ich denke an dich (Akk.), ich nehme an einem Kurs teil (Dat.). Sich freuen auf describes anticipation of a future event; sich freuen über describes pleasure about an existing or past event. Distinguish speaking with someone (mit + Dat.) from speaking about a topic (über + Akk.). These chunks greatly improve accurate formal correspondence and help recognise key relationships in reading.",
    "examples": [
      {
        "de": "Ich warte auf einen wichtigen Anruf.",
        "en": "I'm waiting for an important call."
      },
      {
        "de": "Ich nehme an einem Deutschkurs teil.",
        "en": "I attend a German course."
      },
      {
        "de": "Ich freue mich auf den Urlaub und über deine Nachricht.",
        "en": "I am looking forward to the holiday and am happy about your message."
      },
      {
        "de": "Sie interessiert sich für die ausgeschriebene Stelle.",
        "en": "She is interested in the advertised position."
      },
      {
        "de": "Darf ich Sie um einen Termin bitten?",
        "en": "May I ask you for an appointment?"
      }
    ],
    "mistake": "Ich warte für meine Freundin → Ich warte auf meine Freundin. Ich nehme auf dem Kurs teil → Ich nehme an dem Kurs teil (am Kurs).",
    "tables": [
      {
        "title": "Verben mit Akkusativpräposition",
        "headers": [
          "Verb",
          "Prep.",
          "Bedeutung"
        ],
        "rows": [
          [
            "warten",
            "auf + Akk.",
            "wait for"
          ],
          [
            "sich freuen",
            "auf / über + Akk.",
            "look forward to / be glad about"
          ],
          [
            "sich interessieren",
            "für + Akk.",
            "be interested in"
          ],
          [
            "denken / sich erinnern",
            "an + Akk.",
            "think of / remember"
          ],
          [
            "bitten",
            "um + Akk.",
            "ask for"
          ],
          [
            "sprechen",
            "über + Akk.",
            "speak about"
          ],
          [
            "sich bewerben",
            "um + Akk.",
            "apply for"
          ]
        ]
      },
      {
        "title": "Verben mit Dativpräposition",
        "headers": [
          "Verb",
          "Prep.",
          "Bedeutung"
        ],
        "rows": [
          [
            "teilnehmen",
            "an + Dat.",
            "participate in"
          ],
          [
            "helfen",
            "bei + Dat.",
            "help with"
          ],
          [
            "sprechen",
            "mit + Dat.",
            "speak with"
          ],
          [
            "anfangen",
            "mit + Dat.",
            "start with"
          ],
          [
            "abhängen",
            "von + Dat.",
            "depend on"
          ],
          [
            "träumen",
            "von + Dat.",
            "dream of"
          ],
          [
            "sich bedanken",
            "bei + Dat.",
            "thank (someone)"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Ich warte ___ den Bus. (warten)",
        "a": "auf",
        "alternatives": [],
        "why": "Wait for = warten auf + Akk."
      },
      {
        "q": "Ich nehme ___ einem Kurs teil.",
        "a": "an",
        "alternatives": [],
        "why": "Teilnehmen an + Dat."
      },
      {
        "q": "Ich interessiere mich ___ Technik.",
        "a": "für",
        "alternatives": [],
        "why": "Sich interessieren für + Akk."
      },
      {
        "q": "Ich freue mich ___ den Ausflug am nächsten Samstag. (anticipation)",
        "a": "auf",
        "alternatives": [],
        "why": "Future event → sich freuen auf."
      },
      {
        "q": "Ich habe mich ___ deine Nachricht gefreut. (pleasure at receiving it)",
        "a": "über",
        "alternatives": [],
        "why": "Existing/past event → sich freuen über."
      },
      {
        "q": "Ich bitte Sie ___ einen neuen Termin.",
        "a": "um",
        "alternatives": [],
        "why": "Bitten um + Akk."
      },
      {
        "q": "Ich spreche ___ meinem Vermieter. (with)",
        "a": "mit",
        "alternatives": [],
        "why": "Mit + Dat. for conversation partner."
      },
      {
        "q": "Wir sprechen ___ die Miete. (about)",
        "a": "über",
        "alternatives": [],
        "why": "Über + Akk. for topic."
      },
      {
        "q": "Es hängt ___ dem Wetter ab.",
        "a": "von",
        "alternatives": [],
        "why": "Abhängen von + Dat."
      },
      {
        "q": "Ich erinnere mich ___ meinen ersten Schultag.",
        "a": "an",
        "alternatives": [],
        "why": "Sich erinnern an + Akk."
      }
    ],
    "slug": "fixed-verbs"
  },
  {
    "title": "Pronominaladverbien: da(r)- und wo(r)-",
    "explanation": "After a verb with a fixed preposition, replace a thing, event or abstract topic with da + preposition, e.g. darauf = on/to that, damit = with that, dafür = for that. Insert r before a preposition beginning with a vowel: daran, darauf, darüber, darum. Ask about a thing with wo(r)+preposition: Woran denkst du? Worauf wartest du? For a person use the preposition plus the correct case of the question word or personal pronoun: Auf wen wartest du? Auf ihn. Mit wem sprichst du? Mit ihr. These compounds can also anticipate a subordinate clause or infinitive, e.g. Ich freue mich darauf, dich zu sehen. Here damit (with it) is different from the purpose conjunction damit (so that); check the sentence structure. Conversational was + preposition occurs, but wo-compounds are useful neutral written German.",
    "examples": [
      {
        "de": "Worauf wartest du? – Auf den Bus. Darauf warte ich auch.",
        "en": "What are you waiting for? – The bus. I'm waiting for it too."
      },
      {
        "de": "Mit wem sprichst du? – Mit meiner Schwester.",
        "en": "Who are you talking to? – My sister."
      },
      {
        "de": "Ich interessiere mich dafür, wie das funktioniert.",
        "en": "I am interested in how that works."
      },
      {
        "de": "Wir sprechen darüber, dass der Kurs später beginnt.",
        "en": "We are discussing the fact that the course starts later."
      },
      {
        "de": "Die Entscheidung hängt davon ab, ob ich Zeit habe.",
        "en": "The decision depends on whether I have time."
      }
    ],
    "mistake": "Ich warte auf meine Schwester → Ich warte auf sie (person), not darauf. Ich warte auf den Bus → Ich warte darauf (thing).",
    "tables": [
      {
        "title": "Fragen und Verweise auf Sachen",
        "headers": [
          "Präp.",
          "Frage",
          "Antwort"
        ],
        "rows": [
          [
            "an",
            "woran",
            "daran"
          ],
          [
            "auf",
            "worauf",
            "darauf"
          ],
          [
            "über",
            "worüber",
            "darüber"
          ],
          [
            "um",
            "worum",
            "darum"
          ],
          [
            "mit",
            "womit",
            "damit"
          ],
          [
            "für",
            "wofür",
            "dafür"
          ],
          [
            "von",
            "wovon",
            "davon"
          ],
          [
            "bei",
            "wobei",
            "dabei"
          ],
          [
            "zu",
            "wozu",
            "dazu"
          ]
        ]
      },
      {
        "title": "Personen und Sachen",
        "headers": [
          "Bezug",
          "Frage",
          "Antwort"
        ],
        "rows": [
          [
            "thing (Bus)",
            "Worauf?",
            "darauf"
          ],
          [
            "person (Mann)",
            "Auf wen?",
            "auf ihn"
          ],
          [
            "thing (Projekt)",
            "Womit?",
            "damit"
          ],
          [
            "person (Frau)",
            "Mit wem?",
            "mit ihr"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "___ wartest du? – Auf den Zug. (thing, auf)",
        "a": "Worauf",
        "alternatives": [],
        "why": "Wo + r + auf asks about a thing."
      },
      {
        "q": "Ich warte auf den Zug. Ich warte schon lange ___. (refer to the train)",
        "a": "darauf",
        "alternatives": [],
        "why": "Da + r + auf replaces the thing."
      },
      {
        "q": "Auf ___ wartest du? – Auf meinen Bruder. (question word)",
        "a": "wen",
        "alternatives": [],
        "why": "Person with auf + accusative → wen."
      },
      {
        "q": "Ich warte auf meinen Bruder. Ich warte auf ___. (er)",
        "a": "ihn",
        "alternatives": [],
        "why": "Refer to a person with a preposition + personal pronoun."
      },
      {
        "q": "___ sprichst du? – Über das Wetter. (thing)",
        "a": "Worüber",
        "alternatives": [],
        "why": "Wo + r + über."
      },
      {
        "q": "Ich denke an die Prüfung. Ich denke oft ___.",
        "a": "daran",
        "alternatives": [],
        "why": "Da + r + an refers to the exam."
      },
      {
        "q": "Ich interessiere mich für Geschichte. Ich interessiere mich ___.",
        "a": "dafür",
        "alternatives": [],
        "why": "Da + für, no extra r before consonant."
      },
      {
        "q": "___ hängt das ab? – Von der Zeit. (thing)",
        "a": "Wovon",
        "alternatives": [],
        "why": "Wo + von."
      },
      {
        "q": "Ich bin mit dem Ergebnis zufrieden. Ich bin ___ zufrieden.",
        "a": "damit",
        "alternatives": [],
        "why": "Da + mit replaces the result."
      },
      {
        "q": "Ich freue mich ___, dich morgen zu sehen. (auf)",
        "a": "darauf",
        "alternatives": [],
        "why": "Darauf anticipates the zu-infinitive that follows."
      }
    ],
    "slug": "da-wo"
  },
  {
    "title": "W-Fragen, Ja/Nein-Fragen und indirekte Fragen",
    "explanation": "In a direct question with a W-word, the finite verb follows the question word or phrase (Wann kommt der Zug?; Wie lange dauert der Kurs?). Direct yes/no questions put the finite verb first. Wer asks for a person as nominative subject; wen asks about an accusative person; wem a dative person; wessen about a possessor. Wo means where (position), wohin where to (destination), woher from where (origin), wann when, warum why, wie how/how well. Indirect questions are subordinate clauses with finite verb at the end: Ich weiß nicht, wann der Zug kommt. Use ob (whether) for an embedded yes/no question; do not replace ob with wenn. A polite DTZ letter often asks Können Sie mir sagen, ob ...? or Könnten Sie mir mitteilen, wann ...?. A whole sentence grammatically formed as a question gets a question mark; a statement containing an indirect question ends with a period.",
    "examples": [
      {
        "de": "Wer ruft an? Wen rufen Sie an? Wem helfen Sie?",
        "en": "Who calls? Whom are you calling? Whom are you helping?"
      },
      {
        "de": "Wo wohnen Sie? Wohin ziehen Sie? Woher kommen Sie?",
        "en": "Where do you live? Where are you moving to? Where are you from?"
      },
      {
        "de": "Können Sie mir sagen, wann das Büro öffnet?",
        "en": "Could you tell me when the office opens?"
      },
      {
        "de": "Ich möchte wissen, ob ich noch einen Platz bekommen kann.",
        "en": "I want to know whether I can still get a place."
      },
      {
        "de": "Ich weiß nicht, wie lange der Kurs dauert.",
        "en": "I don't know how long the course lasts."
      }
    ],
    "mistake": "Können Sie mir sagen, wann beginnt der Kurs? → ... wann der Kurs beginnt? Ich weiß nicht, wenn ein Platz frei ist → ... ob ein Platz frei ist, when asking yes/no.",
    "tables": [
      {
        "title": "Fragewörter",
        "headers": [
          "Wort",
          "Gefragt nach",
          "Beispiel"
        ],
        "rows": [
          [
            "wer",
            "subject/person",
            "Wer ist da?"
          ],
          [
            "wen",
            "direct object/person",
            "Wen suchst du?"
          ],
          [
            "wem",
            "dative/person",
            "Wem hilfst du?"
          ],
          [
            "wessen",
            "owner",
            "Wessen Schlüssel ist das?"
          ],
          [
            "wo",
            "location",
            "Wo bist du?"
          ],
          [
            "wohin",
            "destination",
            "Wohin gehst du?"
          ],
          [
            "woher",
            "origin",
            "Woher kommst du?"
          ],
          [
            "wann",
            "time",
            "Wann beginnt es?"
          ],
          [
            "warum",
            "reason",
            "Warum kommst du?"
          ],
          [
            "wie lange",
            "duration",
            "Wie lange dauert es?"
          ]
        ]
      },
      {
        "title": "Direkte und indirekte Fragen",
        "headers": [
          "Direkt",
          "Indirekt"
        ],
        "rows": [
          [
            "Wann beginnt er?",
            "Ich weiß, wann er beginnt."
          ],
          [
            "Ist er da?",
            "Ich weiß nicht, ob er da ist."
          ],
          [
            "Wen suchen Sie?",
            "Darf ich fragen, wen Sie suchen?"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "___ hat angerufen? – Meine Mutter. (subject)",
        "a": "Wer",
        "alternatives": [],
        "why": "Wer asks for the subject/person."
      },
      {
        "q": "___ hast du angerufen? – Meinen Bruder. (direct object)",
        "a": "Wen",
        "alternatives": [],
        "why": "Wen is accusative."
      },
      {
        "q": "___ hast du geholfen? – Meinem Bruder.",
        "a": "Wem",
        "alternatives": [],
        "why": "Helfen takes dative, so wem."
      },
      {
        "q": "___ wohnst du? – In Stuttgart.",
        "a": "Wo",
        "alternatives": [],
        "why": "Wo asks for location."
      },
      {
        "q": "___ fährst du? – Nach Köln. (destination)",
        "a": "Wohin",
        "alternatives": [],
        "why": "Wohin asks where to."
      },
      {
        "q": "___ kommst du? – Aus Indien. (origin)",
        "a": "Woher",
        "alternatives": [],
        "why": "Woher asks where from."
      },
      {
        "q": "Können Sie mir sagen, ___ der Kurs beginnt? – Um neun Uhr.",
        "a": "wann",
        "alternatives": [],
        "why": "Embedded time question retains wann."
      },
      {
        "q": "Ich weiß nicht, ___ der Laden geöffnet ist. (whether)",
        "a": "ob",
        "alternatives": [],
        "why": "Indirect yes/no questions require ob."
      },
      {
        "q": "Ich möchte wissen, wann der Bus ___. (kommen, Präsens)",
        "a": "kommt",
        "alternatives": [],
        "why": "Conjugated verb closes the indirect question."
      },
      {
        "q": "Ich frage mich, wie lange der Kurs ___. (dauern, Präsens)",
        "a": "dauert",
        "alternatives": [],
        "why": "Finite verb goes to the end of the embedded question."
      }
    ],
    "slug": "questions"
  },
  {
    "title": "Demonstrativ- und Indefinitpronomen: dieser, jeder, alle, man",
    "explanation": "Demonstratives point to a particular person or thing: Dieser Stift; Ich nehme diesen; Das ist der, den ich meinte. Dieser/diese/dieses/diese follow the strong der-like ending pattern in nominative, accusative and dative. The independent demonstratives der/die/das take denen in dative plural. Welch- asks which one; its case endings follow the same pattern. Jeder/jede/jedes means each/every and occurs in singular; alle refers to the plural (all). With no specified noun, einer/eine/eins, welche and keiner/keine/keins replace nouns. Indefinite pronouns such as jemand, niemand, etwas, nichts and man refer to unspecified people or things. Jemand/niemand may take -en in accusative and -em in dative; the bare forms also occur. Man is an impersonal subject, with generic object forms einen/einem; its verb is singular. Generic man is not the noun der Mann. When adjectives follow etwas or nichts as a noun-like expression, capitalise them: etwas Neues, nichts Wichtiges.",
    "examples": [
      {
        "de": "Welchen Kurs möchten Sie besuchen? – Diesen Kurs.",
        "en": "Which course would you like to attend? – This one."
      },
      {
        "de": "Jeder Teilnehmer bekommt einen Ausweis. Alle Teilnehmer müssen pünktlich sein.",
        "en": "Each participant receives an ID. All participants must be punctual."
      },
      {
        "de": "Brauchen Sie einen Stuhl? – Ja, ich brauche einen.",
        "en": "Do you need a chair? – Yes, I need one."
      },
      {
        "de": "Kann man hier Fahrkarten kaufen? Man kann sie am Automaten kaufen.",
        "en": "Can one buy tickets here? You can buy them at the machine."
      },
      {
        "de": "Hat jemand meine Tasche gesehen? Ich suche etwas Wichtiges.",
        "en": "Has anyone seen my bag? I am looking for something important."
      }
    ],
    "mistake": "Jeder Teilnehmer müssen kommen → Jeder Teilnehmer muss kommen (singular). Mit diese Leute → mit diesen Leuten (dative plural, with an additional noun -n where possible).",
    "tables": [
      {
        "title": "Deklination: dieser",
        "headers": [
          "Fall",
          "M.",
          "F.",
          "N.",
          "Pl."
        ],
        "rows": [
          [
            "Nom.",
            "dieser",
            "diese",
            "dieses",
            "diese"
          ],
          [
            "Akk.",
            "diesen",
            "diese",
            "dieses",
            "diese"
          ],
          [
            "Dat.",
            "diesem",
            "dieser",
            "diesem",
            "diesen"
          ],
          [
            "Gen.",
            "dieses",
            "dieser",
            "dieses",
            "dieser"
          ]
        ]
      },
      {
        "title": "Indefinitpronomen",
        "headers": [
          "Wort",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "jeder",
            "each (sing.)",
            "jeder Tag"
          ],
          [
            "alle",
            "all (plural)",
            "alle Tage"
          ],
          [
            "man",
            "generic person",
            "Man darf hier sitzen."
          ],
          [
            "jemand / niemand",
            "someone / nobody",
            "Jemand wartet."
          ],
          [
            "etwas / nichts",
            "something / nothing",
            "etwas Neues"
          ],
          [
            "einer / eine / eins",
            "one (replaces noun)",
            "Ich möchte eins."
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "___ Film ist interessant. (dies-, der Film, Nom.)",
        "a": "Dieser",
        "alternatives": [],
        "why": "Masculine nominative dieser."
      },
      {
        "q": "Ich sehe ___ Film. (dies-, der Film, Akk.)",
        "a": "diesen",
        "alternatives": [],
        "why": "Masculine accusative diesen."
      },
      {
        "q": "Ich fahre mit ___ Auto. (dies-, das Auto)",
        "a": "diesem",
        "alternatives": [],
        "why": "Mit + dative; neuter diesem."
      },
      {
        "q": "Mit ___ Leuten lerne ich. (dies-, plural)",
        "a": "diesen",
        "alternatives": [],
        "why": "Dative plural diesen."
      },
      {
        "q": "___ Termin passt Ihnen? (welch-, der Termin, Nom.)",
        "a": "Welcher",
        "alternatives": [],
        "why": "Masculine nominative question determiner."
      },
      {
        "q": "___ Teilnehmer bekommt eine Karte. (jed-, masculine Nom.)",
        "a": "Jeder",
        "alternatives": [],
        "why": "Jeder plus singular noun and verb."
      },
      {
        "q": "___ Teilnehmer kommen morgen. (all, plural)",
        "a": "Alle",
        "alternatives": [],
        "why": "Alle is plural."
      },
      {
        "q": "Kann ___ hier Brot kaufen? (generic subject: one)",
        "a": "man",
        "alternatives": [],
        "why": "Man is impersonal singular subject."
      },
      {
        "q": "Hat ___ angerufen? (someone)",
        "a": "jemand",
        "alternatives": [
          "irgendjemand"
        ],
        "why": "Jemand means someone."
      },
      {
        "q": "Ich möchte etwas ___ lernen. (neu, nominalised adjective)",
        "a": "Neues",
        "alternatives": [],
        "why": "After etwas, the nominalised adjective is neuter -es and capitalised."
      }
    ],
    "slug": "indefinite"
  },
  {
    "title": "Dass oder das?",
    "explanation": "Both sound identical, but they have different grammar. Dass introduces a subordinate clause and sends the finite verb to the end: Ich hoffe, dass ich bestehe. Das can be a neuter article (das Buch), a demonstrative pronoun (Das ist richtig), or a relative pronoun referring to a neuter noun (das Buch, das ich lese). Test the word: if dieses, jenes or welches can replace it in context, write das with one s. If it introduces the content of a thought, statement or feeling and cannot be replaced in that way, use dass with two s. A comma before the word does not tell you which spelling is correct: both relative clauses and dass-clauses use commas. In a relative clause, choose the pronoun's case inside that clause. For example, das Buch, dem ich einen neuen Umschlag gegeben habe (Dat.); das Buch, das ich lese (Akk.).",
    "examples": [
      {
        "de": "Ich weiß, dass die Prüfung wichtig ist.",
        "en": "I know that the exam matters. Dass introduces what I know."
      },
      {
        "de": "Das Buch liegt auf dem Tisch.",
        "en": "The book is on the table. Dieses Buch also works."
      },
      {
        "de": "Das ist eine gute Idee.",
        "en": "That is a good idea. Das is a demonstrative pronoun."
      },
      {
        "de": "Das ist das Buch, das ich gestern gekauft habe.",
        "en": "This is the book that I bought yesterday. Welches ich gestern gekauft habe is possible."
      },
      {
        "de": "Ich hoffe, dass das Wetter schön bleibt.",
        "en": "I hope that the weather stays nice. Dass and das have different functions in the same sentence."
      }
    ],
    "mistake": "Ich denke, das Deutsch wichtig ist. → Ich denke, dass Deutsch wichtig ist. But: Deutsch ist ein Fach, das ich interessant finde.",
    "tables": [
      {
        "title": "Ersatzprobe",
        "headers": [
          "Form",
          "Funktion",
          "Probe"
        ],
        "rows": [
          [
            "das",
            "Artikel",
            "dieses Buch"
          ],
          [
            "das",
            "Demonstrativpronomen",
            "Das / Dieses ist richtig."
          ],
          [
            "das",
            "Relativpronomen",
            "das Handy, welches ich kaufe"
          ],
          [
            "dass",
            "Konjunktion",
            "keine Ersatzprobe; Verb am Ende"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Setze das oder dass ein: Ich hoffe, ___ ich die Prüfung bestehe.",
        "a": "dass",
        "alternatives": [],
        "why": "A conjunction introduces what you hope, and the finite verb is at the end."
      },
      {
        "q": "Setze das oder dass ein: ___ Kind spielt im Garten.",
        "a": "Das",
        "alternatives": [
          "das"
        ],
        "why": "Neuter article: dieses Kind."
      },
      {
        "q": "Setze das oder dass ein: Ich weiß, ___ du morgen kommst.",
        "a": "dass",
        "alternatives": [],
        "why": "A subordinate content clause."
      },
      {
        "q": "Setze das oder dass ein: Das ist ein Foto, ___ ich gestern gemacht habe.",
        "a": "das",
        "alternatives": [],
        "why": "Relative pronoun referring to das Foto; welches ich gemacht habe works."
      },
      {
        "q": "Setze das oder dass ein: ___ finde ich interessant.",
        "a": "Das",
        "alternatives": [
          "das"
        ],
        "why": "Demonstrative pronoun; means that."
      },
      {
        "q": "Ergänze nur die zwei Lücken: Sie sagt, ___ ___ Handy kaputt ist.",
        "a": "dass das",
        "alternatives": [],
        "why": "First conjunction dass, then neuter article das."
      },
      {
        "q": "Setze das oder dass ein: Das Problem, ___ wir lösen müssen, ist schwierig.",
        "a": "das",
        "alternatives": [],
        "why": "Neuter relative pronoun, Akkusativ within lösen."
      },
      {
        "q": "Setze das oder dass ein: Ich finde, ___ du gut Deutsch sprichst.",
        "a": "dass",
        "alternatives": [],
        "why": "Content clause introduced by dass."
      },
      {
        "q": "Setze das oder dass ein: Ich nehme ___ Buch mit.",
        "a": "das",
        "alternatives": [],
        "why": "Neuter accusative article."
      },
      {
        "q": "Setze das oder dass ein: Sie glaubt, ___ der Bus zu spät kommt.",
        "a": "dass",
        "alternatives": [],
        "why": "Conjunction introduces the belief; verb last."
      }
    ],
    "slug": "dass"
  },
  {
    "title": "Nomen: Artikel, Plural und Großschreibung",
    "explanation": "Always learn a German noun as a three-part unit: definite article, singular and plural (der Tisch – die Tische). Gender determines articles, adjective endings and pronouns. There are useful patterns, not universal rules: nouns ending in -ung, -heit, -keit, -schaft and -ion are usually feminine; -chen and -lein are neuter; days, months and seasons are masculine. Human role nouns with -in are feminine (die Lehrerin), while many corresponding male-person nouns are masculine. Compound nouns get their gender from the last noun: die Tür + das Schloss → das Türschloss. All definite plurals use die in Nominativ/Akkusativ, den in Dativ and der in Genitiv. Common plural patterns include -e, -er, -n/-en, -s and no added ending; some forms also change the vowel (Umlaut). Learn the exact plural of each noun; patterns have exceptions. In Dativ plural add -n when the plural does not end in -n/-s and permits it: mit den Büchern, mit den Freunden; mit den Autos. A plural subject takes a plural verb. German nouns are capitalized even inside a sentence.",
    "examples": [
      {
        "de": "der Tisch – die Tische; das Buch – die Bücher",
        "en": "Common plural endings -e and -er with umlaut."
      },
      {
        "de": "die Wohnung – die Wohnungen; die Lehrerin – die Lehrerinnen",
        "en": "Many feminine nouns use -en; -in becomes -innen."
      },
      {
        "de": "das Auto – die Autos; der Lehrer – die Lehrer",
        "en": "Some loanwords add -s; some nouns keep the same form."
      },
      {
        "de": "die Haustür – das Türschloss",
        "en": "The final noun determines compound gender: die Tür, das Schloss."
      },
      {
        "de": "Ich spreche mit den Kollegen und den Freunden.",
        "en": "Dative plural: Kollegen already ends in n; Freunde adds n."
      },
      {
        "de": "Das neue Problem entsteht. Neue Probleme entstehen.",
        "en": "Singular vs plural subject determines agreement."
      }
    ],
    "mistake": "Neue Problem entsteht jeden Tag. → Neue Probleme entstehen jeden Tag. Learn the noun with article and plural.",
    "tables": [
      {
        "title": "Typische Endungen",
        "headers": [
          "Hinweis",
          "Artikel",
          "Beispiel"
        ],
        "rows": [
          [
            "-ung / -heit / -keit / -schaft",
            "die",
            "die Prüfung, die Freiheit"
          ],
          [
            "-ion",
            "die",
            "die Information"
          ],
          [
            "-chen / -lein",
            "das",
            "das Mädchen"
          ],
          [
            "Wochentage / Monate / Jahreszeiten",
            "der",
            "der Montag, der Winter"
          ],
          [
            "Zusammensetzung",
            "letztes Nomen",
            "die Haus+tür, das Tür+schloss"
          ]
        ]
      },
      {
        "title": "Pluralmuster",
        "headers": [
          "Singular",
          "Plural",
          "Muster"
        ],
        "rows": [
          [
            "der Tag",
            "die Tage",
            "-e"
          ],
          [
            "das Buch",
            "die Bücher",
            "-er + Umlaut"
          ],
          [
            "die Frau",
            "die Frauen",
            "-en"
          ],
          [
            "das Auto",
            "die Autos",
            "-s"
          ],
          [
            "der Lehrer",
            "die Lehrer",
            "keine Endung"
          ],
          [
            "die Mutter",
            "die Mütter",
            "Umlaut"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Ergänze den bestimmten Artikel: ___ Prüfung.",
        "a": "die",
        "alternatives": [],
        "why": "Nouns ending in -ung are typically feminine."
      },
      {
        "q": "Ergänze den bestimmten Artikel: ___ Mädchen.",
        "a": "das",
        "alternatives": [],
        "why": "Diminutives ending in -chen are neuter."
      },
      {
        "q": "Ergänze den bestimmten Artikel: ___ Haustür.",
        "a": "die",
        "alternatives": [],
        "why": "The final noun die Tür determines compound gender."
      },
      {
        "q": "Ergänze den bestimmten Artikel: ___ Winter.",
        "a": "der",
        "alternatives": [],
        "why": "Seasons are masculine."
      },
      {
        "q": "Bilde nur den Plural (ohne Artikel): das Buch.",
        "a": "Bücher",
        "alternatives": [],
        "why": "Buch takes umlaut and -er."
      },
      {
        "q": "Bilde nur den Plural (ohne Artikel): die Wohnung.",
        "a": "Wohnungen",
        "alternatives": [],
        "why": "Wohnung takes -en."
      },
      {
        "q": "Bilde nur den Plural (ohne Artikel): das Auto.",
        "a": "Autos",
        "alternatives": [],
        "why": "Auto takes -s."
      },
      {
        "q": "Setze das Nomen im Dativ Plural ein: Ich fahre mit meinen ___. (Freund)",
        "a": "Freunden",
        "alternatives": [],
        "why": "Plural Freunde takes additional dative -n."
      },
      {
        "q": "Setze das Nomen im Dativ Plural ein: Mit den ___ fahren wir zur Arbeit. (Auto)",
        "a": "Autos",
        "alternatives": [],
        "why": "No additional -n after plural -s."
      },
      {
        "q": "Ergänze das Präsens (entstehen): Neue Probleme ___ jeden Tag.",
        "a": "entstehen",
        "alternatives": [],
        "why": "Plural subject requires plural verb."
      }
    ],
    "slug": "nouns"
  },
  {
    "title": "Zeitliche Konnektoren: bis, seitdem, sobald, solange",
    "explanation": "These conjunctions introduce time clauses; the finite verb goes to the end. Use bis (until) for an endpoint, seit/seitdem (since) for a starting event or situation continuing to the reference time, sobald (as soon as) for an immediate trigger, and solange (as long as) for a duration or continuing condition. While nachdem marks an earlier completed action and bevor a later event, bis and solange focus on duration. If the time clause comes first, its whole clause occupies position one and the main verb is next. Distinguish the preposition seit + Dativ (seit zwei Wochen) from seitdem + clause (seitdem ich hier wohne). Bis can also stand before a time phrase: bis Freitag; with a definite date use bis zum (bis zum 5. Januar). Noch means still/yet, schon means already, erst means only/not until, and nicht mehr means no longer; these small words frequently change the meaning of notices and exam tasks.",
    "examples": [
      {
        "de": "Ich warte, bis der Bus kommt.",
        "en": "I wait until the bus arrives; endpoint."
      },
      {
        "de": "Seitdem ich in Deutschland wohne, lerne ich Deutsch.",
        "en": "Since moving to Germany, I learn German; continuing situation."
      },
      {
        "de": "Sobald ich zu Hause bin, rufe ich dich an.",
        "en": "As soon as I am home, I call you; immediate trigger."
      },
      {
        "de": "Solange die Heizung kaputt ist, bleibt die Wohnung kalt.",
        "en": "As long as the heating is broken, the apartment stays cold."
      },
      {
        "de": "Der Kurs beginnt erst um neun. Die Schule ist schon um acht offen.",
        "en": "The course does not begin until nine. The school is already open at eight."
      }
    ],
    "mistake": "Seitdem zwei Wochen → seit zwei Wochen; seitdem ich hier bin. Sobald komme ich nach Hause, rufe ich an → Sobald ich nach Hause komme, rufe ich an.",
    "tables": [
      {
        "title": "Zeitbeziehung",
        "headers": [
          "Konnektor",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "bis",
            "until",
            "bis der Bus kommt"
          ],
          [
            "seitdem",
            "since",
            "seitdem ich hier wohne"
          ],
          [
            "sobald",
            "as soon as",
            "sobald ich fertig bin"
          ],
          [
            "solange",
            "as long as",
            "solange du Zeit hast"
          ],
          [
            "bevor",
            "before",
            "bevor der Kurs beginnt"
          ],
          [
            "nachdem",
            "after",
            "nachdem er angekommen ist"
          ]
        ]
      }
    ],
    "drills": [
      {
        "q": "Wähle bis oder seitdem: Ich warte, ___ mein Zug ankommt.",
        "a": "bis",
        "alternatives": [],
        "why": "Waiting continues until the arrival endpoint."
      },
      {
        "q": "Wähle seitdem oder bis: ___ ich in Deutschland wohne, lerne ich Deutsch.",
        "a": "Seitdem",
        "alternatives": [
          "seitdem"
        ],
        "why": "An ongoing situation began with living in Germany."
      },
      {
        "q": "Wähle sobald oder solange: ___ ich die Antwort bekomme, rufe ich dich sofort an.",
        "a": "Sobald",
        "alternatives": [
          "sobald"
        ],
        "why": "The reply triggers an immediate call."
      },
      {
        "q": "Wähle solange oder sobald: Du kannst hier bleiben, ___ du möchtest. (for as long as)",
        "a": "solange",
        "alternatives": [],
        "why": "Duration, not an immediate trigger."
      },
      {
        "q": "Ergänze seit oder seitdem: Ich lerne ___ zwei Monaten Deutsch.",
        "a": "seit",
        "alternatives": [],
        "why": "Seit + dative noun phrase; seitdem introduces a clause here."
      },
      {
        "q": "Ergänze seit oder seitdem: ___ ich hier wohne, fahre ich mit dem Bus.",
        "a": "Seitdem",
        "alternatives": [
          "seitdem",
          "Seit",
          "seit"
        ],
        "why": "A time clause can use seitdem or seit; the verb goes last."
      },
      {
        "q": "Ergänze das Präsens: Sobald die Lehrerin ___ (kommen), beginnen wir.",
        "a": "kommt",
        "alternatives": [],
        "why": "Singular subject; finite verb at the end of the subordinate clause."
      },
      {
        "q": "Ergänze erst oder schon: Der Laden öffnet ___ um zehn, nicht früher.",
        "a": "erst",
        "alternatives": [],
        "why": "Erst means not until; the opening is later than expected."
      },
      {
        "q": "Ergänze noch oder nicht mehr: Die Heizung war früher kaputt, aber sie ist jetzt repariert. Sie ist ___ kaputt.",
        "a": "nicht mehr",
        "alternatives": [],
        "why": "Nicht mehr means no longer."
      },
      {
        "q": "Ergänze schon oder erst: Es ist 8 Uhr. Der Laden ist seit 7 Uhr offen, also ist er ___ offen.",
        "a": "schon",
        "alternatives": [],
        "why": "Schon means already."
      }
    ],
    "slug": "temporal"
  }
];
const EXTRA_GRAMMAR_MC=[
  {
    "topic": "personal",
    "tag": "Personalpronomen",
    "q": "Ich kenne den Mann. Ich sehe ___ jeden Morgen.",
    "options": [
      "ihn",
      "ihm",
      "er"
    ],
    "why": "Sehen takes an Akkusativ object; masculine personal pronoun ihn."
  },
  {
    "topic": "personal",
    "tag": "Pronomen und Satzbau",
    "q": "Der Lehrer erklärt uns die Aufgabe. Er erklärt ___ noch einmal. (beide Objekte als unbetonte Pronomen, neutrale Reihenfolge)",
    "options": [
      "sie uns",
      "uns sie",
      "sie wir"
    ],
    "why": "When both objects are unstressed personal pronouns, Akkusativ usually precedes Dativ: sie uns."
  },
  {
    "topic": "fixed",
    "tag": "Präpositionen",
    "q": "Wir fahren ___ dem Bus zum Bahnhof.",
    "options": [
      "mit",
      "für",
      "ohne"
    ],
    "why": "Mit requires Dativ; für and ohne require Akkusativ."
  },
  {
    "topic": "fixed",
    "tag": "Zeitangaben",
    "q": "Ich wohne ___ drei Monaten hier.",
    "options": [
      "seit",
      "für",
      "bis"
    ],
    "why": "Seit + Dativ describes an ongoing period from the past."
  },
  {
    "topic": "two-way",
    "tag": "Wechselpräpositionen",
    "q": "Das Bild hängt an ___ Wand.",
    "options": [
      "der",
      "die",
      "den"
    ],
    "why": "Hängen describes a location (Wo?); an + feminine Dativ."
  },
  {
    "topic": "two-way",
    "tag": "Wechselpräpositionen",
    "q": "Ich stelle die Tasse auf ___ Tisch.",
    "options": [
      "den",
      "dem",
      "der"
    ],
    "why": "Stellen expresses a destination (Wohin?); auf + masculine Akkusativ."
  },
  {
    "topic": "negation",
    "tag": "Negation",
    "q": "Ich habe heute ___ Termin.",
    "options": [
      "keinen",
      "nicht",
      "nichts"
    ],
    "why": "Negate an indefinite masculine Akkusativ noun with keinen."
  },
  {
    "topic": "negation",
    "tag": "Negation",
    "q": "Heute fahre ich ___ nach Berlin, sondern nach Bonn.",
    "options": [
      "nicht",
      "kein",
      "nichts"
    ],
    "why": "Nicht negates the specified destination phrase."
  },
  {
    "topic": "modal",
    "tag": "Modalverben",
    "q": "Das ist verboten. Hier ___ Sie nicht rauchen.",
    "options": [
      "dürfen",
      "müssen",
      "möchten"
    ],
    "why": "Nicht dürfen expresses prohibition."
  },
  {
    "topic": "modal",
    "tag": "Konjunktiv II",
    "q": "Wenn ich mehr Zeit hätte, ___ ich häufiger Deutsch lernen.",
    "options": [
      "würde",
      "wurde",
      "werde"
    ],
    "why": "Unreal present condition with hätte and würde + infinitive."
  },
  {
    "topic": "imperative",
    "tag": "Imperativ",
    "q": "Du sprichst zu einem Freund: ___ bitte das Fenster! (öffnen)",
    "options": [
      "Öffne",
      "Öffnen Sie",
      "Öffnet"
    ],
    "why": "Du imperative is öffne, without the subject."
  },
  {
    "topic": "imperative",
    "tag": "Imperativ",
    "q": "Du sprichst zu zwei Freunden: ___ bitte leise! (sein)",
    "options": [
      "Seid",
      "Sei",
      "Seien Sie"
    ],
    "why": "Ihr imperative of sein is seid."
  },
  {
    "topic": "comparison",
    "tag": "Komparativ",
    "q": "Der Zug ist schneller ___ der Bus.",
    "options": [
      "als",
      "wie",
      "desto"
    ],
    "why": "Use als after a comparative adjective expressing inequality."
  },
  {
    "topic": "comparison",
    "tag": "Superlativ",
    "q": "Von allen Verkehrsmitteln fahre ich ___ mit dem Zug. (gern, Superlativ)",
    "options": [
      "am liebsten",
      "lieber",
      "am gernsten"
    ],
    "why": "Gern has irregular forms gern – lieber – am liebsten."
  },
  {
    "topic": "passive",
    "tag": "Passiv",
    "q": "Die Briefe werden morgen ___. (verschicken)",
    "options": [
      "verschickt",
      "verschicken",
      "verschickten"
    ],
    "why": "Vorgangspassiv: werden + Partizip II."
  },
  {
    "topic": "passive",
    "tag": "Passiv mit Modalverb",
    "q": "Das Formular muss heute ___ werden.",
    "options": [
      "ausgefüllt",
      "ausfüllen",
      "ausfülle"
    ],
    "why": "Modal passive: muss + Partizip II + werden."
  },
  {
    "topic": "fixed-verbs",
    "tag": "Verben mit Präpositionen",
    "q": "Ich warte ___ eine Antwort.",
    "options": [
      "auf",
      "mit",
      "an"
    ],
    "why": "Warten auf + Akkusativ is a fixed verb phrase."
  },
  {
    "topic": "fixed-verbs",
    "tag": "Verben mit Präpositionen",
    "q": "Wir interessieren uns ___ den Sprachkurs.",
    "options": [
      "für",
      "auf",
      "von"
    ],
    "why": "Sich interessieren für + Akkusativ."
  },
  {
    "topic": "da-wo",
    "tag": "Pronominaladverbien",
    "q": "Interessierst du dich für Musik? – Ja, ich interessiere mich ___.",
    "options": [
      "dafür",
      "für ihr",
      "darauf"
    ],
    "why": "For things, für + das becomes dafür."
  },
  {
    "topic": "da-wo",
    "tag": "Pronominaladverbien",
    "q": "___ wartest du? – Auf den Bus.",
    "options": [
      "Worauf",
      "Auf wen",
      "Womit"
    ],
    "why": "Ask about a thing with wo(r)+preposition: worauf."
  },
  {
    "topic": "questions",
    "tag": "Indirekte Fragen",
    "q": "Kannst du mir sagen, ___ der Kurs beginnt? – Um acht.",
    "options": [
      "wann",
      "wenn",
      "ob"
    ],
    "why": "Wann asks for the time in a direct or indirect question."
  },
  {
    "topic": "questions",
    "tag": "Indirekte Fragen",
    "q": "Ich weiß nicht, ___ der Laden heute geöffnet ist.",
    "options": [
      "ob",
      "wenn",
      "als"
    ],
    "why": "Ob introduces an indirect yes/no question."
  },
  {
    "topic": "indefinite",
    "tag": "Indefinitpronomen",
    "q": "Frage nach einer unbekannten Person: Hat ___ angerufen? – Ja, ein Mann vom Jobcenter.",
    "options": [
      "jemand",
      "niemand",
      "nichts"
    ],
    "why": "Jemand asks about an unspecified person; answer says someone called."
  },
  {
    "topic": "indefinite",
    "tag": "Demonstrativartikel",
    "q": "___ Schlüssel gehört mir. (der Schlüssel; dieser)",
    "options": [
      "Dieser",
      "Dieses",
      "Diesen"
    ],
    "why": "Masculine Nominativ dieser before a noun."
  },
  {
    "topic": "dass",
    "tag": "Dass oder das",
    "q": "Ich hoffe, ___ das Paket bald ankommt.",
    "options": [
      "dass",
      "das",
      "denn"
    ],
    "why": "Dass introduces the content of the hope; the finite verb comes last."
  },
  {
    "topic": "dass",
    "tag": "Dass oder das",
    "q": "Das ist das Formular, ___ ich ausfüllen muss.",
    "options": [
      "das",
      "dass",
      "den"
    ],
    "why": "Neuter relative pronoun referring to das Formular; welches fits."
  },
  {
    "topic": "nouns",
    "tag": "Nomen und Plural",
    "q": "Mit den ___ kann man viele Wörter lernen. (das Buch)",
    "options": [
      "Büchern",
      "Bücher",
      "Buch"
    ],
    "why": "Dativ plural Bücher + n = Büchern."
  },
  {
    "topic": "nouns",
    "tag": "Artikel",
    "q": "Welcher bestimmte Artikel passt zu „Gesundheit“?",
    "options": [
      "die",
      "der",
      "das"
    ],
    "why": "The suffix -heit forms feminine nouns."
  },
  {
    "topic": "temporal",
    "tag": "Zeitliche Konnektoren",
    "q": "Genau in dem Moment, in dem ich zu Hause ankomme, rufe ich an: Ich rufe dich sofort an, ___ ich zu Hause bin.",
    "options": [
      "sobald",
      "solange",
      "seitdem"
    ],
    "why": "Sobald marks an immediate trigger."
  },
  {
    "topic": "temporal",
    "tag": "Zeitliche Konnektoren",
    "q": "Wir gehen erst weg, wenn es nicht mehr regnet: Wir bleiben hier, ___ der Regen aufhört.",
    "options": [
      "bis",
      "seitdem",
      "sobald"
    ],
    "why": "Bis marks the ending point of the waiting period."
  },
  {
    "topicKey": "0-5",
    "tag": "Possessivartikel",
    "q": "Wir helfen ___ Nachbarn. (unser, der Nachbar, Singular)",
    "options": [
      "unserem",
      "unseren",
      "unserer"
    ],
    "why": "Helfen requires masculine dative unserem; the weak noun itself also takes -n."
  },
  {
    "topicKey": "0-5",
    "tag": "Possessivartikel",
    "q": "Er besucht ___ Schwester. (sein)",
    "options": [
      "seine",
      "seiner",
      "seinem"
    ],
    "why": "Besuchen takes Akkusativ and Schwester is feminine."
  },
  {
    "topicKey": "0-6",
    "tag": "Possessivpronomen",
    "q": "Das ist nicht dein Handy, sondern ___. (mein)",
    "options": [
      "meins",
      "meiner",
      "meinem"
    ],
    "why": "Das Handy is neuter Nominativ here; standalone meins or meines."
  },
  {
    "topicKey": "0-6",
    "tag": "Possessivpronomen",
    "q": "Ich nehme nicht meinen Stift, sondern ___. (dein)",
    "options": [
      "deinen",
      "deine",
      "deinem"
    ],
    "why": "Standalone possessive replacing deinen Stift, masculine Akkusativ."
  },
  {
    "topicKey": "0-1",
    "tag": "Adjektivendungen",
    "q": "Ich trinke gern ___ Kaffee. (stark, ohne Artikel)",
    "options": [
      "starken",
      "starker",
      "starkem"
    ],
    "why": "Masculine Akkusativ with no article: strong ending -en."
  },
  {
    "topicKey": "0-1",
    "tag": "Adjektivendungen",
    "q": "Das Brot schmeckt mit ___ Butter besonders gut. (frisch, ohne Artikel)",
    "options": [
      "frischer",
      "frische",
      "frischen"
    ],
    "why": "Feminine Dativ with no article: -er."
  },
  {
    "topicKey": "2-1",
    "tag": "Relativpronomen",
    "q": "Das ist der Mann, ___ Auto vor der Tür steht.",
    "options": [
      "dessen",
      "deren",
      "dem"
    ],
    "why": "Genitiv relative pronoun dessen refers to masculine der Mann."
  },
  {
    "topicKey": "9-1",
    "tag": "Partizip als Adjektiv",
    "q": "Ich hole das ___ Fahrrad ab. (reparieren, Partizip II)",
    "options": [
      "reparierte",
      "reparierende",
      "repariert"
    ],
    "why": "Partizip II repaired + adjective ending after das."
  }
];
const EXISTING_GRAMMAR_ADDITIONS={
  "0-1": [
    {
      "q": "Ergänze das vollständige Adjektiv (frisch): Ich esse Brot mit ___ Käse. (ohne Artikel)",
      "a": "frischem",
      "why": "Masculine dative without article requires strong -em.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (stark): Wegen ___ Regens bleiben wir zu Hause. (ohne Artikel)",
      "a": "starken",
      "why": "Masculine genitive without article uses -en; Regens marks case.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (freundlich): Ich spreche mit ___ Leuten. (ohne Artikel)",
      "a": "freundlichen",
      "why": "Dative plural adjective -en.",
      "alternatives": []
    },
    {
      "q": "Ergänze beide vollständigen Wörter (mein, neu): Ich gehe nicht ohne ___ ___ Schuhe.",
      "a": "meine neuen",
      "why": "Plural Akkusativ possessive -e; adjective -en.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (warm): Ich trinke ___ Milch. (ohne Artikel)",
      "a": "warme",
      "why": "Feminine Akkusativ with no article requires -e.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (gut): ___ Kaffee ist mir wichtig. (ohne Artikel)",
      "a": "Guter",
      "why": "Masculine nominative strong ending -er.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (kalt): Ich trinke ___ Wasser. (ohne Artikel)",
      "a": "kaltes",
      "why": "Neuter Akkusativ no article requires -es.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (neu): Wir wohnen in ___ Häusern. (ohne Artikel)",
      "a": "neuen",
      "why": "Dative plural without an article: -en.",
      "alternatives": []
    },
    {
      "q": "Ergänze das vollständige Adjektiv (frisch): Sie kocht mit ___ Gemüse. (ohne Artikel)",
      "a": "frischem",
      "why": "Neuter Dativ without article: -em.",
      "alternatives": []
    },
    {
      "q": "Ergänze (groß): Die Wohnung ist ___.",
      "a": "groß",
      "why": "The adjective after sein is predicative and has no ending.",
      "alternatives": []
    }
  ],
  "0-6": [
    {
      "q": "Der Koffer gehört ihm. Das ist ___. (sein)",
      "a": "seiner",
      "why": "Masculine standalone Nominativ seiner.",
      "alternatives": []
    },
    {
      "q": "Ihre Jacke ist blau. Ich nehme ___. (ihr, Singular)",
      "a": "ihre",
      "why": "Feminine standalone Akkusativ ihre.",
      "alternatives": []
    },
    {
      "q": "Das Handy gehört Ihnen. Das ist ___. (formal Ihr)",
      "a": "Ihres",
      "why": "Neuter standalone Nominativ Ihr(e)s; formal capital I.",
      "alternatives": [
        "Ihrs"
      ]
    }
  ],
  "2-1": [
    {
      "q": "Das ist der Mann, ___ Sohn hier wohnt.",
      "a": "dessen",
      "why": "Genitive relative pronoun refers to masculine antecedent der Mann.",
      "alternatives": []
    },
    {
      "q": "Das ist die Frau, ___ Auto vor dem Haus steht.",
      "a": "deren",
      "why": "Feminine antecedent requires deren.",
      "alternatives": []
    },
    {
      "q": "Das sind die Eltern, ___ Kinder zur Schule gehen.",
      "a": "deren",
      "why": "Plural antecedent requires deren.",
      "alternatives": []
    }
  ],
  "9-1": [
    {
      "q": "Ergänze Partizip II als Adjektiv (reparieren): Die ___ Heizung funktioniert wieder.",
      "a": "reparierte",
      "why": "Partizip II repariert + definite feminine Nominativ adjective ending -e.",
      "alternatives": []
    },
    {
      "q": "Ergänze Partizip II als Adjektiv (beschädigen): Ich habe ein ___ Paket bekommen.",
      "a": "beschädigtes",
      "why": "Neuter Akkusativ after ein takes -es.",
      "alternatives": []
    },
    {
      "q": "Ergänze Partizip I als Adjektiv (warten): Die ___ Kunden stehen vor der Tür.",
      "a": "wartenden",
      "why": "Partizip I wartend + plural adjective ending -en.",
      "alternatives": []
    }
  ],
  "10-0": [
    {
      "q": "Ergänze sodass: Der Zug fiel aus, ___ ich zu spät kam.",
      "a": "sodass",
      "why": "Sodass introduces a consequence and sends the finite verb last.",
      "alternatives": [
        "so dass"
      ]
    },
    {
      "q": "Ergänze deshalb: Ich hatte Fieber. ___ bin ich zu Hause geblieben.",
      "a": "Deshalb",
      "why": "A result link fills position one; bin is position two.",
      "alternatives": []
    }
  ],
  "4-0": [
    {
      "q": "Ergänze (lassen): Ich ___ mein Fahrrad reparieren. (Präsens, ich)",
      "a": "lasse",
      "why": "Lassen is followed by bare infinitive without zu.",
      "alternatives": []
    },
    {
      "q": "Ergänze den Infinitiv (kommen): Ich höre den Bus ___.",
      "a": "kommen",
      "why": "Hören in this construction is followed by bare infinitive without zu.",
      "alternatives": []
    }
  ]
};

const SUPPLEMENT_KEYS={};
function installGrammarSupplements(){
 for(const topic of EXTRA_GRAMMAR_TOPICS){
  const i=FOUNDATION.length,key='0-'+i;
  SUPPLEMENT_KEYS[topic.slug]=key;
  FOUNDATION.push({title:topic.title,explanation:topic.explanation,examples:topic.examples,mistake:topic.mistake,tables:topic.tables});
  DRILLS_FOUNDATION[key]=topic.drills;
 }
 for(const [key,items] of Object.entries(EXISTING_GRAMMAR_ADDITIONS)){
  const bank=key.startsWith('0-')?DRILLS_FOUNDATION:+key.split('-')[0]<=5?DRILLS_EARLY:DRILLS_LATE;
  if(bank[key])bank[key].push(...items);
 }
 for(const item of EXTRA_GRAMMAR_MC){
  const key=item.topicKey||SUPPLEMENT_KEYS[item.topic],i=GRAMMAR.length;
  GRAMMAR.push({id:'g'+i,u:Number(key.split('-')[0]),tag:item.tag,q:item.q,a:item.options[0],options:item.options,why:item.why});
  GRAMMAR_QUESTION_KEYS[i]=key;
 }
 // Link earlier test items to the now-complete topic most directly assessed.
 for(const [i,slug] of Object.entries({4:'dass',11:'fixed-verbs',12:'personal',14:'fixed',22:'questions',23:'fixed',34:'modal',39:'fixed-verbs'})){
  GRAMMAR_QUESTION_KEYS[Number(i)]=SUPPLEMENT_KEYS[slug];
 }
 // g61 specifically requires Futur I, so retain chapter 10's future lesson.
 GRAMMAR_QUESTION_KEYS[61]='10-1';
}
