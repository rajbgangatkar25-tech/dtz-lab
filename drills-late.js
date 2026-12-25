/* Original targeted production drills for teaching sections, units 6–10.
   Prompt specifies blank-only or a full sentence. */
const DRILLS_LATE_RAW = `
6-0|Ergänze die Lücke: Wenn ich früher angerufen ___, hätte ich einen Termin bekommen.|hätte||Anrufen uses haben in the perfect; the unreal past uses hätte.
6-0|Ergänze die Lücke: Wenn du gestern mitgekommen ___, hätten wir zusammen gegessen.|wärst||Mitkommen uses sein; du takes wärst.
6-0|Ergänze das Hilfsverb: Wenn wir die Anzeige gelesen hätten, ___ wir die Wohnung besichtigt.|hätten||A plural subject wir takes hätten. Besichtigen uses haben.
6-0|Ergänze die Lücke: Wenn die Heizung funktioniert hätte, ___ wir nicht gefroren.|hätten||Frieren here takes haben; unreal past has hätten + gefroren.
6-0|Korrigiere den Satzbau (ganzer Satz): Wenn ich hätte die Nachricht gelesen, hätte ich geantwortet.|Wenn ich die Nachricht gelesen hätte, hätte ich geantwortet.||The finite hätte is last in the wenn-clause.
6-0|Übersetze den ganzen Satz mit „früher“: If he had come earlier, I would have helped him.|Wenn er früher gekommen wäre, hätte ich ihm geholfen.|Wenn er früher gekommen wäre, dann hätte ich ihm geholfen.|Kommen takes sein; helfen takes haben and a dative object.
6-1|Ergänze den Artikel: Trotz ___ Lärms konnte ich schlafen.|des||Formal genitive masculine: des Lärms.
6-1|Ergänze den Artikel: Trotz ___ hohen Miete gefällt mir die Wohnung.|der||Genitive feminine: der hohen Miete.
6-1|Ergänze den Konnektor (although): ___ er müde war, räumte er das Zimmer auf.|Obwohl||Obwohl introduces a subordinate clause with finite verb at the end.
6-1|Ergänze den Konnektor (nevertheless): Es war sehr kalt. ___ öffneten wir das Fenster.|Trotzdem||Trotzdem is followed by the finite main-clause verb (öffneten).
6-1|Korrigiere den Satz mit obwohl: Trotz sie krank ist, kommt sie zur Arbeit.|Obwohl sie krank ist, kommt sie zur Arbeit.||Trotz precedes a noun phrase, whereas obwohl introduces a clause.
6-1|Übersetze mit trotz: Despite the rain, we met in front of the house.|Trotz des Regens haben wir uns vor dem Haus getroffen.|Trotz des Regens trafen wir uns vor dem Haus.|Trotz + genitive; vor dem Haus is a stationary location.
6-2|Ergänze den zweiteiligen Konnektor: Die Wohnung ist nicht nur groß, ___ ruhig.|sondern auch||Nicht nur … sondern auch adds another quality.
6-2|Ergänze den Konnektor: Der Balkon ist zwar klein, ___ sonnig.|aber||Zwar acknowledges one fact before aber introduces contrast.
6-2|Ergänze den Konnektor: Wir können entweder telefonieren ___ uns treffen.|oder||Either … or is entweder … oder.
6-2|Ergänze die zwei fehlenden Wörter: Er hat ___ den Vermieter angerufen, sondern auch eine E-Mail geschrieben.|nicht nur||Both actions are stated with nicht nur … sondern auch.
6-2|Korrigiere den zweiteiligen Konnektor (ganzer Satz): Sie arbeitet zwar viel, sondern hat wenig Zeit.|Sie arbeitet zwar viel, aber hat wenig Zeit.|Sie arbeitet zwar viel, aber sie hat wenig Zeit.|Zwar pairs with aber, not sondern.
6-2|Übersetze mit entweder: We can either meet today or talk tomorrow.|Wir können uns entweder heute treffen oder morgen sprechen.|Wir können uns entweder heute treffen oder morgen reden.;Wir können uns entweder heute treffen oder morgen miteinander sprechen.|Entweder … oder coordinates alternative actions.
6-3|Ergänze das höfliche Modalverb (Sie): ___ Sie bitte die Tür schließen?|Könnten||Konjunktiv II makes the request polite; Sie requires Könnten.
6-3|Ergänze den Dativartikel: Ich wohne in ___ neuen Wohnung. (my apartment)|meiner||Wo? In + dative; feminine noun Wohnung uses meiner.
6-3|Ergänze die Kasusform: Ich habe bei ___ Nachbarn geklingelt. (my neighbour)|meinem||Bei takes dative; masculine Nachbar.
6-3|Ergänze den Vorschlag: Wie wäre es, ___ wir morgen darüber sprechen?|wenn||Wie wäre es, wenn …? is a natural conditional suggestion.
6-3|Korrigiere die Ortsangabe (ganzer Satz): Ich war gestern bei meinen Vermieter.|Ich war gestern bei meinem Vermieter.||Bei requires dative, not accusative.
6-3|Übersetze mit „Könnten Sie“ und „leiser machen“: Could you please turn the television down?|Könnten Sie bitte den Fernseher leiser machen?|Könnten Sie den Fernseher bitte leiser machen?|Polite modal verb first; the infinitive phrase is at the end.
7-0|Ergänze das passende Wort: Je mehr ich lese, ___ besser verstehe ich die Texte.|desto|umso|Je … desto/umso creates a proportional comparison.
7-0|Ergänze den Komparativ: Je ___ wir arbeiten, desto früher sind wir fertig. (schnell)|schneller||Schnell forms the comparative schneller.
7-0|Ergänze das Verb: Je öfter du ___, desto leichter wird es. (üben)|übst||The finite verb übst is last in the je-clause.
7-0|Ergänze das Verb: Je mehr ich übe, desto weniger Fehler ___ ich. (machen)|mache||Desto weniger Fehler occupies position one; the verb mache comes next.
7-0|Korrigiere den Satzbau (ganzer Satz): Je länger ich warte, desto ich werde ungeduldiger.|Je länger ich warte, desto ungeduldiger werde ich.|Je länger ich warte, umso ungeduldiger werde ich.|The comparative phrase comes before the main-clause finite verb.
7-0|Übersetze mit „je … desto“ und „fragen“: The more often we ask, the more we learn.|Je öfter wir fragen, desto mehr lernen wir.|Je häufiger wir fragen, desto mehr lernen wir.;Je öfter wir fragen, umso mehr lernen wir.|The subordinate clause is verb-final and the main clause is verb-second.
7-1|Ergänze das Relativpronomen: Das ist die Kollegin, mit ___ ich arbeite.|der||Mit takes dative; feminine Kollegin gives der.
7-1|Ergänze das Relativpronomen: Das ist das Angebot, für ___ ich mich interessiere.|das||Für takes accusative; neuter Angebot gives das.
7-1|Ergänze das Relativpronomen: Die Kunden, von ___ wir gesprochen haben, kommen morgen.|denen||Von takes dative; relative pronoun for plural is denen.
7-1|Ergänze das Relativpronomen: Das ist der Kurs, an ___ ich teilnehme.|dem||Teilnehmen an takes dative; masculine Kurs gives dem.
7-1|Korrigiere das Relativpronomen (ganzer Satz): Der Chef, mit den ich gesprochen habe, ist im Büro.|Der Chef, mit dem ich gesprochen habe, ist im Büro.||Mit requires dative masculine dem.
7-1|Übersetze mit „über“: The film that we are talking about is interesting.|Der Film, über den wir sprechen, ist interessant.|Der Film, über den wir reden, ist interessant.|Über takes accusative with sprechen; Film is masculine, so den.
7-2|Ergänze das Nomen: Ich rufe den ___ an. (der Kunde)|Kunden||The weak masculine Kunde adds -n in accusative singular.
7-2|Ergänze das Nomen: Wir helfen dem ___. (der Student)|Studenten||Student adds -en in dative singular.
7-2|Ergänze das Nomen: Der ___ wartet im Flur. (der Kollege)|Kollege||Nominative singular has no added -n.
7-2|Ergänze das Nomen: Die Tasche des ___ ist hier. (der Junge)|Jungen||Junge takes -n in genitive singular.
7-2|Korrigiere das Nomen (ganzer Satz): Ich habe den neue Mitarbeiter gesehen. (Keep „neu“.)|Ich habe den neuen Mitarbeiter gesehen.||Mitarbeiter is NOT n-declension; only the adjective takes -en.
7-2|Übersetze mit „mit einem neuen Kollegen“: I am speaking with a new colleague.|Ich spreche mit einem neuen Kollegen.|Ich rede mit einem neuen Kollegen.|Mit takes dative and Kollege takes -n after einem neuen.
7-3|Ergänze den Konjunktiv II von können: Am Montag ___ wir die Räume vorbereiten.|könnten||With wir, könnten is the polite suggestion form.
7-3|Ergänze die Präposition: Was hältst du ___ meinem Vorschlag?|von||Was hältst du von + dative? = What do you think of it?
7-3|Ergänze das Verb: Das ___ mir leider nicht. (passen)|passt||Das is third-person singular; mir is dative.
7-3|Ergänze das Wort (instead): Könnten wir uns ___ am Freitag treffen?|stattdessen||Stattdessen introduces an alternative.
7-3|Korrigiere den Satzbau im Hauptsatz (ganzer Satz): Morgen ich könnte die Getränke kaufen.|Morgen könnte ich die Getränke kaufen.||Morgen is position one; the finite modal verb is position two.
7-3|Übersetze mit „Wie wäre es“ und „wenn“: How about meeting at ten?|Wie wäre es, wenn wir uns um zehn Uhr treffen?|Wie wäre es, wenn wir uns um zehn treffen?|The wenn-clause puts treffen at the end; sich treffen is reflexive.
8-0|Ergänze das Hilfsverb: Nachdem ich die Datei gespeichert ___, schaltete ich den Computer aus.|hatte||Speichern uses haben; the earlier completed past action uses Plusquamperfekt.
8-0|Ergänze das Hilfsverb: Nachdem die Gäste angekommen ___, begannen wir mit dem Essen.|waren||Ankommen uses sein; earlier past event → waren.
8-0|Ergänze das letzte Verb: Nachdem ich das Passwort eingegeben ___, kann ich mich anmelden. (Perfekt)|habe||Perfekt indicates completion before logging in; habe is last.
8-0|Ergänze das Vollverb (Präteritum von gehen): Nachdem ich alles erledigt hatte, ___ ich nach Hause.|ging||The finite main verb follows the initial subordinate clause.
8-0|Korrigiere den Satzbau (ganzer Satz): Nachdem ich hatte die E-Mail gelesen, antwortete ich.|Nachdem ich die E-Mail gelesen hatte, antwortete ich.||In the nachdem-clause, hatte must be last.
8-0|Übersetze mit „nachdem“ und Plusquamperfekt: After I had downloaded the file, I opened it.|Nachdem ich die Datei heruntergeladen hatte, öffnete ich sie.|Nachdem ich die Datei heruntergeladen hatte, habe ich sie geöffnet.|An earlier past event takes Plusquamperfekt; the subordinate clause is verb-final.
8-1|Ergänze die Konjunktion (before): ___ Sie das Gerät ausschalten, speichern Sie Ihre Dateien.|Bevor||Bevor indicates that the saving must happen first.
8-1|Ergänze die Konjunktion (while): ___ der Drucker arbeitet, können wir Kaffee trinken.|Während||Während expresses overlapping actions.
8-1|Ergänze das Verb: Während die App ___, warte ich. (laden, Präsens)|lädt||The third-person singular of laden in present tense is lädt.
8-1|Ergänze das letzte Verb: Bevor du das Haus ___, schließe die Fenster. (verlassen)|verlässt||Du verlässt; the finite verb comes last in a subordinate clause.
8-1|Korrigiere den Satzbau (ganzer Satz): Während ich warte auf den Bus, lese ich.|Während ich auf den Bus warte, lese ich.||The prepositional phrase comes before the finite verb in this subordinate clause.
8-1|Übersetze mit „bevor“ und „absenden“: Before you send the message, read it. (informal du)|Bevor du die Nachricht absendest, lies sie.|Bevor du die Nachricht abschickst, lies sie.|The separable prefix rejoins in the subordinate clause; lies is the du imperative.
8-2|Ergänze den Konjunktiv II von sein: Er tut so, als ob er der Chef ___.|wäre||Als ob commonly uses Konjunktiv II; sein → wäre.
8-2|Ergänze den Konjunktiv II von wissen: Sie redet, als ob sie alles ___.|wüsste||Wissen takes wüsste in the unreal form.
8-2|Ergänze den Konjunktiv II von haben: Das klingt, als ob er viel Zeit ___.|hätte||Haben → hätte for an imagined appearance.
8-2|Ergänze das Verb (Konjunktiv II of können): Sie tut so, als ob sie fliegen ___.|könnte||Können → könnte; the modal verb is last.
8-2|Korrigiere den ganzen Satz im Konjunktiv II: Das Gerät sieht aus, als ob es ist neu.|Das Gerät sieht aus, als ob es neu wäre.||The state is an impression; wäre is at the end.
8-2|Übersetze mit „als ob“ und Konjunktiv II: He acts as if he were ill.|Er tut so, als ob er krank wäre.||Als ob + verb-final Konjunktiv II indicates an impression.
8-3|Ergänze das trennbare Präfix: Schalten Sie das Gerät bitte ___! (ausschalten)|aus||In a formal imperative, the prefix goes to the end.
8-3|Ergänze den Imperativ: ___ Sie zuerst die Anleitung! (lesen)|Lesen||Formal imperative is infinitive + Sie.
8-3|Ergänze das Partizip: Ich habe die Datei schon ___. (herunterladen)|heruntergeladen||Separable download participle inserts ge after the prefix.
8-3|Ergänze das Modalverb: Sie ___ zuerst ein Passwort eingeben. (must)|müssen||Modal verb agrees with formal Sie; infinitive stays at the end.
8-3|Korrigiere das trennbare Verb (ganzer Satz): Bitte schalten Sie ein den Computer nicht.|Bitte schalten Sie den Computer nicht ein.|Schalten Sie den Computer bitte nicht ein.|Einschalten splits into schalten … ein in a main clause.
8-3|Übersetze höflich und formell mit „neu starten“: Please restart the computer.|Starten Sie bitte den Computer neu.|Bitte starten Sie den Computer neu.;Starten Sie den Computer bitte neu.|The Sie-imperative places the separable prefix at the end.
9-0|Ergänze die passenden Wörter: Der Rucksack ist sowohl leicht ___ praktisch.|als auch||Sowohl … als auch is both … and.
9-0|Ergänze das passende Wort: Ich trinke weder Kaffee ___ Tee.|noch||Weder … noch is neither … nor.
9-0|Ergänze das Verb: Sowohl der Preis als auch die Qualität ___ wichtig. (sein)|sind||Two subjects joined by both … and take plural.
9-0|Ergänze das fehlende Wort: Das Handy hat ___ eine Kamera noch einen Bildschirm. (neither)|weder||Weder already negates the first alternative.
9-0|Korrigiere die doppelte Verneinung (ganzer Satz): Ich brauche nicht weder einen Drucker noch einen Scanner.|Ich brauche weder einen Drucker noch einen Scanner.||Weder … noch already expresses negation.
9-0|Übersetze mit „sowohl“: The jacket is both expensive and beautiful.|Die Jacke ist sowohl teuer als auch schön.||The paired conjunction combines parallel adjectives.
9-1|Ergänze das Partizip I (Infinitiv + d) ohne Endung: warten → ___|wartend||The present participle is formed from infinitive + d.
9-1|Ergänze das Adjektiv: Die ___ Kinder spielen im Hof. (lachen)|lachenden||Lachend + plural adjective ending -en after die.
9-1|Ergänze das Adjektiv: Ich sehe einen ___ Hund. (laufen)|laufenden||Masculine accusative after einen → -en.
9-1|Ergänze das Adjektiv: Die ___ Frau begrüßt mich. (lächeln)|lächelnde||Feminine nominative after die → -e.
9-1|Korrigiere den ganzen Satz: Wir sprechen mit den wartend Kunden.|Wir sprechen mit den wartenden Kunden.||After den in dative plural, the adjective ending is -en.
9-1|Ersetze den Relativsatz durch ein Partizip (ganzer Satz): Das Kind, das spielt, ist glücklich.|Das spielende Kind ist glücklich.||Spielend + neuter nominative adjective ending -e.
9-2|Ergänze was oder das: Alles, ___ ich gehört habe, war interessant.|was||Alles takes the relative pronoun was.
9-2|Ergänze was oder das: Das Buch, ___ ich gelesen habe, ist neu.|das||An ordinary neuter antecedent Buch takes relative das.
9-2|Ergänze wo oder was: Dort, ___ wir wohnen, ist es ruhig.|wo||Wo refers to a place.
9-2|Ergänze was oder das: Er hat mir geholfen, ___ mich gefreut hat.|was||Was can refer to an entire preceding clause.
9-2|Korrigiere den Satz in der Standardsprache: Das Handy, was ich gekauft habe, ist teuer.|Das Handy, das ich gekauft habe, ist teuer.||For a concrete neuter noun, use das rather than was.
9-2|Übersetze formell mit „in dem“: This is the shop where I bought the jacket.|Das ist das Geschäft, in dem ich die Jacke gekauft habe.|Dies ist das Geschäft, in dem ich die Jacke gekauft habe.|Geschäft is neuter; the location uses in + dative.
9-3|Wähle die genaue englische Bedeutung: „bis zu 40 Prozent Rabatt“ → up to / at least?|up to||Bis zu states a maximum, not a minimum or guaranteed rate.
9-3|Ergänze den Konnektor für „provided that“: Der Versand ist kostenlos, ___ Sie online bestellen.|sofern||Sofern introduces a condition and requires final verb position.
9-3|Ergänze das Wort für „only“: Das Angebot gilt ___ bis Freitag.|nur||Nur limits the time period.
9-3|Übersetze EIN Wort: The order value must be at least €50. (at least)|mindestens||Mindestens sets the lower limit.
9-3|Auf einem Schild steht „Alle Getränke außer Wasser kosten 2 Euro.“ Welches Getränk ist NICHT im genannten Preis enthalten? Gib das deutsche Wort an.|Wasser|das Wasser|Außer = except; water is explicitly excluded.
9-3|Auf einem Schild steht „Rabatt gilt ab 3 Stück.“ Gilt der Rabatt für zwei Stück? Antworte mit ja oder nein.|nein||Ab 3 Stück sets the threshold at three items or more.
10-0|Ergänze den Konnektor für „as / because“: ___ ich morgen frei habe, kann ich Ihnen helfen.|Da||Da introduces a reason with finite verb at the end.
10-0|Ergänze das letzte Verb: Ich bleibe zu Hause, weil ich krank ___.|bin||Weil is subordinating: the finite bin comes last.
10-0|Ergänze das Verb: Ich gehe früher, denn ich ___ einen Termin.|habe||Denn coordinates main clauses, so subject–verb stays ich habe.
10-0|Ergänze das Verb im Hauptsatz: Da ich sehr müde bin, ___ ich heute früher ins Bett. (gehen)|gehe||The subordinate clause occupies first position, so gehe follows the comma.
10-0|Korrigiere den ganzen Satz: Da ich muss arbeiten, komme ich später.|Da ich arbeiten muss, komme ich später.||A modal verb goes last inside the da-clause.
10-0|Übersetze mit „denn“: I cannot come because I have an appointment.|Ich kann nicht kommen, denn ich habe einen Termin.||Denn keeps normal word order in the second main clause.
10-1|Ergänze das Futur-Hilfsverb: Ich ___ morgen anrufen.|werde||Ich takes werde in Futur I.
10-1|Ergänze das Futur-Hilfsverb: Du ___ morgen mehr Zeit haben.|wirst||Du takes wirst in Futur I.
10-1|Ergänze das Futur-Hilfsverb: Die Kollegin ___ uns nächste Woche besuchen.|wird||Third-person singular takes wird.
10-1|Ergänze das Futur-Hilfsverb: Wir ___ pünktlich kommen.|werden||Wir takes werden; the infinitive goes to the end.
10-1|Korrigiere den Satz im Futur I (nicht Konjunktiv II): Ich würde Sie morgen anrufen.|Ich werde Sie morgen anrufen.||Werde expresses future; würde is conditional.
10-1|Übersetze im Präsens mit einer zukünftigen Zeitangabe: Next week I start a new course.|Nächste Woche beginne ich einen neuen Kurs.|Ich beginne nächste Woche einen neuen Kurs.;Nächste Woche fange ich einen neuen Kurs an.|Clear time reference permits the present tense; a fronted time phrase triggers verb-second.
10-2|Ergänze das höfliche Modalverb: ___ Sie mir bitte helfen?|Könnten|Würden|Konjunktiv II makes a formal request polite.
10-2|Ergänze das Personalpronomen im Dativ: Können Sie ___ bitte die Uhrzeit sagen? (to me)|mir||The recipient of sagen takes dative.
10-2|Ergänze das Wort: Es kommt ___ an, welche Regeln hier gelten. (on it)|darauf||Es kommt darauf an = it depends.
10-2|Ergänze das letzte Verb: Ich habe festgestellt, dass die Regeln unterschiedlich ___. (sein)|sind||Dass sends the finite verb to the end.
10-2|Korrigiere den Kasus (ganzer Satz): Könnten Sie mich bitte sagen, welche Unterlagen ich brauche?|Könnten Sie mir bitte sagen, welche Unterlagen ich brauche?||The person receiving information after sagen is dative.
10-2|Übersetze mit „Es ist üblich“ und „mitbringen“: It is customary to bring a gift.|Es ist üblich, ein Geschenk mitzubringen.||The zu-infinitive of separable mitbringen is mitzubringen.
10-3|Lesen: „Der Kurs ist kostenlos, aber eine Anmeldung ist erforderlich.“ Was ist Pflicht? Gib das Nomen mit Artikel an.|die Anmeldung||Erforderlich means required; kostenlos concerns the price.
10-3|Hören: „Nicht am Montag, sondern am Mittwoch findet die Besprechung statt.“ An welchem Tag? Gib den Wochentag an.|Mittwoch||Sondern marks a correction; the old date is cancelled.
10-3|Schreiben: Ergänze die formelle Schlussformel: Ich freue mich auf ___ Antwort. (Ihr, formell)|Ihre||Formal possessive Ihr- is capitalized and takes feminine accusative -e.
10-3|Schreiben: Korrigiere den ganzen Satz: Ich schreibe Sie, weil die Lieferung beschädigt ist.|Ich schreibe Ihnen, weil die Lieferung beschädigt ist.||The recipient of schreiben is dative: Ihnen.
10-3|Sprechen: Ergänze den Konnektor für die Alternative: Am Montag kann ich nicht. Könnten wir uns ___ am Dienstag treffen? (instead)|stattdessen||Stattdessen signals a practical replacement.
10-3|Sprechen: Übersetze mit denken/halten/meinen: What do you think about it?|Was meinst du dazu?|Was hältst du davon?;Was denkst du darüber?;Was denkst du dazu?|An open follow-up question invites the partner's response.
`;
const DRILLS_LATE = {};
for (const line of DRILLS_LATE_RAW.trim().split('\n')) {
  const [key,q,a,alt,why]=line.split('|');
  (DRILLS_LATE[key] ??= []).push({q,a,alternatives:alt ? alt.split(';').map(s=>s.trim()).filter(Boolean) : [],why});
}
