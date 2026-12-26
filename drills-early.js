/* Independently authored focused drills for the first five units. */
const DRILLS_EARLY = Object.fromEntries(Object.entries({
"1-0":[
["Ergänze das Perfekt: Gestern ___ ich meine Brille verloren.","habe","Verlieren uses haben."],
["Ergänze das Perfekt: Meine Schwester ___ heute nach Köln gefahren.","ist","Movement with a change of place uses sein."],
["Ergänze das Präteritum von sein: Gestern ___ ich sehr müde.","war","Ich war is the first-person singular Präteritum."],
["Ergänze das Partizip: Er hat die Nachricht ___. (schreiben)","geschrieben","Schreiben → schrieb → geschrieben."],
["Korrigiere den Satz: Ich habe gestern nach München gefahren.","Ich bin gestern nach München gefahren.","Fahren takes sein when describing travel to a destination."],
["Übersetze mit Perfekt: We found the key.","Wir haben den Schlüssel gefunden.","Finden takes haben; gefunden is the irregular participle.",["Wir haben den Schlüssel gefunden"]]
],
"1-1":[
["Wähle als oder wenn: ___ ich gestern nach Hause kam, klingelte das Telefon.","Als","One particular occasion in the past uses als."],
["Wähle als oder wenn: Immer ___ ich früher Ferien hatte, besuchte ich meine Tante.","Wenn","The repeated past occasions are indicated by oft."],
["Wähle als oder wenn: ___ es morgen regnet, bleiben wir zu Hause.","Wenn","Future condition uses wenn."],
["Ergänze das Verb: Als ich ein Kind ___, spielte ich jeden Tag draußen. (sein, Präteritum)","war","The finite verb goes to the end of the als-clause."],
["Bringe den zweiten Teil in die richtige Reihenfolge: Als ich zwölf Jahre alt war, ich wohnte in Bonn.","Als ich zwölf Jahre alt war, wohnte ich in Bonn.","The main verb follows the fronted subordinate clause."],
["Übersetze mit als: When I got home yesterday, I was tired.","Als ich gestern nach Hause kam, war ich müde.","One past occasion: als; then war before ich.",["Als ich gestern nach Hause gekommen bin, war ich müde."]]
],
"1-2":[
["Ergänze das Plusquamperfekt: Der Zug ___ schon abgefahren, als wir ankamen.","war","Abfahren takes sein; use war to show the earlier past."],
["Ergänze das Plusquamperfekt: Sie ___ bereits gegessen, bevor ich ankam.","hatte","Essen takes haben; hatte marks the earlier past event."],
["Ergänze: Als ich ankam, ___ meine Freunde schon gegangen. (Plusquamperfekt)","waren","Gehen takes sein, plural Freunde gives waren."],
["Ergänze das Partizip: Er hatte die Tür ___. (schließen)","geschlossen","Schließen → schloss → geschlossen."],
["Korrigiere: Nachdem wir hatten bezahlt, gingen wir nach draußen.","Nachdem wir bezahlt hatten, gingen wir nach draußen.","The auxiliary hatten finishes the subordinate clause."],
["Übersetze mit Plusquamperfekt: I had already read the letter.","Ich hatte den Brief schon gelesen.","Hatte + gelesen marks the completed earlier action.",["Ich hatte den Brief bereits gelesen.","Ich hatte schon den Brief gelesen."]]
],
"1-3":[
["Ergänze mit dem Verb sehen (Präsens): Auf dem Bild ___ ich eine Frau.","sehe","The finite verb must follow the fronted phrase."],
["Ergänze mit kommen (Präteritum): Danach ___ die Polizei.","kam","Danach occupies position one, so kam occupies position two."],
["Wähle den richtigen Artikel (den/der/dem): Plötzlich hörte ich ___ lauten Knall.","den","Hören takes accusative; Knall is masculine."],
["Ergänze das Adjektiv: Ich sehe einen verletzt___ Mann.","en","Masculine accusative after einen takes -en."],
["Korrigiere: Zuerst ich habe den Bus verpasst.","Zuerst habe ich den Bus verpasst.","Zuerst fills position one; habe is the finite verb."],
["Übersetze: In the foreground I see a bicycle.","Im Vordergrund sehe ich ein Fahrrad.","Fronted location, then verb, subject and accusative object.",["Im Vordergrund sehe ich ein Fahrrad"]]
],
"2-0":[
["Wähle obwohl oder trotzdem: ___ sie müde war, ging sie noch spazieren.","Obwohl","War is at the end of a subordinate clause."],
["Wähle obwohl oder trotzdem: Es regnete. ___ sind wir spazieren gegangen.","Trotzdem","The resulting main clause has verb second."],
["Ergänze: Obwohl ich wenig Zeit ___, treffe ich mich mit Freunden. (haben, Präsens)","habe","The finite verb habe closes the subordinate clause."],
["Ergänze: Ich hatte viel zu tun. Trotzdem ___ ich ins Kino. (gehen, Präteritum)","ging","Trotzdem occupies position one; ging is position two."],
["Korrigiere: Obwohl der Film sehr lang ist, er gefällt mir.","Obwohl der Film sehr lang ist, gefällt er mir.","The fronted obwohl-clause occupies the first position of the main clause."],
["Verbinde mit obwohl: Ich habe kein Auto. Ich fahre oft nach Stuttgart.","Obwohl ich kein Auto habe, fahre ich oft nach Stuttgart.","Although-clause first, then main-clause inversion.",["Ich fahre oft nach Stuttgart, obwohl ich kein Auto habe."]]
],
"2-1":[
["Relativpronomen: Das ist die Sängerin, ___ in Dresden wohnt.","die","Feminine nominative because the singer is the subject."],
["Relativpronomen: Der Schauspieler, ___ ich gestern gesehen habe, heißt Markus.","den","Masculine accusative because ich is the subject and the actor is the object."],
["Relativpronomen: Das Lied, ___ gerade im Radio läuft, gefällt mir.","das","Neuter nominative because the song is the subject of läuft."],
["Relativpronomen: Die Filme, ___ wir im Kino sehen, sind lustig.","die","Plural accusative, object of sehen."],
["Korrigiere: Das ist der Mann, der ich gestern getroffen habe.","Das ist der Mann, den ich gestern getroffen habe.","The relative clause's subject is ich; the man is the masculine direct object."],
["Verbinde: Ich kenne den Musiker. Er kommt aus Berlin.","Ich kenne den Musiker, der aus Berlin kommt.","Use nominative der within the subordinate clause even though Musiker is accusative in the first clause."]
],
"2-2":[
["Relativpronomen: Das ist der Mann, ___ ich geholfen habe.","dem","Helfen requires dative, masculine singular dem."],
["Relativpronomen: Die Frau, ___ ich geschrieben habe, ist meine Lehrerin.","der","Schreiben in the sense of writing to someone takes the dative recipient."],
["Relativpronomen: Die Kinder, ___ die Musik gefällt, tanzen.","denen","Gefallen takes the dative experiencer; plural relative pronoun denen."],
["Relativpronomen: Das Kind, ___ ich das Buch gegeben habe, freut sich.","dem","Geben takes a dative recipient, and Kind is neuter."],
["Korrigiere: Die Freunde, die ich zugehört habe, waren sehr nett.","Die Freunde, denen ich zugehört habe, waren sehr nett.","Zuhören requires dative; plural relative pronoun denen."],
["Verbinde zu einem Satz; behalte den ersten Satz als Hauptsatz: Die Nachbarin ist freundlich. Ich habe ihr geholfen.","Die Nachbarin, der ich geholfen habe, ist freundlich.","Feminine dative relative pronoun der; put habe last."]
],
"2-3":[
["Wähle das passende Verb: Mir ___ die neuen Filme. (gefallen, Präsens)","gefallen","The plural Filme is the subject; mir is dative."],
["Ergänze das Adjektiv: Ich finde den Film spannend, aber etwas ___ . (boring)","langweilig","Langweilig is the predicative adjective; no ending."],
["Ergänze das Verb: Meiner Meinung nach ___ Serien manchmal zu lang. (sein, Präsens)","sind","The subject Serien is plural; finite verb immediately follows the introductory phrase."],
["Ergänze den Konnektor (weil/obwohl): Ich höre gern Radio, ___ ich dabei entspannen kann.","weil","The second clause explains why the speaker likes listening."],
["Korrigiere: Meiner Meinung nach der Film war gut.","Meiner Meinung nach war der Film gut.","The initial opinion expression occupies position one; war must come next."],
["Übersetze: I would rather watch a film at home.","Ich würde lieber zu Hause einen Film sehen.","Würde expresses a preference with the infinitive at the end.",["Ich würde lieber einen Film zu Hause sehen.","Ich würde lieber zu Hause einen Film anschauen.","Ich würde lieber zu Hause einen Film gucken."]]
],
"3-0":[
["Genitivartikel: Die Adresse ___ Praxis ist neu. (die Praxis)","der","Feminine genitive definite article der."],
["Genitivartikel: Das Ende ___ Kurses ist am Freitag. (der Kurs)","des","Masculine genitive definite article des."],
["Genitivartikel: Der Beginn ___ neuen Jahres wird gefeiert. (ein neues Jahr)","eines","Neuter genitive indefinite article eines."],
["Ergänze die Nomenendung (schreibe das ganze Nomen): Das Zimmer des ___ ist sehr hell. (Kind)","Kindes","Neuter noun adds -(e)s in the genitive.",["Kinds"]],
["Ergänze den Possessivartikel: Die Telefonnummer ___ Ärztin steht auf dem Zettel. (mein)","meiner","Feminine genitive possessive determiner meiner."],
["Ergänze den Genitivartikel im Plural: Die Namen ___ Patienten stehen auf der Liste. (die Patienten)","der","Definite plural genitive article der."]
],
"3-1":[
["Ergänze das Modalverb: Wenn du müde bist, ___ du eine Pause machen. (sollen, Konjunktiv II)","solltest","Du solltest expresses a recommendation."],
["Ergänze das Modalverb: Ich ___ heute arbeiten. (müssen, Präsens)","muss","Ich muss is the singular form."],
["Ergänze den Infinitiv: Kannst du heute einen Termin ___? (arrange)","vereinbaren","Modal verb first in a question; bare infinitive last."],
["Wähle den Artikel: Sie sollten ___ Termin vereinbaren. (ein)","einen","Termin masculine, object accusative."],
["Korrigiere: Sie können vereinbaren einen Termin.","Sie können einen Termin vereinbaren.","With können, the infinitive goes to the end."],
["Übersetze mit sollte (höflich: Sie): You should ask for an appointment.","Sie sollten um einen Termin bitten.","Polite formal recommendation, bare infinitive at the end.",["Sie sollten nach einem Termin fragen."]]
],
"3-2":[
["Ergänze das Reflexivpronomen: Ich fühle ___ heute besser.","mich","Ich takes mich in this reflexive expression."],
["Ergänze das Reflexivpronomen: Wie fühlst du ___?","dich","Du takes dich."],
["Ergänze das Präfix: Wir melden uns heute krank und rufen morgen wieder ___. (anrufen)","an","Anrufen is separable in a main clause."],
["Ergänze das Partizip: Sie hat sich gestern ___. (krankmelden)","krankgemeldet","Krankmelden is separable; ge is inserted between the parts."],
["Korrigiere: Ich fühle nicht gut, deshalb bleibe ich daheim.","Ich fühle mich nicht gut, deshalb bleibe ich daheim.","Sich fühlen needs a reflexive pronoun.",["Ich fühle mich nicht gut, deshalb bleibe ich zu Hause."]]
,
["Übersetze: We are calling in sick today.","Wir melden uns heute krank.","Wir takes uns; the separable part krank comes at the end."]
],
"3-3":[
["Lies: Die Praxis ist heute erst ab 14 Uhr geöffnet. Wann öffnet die Praxis? Nur Ziffern eingeben.","14","Erst ab tells you the time at which it starts."],
["Lies: Bringen Sie den Antrag spätestens Montag mit. Was ist der letzte Tag? (Deutsch)","Montag","Spätestens sets the final accepted day."],
["Lies: Der Termin um neun Uhr ist belegt; um elf Uhr wäre etwas frei. Welche Uhrzeit ist frei? (z. B. 8 oder 8:00)","11","Nine is unavailable; eleven is offered.",["11:00"]],
["Lies: Bitte bleiben Sie draußen, bis Sie aufgerufen werden. Wo soll man warten? Nur das Adverb.","draußen","Bis supplies the endpoint, not a change to the requested place."],
["Ergänze: Sie müssen Ihre Versicherungskarte ___. (bring along, use mitbringen)","mitbringen","Müssen takes the infinitive without zu."],
["Korrigiere: Morgen ich habe um elf Uhr einen Termin.","Morgen habe ich um elf Uhr einen Termin.","The time expression occupies position one."]
],
"4-0":[
["Ergänze den Infinitiv mit zu: Ich versuche, die E-Mail heute ___. (schicken)","zu schicken","After versuchen, use zu directly before the infinitive."],
["Ergänze den Infinitiv mit zu: Bitte vergiss nicht, die Unterlagen ___. (mitbringen)","mitzubringen","For separable mitbringen, insert zu between prefix and root."],
["Ergänze: Ich möchte in Ihrem Unternehmen ___. (arbeiten; use correct infinitive)","arbeiten","Möchte functions like a modal; use the bare infinitive."],
["Ergänze den Infinitiv mit zu: Ich hoffe, die Prüfung ___. (bestehen)","zu bestehen","Hoffen can take a zu-clause; bestehen is inseparable."],
["Korrigiere: Sie muss heute länger zu arbeiten.","Sie muss heute länger arbeiten.","A modal requires the bare infinitive."],
["Übersetze mit vorhaben: I intend to call tomorrow.","Ich habe vor, morgen anzurufen.","Vorhaben takes an infinitive clause. With anrufen, zu is inserted after an.",["Ich habe vor, morgen anzurufen"]]
],
"4-1":[
["Ergänze den Genitivartikel: Während ___ Praktikums habe ich viel gelernt. (das Praktikum)","des","Während as a preposition normally takes genitive in formal writing."],
["Ergänze den Genitivartikel: Während ___ Pause habe ich meine E-Mails gelesen. (die Pause)","der","Feminine genitive definite article der."],
["Ergänze den Possessivartikel im Genitiv: Während ___ Studiums habe ich gearbeitet. (mein)","meines","Studium is neuter genitive."],
["Ergänze das Verb: Während ich in Berlin ___, lernte ich Deutsch. (wohnen, Präteritum)","wohnte","Während introduces a subordinate clause; put wohnte at the end."],
["Korrigiere: Während ich arbeitete, meine Schwester studierte.","Während ich arbeitete, studierte meine Schwester.","When the subordinate clause is first, the main verb follows the comma."],
["Übersetze mit der Präposition während: During the course I got to know many people.","Während des Kurses habe ich viele Leute kennengelernt.","Während + genitive, and the conjugated verb comes next.",["Während des Kurses habe ich viele Menschen kennengelernt."]]
],
"4-2":[
["Wähle die Präposition (um/an/mit): Ich bewerbe mich ___ die Stelle.","um","The fixed phrase is sich um eine Stelle bewerben."],
["Wähle die Präposition (um/an/mit): Ich habe Erfahrung ___ Excel.","mit","Erfahrung mit is the idiomatic expression."],
["Ergänze die Kasusendung: Ich arbeite mit einem neu___ Programm.","en","Mit takes dative; with einem the adjective ends -en."],
["Ergänze das Pronomen: Könnten Sie ___ bitte die Informationen schicken? (to me)","mir","Schicken takes a dative recipient."],
["Korrigiere: Ich freue mich auf deine Rückmeldung. (formal recipient)","Ich freue mich auf Ihre Rückmeldung.","Use formal Ihr- and capitalize it."],
["Übersetze mit sich interessieren für: I am interested in the position.","Ich interessiere mich für die Stelle.","Reflexive mich; für takes accusative."]
],
"4-3":[
["Lies: Ein Führerschein ist zwingend erforderlich. Ist er Pflicht? Antworte mit ja oder nein.","Ja","Zwingend erforderlich means strictly required."],
["Lies: Erfahrung ist von Vorteil, aber nicht erforderlich. Ist Erfahrung Pflicht? Antworte mit ja oder nein.","Nein","Von Vorteil means helpful; nicht erforderlich explicitly says optional."],
["Lies: Arbeitszeit: Montag bis Freitag, 20 Stunden pro Woche (halbe Stelle). Vollzeit oder Teilzeit? Nur den Begriff.","Teilzeit","Halbe Stelle explicitly indicates part-time work."],
["Lies: Vertrag zunächst für zwölf Monate. Welcher Begriff passt? befristet/unbefristet","befristet","Twelve months is a fixed duration."],
["Ergänze: Bewerbungen können bis Freitag ___ werden. (einreichen; participle)","eingereicht","Passive uses the participle with werden; einreichen is separable."],
["Übersetze mit dem Infinitiv vereinbaren: I would like to arrange an interview.","Ich möchte ein Vorstellungsgespräch vereinbaren.","Möchte takes a bare infinitive; das Vorstellungsgespräch is neuter.",["Ich würde gerne ein Vorstellungsgespräch vereinbaren."]]
],
"5-0":[
["Ergänze: ___ gibt hier einen neuen Supermarkt.","Es","Es gibt is the fixed expression meaning there is/are."],
["Ergänze den Artikel: Es gibt ___ neuen Preis. (ein)","einen","Es gibt takes accusative; Preis is masculine."],
["Ergänze die Präposition: Es handelt sich ___ ein defektes Gerät.","um","The fixed expression is es handelt sich um."],
["Ergänze das Pronomen: Es tut ___ leid. (to me)","mir","Es tut mir leid uses dative."],
["Korrigiere: Es gibt ein neue Wohnung.","Es gibt eine neue Wohnung.","Wohnung is feminine, accusative eine; adjective -e."],
["Übersetze mit es ist möglich: It is possible to pay online.","Es ist möglich, online zu bezahlen.","Es is the grammatical subject; the actual action uses zu-infinitive.",["Es ist möglich, im Internet zu bezahlen."]]
],
"5-1":[
["Wähle um oder damit: Ich fahre zum Geschäft, ___ Brot zu kaufen.","um","The same person travels and buys the bread."],
["Wähle um oder damit: Ich schicke Ihnen ein Foto, ___ Sie den Fehler sehen können.","damit","The person sending and the person seeing are different subjects."],
["Ergänze den Infinitiv mit zu: Ich fahre nach Köln, um meine Freundin ___. (besuchen)","zu besuchen","Um requires a zu-infinitive when the subject is shared."],
["Ergänze das letzte Verb: Ich wiederhole den Satz, damit du ihn besser ___. (verstehen, Präsens)","verstehst","Damit introduces a clause with conjugated verb at the end; du verstehst."],
["Korrigiere: Ich schreibe Ihnen, um ein Problem melden.","Ich schreibe Ihnen, um ein Problem zu melden.","Purpose with the same subject uses um...zu."],
["Übersetze mit damit: I am sending you the receipt so that you can check the order.","Ich schicke Ihnen die Rechnung, damit Sie die Bestellung prüfen können.","Different subjects call for damit; finite modal at the end.",["Ich sende Ihnen die Rechnung, damit Sie die Bestellung prüfen können.","Ich schicke Ihnen den Beleg, damit Sie die Bestellung prüfen können.","Ich sende Ihnen den Beleg, damit Sie die Bestellung prüfen können."]]
],
"5-2":[
["Ergänze den Infinitiv mit zu: Er ist gegangen, ohne sich ___. (verabschieden)","zu verabschieden","Same subject; ohne introduces an infinitive clause."],
["Ergänze den Infinitiv mit zu: Statt lange ___, rief ich an. (warten)","zu warten","Statt takes zu + infinitive here."],
["Ergänze den Infinitiv mit zu: Sie ging ins Bett, ohne den Computer ___. (ausschalten)","auszuschalten","Insert zu into the separable verb ausschalten."],
["Wähle ohne oder statt: Ich gehe lieber zu Fuß, ___ den Bus zu nehmen. (instead of)","statt","Walking is the alternative chosen instead of the bus."],
["Korrigiere: Statt ich lange warte, rufe ich an. (use same-subject infinitive)","Statt lange zu warten, rufe ich an.","Statt...zu is more concise with a shared subject."],
["Übersetze mit ohne...zu: He left without paying.","Er ging, ohne zu bezahlen.","The two actions share a single subject.",["Er ist gegangen, ohne zu bezahlen.","Er ging weg, ohne zu bezahlen."]]
],
"5-3":[
["Ergänze den vollständigen Artikel und das vollständige Adjektiv (ein, kaputt): Ich habe ___ ___ Fernseher erhalten.","einen kaputten","Fernseher is masculine accusative, so both ein and the adjective change."],
["Ergänze nur die Adjektivendung: Ich habe eine defekt___ Lampe erhalten.","e","Feminine accusative after eine takes -e."],
["Ergänze nur die Adjektivendung: Ich bin mit dem neu___ Gerät unzufrieden.","en","Dative after dem takes weak -en."],
["Ergänze das Personalpronomen im Dativ: Könnten Sie ___ bitte einen Ersatz schicken? (me)","mir","The recipient of schicken is dative."],
["Korrigiere: Ich habe gestern einen neuen Handy gekauft.","Ich habe gestern ein neues Handy gekauft.","Handy is neuter accusative; indefinite article ein, adjective -es."],
["Übersetze mit erstatten: Please refund the purchase price to me. (höflich: Sie)","Bitte erstatten Sie mir den Kaufpreis.","Formal imperative; dative recipient mir, masculine accusative den Kaufpreis.",["Erstatten Sie mir bitte den Kaufpreis.","Könnten Sie mir bitte den Kaufpreis erstatten?"]]
]
}).map(([key,rows])=>[key,rows.map(([q,a,why,alternatives=[]])=>({q,a,why,alternatives}))]));
