const UNITS=[
{n:1,title:"Glück im Alltag",en:"Everyday events & experiences",pages:"KB 10–21 · AB 130–139",grammar:"Präteritum · als · Plusquamperfekt",target:"Describe an event and tell a story in the past."},
{n:2,title:"Unterhaltung",en:"Entertainment & media",pages:"KB 22–33 · AB 140–149",grammar:"obwohl · Relativsätze und Pronomen",target:"Discuss films, music and leisure; give an opinion."},
{n:3,title:"Gesund leben",en:"Health & well-being",pages:"KB 34–45 · AB 150–159",grammar:"Genitiv · Ratschläge · Reflexivverben",target:"Understand health advice, explain a problem and give advice."},
{n:4,title:"Rund um die Bewerbung",en:"Work & applications",pages:"KB 46–57 · AB 160–169",grammar:"Infinitiv mit zu · während + Genitiv",target:"Read a vacancy, write a message and explain abilities."},
{n:5,title:"Geschäfte",en:"Shopping & complaints",pages:"KB 58–69 · AB 170–179",grammar:"es · um zu · damit · ohne/statt zu",target:"Shop, return a product and write a formal complaint."},
{n:6,title:"Zusammenleben",en:"Housing & neighbours",pages:"KB 70–81 · AB 180–189",grammar:"Konjunktiv II Vergangenheit · trotz · Zweiteilige Konnektoren",target:"Resolve neighbour problems and understand rental information."},
{n:7,title:"Unter Kollegen",en:"Workplace & colleagues",pages:"KB 82–93 · AB 190–199",grammar:"je … desto · Relativsätze mit Präpositionen · n-Deklination",target:"Negotiate work tasks politely and describe colleagues."},
{n:8,title:"Digitale Welt",en:"Technology & digital life",pages:"KB 94–105 · AB 200–209",grammar:"nachdem · bevor · während · als ob",target:"Understand instructions and make a plan."},
{n:9,title:"Werbung und Konsum",en:"Advertising & consumer choices",pages:"KB 106–117 · AB 210–219",grammar:"sowohl … als auch · weder … noch · Partizip I · wo/was",target:"Understand offers, conditions and consumer complaints."},
{n:10,title:"Miteinander",en:"Living respectfully together",pages:"KB 118–129 · AB 220–229",grammar:"da · Futur I · Höfliche Bitten",target:"Discuss rules, future plans and public behaviour."}
];
const VOC_RAW=`
1|das Erlebnis|die Erlebnisse|experience/event|Das war ein schönes Erlebnis.|ein Erlebnis haben
1|das Glück|—|luck/happiness|Ich hatte heute großes Glück.|Glück haben
1|das Pech|—|bad luck|Leider hatte ich gestern Pech.|Pech haben
1|der Unfall|die Unfälle|accident|Vor der Schule ist ein Unfall passiert.|einen Unfall melden
1|passieren|ist passiert|to happen|Was ist gestern passiert?|etwas passiert
1|sich erinnern|hat sich erinnert|to remember|Ich erinnere mich an den ersten Kurstag.|sich an + Akk. erinnern
1|damals|—|back then|Damals wohnte ich in Dresden.|damals
1|plötzlich|—|suddenly|Plötzlich fiel der Strom aus.|plötzlich passieren
1|verletzen|hat verletzt|to injure|Beim Sport hat er sich verletzt.|sich verletzen
1|der Zeuge|die Zeugen|witness|Ein Zeuge hat die Polizei gerufen.|einen Zeugen fragen
1|der Bericht|die Berichte|report|Ich schreibe einen kurzen Bericht.|einen Bericht schreiben
1|die Ursache|die Ursachen|cause|Die Ursache des Problems ist noch unklar.|die Ursache finden
1|rechtzeitig|—|in time|Wir sind rechtzeitig angekommen.|rechtzeitig ankommen
1|aufgeregt|—|nervous/excited|Vor der Prüfung war ich aufgeregt.|aufgeregt sein
1|bemerken|hat bemerkt|to notice|Ich habe den Fehler sofort bemerkt.|einen Fehler bemerken
2|die Unterhaltung|die Unterhaltungen|entertainment/conversation|Der Film sorgt für gute Unterhaltung.|sich unterhalten
2|die Handlung|die Handlungen|plot/action|Die Handlung des Films ist spannend.|die Handlung erklären
2|die Hauptfigur|die Hauptfiguren|main character|Die Hauptfigur ist eine Ärztin.|die Hauptfigur beschreiben
2|die Folge|die Folgen|episode/consequence|Heute sehe ich eine neue Folge.|eine Folge ansehen
2|die Vorstellung|die Vorstellungen|show/presentation|Die Vorstellung beginnt um acht Uhr.|eine Vorstellung besuchen
2|die Aufführung|die Aufführungen|performance|Die Aufführung war ausverkauft.|eine Aufführung sehen
2|der Zuschauer|die Zuschauer|viewer/audience member|Viele Zuschauer haben gelacht.|die Zuschauer
2|die Eintrittskarte|die Eintrittskarten|admission ticket|Ich habe zwei Eintrittskarten gekauft.|eine Karte kaufen
2|spannend|—|exciting|Ich finde die Geschichte spannend.|etwas spannend finden
2|empfehlen|hat empfohlen|to recommend|Kannst du mir eine Serie empfehlen?|jemandem etwas empfehlen
2|sich ansehen|hat sich angesehen|to watch/look at|Wir sehen uns heute einen Film an.|sich einen Film ansehen
2|herauskommen|ist herausgekommen|to come out/be released|Wann kommt der neue Film heraus?|ein Film kommt heraus
2|begeistert|—|enthusiastic|Ich war von der Musik begeistert.|von + Dat. begeistert sein
2|die Veranstaltung|die Veranstaltungen|event|Die Veranstaltung findet im Park statt.|eine Veranstaltung besuchen
2|stattfinden|hat stattgefunden|to take place|Das Konzert findet am Freitag statt.|ein Konzert findet statt
3|die Vorsorge|—|preventive care|Regelmäßige Vorsorge ist wichtig.|zur Vorsorge gehen
3|die Untersuchung|die Untersuchungen|medical examination|Ich habe morgen eine Untersuchung.|eine Untersuchung machen lassen
3|die Beschwerden|Plural|symptoms/complaints|Seit gestern habe ich Beschwerden.|Beschwerden haben
3|das Fieber|—|fever|Ich habe Fieber und bleibe zu Hause.|Fieber haben
3|die Behandlung|die Behandlungen|treatment|Die Behandlung dauert eine Woche.|eine Behandlung bekommen
3|der Termin|die Termine|appointment|Ich muss einen Termin vereinbaren.|einen Termin vereinbaren
3|sich erholen|hat sich erholt|to recover|Nach der Grippe muss ich mich erholen.|sich erholen
3|sich krankmelden|hat sich krankgemeldet|to call in sick|Ich muss mich bei der Arbeit krankmelden.|sich krankmelden
3|die Ernährung|—|nutrition/diet|Eine ausgewogene Ernährung ist wichtig.|auf Ernährung achten
3|sich bewegen|hat sich bewegt|to exercise/move|Ich bewege mich jeden Tag.|sich regelmäßig bewegen
3|die Bewegung|die Bewegungen|movement/exercise|Mehr Bewegung tut mir gut.|in Bewegung bleiben
3|die Entspannung|—|relaxation|Ein Spaziergang hilft bei der Entspannung.|sich entspannen
3|vermeiden|hat vermieden|to avoid|Ich versuche, zu viel Zucker zu vermeiden.|Stress vermeiden
3|der Ratschlag|die Ratschläge|piece of advice|Danke für deinen Ratschlag.|einen Ratschlag geben
3|die Krankschreibung|die Krankschreibungen|sick note|Ich brauche eine Krankschreibung.|eine Krankschreibung einreichen
4|die Bewerbung|die Bewerbungen|job application|Ich habe meine Bewerbung abgeschickt.|eine Bewerbung schreiben
4|sich bewerben|hat sich beworben|to apply|Ich bewerbe mich um eine Stelle.|sich um + Akk. bewerben
4|die Stellenanzeige|die Stellenanzeigen|job advertisement|Ich habe eine interessante Stellenanzeige gefunden.|eine Stellenanzeige lesen
4|die Voraussetzung|die Voraussetzungen|requirement/prerequisite|Gute Deutschkenntnisse sind eine Voraussetzung.|Voraussetzungen erfüllen
4|die Fähigkeit|die Fähigkeiten|ability/skill|Teamarbeit ist eine wichtige Fähigkeit.|Fähigkeiten verbessern
4|der Lebenslauf|die Lebensläufe|CV|Mein Lebenslauf ist aktuell.|einen Lebenslauf erstellen
4|das Anschreiben|die Anschreiben|cover letter|Ich passe mein Anschreiben an die Stelle an.|ein Anschreiben verfassen
4|die Berufserfahrung|—|professional experience|Ich habe zwei Jahre Berufserfahrung.|Berufserfahrung sammeln
4|das Vorstellungsgespräch|die Vorstellungsgespräche|job interview|Morgen habe ich ein Vorstellungsgespräch.|ein Gespräch führen
4|die Stelle|die Stellen|position/job|Ich suche eine passende Stelle.|eine Stelle finden
4|der Arbeitgeber|die Arbeitgeber|employer|Der Arbeitgeber bietet flexible Arbeitszeiten.|beim Arbeitgeber
4|die Teilzeit|—|part-time|Ich möchte in Teilzeit arbeiten.|in Teilzeit arbeiten
4|zuverlässig|—|reliable|Ich bin pünktlich und zuverlässig.|zuverlässig sein
4|die Kenntnisse|Plural|knowledge/skills|Meine Kenntnisse in Mathematik sind gut.|Kenntnisse erweitern
4|die Frist|die Fristen|deadline|Die Frist endet am Montag.|eine Frist einhalten
5|die Reklamation|die Reklamationen|complaint about a product|Ich möchte eine Reklamation einreichen.|eine Reklamation einreichen
5|beschädigt|—|damaged|Der Schreibtisch wurde beschädigt geliefert.|beschädigt sein
5|die Lieferung|die Lieferungen|delivery|Die Lieferung kommt morgen an.|eine Lieferung erhalten
5|liefern|hat geliefert|to deliver|Die Firma liefert die Ware am Freitag.|Ware liefern
5|erhalten|hat erhalten|to receive|Ich habe eine Bestätigung erhalten.|eine Nachricht erhalten
5|umtauschen|hat umgetauscht|to exchange|Kann ich die Jacke umtauschen?|etwas umtauschen
5|die Rückerstattung|die Rückerstattungen|refund|Ich bitte um eine Rückerstattung.|eine Rückerstattung beantragen
5|der Betrag|die Beträge|amount of money|Der Betrag wird zurückgezahlt.|einen Betrag erstatten
5|die Quittung|die Quittungen|receipt|Bitte bewahren Sie die Quittung auf.|eine Quittung aufbewahren
5|der Kundenservice|—|customer service|Ich habe den Kundenservice angerufen.|den Kundenservice erreichen
5|die Garantie|die Garantien|warranty|Das Gerät hat zwei Jahre Garantie.|Garantie haben
5|der Mangel|die Mängel|defect|Ich habe einen Mangel festgestellt.|einen Mangel feststellen
5|reparieren|hat repariert|to repair|Könnten Sie das Gerät reparieren lassen?|reparieren lassen
5|die Lösung|die Lösungen|solution|Wir müssen eine Lösung finden.|eine Lösung finden
5|die Bestellung|die Bestellungen|order|Ich möchte meine Bestellung stornieren.|eine Bestellung stornieren
6|der Vermieter|die Vermieter|landlord|Ich schreibe meinem Vermieter.|dem Vermieter schreiben
6|die Miete|die Mieten|rent|Die Miete wird monatlich bezahlt.|die Miete bezahlen
6|die Heizung|die Heizungen|heating system|Die Heizung funktioniert nicht richtig.|die Heizung reparieren
6|die Kaution|die Kautionen|security deposit|Wie hoch ist die Kaution?|eine Kaution hinterlegen
6|die Nebenkosten|Plural|additional housing costs|Die Nebenkosten sind gestiegen.|Nebenkosten bezahlen
6|die Wohnungsanzeige|die Wohnungsanzeigen|housing advertisement|Ich habe eine Wohnungsanzeige gesehen.|eine Anzeige lesen
6|der Nachbar|die Nachbarn|neighbour|Ich habe mit meinem Nachbarn gesprochen.|mit dem Nachbarn sprechen
6|die Hausordnung|die Hausordnungen|house rules|Bitte beachten Sie die Hausordnung.|die Hausordnung beachten
6|der Lärm|—|noise|Der Lärm stört mich beim Lernen.|Lärm vermeiden
6|sich beschweren|hat sich beschwert|to complain|Ich möchte mich über den Lärm beschweren.|über + Akk. beschweren
6|Rücksicht nehmen|hat Rücksicht genommen|to be considerate|Bitte nehmen Sie Rücksicht auf andere.|auf + Akk. Rücksicht nehmen
6|die Kündigung|die Kündigungen|termination/notice|Ich habe eine Kündigung erhalten.|eine Kündigung erhalten
6|der Aufzug|die Aufzüge|elevator|Der Aufzug ist außer Betrieb.|der Aufzug funktioniert
6|die Reparatur|die Reparaturen|repair|Die Reparatur ist für Montag geplant.|eine Reparatur vereinbaren
6|vereinbaren|hat vereinbart|to arrange/agree|Wir vereinbaren einen Termin.|einen Termin vereinbaren
7|der Kollege|die Kollegen|colleague|Ich arbeite mit einem Kollegen zusammen.|mit einem Kollegen
7|die Kollegin|die Kolleginnen|female colleague|Meine Kollegin hilft mir bei der Aufgabe.|jemandem helfen
7|das Betriebsklima|—|work atmosphere|Ein gutes Betriebsklima ist wichtig.|das Betriebsklima verbessern
7|die Aufgabe|die Aufgaben|task|Ich übernehme die Aufgabe morgen.|eine Aufgabe übernehmen
7|die Verantwortung|—|responsibility|Ich übernehme die Verantwortung.|Verantwortung übernehmen
7|die Besprechung|die Besprechungen|meeting|Die Besprechung beginnt um neun.|eine Besprechung abhalten
7|der Vorschlag|die Vorschläge|suggestion|Hast du einen besseren Vorschlag?|einen Vorschlag machen
7|ablehnen|hat abgelehnt|to decline/reject|Leider muss ich den Vorschlag ablehnen.|einen Vorschlag ablehnen
7|zustimmen|hat zugestimmt|to agree|Ich stimme dir zu.|jemandem zustimmen
7|sich einigen|hat sich geeinigt|to reach agreement|Wir haben uns auf Freitag geeinigt.|sich auf + Akk. einigen
7|die Vertretung|die Vertretungen|substitute/cover|Kannst du meine Vertretung übernehmen?|eine Vertretung organisieren
7|die Schicht|die Schichten|work shift|Meine Schicht beginnt um sechs Uhr.|eine Schicht tauschen
7|die Rückmeldung|die Rückmeldungen|feedback/response|Ich freue mich auf Ihre Rückmeldung.|eine Rückmeldung geben
7|erledigen|hat erledigt|to complete/do|Ich erledige diese Aufgabe heute.|eine Aufgabe erledigen
7|übernehmen|hat übernommen|to take over|Ich kann deine Schicht übernehmen.|eine Aufgabe übernehmen
8|das Gerät|die Geräte|device|Das Gerät lässt sich nicht einschalten.|ein Gerät bedienen
8|die Datei|die Dateien|file|Ich habe die Datei gespeichert.|eine Datei speichern
8|herunterladen|hat heruntergeladen|to download|Ich habe das Dokument heruntergeladen.|eine Datei herunterladen
8|hochladen|hat hochgeladen|to upload|Bitte laden Sie das Formular hoch.|ein Formular hochladen
8|die Verbindung|die Verbindungen|connection|Die Internetverbindung ist langsam.|eine Verbindung herstellen
8|die Einstellung|die Einstellungen|setting|Du kannst die Einstellung ändern.|eine Einstellung ändern
8|das Passwort|die Passwörter|password|Ich habe mein Passwort vergessen.|ein Passwort ändern
8|einschalten|hat eingeschaltet|to switch on|Schalte bitte den Computer ein.|das Gerät einschalten
8|die Anleitung|die Anleitungen|instructions/manual|Lesen Sie zuerst die Anleitung.|eine Anleitung lesen
8|die Nachricht|die Nachrichten|message/news|Ich habe gestern eine Nachricht bekommen.|eine Nachricht bekommen
8|der Zugriff|die Zugriffe|access|Ich habe keinen Zugriff auf die Datei.|Zugriff auf + Akk.
8|speichern|hat gespeichert|to save|Ich speichere das Dokument.|ein Dokument speichern
8|aktualisieren|hat aktualisiert|to update|Ich muss die App aktualisieren.|eine App aktualisieren
8|die Sicherheit|—|security/safety|Die Sicherheit meiner Daten ist wichtig.|auf Sicherheit achten
8|die Anmeldung|die Anmeldungen|registration/login|Für die Anmeldung brauchen Sie eine E-Mail-Adresse.|eine Anmeldung abschließen
9|die Werbung|—|advertising|Die Werbung verspricht einen niedrigen Preis.|Werbung sehen
9|das Angebot|die Angebote|offer|Das Angebot gilt bis Freitag.|ein Angebot nutzen
9|der Rabatt|die Rabatte|discount|Es gibt zwanzig Prozent Rabatt.|Rabatt bekommen
9|die Bedingung|die Bedingungen|condition|Lesen Sie die Bedingungen genau.|Bedingungen erfüllen
9|die Gültigkeit|—|validity|Die Karte verliert ihre Gültigkeit.|ihre Gültigkeit behalten
9|der Verbrauch|—|consumption|Der Stromverbrauch ist gesunken.|den Verbrauch senken
9|der Verbraucher|die Verbraucher|consumer|Verbraucher können Preise vergleichen.|Verbraucher informieren
9|die Qualität|die Qualitäten|quality|Die Qualität des Produkts ist gut.|auf Qualität achten
9|überzeugen|hat überzeugt|to convince|Das Angebot überzeugt mich nicht.|jemanden überzeugen
9|vergleichen|hat verglichen|to compare|Ich vergleiche die Preise.|Preise vergleichen
9|günstig|—|inexpensive/favourable|Wir suchen ein günstiges Angebot.|ein günstiger Preis
9|erstatten|hat erstattet|to reimburse/refund|Die Firma erstattet den Betrag.|Kosten erstatten
9|die Auswahl|—|selection|Hier gibt es eine große Auswahl.|eine Auswahl treffen
9|verfügbar|—|available|Der Artikel ist nicht mehr verfügbar.|verfügbar sein
9|die Nachfrage|—|demand|Die Nachfrage ist gestiegen.|die Nachfrage steigt
10|die Rücksicht|—|consideration|Rücksicht ist beim Zusammenleben wichtig.|Rücksicht nehmen
10|die Regel|die Regeln|rule|Alle müssen die Regeln beachten.|Regeln beachten
10|die Gewohnheit|die Gewohnheiten|habit|Lesen ist eine gute Gewohnheit.|eine Gewohnheit entwickeln
10|das Verhalten|—|behaviour|Sein Verhalten war höflich.|sein Verhalten ändern
10|höflich|—|polite|Ich möchte höflich um Hilfe bitten.|höflich fragen
10|die Erlaubnis|die Erlaubnisse|permission|Dafür brauchen Sie eine Erlaubnis.|um Erlaubnis bitten
10|das Missverständnis|die Missverständnisse|misunderstanding|Wir haben das Missverständnis geklärt.|ein Missverständnis klären
10|das Vorhaben|die Vorhaben|intention/plan|Unser Vorhaben wird Zeit brauchen.|ein Vorhaben planen
10|der Vorsatz|die Vorsätze|resolution|Mein Vorsatz ist, täglich Deutsch zu lernen.|einen Vorsatz fassen
10|die Entscheidung|die Entscheidungen|decision|Ich muss eine Entscheidung treffen.|eine Entscheidung treffen
10|entscheiden|hat entschieden|to decide|Ich habe mich für den Kurs entschieden.|sich für + Akk. entscheiden
10|die Gemeinschaft|die Gemeinschaften|community|Wir leben in einer Gemeinschaft.|zur Gemeinschaft gehören
10|die Unterstützung|—|support|Vielen Dank für Ihre Unterstützung.|Unterstützung anbieten
10|sich entschuldigen|hat sich entschuldigt|to apologize|Ich möchte mich für die Verspätung entschuldigen.|sich für + Akk. entschuldigen
10|die Veränderung|die Veränderungen|change|Die Veränderung braucht Zeit.|eine Veränderung bemerken
0|sofern|—|provided that|Sie können teilnehmen, sofern Sie sich anmelden.|sofern + Verb am Ende
0|andernfalls|—|otherwise|Reichen Sie die Unterlagen ein, andernfalls wird der Antrag abgelehnt.|andernfalls + Verb
0|jedoch|—|however|Der Kurs ist gut, jedoch ist er sehr teuer.|jedoch
0|zunächst|—|first/initially|Zunächst prüfe ich die Unterlagen.|zunächst
0|weiterhin|—|still/continue to|Der Kurs findet weiterhin statt.|weiterhin gelten
0|bevorzugen|hat bevorzugt|to give preference|Die Schule bevorzugt Anfänger.|Anfänger bevorzugen
0|erforderlich|—|required|Eine Anmeldung ist erforderlich.|erforderlich sein
0|die Unterlagen|Plural|documents|Bitte reichen Sie die Unterlagen ein.|Unterlagen einreichen
0|einreichen|hat eingereicht|to submit|Ich reiche den Antrag morgen ein.|einen Antrag einreichen
0|der Antrag|die Anträge|application/request|Ich möchte einen Antrag stellen.|einen Antrag stellen
0|bearbeiten|hat bearbeitet|to process/edit|Die Behörde bearbeitet den Antrag.|einen Antrag bearbeiten
0|sich verzögern|hat sich verzögert|to be delayed|Die Lieferung hat sich verzögert.|sich verzögern
0|teilnehmen|hat teilgenommen|to participate|Ich nehme am Deutschkurs teil.|an + Dat. teilnehmen
0|bestehen|hat bestanden|to pass (an exam)|Ich hoffe, dass ich die Prüfung bestehe.|eine Prüfung bestehen
0|entstehen|ist entstanden|to arise|Hier entstehen neue Probleme.|Probleme entstehen
0|feststehen|hat festgestanden|to be settled/certain|Der Termin steht noch nicht fest.|der Termin steht fest
0|häufig|—|frequently|Solche Fehler kommen häufig vor.|häufig vorkommen
0|vorkommen|ist vorgekommen|to occur|Kleine Änderungen kommen häufig vor.|etwas kommt vor
0|ankommen|ist angekommen|to arrive|Der Bus kommt um acht Uhr an.|am Bahnhof ankommen
0|mitkommen|ist mitgekommen|to come along|Möchtest du morgen mitkommen?|zusammen mitkommen
0|zurückkommen|ist zurückgekommen|to come back|Wann kommst du zurück?|nach Hause zurückkommen
0|bekommen|hat bekommen|to receive|Ich habe gestern eine Nachricht bekommen.|eine Antwort bekommen
0|verstehen|hat verstanden|to understand|Leider habe ich die Frage nicht verstanden.|eine Frage verstehen
0|aufstehen|ist aufgestanden|to get up|Ich stehe um sechs Uhr auf.|früh aufstehen
0|annehmen|hat angenommen|to accept|Ich nehme das Angebot an.|ein Angebot annehmen
0|abnehmen|hat abgenommen|to lose weight/decrease|Er möchte etwas abnehmen.|Gewicht abnehmen
0|aufnehmen|hat aufgenommen|to record/take in|Ich nehme meine Stimme auf.|ein Gespräch aufnehmen
0|mitnehmen|hat mitgenommen|to take along|Ich nehme eine Flasche Wasser mit.|etwas mitnehmen
0|einnehmen|hat eingenommen|to take medicine|Nehmen Sie das Medikament morgens ein.|Tabletten einnehmen
0|zunehmen|hat zugenommen|to increase/gain weight|Der Verkehr hat zugenommen.|an Gewicht zunehmen
0|die Möglichkeit|die Möglichkeiten|opportunity/possibility|Es gibt viele Möglichkeiten.|eine Möglichkeit finden
0|die Erfahrung|die Erfahrungen|experience|Ich habe gute Erfahrungen mit dem Kurs gemacht.|Erfahrungen mit + Dat. machen
0|die Hilfe|die Hilfen|help|Ich brauche Hilfe von einem Freund.|um Hilfe bitten
0|nachholen|hat nachgeholt|to catch up on|Ich hole den Unterrichtsstoff am Wochenende nach.|Unterrichtsstoff nachholen
0|übernächste Woche|—|the week after next|Ich komme übernächste Woche zurück.|übernächste Woche
0|die Teilnahme|—|participation|Die Teilnahme ist kostenlos.|an + Dat. teilnehmen
0|die Vorkenntnisse|Plural|prior knowledge|Für den Kurs sind keine Vorkenntnisse nötig.|Vorkenntnisse haben
0|begrenzen|hat begrenzt|to limit|Die Zahl der Plätze ist begrenzt.|begrenzt sein
0|verlängern|hat verlängert|to extend|Kann ich die Leihfrist verlängern?|eine Frist verlängern
0|die Leihfrist|die Leihfristen|borrowing period|Die Leihfrist endet morgen.|die Leihfrist verlängern
`;
const VOC=VOC_RAW.trim().split('\n').map((line,i)=>{let [u,de,form,en,example,chunk]=line.split('|');return {id:'v'+i,u:+u,de,form,en,example,chunk}});
const GRAMMAR_RAW=`
0|Verb position|Ich schreibe Ihnen, weil die Heizung nicht richtig ___.|funktioniert|funktionieren|funktioniert sie|After weil, put the finite verb at the end.
0|Verb position|Ich bin krank. Deshalb ___ ich heute zu Hause.|bleibe|ich bleibe|bleiben|Deshalb occupies position one; the finite verb is second.
0|Verb position|Weil ich einen Termin habe, ___ ich morgen nicht kommen.|kann|ich kann|können|The whole weil-clause counts as position one.
0|Verb position|Ich fühle mich nicht gut und ___ Fieber.|habe|habe ich|hat|Same subject, keep the second verb without repeating ich.
0|Verb position|Ich hoffe, ___ ich die Prüfung bestehe.|dass|das|denn|Dass introduces a subordinate clause; das is an article or pronoun.
0|Agreement|Wann ___ der neue Zug an?|kommt|kommst|kommen|Der Zug is third person singular.
0|Agreement|Solche Fehler ___ häufig vor.|kommen|kommt|kommst|Fehler is plural here; use kommen.
0|Agreement|Die neue Kollegin ___ uns bei der Aufgabe.|hilft|helfen|helfe|Third person singular: sie hilft.
0|Akkusativ|Ich möchte ___ Job finden.|einen guten|eine gute|ein guter|Der Job is a masculine direct object: einen guten.
0|Akkusativ|Ich kaufe ___ Handy.|ein neues|einen neuen|das neues|Neuter accusative: ein neues Handy.
0|Nominativ|Wann kommt ___ Film heraus?|der neue|den neuen|das neue|The film is the subject, so nominative.
0|Dativ|Ich nehme ___ Deutschkurs teil.|am|zum|den|teilnehmen an + dative: an dem = am.
0|Dativ|Ich brauche Hilfe von ___.|ihm|ihn|er|Von always takes dative.
0|Dativ|Ich schreibe ___ Vermieter eine E-Mail.|meinem|meinen|meiner|The recipient takes dative; der Vermieter → meinem Vermieter.
0|Dativ|Ich fahre mit ___ Bus.|dem|den|der|Mit always takes dative.
0|Adjective endings|Die Heizung in ___ Wohnung ist kaputt.|meiner neuen|meine neue|meinen neuen|Location with in + dative: meiner neuen Wohnung.
0|Adjective endings|Ich habe einen ___ Tisch erhalten.|beschädigten|beschädigt|beschädigter|Masculine accusative after einen → -en.
0|Perfekt|Ich bin glücklich, weil ich die Prüfung ___.|bestanden habe|bestehen habe|bestanden bin|Bestehen forms the perfect with haben.
0|Perfekt|Leider habe ich die Nachricht nicht ___.|verstanden|verstehen|geverstanden|Inseparable ver- has no additional ge-.
0|Perfekt|Der Zug ___ um acht angekommen.|ist|hat|wird|Ankommen uses sein in the perfect.
0|Reflexive verbs|Deshalb fühle ich ___ nicht gut.|mich|mir|ich|Sich fühlen uses accusative reflexive mich.
0|Reflexive verbs|Ergänze das Reflexivpronomen: Wir treffen ___ am Bahnhof.|uns|euch|sich|Wir corresponds to uns.
0|Time & prepositions|Ich weiß nicht, ___ ich zurückkomme.|wann|wenn|als|Wann is used for indirect questions about time.
0|Time & prepositions|Ich habe ___ Nacht schlecht geschlafen.|letzte|am letzte|letzten|Use the accusative time expression letzte Nacht, without am.
1|Präteritum|Gestern ___ ich krank.|war|bin|wäre|Past state: ich war.
1|als vs wenn|___ ich ein Kind war, wohnte ich in Indien.|Als|Wenn|Wann|Als describes a single period in the past.
1|Plusquamperfekt|Nachdem wir angekommen waren, ___ wir zu Abend.|aßen|essen|gegessen|The earlier event uses Plusquamperfekt; the later event can use Präteritum.
1|Plusquamperfekt|Ich hatte den Termin ___, deshalb kam ich zu spät.|vergessen|vergesst|vergaß|Plusquamperfekt uses hatte + past participle.
2|obwohl|Obwohl der Film lang ist, ___ er mir.|gefällt|er gefällt|gefallen|Subordinate clause first, then finite main verb.
2|Relative clauses|Das ist der Film, ___ ich gestern gesehen habe.|den|der|dem|Ich saw the film; relative pronoun masculine accusative.
2|Relative clauses|Das ist die Frau, ___ mir geholfen hat.|die|der|den|The woman is the subject of the relative clause.
2|Relative clauses|Das ist der Mann, ___ ich geholfen habe.|dem|den|der|Helfen requires dative.
3|Genitiv|Die Untersuchung ___ Patienten dauert zehn Minuten.|des|dem|den|Genitive masculine: des Patienten.
3|Genitiv|Wegen ___ starken Erkältung bleibt sie zu Hause.|einer|eine|einen|Wegen + genitive in formal writing; feminine einer.
3|Advice|Gib einen Rat (sollen, Konjunktiv II): Du ___ mehr Wasser trinken.|solltest|sollt|sollten|Du solltest is advice in Konjunktiv II.
3|Reflexive verbs|Ich muss ___ erholen.|mich|mir|sich|Sich erholen requires mich with ich.
4|Infinitiv mit zu|Ich versuche, eine Stelle ___.|zu finden|finden zu|finde|Versuchen + zu-infinitive.
4|Infinitiv mit zu|Ich habe vor, die Unterlagen ___.|einzureichen|zu einreichen|einreichen zu|For separable einreichen, insert zu between prefix and root.
4|während + Genitiv|Während ___ Gesprächs blieb ich ruhig.|des|dem|den|Während + genitive in formal writing.
4|Cases|Ich bewerbe mich ___ eine Stelle.|um|bei|an|Sich bewerben um + accusative.
5|um … zu|Ich rufe an, ___ einen Termin zu vereinbaren.|um|damit|weil|Same subject and purpose: um … zu.
5|damit|Ich erkläre die Regel, ___ du sie verstehst.|damit|um|ohne|Different subjects: damit + full subordinate clause.
5|ohne … zu|Er ging, ohne etwas ___.|zu sagen|sagen zu|sagte|Ohne … zu + infinitive.
5|Expressions with es|___ ist wichtig, die Quittung aufzubewahren.|Es|Er|Sie|Use impersonal es ist wichtig.
6|Konjunktiv II past|Wenn ich Zeit gehabt hätte, ___ ich geholfen.|hätte|habe|bin|Past hypothetical: hätte + past participle.
6|trotz|Trotz ___ Lärms konnte ich schlafen.|des|dem|den|Trotz + genitive in formal writing.
6|Paired connectors|Die Wohnung ist zwar teuer, ___ sehr hell.|aber|sondern auch|oder|Zwar … aber expresses contrast.
6|Paired connectors|Wir fahren entweder mit dem Bus ___ mit dem Zug.|oder|aber|sondern|Entweder … oder.
7|je … desto|Je mehr ich übe, ___ besser spreche ich.|desto|als|weil|Je … desto expresses a proportional relationship.
7|Prepositional relative|Das ist der Kollege, mit ___ ich arbeite.|dem|den|der|Mit + relative pronoun dative masculine.
7|n-Deklination|Ich habe mit einem ___ gesprochen.|Kollegen|Kollege|Kolleges|Der Kollege takes -n in oblique singular cases.
7|n-Deklination|Ich sehe einen ___.|Studenten|Student|Students|Der Student takes -en in accusative singular.
8|bevor|Zuerst stelle ich eine Verbindung her, dann öffne ich die App. ___ ich die App öffne, stelle ich eine Verbindung her.|Bevor|Nachdem|Als ob|The connection comes first; bevor introduces the later action, opening the app.
8|nachdem|Nachdem ich die Datei gespeichert hatte, ___ ich den Computer aus.|schaltete|schalte ich|ausgeschaltet|Main clause: finite verb immediately after the comma.
8|während|Während ich arbeite, ___ mein Handy ausgeschaltet.|bleibt|mein Handy bleibt|bleiben|Während-clause takes first position.
8|als ob|Er tut so, als ob er alles ___.|wüsste|weiß er|wissen|Als ob often uses Konjunktiv II for an unreal comparison; the finite verb stands last. The indicative can be possible in other contexts of genuine uncertainty.
9|Paired connectors|Das Gerät ist sowohl praktisch ___ günstig.|als auch|oder|sondern|Sowohl … als auch.
9|Paired connectors|Ich trinke weder Kaffee ___ Tee.|noch|oder|auch|Weder … noch.
9|Participial adjective|Die ___ Kosten sind ein Problem.|steigenden|steigen|gestiegenen sind|Partizip I as adjective: steigend + plural adjective ending.
9|Relative wo/was|Das ist alles, ___ ich wissen möchte.|was|wo|der|After alles, use relative was.
10|da|Da ich morgen arbeite, ___ ich nicht kommen.|kann|ich kann|können|Da is like weil; subordinate clause first, main verb second.
10|Futur I|Ergänze das Futur I: Ich ___ morgen früher aufstehen.|werde|wurde|würde|Futur I: werden + infinitive.
10|Futur I|Nächsten Monat ___ ich einen neuen Kurs.|beginne|begonnen|beginnen ich|Present with a clear future time is also natural.
10|Polite request|___ Sie mir bitte helfen?|Könnten|Könntest|Kannst|Formal polite request: Könnten Sie.
`;
const GRAMMAR=GRAMMAR_RAW.trim().split('\n').map((l,i)=>{let [u,tag,q,a,b,c,why]=l.split('|');return {id:'g'+i,u:+u,tag,q,a,options:[a,b,c],why}});
const READ_RAW=`
1|Ein Mann hat am Dienstag auf dem Weg zur Arbeit sein Portemonnaie verloren. Eine Schülerin fand es an einer Bushaltestelle und gab es bei der Polizei ab. Am Abend konnte der Mann es dort abholen. Das Bargeld war noch vollständig vorhanden.|Wo bekam der Mann sein Portemonnaie zurück?|Bei der Polizei|In der Schule|Im Bus|Die Schülerin gave it to the police.
2|Das Stadtteilkino zeigt am Samstag einen Film mit anschließender Diskussion. Wer nur den Film sehen möchte, bezahlt sechs Euro. Der Eintritt zur Diskussion ist für alle Kinobesucher kostenlos. Eine Reservierung ist empfehlenswert, aber nicht vorgeschrieben.|Was gilt für die Diskussion?|Kinobesucher bezahlen dafür nichts extra.|Alle müssen vorher reservieren.|Die Diskussion kostet sechs Euro.|The extra discussion costs nothing for cinema visitors.
3|Die Praxis ist mittwochs nur vormittags geöffnet. Für akute Beschwerden können Patienten bis 10 Uhr ohne Termin kommen. Bei planbaren Untersuchungen bitten wir um telefonische Vereinbarung.|Wann kann man ohne Termin kommen?|Bei akuten Beschwerden vor zehn Uhr.|Bei jeder Untersuchung am Nachmittag.|Nur nach telefonischer Anmeldung.|Akute Beschwerden are the exception.
4|Ein Büro sucht ab März eine studentische Aushilfe für zwölf Stunden pro Woche. Erfahrung mit Tabellenprogrammen ist erwünscht, aber keine Voraussetzung. Die Bewerbungsunterlagen müssen bis zum 18. Februar per E-Mail eingehen.|Wer kann sich bewerben?|Auch jemand ohne Erfahrung mit Tabellenprogrammen.|Nur Vollzeitkräfte.|Nur Personen mit bestimmten Programmiersprachen.|Erwünscht is desirable, not mandatory.
5|Unbenutzte Ware kann innerhalb von 14 Tagen gegen Vorlage der Quittung zurückgegeben werden. Für beschädigte Ware wenden Sie sich bitte direkt an den Kundenservice, auch wenn die Frist bereits abgelaufen ist.|Was soll man bei beschädigter Ware tun?|Den Kundenservice kontaktieren.|Die Ware immer sofort wegwerfen.|Nur innerhalb von 14 Tagen um Hilfe bitten.|The clause auch wenn means even if.
6|Wegen Arbeiten an der Wasserleitung wird das Wasser am Donnerstag zwischen neun und zwölf Uhr abgestellt. Bewohner sollen vorher etwas Trinkwasser bereitstellen. Die Heizung ist von den Arbeiten nicht betroffen.|Was ist am Donnerstag zu erwarten?|Drei Stunden lang gibt es kein Wasser.|Die Heizung fällt den ganzen Tag aus.|Man muss die Wohnung verlassen.|Nine to twelve is a three-hour interruption.
7|Am kommenden Freitag findet die Teambesprechung nicht wie üblich morgens statt, sondern um 14 Uhr. Wer dann im Kundendienst arbeitet, soll die wichtigsten Informationen später im gemeinsamen Ordner nachlesen.|Was gilt für den Kundendienst?|Beschäftigte können Informationen später nachlesen.|Alle müssen den ganzen Tag freinehmen.|Die Besprechung fällt ersatzlos aus.|The shared folder provides the later information.
8|Die Lernplattform wird am Sonntag gewartet. Heruntergeladene Dokumente können weiterhin geöffnet werden. Online-Übungen sind während der Wartung nicht verfügbar, gespeicherte Ergebnisse gehen jedoch nicht verloren.|Was bleibt möglich?|Bereits heruntergeladene Dokumente lesen.|Neue Online-Aufgaben bearbeiten.|Nur neue Ergebnisse speichern.|Offline files remain accessible.
9|Bis zum Monatsende erhalten Kunden zwanzig Prozent Rabatt auf ausgewählte Fahrräder. Zubehör ist von der Aktion ausgeschlossen. Wer bereits ein Fahrrad bestellt hat, kann den Preis nachträglich nicht ändern lassen.|Welche Aussage stimmt?|Der Rabatt gilt nicht für Zubehör.|Alle Fahrräder sind reduziert.|Frühere Bestellungen werden billiger.|Ausgewählte means selected; Zubehör explicitly excluded.
10|Der Verein organisiert im Januar einen gemeinsamen Aufräumtag. Die Teilnahme ist freiwillig. Handschuhe werden bereitgestellt, wer möchte, kann aber eigene mitbringen. Nach der Aktion gibt es eine kleine Mahlzeit.|Was müssen Teilnehmer mitbringen?|Keine eigenen Handschuhe.|Eine eigene Mahlzeit.|Eine schriftliche Erlaubnis.|Gloves are supplied; own gloves optional.
0|Im Bürgerbüro können Anträge ab sofort auch online eingereicht werden. Persönliche Termine bleiben möglich, müssen jedoch im Voraus gebucht werden. Wer bereits einen Termin vereinbart hat, muss nichts ändern.|Was gilt für bestehende Termine?|Sie bleiben gültig.|Sie werden automatisch abgesagt.|Man muss sie neu buchen.|Bereits vereinbarte Termine do not change.
0|Die Bibliothek verlängert die Leihfrist um eine Woche, sofern das Buch nicht vorgemerkt ist. Andernfalls gilt der ursprüngliche Rückgabetermin.|Was passiert, wenn jemand das Buch reserviert hat?|Der bisherige Rückgabetermin bleibt bestehen.|Die Frist wird automatisch verlängert.|Die Bibliothek kauft ein weiteres Buch.|Sofern means provided that; andernfalls means otherwise.
0|Die Sprachschule prüft zunächst, ob alle erforderlichen Dokumente vorliegen. Kursteilnehmer, deren Unterlagen fehlen, erhalten eine Nachricht. Ein Kursplatz kann erst nach vollständiger Prüfung bestätigt werden.|Wann wird ein Platz bestätigt?|Nach vollständiger Prüfung.|Sobald man eine E-Mail schreibt.|Nur wenn Unterlagen fehlen.|Erst nach indicates a necessary step.
0|Wegen Personalmangels kann sich die Bearbeitung Ihrer Bestellung um zwei Werktage verzögern. Bereits vereinbarte Abholtermine sind davon nicht betroffen.|Was trifft zu?|Abholtermine bleiben unverändert.|Alle Bestellungen werden storniert.|Jede Abholung findet zwei Tage später statt.|Nicht betroffen means unaffected.
`;
const READ=READ_RAW.trim().split('\n').map((l,i)=>{let [u,text,q,a,b,c,why]=l.split('|');return {id:'r'+i,u:+u,text,q,a,options:[a,b,c],why}});
const LISTEN_RAW=`
1|Guten Tag, hier ist das Fundbüro. Ihr Schlüssel wurde gestern bei uns abgegeben. Sie können ihn heute bis siebzehn Uhr abholen. Bringen Sie bitte einen Ausweis mit.|Was muss man zur Abholung mitbringen?|Einen Ausweis|Eine Rechnung|Einen Ersatzschlüssel|The caller asks for an identity document.
2|Liebe Gäste, die Vorstellung um achtzehn Uhr fällt leider aus. Die nächste Vorstellung beginnt um zwanzig Uhr. Ihre Karten gelten auch für diese Vorstellung.|Wann beginnt die nächste Vorstellung?|Um zwanzig Uhr|Um achtzehn Uhr|Morgen früh|Zwanzig Uhr is 8 pm.
3|Guten Morgen, hier ist die Arztpraxis Berger. Ihr Termin am Dienstag wurde auf Donnerstag verschoben. Die Uhrzeit bleibt gleich, nämlich halb elf.|Wann ist der Termin jetzt?|Donnerstag um zehn Uhr dreißig|Dienstag um elf Uhr dreißig|Donnerstag um elf Uhr dreißig|Halb elf = 10:30.
4|Hallo Frau Keller, ich rufe wegen Ihrer Bewerbung an. Wir möchten Sie am Mittwoch zu einem Gespräch einladen. Bitte bestätigen Sie den Termin morgen per E-Mail.|Was soll Frau Keller tun?|Den Termin per E-Mail bestätigen.|Am Montag anrufen.|Eine neue Bewerbung schreiben.|The request is confirmation by email.
5|Guten Tag, Ihre Bestellung ist bereits angekommen. Sie können das Paket ab morgen im Geschäft abholen. Vergessen Sie bitte die Bestellnummer nicht.|Was braucht man zur Abholung?|Die Bestellnummer|Die Adresse des Verkäufers|Eine neue Bestellung|The bestellnummer is needed.
6|Achtung, liebe Bewohner. Am Freitag werden die Fenster im Treppenhaus gereinigt. Bitte stellen Sie keine Fahrräder vor die Eingangstür. Die Arbeiten dauern bis Mittag.|Was sollen Bewohner vermeiden?|Fahrräder vor die Eingangstür stellen.|Die Treppe benutzen.|Am Nachmittag nach Hause kommen.|The notice asks not to block the entrance.
7|Hallo, ich kann morgen meine Frühschicht nicht übernehmen. Könnten wir tauschen? Ich würde dann deine Spätschicht übernehmen. Sag mir bitte bis heute Abend Bescheid.|Was möchte die Person?|Die Schicht tauschen.|Eine Woche Urlaub nehmen.|Die Arbeit kündigen.|Tauschen means swap.
8|Wichtig: Speichern Sie Ihre Dateien, bevor Sie das Update starten. Während der Installation dürfen Sie das Gerät nicht ausschalten. Nach dem Neustart können Sie wie gewohnt weiterarbeiten.|Was muss man vor dem Update machen?|Die Dateien speichern.|Das Gerät ausschalten.|Die App löschen.|Bevor = before.
9|Unser Angebot gilt nur heute. Beim Kauf von zwei Büchern erhalten Sie das günstigere Buch zum halben Preis. Einzelne Bücher sind nicht reduziert.|Wann gilt der Rabatt?|Beim Kauf von zwei Büchern.|Beim Kauf eines Buchs.|Nächste Woche.|Two books are required.
10|Hallo zusammen, wir treffen uns am Samstag vor dem Rathaus. Falls es stark regnet, gehen wir ins Gemeindehaus. Bitte bringt etwas zu trinken mit.|Wo trifft man sich normalerweise?|Vor dem Rathaus|Im Gemeindehaus|Am Bahnhof|The Gemeindehaus is the rain alternative.
`;
const LISTEN=LISTEN_RAW.trim().split('\n').map((l,i)=>{let [u,text,q,a,b,c,why]=l.split('|');return {id:'l'+i,u:+u,text,q,a,options:[a,b,c],why}});
const WRITING=[
{u:1,title:"Ein verpasster Termin",context:"Auf dem Weg zu einem wichtigen Termin ist ein Unfall passiert. Schreiben Sie an die Person, die auf Sie wartet.",points:["Warum Sie schreiben","Was passiert ist","Wann Sie ankommen können","Um Verständnis bitten"],model:"Sehr geehrte Frau Berger,\nleider kann ich nicht pünktlich zu unserem Termin kommen. Auf dem Weg zum Bahnhof gab es einen Unfall, deshalb fährt mein Bus nicht weiter. Ich nehme den nächsten Bus und hoffe, gegen elf Uhr bei Ihnen zu sein. Könnten wir den Termin etwas verschieben? Vielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\nRaju"},
{u:2,title:"Ein Kinoabend",context:"Sie möchten mit einem Freund ins Kino gehen. Schreiben Sie eine Nachricht.",points:["Welchen Film Sie sehen möchten","Warum er Sie interessiert","Wann und wo Sie sich treffen","Fragen Sie nach seiner Meinung"],model:"Hallo Alex,\nich würde gern am Samstag mit dir ins Kino gehen. Ich habe von einem neuen Film gehört, in dem es um eine Reise geht. Die Geschichte klingt spannend. Wir könnten uns um halb sieben vor dem Kino treffen. Was hältst du davon?\nViele Grüße\nRaju"},
{u:3,title:"Sie sind krank",context:"Sie sind krank und können morgen nicht zur Arbeit kommen. Schreiben Sie Ihrer Vorgesetzten.",points:["Grund der Nachricht","Welche Beschwerden Sie haben","Wie lange Sie voraussichtlich fehlen","Was mit einer dringenden Aufgabe passieren soll"],model:"Sehr geehrte Frau Weber,\nich bin leider krank und kann morgen nicht zur Arbeit kommen. Seit gestern habe ich Fieber und starke Halsschmerzen. Ich gehe zum Arzt und melde mich, sobald ich weiß, wann ich wieder arbeiten kann. Könnte ein Kollege bitte die Unterlagen für die Besprechung vorbereiten?\nVielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\nRaju"},
{u:4,title:"Anfrage zu einer Stelle",context:"Sie haben eine Stellenanzeige gesehen und möchten sich bewerben. Schreiben Sie an die Firma.",points:["Für welche Stelle Sie sich interessieren","Welche Fähigkeiten Sie mitbringen","Wann Sie anfangen könnten","Eine Frage zu den Arbeitszeiten"],model:"Sehr geehrte Damen und Herren,\nich interessiere mich für die ausgeschriebene Stelle als Bürohilfe. Ich habe bereits Berufserfahrung und arbeite gerne mit Zahlen. Außerdem kann ich gut mit Tabellenprogrammen umgehen. Ich könnte ab Februar anfangen. Können Sie mir bitte mitteilen, ob die Arbeitszeiten flexibel sind?\nMit freundlichen Grüßen\nRaju"},
{u:5,title:"Eine beschädigte Lieferung",context:"Ein online bestelltes Gerät funktioniert nach der Lieferung nicht. Schreiben Sie dem Kundenservice.",points:["Wann Sie bestellt haben","Was genau defekt ist","Was Sie bisher versucht haben","Was Sie erwarten"],model:"Sehr geehrte Damen und Herren,\nvor einer Woche habe ich bei Ihnen einen Wasserkocher bestellt. Leider lässt er sich nicht einschalten, obwohl ich die Anleitung gelesen habe. Ich habe bereits versucht, den Kundenservice telefonisch zu erreichen. Könnten Sie mir bitte ein neues Gerät schicken oder den Betrag erstatten? Ich freue mich auf Ihre Antwort.\nMit freundlichen Grüßen\nRaju"},
{u:6,title:"Lärm in der Wohnung",context:"Seit einiger Zeit gibt es in Ihrem Haus abends viel Lärm. Schreiben Sie Ihrem Vermieter.",points:["Grund für Ihr Schreiben","Wann der Lärm auftritt","Wie er Sie beeinträchtigt","Was Sie sich wünschen"],model:"Sehr geehrter Herr Müller,\nseit einer Woche gibt es fast jeden Abend nach zehn Uhr laute Musik im Haus. Deshalb kann ich nicht gut schlafen und bin morgens sehr müde. Ich habe bereits freundlich mit meinem Nachbarn gesprochen, aber die Situation hat sich leider nicht verbessert. Könnten Sie bitte an die Hausordnung erinnern?\nMit freundlichen Grüßen\nRaju"},
{u:7,title:"Schicht tauschen",context:"Sie haben einen wichtigen privaten Termin und möchten Ihre Schicht tauschen. Schreiben Sie einer Kollegin.",points:["Warum Sie schreiben","Wann Ihr Termin ist","Welche Alternative Sie anbieten","Um Rückmeldung bitten"],model:"Hallo Mia,\nich habe nächsten Dienstagmorgen einen Termin an der Universität und kann deshalb meine Frühschicht nicht übernehmen. Wäre es möglich, dass wir die Schichten tauschen? Ich könnte dafür am Mittwoch länger arbeiten. Gib mir bitte bis Freitag Bescheid, damit ich alles planen kann.\nViele Grüße\nRaju"},
{u:8,title:"Problem auf der Lernplattform",context:"Sie kommen nicht mehr in Ihr Online-Lernkonto. Schreiben Sie an den technischen Support.",points:["Welches Problem Sie haben","Seit wann es besteht","Was Sie schon versucht haben","Um konkrete Hilfe bitten"],model:"Sehr geehrte Damen und Herren,\nseit gestern kann ich mich leider nicht mehr auf der Lernplattform anmelden. Obwohl mein Passwort richtig ist, erscheint eine Fehlermeldung. Ich habe die App aktualisiert und den Computer neu gestartet. Könnten Sie bitte prüfen, woran das Problem liegt? Ich brauche die Plattform für meinen Deutschkurs.\nMit freundlichen Grüßen\nRaju"},
{u:9,title:"Falscher Preis",context:"Ein Geschäft hat für ein Produkt mit Rabatt geworben. Sie mussten aber den vollen Preis bezahlen. Schreiben Sie an das Geschäft.",points:["Wann und was Sie gekauft haben","Was in der Werbung stand","Welches Problem auftrat","Welche Lösung Sie erwarten"],model:"Sehr geehrte Damen und Herren,\nam Samstag habe ich in Ihrem Geschäft eine Jacke gekauft. Laut Werbung sollte sie zwanzig Prozent günstiger sein. Auf meiner Quittung habe ich jedoch festgestellt, dass ich den vollen Preis bezahlt habe. Ich bitte Sie, den Preis zu überprüfen und mir die Differenz zu erstatten.\nMit freundlichen Grüßen\nRaju"},
{u:10,title:"Ein Nachbarschaftsfest",context:"Sie planen ein Fest für die Nachbarschaft. Schreiben Sie eine Einladung.",points:["Anlass und Termin","Ort","Was geplant ist","Was Gäste mitbringen sollen"],model:"Liebe Nachbarn,\nwir möchten am nächsten Samstag ein kleines Fest im Hof organisieren, um uns besser kennenzulernen. Wir treffen uns um 16 Uhr und wollen gemeinsam essen und spielen. Getränke sind vorhanden. Wer möchte, kann einen Salat oder etwas Süßes mitbringen. Bitte sagt uns bis Donnerstag Bescheid.\nViele Grüße\nRaju"}
];
const SPEAK=[
{u:1,title:"Eine Geschichte erzählen",scene:"A friend had a surprising experience this week.",prompts:["Was ist passiert?","Wann und wo?","Was haben Sie danach gemacht?","Wie haben Sie sich gefühlt?"],phrases:["Als ich …, war ich …","Nachdem ich … hatte, …","Zum Glück …"]},
{u:2,title:"Kinoabend planen",scene:"You and a classmate want to organise an evening out.",prompts:["Welcher Film?","Wann?","Wo treffen?","Was kostet es?"],phrases:["Wie wäre es mit …?","Ich würde lieber …","Das passt mir gut."]},
{u:3,title:"Gemeinsam gesünder leben",scene:"You and your classmate want to start a healthy routine.",prompts:["Welche Bewegung?","Wann trainieren?","Wo?","Was essen?"],phrases:["Wir könnten …","Du solltest …","Obwohl es schwer ist, …"]},
{u:4,title:"Bewerbung vorbereiten",scene:"You want to help a friend get ready for a job interview.",prompts:["Wann üben?","Welche Fragen?","Welche Unterlagen?","Was anziehen?"],phrases:["Wir können zusammen …","Ich schlage vor, dass …","Denk daran, … zu …"]},
{u:5,title:"Gemeinsam einkaufen",scene:"You and a friend need to buy a birthday gift.",prompts:["Für wen?","Welches Geschenk?","Wie viel Geld?","Wo kaufen?"],phrases:["Was hältst du von …?","Das ist mir zu teuer.","Wir könnten den Preis vergleichen."]},
{u:6,title:"Hausregeln besprechen",scene:"Your shared flat wants rules for cleaning and quiet hours.",prompts:["Wer putzt?","Wann ist Ruhezeit?","Wie teilen wir Aufgaben?","Was tun bei Problemen?"],phrases:["Ich würde vorschlagen, …","Könntest du … übernehmen?","Wir einigen uns auf …"]},
{u:7,title:"Arbeitsaufgaben verteilen",scene:"A colleague is absent, so you need to divide the tasks.",prompts:["Was muss erledigt werden?","Wer macht was?","Bis wann?","Wie informiert ihr den Chef?"],phrases:["Ich kann … übernehmen.","Leider habe ich keine Zeit, …","Je früher, desto besser."]},
{u:8,title:"Digitale Hilfe organisieren",scene:"Your course wants to make a shared vocabulary tool.",prompts:["Welche Funktionen?","Wer erstellt Inhalte?","Wann testen?","Wie teilen?"],phrases:["Bevor wir anfangen, …","Ich würde …","Damit alle es nutzen können, …"]},
{u:9,title:"Ein Gerät auswählen",scene:"You and a friend want to buy a laptop together.",prompts:["Wofür braucht ihr es?","Welches Budget?","Welche Angebote?","Wann kaufen?"],phrases:["Sowohl … als auch …","Ich finde dieses Angebot besser, weil …","Wir sollten zuerst …"]},
{u:10,title:"Ein Fest planen",scene:"Your German class is organising a neighbourhood party.",prompts:["Wo und wann?","Wen einladen?","Was mitbringen?","Wer übernimmt welche Aufgabe?"],phrases:["Ich kümmere mich um …","Könntest du bitte …?","Dann haben wir alles geplant."]}
];
