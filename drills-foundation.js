const DRILLS_FOUNDATION = {
  "0-0": [
    {q:"Ergänze den bestimmten Artikel: Ich fahre mit ___ Bus.",a:"dem",alternatives:[],why:"Mit always requires Dativ. Der Bus becomes dem Bus."},
    {q:"Ergänze den unbestimmten Artikel: Ich habe morgen ___ Termin.",a:"einen",alternatives:[],why:"Haben takes a direct object in Akkusativ. Masculine ein becomes einen."},
    {q:"Ergänze den bestimmten Artikel: Wir warten auf ___ Zug.",a:"den",alternatives:[],why:"Warten auf takes Akkusativ. Der Zug becomes den Zug."},
    {q:"Ergänze das Personalpronomen (him): Kannst du ___ bitte helfen?",a:"ihm",alternatives:[],why:"Helfen requires Dativ, so use ihm, not ihn."},
    {q:"Ergänze das Personalpronomen (him): Ich möchte ___ etwas fragen.",a:"ihn",alternatives:[],why:"Fragen takes the person in Akkusativ: ihn, not ihm."},
    {q:"Ergänze den unbestimmten Artikel: Ich gebe ___ Kind das Buch.",a:"einem",alternatives:[],why:"The recipient of geben is Dativ. Das Kind becomes einem Kind."},
    {q:"Ergänze den Possessivartikel (my): Die Heizung in ___ Wohnung funktioniert nicht.",a:"meiner",alternatives:[],why:"In describes a fixed location here, so use Dativ. The feminine Wohnung takes meiner."},
    {q:"Ergänze den bestimmten Artikel: Morgen gehe ich in ___ Bibliothek.",a:"die",alternatives:[],why:"In shows the destination here and requires Akkusativ. Die Bibliothek stays die."},
    {q:"Ergänze den bestimmten Artikel im Genitiv: Trotz ___ Regens bin ich zur Arbeit gegangen.",a:"des",alternatives:[],why:"Trotz normally takes Genitiv in formal writing. Masculine der Regen becomes des Regens."},
    {q:"Ergänze den bestimmten Artikel: ___ Zug kommt um acht Uhr an.",a:"Der",alternatives:["der"],why:"The Zug performs the action, so it is Nominativ masculine (der)."}
  ],
  "0-1": [
    {q:"Ergänze das ganze Adjektiv (neu): Wir schauen heute den ___ Film.",a:"neuen",alternatives:[],why:"After den in masculine Akkusativ the adjective ends in -en."},
    {q:"Ergänze das Adjektiv (neu): Der ___ Film kommt nächste Woche heraus.",a:"neue",alternatives:[],why:"After der in masculine Nominativ the adjective ends in -e."},
    {q:"Ergänze das Adjektiv (neu): Das ___ Buch liegt auf dem Tisch.",a:"neue",alternatives:[],why:"After das in neuter Nominativ the adjective ends in -e, not -es."},
    {q:"Ergänze das Adjektiv (neu): Ich kaufe ein ___ Buch.",a:"neues",alternatives:[],why:"Ein does not mark neuter Akkusativ; the adjective supplies -es."},
    {q:"Ergänze das Adjektiv (gut): Ein ___ Job ist mir wichtig.",a:"guter",alternatives:[],why:"After ein in masculine Nominativ, the adjective supplies the -er ending."},
    {q:"Ergänze das Adjektiv (gut): Ich suche einen ___ Job.",a:"guten",alternatives:[],why:"After einen, masculine Akkusativ requires -en."},
    {q:"Ergänze das Adjektiv (beschädigt): Ich habe einen ___ Tisch erhalten.",a:"beschädigten",alternatives:[],why:"Masculine Akkusativ with einen requires adjective -en."},
    {q:"Ergänze das Adjektiv (alt): Wir wohnen in einer ___ Wohnung.",a:"alten",alternatives:[],why:"Fixed location with in takes Dativ; after einer, use -en."},
    {q:"Ergänze das Adjektiv (wichtig): Ich muss die ___ Unterlagen mitbringen.",a:"wichtigen",alternatives:[],why:"After the definite plural article die, the adjective takes -en."},
    {q:"Ergänze das Adjektiv (neu): ___ Probleme entstehen jeden Tag.",a:"Neue",alternatives:["neue"],why:"Plural Nominativ without an article requires -e."}
  ],
  "0-2": [
    {q:"Bilde einen Hauptsatz aus den Wörtern: Heute / ich / einen Termin / habe.",a:"Heute habe ich einen Termin.",alternatives:["Heute habe ich einen Termin"],why:"Heute is position 1; the finite verb habe must be in position 2."},
    {q:"Ergänze den Nebensatz in der richtigen Wortstellung: Ich bleibe zu Hause, weil ___ (krank / bin / ich).",a:"ich krank bin",alternatives:[],why:"After weil, put the finite verb bin at the end."},
    {q:"Ergänze den Nebensatz: Ich komme später, weil ___ (ich / muss / arbeiten).",a:"ich arbeiten muss",alternatives:[],why:"The infinitive precedes the finite modal at the end of a subordinate clause."},
    {q:"Ordne nur die gegebenen Wörter: Deshalb / nicht / ich / morgen / kann / kommen.",a:"Deshalb kann ich morgen nicht kommen.",alternatives:["Deshalb kann ich morgen nicht kommen","Deshalb kann ich nicht morgen kommen.","Deshalb kann ich nicht morgen kommen"],why:"Deshalb occupies position 1, so kann is position 2; the infinitive kommen stays at the end. Neutral: morgen nicht kommen. Contrastive emphasis on the date: nicht morgen kommen (but perhaps another day)."},
    {q:"Setze das finite Verb an die richtige Stelle: Ich hoffe, dass die Heizung bald wieder ___ (funktionieren).",a:"funktioniert",alternatives:[],why:"Dass sends the finite verb to the end; the singular Heizung takes funktioniert."},
    {q:"Ordne nur diese Wörter: Obwohl ich müde bin, / weiter / ich / lerne.",a:"Obwohl ich müde bin, lerne ich weiter.",alternatives:["Obwohl ich müde bin, lerne ich weiter"],why:"The preceding although-clause occupies position 1, so lerne begins the main clause."},
    {q:"Ergänze nur die fehlenden Wörter; behalte „ich“: Ich fühle mich nicht gut und ___ (ich / habe) Fieber.",a:"ich habe",alternatives:[],why:"Und does not cause inversion: a complete second clause uses subject + verb."},
    {q:"Ergänze den Nebensatz mit den gegebenen Wörtern: Sie fragt, ob ___ (du / morgen / mitkommen / kannst).",a:"du morgen mitkommen kannst",alternatives:[],why:"Ob introduces an indirect yes/no question. The conjugated modal goes last."},
    {q:"Ergänze den zweiten Hauptsatz: Ich habe einen Termin. Trotzdem ___ (ich / zum Kurs / gehe).",a:"gehe ich zum Kurs",alternatives:["gehe ich zum Kurs."],why:"Trotzdem occupies position 1, so gehe is position 2."},
    {q:"Ordne nur diese Wörter: Weil ich keine Zeit habe, / teilnehmen / ich / kann / nicht.",a:"Weil ich keine Zeit habe, kann ich nicht teilnehmen.",alternatives:["Weil ich keine Zeit habe, kann ich nicht teilnehmen"],why:"The whole weil-clause counts as position 1. Kann comes next; teilnehmen is the infinitive."}
  ],
  "0-3": [
    {q:"Ergänze das Verb im Präsens (kommen): Wann ___ der Bus an?",a:"kommt",alternatives:[],why:"The subject is der Bus (er), so the ending is -t, not -st."},
    {q:"Ergänze das Verb im Präsens (kommen): Wann ___ du zurück?",a:"kommst",alternatives:[],why:"Du requires the ending -st."},
    {q:"Ergänze das Verb im Präsens (kommen): Solche Fehler ___ häufig vor.",a:"kommen",alternatives:[],why:"Solche Fehler is plural, like sie; use -en."},
    {q:"Ergänze das Verb im Präsens (entstehen): Heute ___ ein neues Problem.",a:"entsteht",alternatives:[],why:"Ein neues Problem is the singular subject, even after the verb."},
    {q:"Ergänze das Verb im Präsens (fahren): Meine Eltern ___ am Wochenende nach Stuttgart.",a:"fahren",alternatives:[],why:"Meine Eltern means they (plural); use fahren."},
    {q:"Ergänze das Verb im Präsens (fahren): Wann ___ du zur Universität?",a:"fährst",alternatives:[],why:"Fahren changes a to ä for du and er/sie/es; du fährst."},
    {q:"Ergänze das Verb im Präsens (sehen): ___ ihr den neuen Film?",a:"Seht",alternatives:["seht"],why:"Ihr uses the -t ending without the e→ie stem change: ihr seht."},
    {q:"Ergänze die Präsensform (können): ___ Sie mir bitte helfen?",a:"Können",alternatives:["können"],why:"Formal Sie always has the plural verb form können."},
    {q:"Ergänze den Infinitiv (teilnehmen): Ich kann morgen nicht am Kurs ___.",a:"teilnehmen",alternatives:[],why:"After a modal, the whole separable infinitive stands at the end: teilnehmen."},
    {q:"Ergänze das konjugierte Verb (ankommen): Ich weiß, dass der Zug pünktlich ___.",a:"ankommt",alternatives:[],why:"Third-person singular is kommt; in a subordinate clause the prefix stays attached."}
  ],
  "0-4": [
    {q:"Ergänze nur das Hilfsverb im Perfekt: Der Bus ___ angekommen.",a:"ist",alternatives:[],why:"Ankommen describes movement or arrival; use sein in Perfekt."},
    {q:"Ergänze das Partizip II (fahren): Wir sind nach München ___.",a:"gefahren",alternatives:[],why:"Fahren uses the irregular participle gefahren; travel from place to place uses sein."},
    {q:"Ergänze das Partizip II (bestehen): Ich habe die B1-Prüfung ___.",a:"bestanden",alternatives:[],why:"Bestehen is irregular and inseparable: bestanden, never gebestanden."},
    {q:"Ergänze das Partizip II (verstehen): Leider habe ich die Frage nicht ___.",a:"verstanden",alternatives:[],why:"Ver- is inseparable, so no additional ge-. The participle is verstanden."},
    {q:"Ergänze das Partizip II (aufstehen): Ich bin heute früh ___.",a:"aufgestanden",alternatives:[],why:"With separable verbs, ge- goes between the prefix and root: auf-ge-standen."},
    {q:"Ergänze das Hilfsverb im Perfekt: Ich ___ gestern nichts gegessen.",a:"habe",alternatives:[],why:"Essen takes haben in Perfekt."},
    {q:"Ergänze das Reflexivpronomen: Deshalb fühle ich ___ nicht gut.",a:"mich",alternatives:[],why:"Sich fühlen uses an Akkusativ reflexive. With ich, use mich."},
    {q:"Ergänze das Reflexivpronomen: Wir treffen ___ am Bahnhof.",a:"uns",alternatives:[],why:"The reflexive form of wir is uns."},
    {q:"Ergänze das Reflexivpronomen: Hast du ___ bei der Arbeit krankgemeldet?",a:"dich",alternatives:[],why:"With du, the Akkusativ reflexive of sich krankmelden is dich."},
    {q:"Ergänze das Reflexivpronomen: Ich wasche ___ die Hände.",a:"mir",alternatives:[],why:"Die Hände is already the Akkusativ object; the reflexive pronoun is Dativ mir."}
  ],
  "0-5": [
  {
    "q": "Ergänze (ich): ___ Bruder wohnt in Berlin.",
    "a": "Mein",
    "alternatives": [],
    "why": "Bruder is masculine Nominativ, stem mein without ending."
  },
  {
    "q": "Ergänze (ich): Ich besuche ___ Bruder.",
    "a": "meinen",
    "alternatives": [],
    "why": "Besuchen takes Akkusativ; masculine -en."
  },
  {
    "q": "Ergänze (ich): Ich helfe ___ Bruder.",
    "a": "meinem",
    "alternatives": [],
    "why": "Helfen requires Dativ; masculine -em."
  },
  {
    "q": "Ergänze (du): ___ Schwester ist hier.",
    "a": "Deine",
    "alternatives": [],
    "why": "Feminine Nominativ takes -e."
  },
  {
    "q": "Ergänze (du): Ich sehe ___ Schwester.",
    "a": "deine",
    "alternatives": [],
    "why": "Feminine Akkusativ takes -e."
  },
  {
    "q": "Ergänze (du): Ich fahre mit ___ Schwester.",
    "a": "deiner",
    "alternatives": [],
    "why": "Mit + feminine Dativ → deiner."
  },
  {
    "q": "Ergänze (er): Er sucht ___ Handy.",
    "a": "sein",
    "alternatives": [],
    "why": "Neuter Akkusativ has no ending."
  },
  {
    "q": "Ergänze (er): Er spielt mit ___ Kind.",
    "a": "seinem",
    "alternatives": [],
    "why": "Mit + neuter Dativ → seinem."
  },
  {
    "q": "Ergänze (sie, Singular): Sie besucht ___ Eltern.",
    "a": "ihre",
    "alternatives": [],
    "why": "Her parents: plural Akkusativ → ihre."
  },
  {
    "q": "Ergänze (wir): Wir sprechen mit ___ Freunden.",
    "a": "unseren",
    "alternatives": [],
    "why": "Dativ plural ends in -en and Freunde takes -n."
  },
  {
    "q": "Ergänze (ihr): Habt ihr ___ Schlüssel dabei? (der Schlüssel, Singular)",
    "a": "euren",
    "alternatives": [],
    "why": "Masculine Akkusativ euer → euren."
  },
  {
    "q": "Ergänze (ihr): Fahrt ihr mit ___ Auto?",
    "a": "eurem",
    "alternatives": [],
    "why": "Neuter Dativ euer → eurem."
  },
  {
    "q": "Ergänze (sie, Plural): Die Nachbarn öffnen ___ Fenster. (das Fenster, Singular)",
    "a": "ihr",
    "alternatives": [],
    "why": "Their window: neuter Akkusativ without ending."
  },
  {
    "q": "Ergänze (Sie, formell): Ich danke Ihnen für ___ Nachricht.",
    "a": "Ihre",
    "alternatives": [],
    "why": "Formal Ihr-, feminine Akkusativ -e."
  },
  {
    "q": "Ergänze (ich): Die Heizung in ___ Wohnung ist kaputt.",
    "a": "meiner",
    "alternatives": [],
    "why": "Fixed location, in + feminine Dativ."
  },
  {
    "q": "Ergänze (ich): Während ___ Studiums habe ich gearbeitet.",
    "a": "meines",
    "alternatives": [],
    "why": "Formal während + neuter Genitiv -es."
  },
  {
    "q": "Ergänze (er): Die Tasche ___ Mutter steht im Flur.",
    "a": "seiner",
    "alternatives": [],
    "why": "Possession: feminine Genitiv -er."
  },
  {
    "q": "Ergänze beide Wörter (ich, neu): Ich treffe ___ ___ Nachbarn. (der Nachbar, Singular)",
    "a": "meinen neuen",
    "alternatives": [],
    "why": "Masculine Akkusativ possessive -en and adjective -en."
  }
],
  "0-6": [
  {
    "q": "Der Stift gehört mir. Das ist ___. (mein)",
    "a": "meiner",
    "alternatives": [],
    "why": "Der Stift: masculine Nominativ standalone meiner."
  },
  {
    "q": "Die Tasche gehört dir. Das ist ___. (dein)",
    "a": "deine",
    "alternatives": [],
    "why": "Die Tasche: feminine Nominativ standalone deine."
  },
  {
    "q": "Das Handy gehört mir. Das ist ___. (mein)",
    "a": "meins",
    "alternatives": [
      "meines"
    ],
    "why": "Das Handy: neuter Nominativ standalone meins or meines."
  },
  {
    "q": "Die Schuhe gehören uns. Das sind ___. (unser)",
    "a": "unsere",
    "alternatives": [],
    "why": "Plural Nominativ standalone unsere."
  },
  {
    "q": "Ich habe meinen Schlüssel verloren. Kann ich ___ benutzen? (dein)",
    "a": "deinen",
    "alternatives": [],
    "why": "Masculine Akkusativ standalone deinen."
  },
  {
    "q": "Meine Jacke ist nass. Ich nehme ___. (dein)",
    "a": "deine",
    "alternatives": [],
    "why": "Feminine Akkusativ standalone deine."
  },
  {
    "q": "Mein Handy ist kaputt. Kann ich ___ benutzen? (dein)",
    "a": "deins",
    "alternatives": [
      "deines"
    ],
    "why": "Neuter Akkusativ standalone deins or deines."
  },
  {
    "q": "Ich habe keine Stifte. Kann ich ___ nehmen? (ihr, Plural von du)",
    "a": "eure",
    "alternatives": [],
    "why": "Plural Akkusativ standalone eure."
  },
  {
    "q": "Dein Auto ist kaputt. Wir fahren mit ___. (mein)",
    "a": "meinem",
    "alternatives": [],
    "why": "Mit + neuter Dativ standalone meinem."
  },
  {
    "q": "Meine Schwester ist krank. Wie geht es ___? (dein)",
    "a": "deiner",
    "alternatives": [],
    "why": "Es geht + feminine Dativ standalone deiner."
  },
  {
    "q": "Unsere Kinder sind gesund. Wie geht es ___? (ihr, Plural von du)",
    "a": "euren",
    "alternatives": [],
    "why": "Es geht + plural Dativ standalone euren."
  },
  {
    "q": "Ist das Ihr Koffer? Nein, ___ ist blau. (mein)",
    "a": "meiner",
    "alternatives": [],
    "why": "Masculine Nominativ standalone meiner."
  },
  {
    "q": "Ergänze das Personalpronomen (er): Ich helfe ___.",
    "a": "ihm",
    "alternatives": [],
    "why": "Helfen takes Dativ personal pronoun ihm, not ihn."
  },
  {
    "q": "Ergänze den Possessivartikel (er): Ich helfe ___ Bruder.",
    "a": "seinem",
    "alternatives": [],
    "why": "Er → sein-, masculine Dativ -em."
  },
  {
    "q": "Ergänze das Possessivpronomen (mein): Dein Bruder braucht Hilfe, ich helfe ___.",
    "a": "meinem",
    "alternatives": [],
    "why": "Standalone replaces meinem Bruder; helfen takes Dativ."
  },
  {
    "q": "Ergänze das Personalpronomen (sie, Singular): Ich sehe ___.",
    "a": "sie",
    "alternatives": [],
    "why": "Sehen takes Akkusativ; feminine personal pronoun sie."
  }
]
};
const FOUNDATION_TABLES = {
  0: {
    headers:["Kasus","Maskulin","Feminin","Neutrum","Plural"],
    rows:[
      ["Nominativ","der / ein","die / eine","das / ein","die / keine"],
      ["Akkusativ","den / einen","die / eine","das / ein","die / keine"],
      ["Dativ","dem / einem","der / einer","dem / einem","den / keinen"],
      ["Genitiv","des / eines","der / einer","des / eines","der / keiner"]
    ]
  },
  1: {
    headers:["Kasus · article","Maskulin","Feminin","Neutrum","Plural"],
    rows:[
      ["Nom. · der/die/das","-e","-e","-e","-en"],
      ["Akk. · der/die/das","-en","-e","-e","-en"],
      ["Dat. · der/die/das","-en","-en","-en","-en"],
      ["Gen. · der/die/das","-en","-en","-en","-en"],
      ["Nom. · ein/kein/mein","-er","-e","-es","-en"],
      ["Akk. · ein/kein/mein","-en","-e","-es","-en"],
      ["Dat. · ein/kein/mein","-en","-en","-en","-en"],
      ["Gen. · ein/kein/mein","-en","-en","-en","-en"],
      ["Nom. · no article","-er","-e","-es","-e"],
      ["Akk. · no article","-en","-e","-es","-e"],
      ["Dat. · no article","-em","-er","-em","-en"],
      ["Gen. · no article","-en","-er","-en","-er"]
    ]
  },
  2: {
    headers:["Connector / clause","Finite verb","Pattern"],
    rows:[
      ["Main clause","position 2","Heute | lerne | ich Deutsch."],
      ["weil, dass, obwohl, wenn, als, sofern, damit","last","…, weil ich Deutsch | lerne."],
      ["deshalb, trotzdem, danach, dann","position 2 after connector","Deshalb | lerne | ich Deutsch."],
      ["und, aber, denn, oder, sondern","normal order in second main clause","…, und ich | lerne | Deutsch."],
      ["Subordinate clause first","main verb immediately after comma","Weil ich Urlaub habe, | lerne | ich Deutsch."],
      ["Modal in main clause","modal position 2; infinitive last","Ich | kann | heute Deutsch lernen."],
      ["Modal in subordinate clause","finite modal last","…, weil ich heute Deutsch lernen | kann."]
    ]
  },
  3: {
    headers:["Subject","Regular lernen","Vowel-change fahren","Modal können","Separable ankommen"],
    rows:[
      ["ich","lerne","fahre","kann","komme … an"],
      ["du","lernst","fährst","kannst","kommst … an"],
      ["er/sie/es","lernt","fährt","kann","kommt … an"],
      ["wir","lernen","fahren","können","kommen … an"],
      ["ihr","lernt","fahrt","könnt","kommt … an"],
      ["sie/Sie","lernen","fahren","können","kommen … an"]
    ]
  },
  4: {
    headers:["Verb type / person","Form","Example"],
    rows:[
      ["Perfekt · most verbs","haben + Partizip II","Ich habe gelernt."],
      ["Perfekt · movement/change of state","sein + Partizip II","Der Zug ist angekommen."],
      ["Regular participle","ge- + root + -t","machen → gemacht"],
      ["Irregular participle","often ge- + changed stem + -en","fahren → gefahren"],
      ["Separable participle","prefix + ge- + stem + ending","aufstehen → aufgestanden"],
      ["Inseparable prefix","no additional ge-","verstehen → verstanden"],
      ["Verbs ending in -ieren","no ge- + -t","studieren → studiert"],
      ["ich","mich (Akk.) / mir (Dat.)","Ich fühle mich gut."],
      ["du","dich / dir","Du meldest dich krank."],
      ["er/sie/es","sich / sich","Er setzt sich."],
      ["wir","uns / uns","Wir treffen uns."],
      ["ihr","euch / euch","Ihr beeilt euch."],
      ["sie/Sie","sich / sich","Sie erholen sich."]
    ]
  }
,
  5: {"headers": ["Kasus", "Maskulin", "Feminin", "Neutrum", "Plural"], "rows": [["Nominativ", "mein", "meine", "mein", "meine"], ["Akkusativ", "meinen", "meine", "mein", "meine"], ["Dativ", "meinem", "meiner", "meinem", "meinen"], ["Genitiv", "meines", "meiner", "meines", "meiner"]]},
  6: {"headers": ["Kasus", "Maskulin", "Feminin", "Neutrum", "Plural"], "rows": [["Nominativ", "meiner", "meine", "meins / meines", "meine"], ["Akkusativ", "meinen", "meine", "meins / meines", "meine"], ["Dativ", "meinem", "meiner", "meinem", "meinen"]]}
};
const POSSESSIVE_STEMS={"headers": ["Besitzer", "Possessivstamm", "Bedeutung"], "rows": [["ich", "mein-", "my"], ["du", "dein-", "your (informal singular)"], ["er / es", "sein-", "his / its"], ["sie (Singular)", "ihr-", "her"], ["wir", "unser-", "our"], ["ihr", "euer- / eur-", "your (informal plural)"], ["sie (Plural)", "ihr-", "their"], ["Sie (formell)", "Ihr-", "your (formal)"]]};
const PERSONAL_CASE_TABLE={"headers": ["Nominativ", "Akkusativ", "Dativ"], "rows": [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er", "ihn", "ihm"], ["sie", "sie", "ihr"], ["es", "es", "ihm"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sie / Sie", "ihnen / Ihnen"]]};
