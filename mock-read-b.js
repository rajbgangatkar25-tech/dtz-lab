/* Original DTZ-style practice, not official examination material. */
const MOCK_READ_B = (() => {
  function build(number,title,unit,dir,locs,ads,people,texts,notice,checks,letter,gaps){
    const items=[];
    function add(part,text,q,options,a,why){
      const n=21+items.length;
      items.push({id:'mr'+number+'-'+n,number:n,part,u:unit,tag:'Lesen Teil '+part,text,q,options,a,why});
    }
    locs.forEach(([q,o,a,w])=>add(1,dir,q,o,o[a],w));
    const letters=['a','b','c','d','e','f','g','h','x'];
    const adtext=ads.map((t,i)=>letters[i]+') '+t).join('\n\n');
    people.forEach(([q,a,w])=>add(2,adtext,q,letters,a,w));
    texts.forEach(([t,q,a,w,q2,o,a2,w2])=>{
      add(3,t,q,['Richtig','Falsch'],a?'Richtig':'Falsch',w);
      add(3,t,q2,o,o[a2],w2);
    });
    checks.forEach(([q,a,w])=>add(4,notice,q,['Richtig','Falsch'],a?'Richtig':'Falsch',w));
    gaps.forEach(([o,a,w],i)=>add(5,letter,'Was passt in Lücke '+(40+i)+'?',o,o[a],w));
    return {number,title,items};
  }
  return [
    build(5,'Alltag in der Stadt',5,
'Einkaufszentrum Am Markt – Übersicht\nEG: Information / Bäckerei / Apotheke / Reinigung\n1. OG: Schuhe / Sportartikel / Schreibwaren / Spielwaren\n2. OG: Reisebüro / Handyservice / Änderungsschneiderei / Café\nUG: Supermarkt / Fahrradservice / Pfandautomat\nAußen am Südeingang: Geldautomat / Paketstation',
[
 ['Sie möchten eine Hose kürzer machen lassen. Wohin gehen Sie?',['Reinigung im EG','Änderungsschneiderei im 2. OG','Schreibwaren im 1. OG'],1,'The Änderungsschneiderei alters clothing.'],
 ['Sie müssen ein Paket abholen. Wohin gehen Sie?',['Südeingang','Information im EG','Reisebüro im 2. OG'],0,'The Paketstation is outside at the south entrance.'],
 ['Sie wollen Ihrem Kind einen neuen Fußball kaufen. Wo suchen Sie am besten?',['Fahrradservice im UG','Handyservice im 2. OG','Sportartikel im 1. OG'],2,'The sports department is the relevant place for sports equipment.'],
 ['Sie brauchen Hefte für einen Sprachkurs. Wohin gehen Sie?',['Spielwaren im 1. OG','Schreibwaren im 1. OG','Information im EG'],1,'Schreibwaren means stationery.'],
 ['Sie möchten leere Getränkeflaschen zurückgeben. Wohin gehen Sie?',['Supermarkt im UG, zum Pfandautomaten','Bäckerei im EG','Café im 2. OG'],0,'The Pfandautomat accepts deposit bottles.']
],
[
 'Sprachtandem: Deutsch und andere Sprachen in kleinen Gruppen sprechen. Dienstags 18 Uhr, Stadtbibliothek. Teilnahme kostenlos, ohne Anmeldung.',
 'Musikschule Klangraum: Gitarre für Erwachsene und Jugendliche ab 14 Jahren. Einzelunterricht am Samstag; Instrument kann geliehen werden.',
 'Fahrradwerkstatt Mobil: Wir zeigen Ihnen, wie Sie kleinere Reparaturen selbst erledigen. Jeden zweiten Mittwoch; Ihr eigenes Rad bitte mitbringen.',
 'Kinderchor: Singen für Kinder von 6 bis 10 Jahren, montags 15 Uhr. Eine Schnupperstunde ist möglich.',
 'Fit im Wasser: Schwimmtraining für Erwachsene, die bereits sicher schwimmen können. Freitagabend, Hallenbad Mitte.',
 'Deutsch am Computer: Onlinekurs für Personen mit Vorkenntnissen ab A2. Unterricht werktags von 9 bis 11 Uhr, schriftliche Aufgaben und Grammatik.',
 'Radverleih Bahnhof: Fahrräder und Kinderanhänger stunden- oder tageweise. Reservierung online oder vor Ort.',
 'Lesepaten gesucht: Erwachsene lesen einmal pro Woche Grundschulkindern vor. Einführungsabend am Donnerstag.'
],
[
 ['Mira möchte nach der Arbeit kostenlos auf Deutsch sprechen und neue Menschen kennenlernen.','a','Free evening conversation in small groups.'],
 ['Tom hat einen kaputten Fahrradschlauch und möchte lernen, ihn selbst zu wechseln.','c','The workshop teaches customers to repair their own bicycle.'],
 ['Paul ist sieben Jahre alt und möchte mit anderen Kindern singen.','d','The children’s choir accepts ages 6–10.'],
 ['Fatima kann noch gar nicht schwimmen und sucht einen Anfängerkurs am Wochenende.','x','The swimming ad requires confident swimmers and is on Friday.'],
 ['Sven möchte in den Ferien mit seiner Tochter eine Radtour machen, besitzt aber kein Fahrrad.','g','The station rents bikes and child trailers.']
],
[
 ['Liebe Frau Kern,\nwir haben Ihre Anmeldung für die Wohnungsbesichtigung am kommenden Donnerstag erhalten. Leider kann unser Hausmeister erst ab 17.30 Uhr vor Ort sein. Deshalb beginnt die Besichtigung nicht wie angekündigt um 16 Uhr. Der Treffpunkt bleibt unverändert: Lindenweg 8, vor dem Eingang B. Bitte bringen Sie Ihren Ausweis mit. Gehaltsnachweise benötigen wir erst, falls Sie nach dem Termin weiterhin Interesse haben. Sollten Sie nicht zum neuen Termin kommen können, rufen Sie uns bis Mittwochmittag an.\nViele Grüße\nWohnbau West',
 'Frau Kern muss jetzt später zur Besichtigung kommen.',true,'The start has moved from 16:00 to 17:30.',
 'Was soll Frau Kern am Donnerstag mitbringen?',['Gehaltsnachweise','einen Ausweis','einen Nachweis über ihre bisherige Miete'],1,'The email explicitly requests an ID; salary documents come later.'],
 ['Die Stadtbibliothek wird ab April umgebaut. Während der Arbeiten kann man keine Bücher vor Ort ausleihen. Die Rückgabebox am Haupteingang bleibt jedoch zugänglich. Wer sich bereits Bücher ausgeliehen hat, muss die Leihfrist nicht verlängern: Der neue Rückgabetermin wird automatisch auf den 15. Juni gesetzt. Für Nutzerinnen und Nutzer mit gültigem Bibliotheksausweis steht die digitale Bibliothek weiterhin zur Verfügung. Am 16. Juni ist die Wiedereröffnung geplant.',
 'Während des Umbaus ist die Rückgabe von Büchern möglich.',true,'The return box remains accessible.',
 'Was geschieht mit der Frist für schon ausgeliehene Bücher?',['Sie muss online verlängert werden.','Sie endet am ersten Tag der Bauarbeiten.','Sie wird automatisch geändert.'],2,'The text says the new date is set automatically.'],
 ['Seit diesem Monat verändert die Firma König ihren Arbeitsweg-Zuschuss. Bisher bekamen Beschäftigte, die mit öffentlichen Verkehrsmitteln zur Arbeit fuhren, jeden Monat 25 Euro. Ab sofort können auch Beschäftigte, die regelmäßig mit dem Fahrrad kommen, den Zuschuss beantragen. Voraussetzung ist, dass sie an mindestens zehn Tagen im Monat mit dem Fahrrad oder öffentlichen Verkehrsmitteln zur Arbeit fahren. Anträge für den jeweiligen Monat müssen bis zum fünften Tag des Folgemonats beim Personalbüro eingehen.',
 'Der Zuschuss wird nur für Bus und Bahn bezahlt.',false,'Cyclists are now eligible too.',
 'Wann muss der Antrag für Mai spätestens abgegeben werden?',['Am 5. Juni','Am 10. Mai','Am 25. Mai'],0,'The deadline is the fifth day of the following month.']
],
'Information für Fahrgäste – Buslinie 12\nWegen Bauarbeiten wird die Linie 12 vom 2. bis einschließlich 13. September umgeleitet. Die Haltestellen Rathaus und Gartenstraße werden nicht bedient. Eine Ersatzhaltestelle befindet sich am Eingang des Stadtparks, etwa 300 Meter vom Rathaus entfernt. Die Busse fahren weiterhin nach dem regulären Fahrplan ab, können jedoch an der Endhaltestelle bis zu zehn Minuten verspätet eintreffen. Fahrscheine gelten auch in der Linie 14, die das Rathaus weiterhin anfährt. Wer wegen der Umleitung einen Anschlusszug erreichen muss, sollte eine frühere Verbindung wählen. Ab dem 14. September fährt die Linie wieder auf ihrer bisherigen Strecke.',
[
 ['Die Linie 12 hält während der Bauarbeiten nicht am Rathaus.',true,'The Rathaus stop is not served by line 12.'],
 ['Fahrgäste müssen für die Linie 14 einen zusätzlichen Fahrschein kaufen.',false,'Existing tickets remain valid on line 14.'],
 ['Am 13. September gilt noch die Umleitung.',true,'Bis einschließlich 13. September includes that date.']
],
'Sehr geehrte Frau Berger,\n\nich schreibe Ihnen, [40] ich nächste Woche einen wichtigen Termin beim Bürgerbüro habe. Leider liegt der Termin genau [41] der Unterrichtszeit. Ich habe bereits versucht, ihn [42] verschieben, aber es war kein anderer Termin frei. Könnten Sie mir bitte sagen, welche Aufgaben ich bis Freitag [43] soll? Wenn es möglich ist, würde ich die Unterlagen gern [44] E-Mail erhalten. Vielen Dank [45] Ihre Unterstützung.\n\nMit freundlichen Grüßen\nNadia K.',
[
 [['obwohl','weil','damit'],1,'Weil introduces the reason for writing.'],
 [['während','gegenüber','seit'],0,'Während der Unterrichtszeit means during class time.'],
 [['zu','zum','für'],0,'Versuchen is followed by zu + infinitive.'],
 [['gemacht','machte','machen'],2,'Modal soll requires an infinitive.'],
 [['aus','per','von'],1,'Per E-Mail is a standard expression.'],
 [['mit','bei','für'],2,'Vielen Dank für + accusative.']
]),
    build(6,'Arbeit, Familie und Gesundheit',7,
'Gesundheitszentrum Rosenplatz\nEG: Anmeldung / Allgemeinmedizin / Blutentnahme / Apotheke\n1. OG: Kinderarzt / Hebammenpraxis / Stillberatung\n2. OG: Augenarzt / Hörakustik / HNO-Praxis\n3. OG: Physiotherapie / Orthopädie / Sanitätshaus\nNebenhaus: Zahnarzt / Psychologische Beratungsstelle',
[
 ['Ihre Brille reicht zum Lesen nicht mehr aus. Wohin gehen Sie?',['Augenarzt im 2. OG','Orthopädie im 3. OG','Anmeldung im EG'],0,'The ophthalmologist examines vision.'],
 ['Sie sollen nach einer Verletzung Übungen für Ihr Knie machen. Wohin gehen Sie?',['Allgemeinmedizin im EG','Hebammenpraxis im 1. OG','Physiotherapie im 3. OG'],2,'Physiotherapy provides rehabilitation exercises.'],
 ['Sie brauchen eine neue Batterie für Ihr Hörgerät. Wohin gehen Sie?',['Apotheke im EG','Hörakustik im 2. OG','Sanitätshaus im 3. OG'],1,'The hearing specialist services hearing aids.'],
 ['Sie möchten mit Ihrem Baby über Probleme beim Stillen sprechen. Wohin gehen Sie?',['Stillberatung im 1. OG','Kinderarzt im 1. OG','Psychologische Beratungsstelle im Nebenhaus'],0,'Stillberatung provides breastfeeding advice.'],
 ['Ein Stück Ihres Zahns ist abgebrochen. Wohin gehen Sie?',['HNO-Praxis im 2. OG','Blutentnahme im EG','Zahnarzt im Nebenhaus'],2,'The dentist treats a damaged tooth.']
],
[
 'Kita Regenbogen: Ab August zwei Plätze für Kinder von drei bis sechs Jahren frei. Betreuungszeit 7.30 bis 14 Uhr. Kennenlerntermin vereinbaren.',
 'Familienzentrum Ost: Beratung bei Fragen zu Elterngeld und Kinderbetreuung. Donnerstags 14–17 Uhr, bitte Unterlagen mitbringen. Kostenlos.',
 'Lernhilfe Plus: Mathematik für Schülerinnen und Schüler der Klassen 5 bis 10. Kleingruppen am Nachmittag, monatlicher Beitrag.',
 'Nachbarschaftshilfe: Begleitung älterer Menschen zum Einkauf oder Arzt. Ehrenamtlich, Termine nach Vereinbarung, kein Pflegedienst.',
 'Pflegedienst Aktiv: Hilfe bei Körperpflege und Medikamenteneinnahme zu Hause. Auch am Wochenende; Kostenübernahme bitte klären.',
 'Jobwerkstatt: Wir helfen bei Lebenslauf und Anschreiben und üben Vorstellungsgespräche. Mittwochs, 18 Uhr, Anmeldung nötig.',
 'Küche International: Kochkurs am Vormittag, Kinder ab acht Jahren dürfen mit einer erwachsenen Begleitperson mitmachen.',
 'Jobbörse Nord: Stellen in Lager und Verkauf, überwiegend Vollzeit. Beratung ausschließlich für Personen, die bereits eine Berufsausbildung abgeschlossen haben.'
],
[
 ['Elena braucht für ihren vierjährigen Sohn einen Betreuungsplatz, weil sie vormittags arbeitet.','a','The Kita has available places for ages 3–6 and covers mornings.'],
 ['Daniel sucht Arbeit und möchte nach Feierabend ein Bewerbungsgespräch trainieren.','f','The evening workshop practises interviews.'],
 ['Eine 79-jährige Frau kann sich nicht mehr selbst waschen und braucht auch sonntags Hilfe.','e','The nursing service provides personal care on weekends.'],
 ['Ein Schüler der siebten Klasse hat Schwierigkeiten in Mathematik. Seine Mutter sucht regelmäßige Unterstützung.','c','The learning support covers maths for grade 7.'],
 ['Ahmed sucht einen kostenlosen Kochkurs nur für seinen sechsjährigen Sohn, ohne Begleitung.','x','The cooking course requires children to be at least eight and accompanied.']
],
[
 ['Liebe Mitarbeitende,\nwegen einer Umstellung der Computer können wir am Freitag nur bis 13 Uhr Kundentermine anbieten. Wer später einen Beratungstermin vereinbart hat, wird von uns angerufen und erhält einen Ersatztermin. Für das Team endet die Arbeitszeit jedoch nicht früher: Ab 14 Uhr findet eine Schulung im Raum 4 statt. Kolleginnen und Kollegen, die normalerweise am Freitag frei haben, müssen an der Schulung nicht teilnehmen.\nDie Abteilungsleitung',
 'Am Freitag schließen die Beratungsräume früher als gewöhnlich.',true,'Appointments are only offered until 13:00 due to the computer change.',
 'Wer muss nicht zur Schulung kommen?',['Alle, die am Freitag arbeiten','Beschäftigte, die gewöhnlich freitags frei haben','Kunden mit einem Termin um 14 Uhr'],1,'Colleagues normally off on Friday are exempt.'],
 ['Seit dem Schuljahresbeginn gibt es in der Grundschule am Bach ein neues Mittagessen-System. Eltern können die Mahlzeiten im Internet bestellen und bezahlen. Eine Bestellung ist jeweils bis Montag 12 Uhr für die folgende Woche möglich. Wird ein Kind krank, können Eltern das Essen noch am selben Tag bis 8 Uhr abbestellen. Danach wird der Preis trotzdem berechnet. Familien ohne Internetzugang können das Formular im Schulsekretariat ausfüllen.',
 'Für Familien ohne Internet gibt es keine Bestellmöglichkeit.',false,'They can use a form at the school office.',
 'Was müssen Eltern tun, wenn ihr Kind krank wird und sie das Essen nicht bezahlen möchten?',['Bis 8 Uhr am selben Tag abbestellen','Bis Montag der nächsten Woche anrufen','Das Sekretariat nachmittags informieren'],0,'Cancellation must happen by 8 a.m. on the day.'],
 ['Die Praxis Dr. Weber teilt mit: Ab dem 1. November gibt es jeden Dienstag und Donnerstag eine offene Sprechstunde von 8 bis 9 Uhr. In dieser Stunde behandeln wir Patientinnen und Patienten mit akuten Beschwerden ohne vorherige Terminvereinbarung. Für Vorsorgeuntersuchungen und Impfungen bitten wir weiterhin um einen Termin. Wiederholungsrezepte können telefonisch bestellt werden und liegen ab dem folgenden Werktag zur Abholung bereit.',
 'Man kann dienstags um 8 Uhr mit akuten Beschwerden ohne Termin kommen.',true,'The walk-in hour is Tuesday and Thursday from 8 to 9.',
 'Wann kann man ein telefonisch bestelltes Wiederholungsrezept abholen?',['Sofort nach dem Telefonat','Nur dienstags und donnerstags','Ab dem nächsten Werktag'],2,'The text specifies the following working day.']
],
'Willkommen im Betrieb – Regelung zu Arbeitskleidung\nAlle neuen Beschäftigten in der Produktion erhalten kostenlos zwei Arbeitsjacken und drei Hosen. Weitere Kleidung kann gegen eine Gebühr beim Materiallager bestellt werden. Privatkleidung darf aus Sicherheitsgründen nicht in den Produktionsräumen getragen werden. Die Arbeitskleidung wird durch eine beauftragte Firma gereinigt. Verschmutzte Kleidung ist spätestens am Donnerstag in den gekennzeichneten Behälter neben der Umkleide zu legen. Der Rücktransport erfolgt in der Regel am Dienstag. Beim Ende des Arbeitsverhältnisses muss die gesamte überlassene Kleidung abgegeben werden; bei normalen Gebrauchsspuren entstehen keine Kosten.',
[
 ['Neue Beschäftigte bezahlen die ersten beiden Arbeitsjacken selbst.',false,'The initial clothes are provided kostenlos.'],
 ['Man muss schmutzige Arbeitskleidung nicht selbst zu Hause waschen.',true,'A contracted company cleans it.'],
 ['Normale Gebrauchsspuren führen bei der Rückgabe zu Kosten.',false,'Normal wear incurs no cost.']
],
'Sehr geehrter Herr Wolf,\n\nvor zwei Wochen habe ich [40] Ihrer Anzeige erfahren, dass Sie noch Mitarbeiter suchen. Da ich bereits mehrere Jahre [41] Verkäufer gearbeitet habe, interessiere ich mich sehr für diese Stelle. In meinem letzten Betrieb war ich [42] die Warenbestellung verantwortlich. Ich könnte ab Februar bei Ihnen [43]. Anbei sende ich Ihnen meinen Lebenslauf. Über eine Einladung zu einem persönlichen Gespräch [44] ich mich sehr freuen. Für Rückfragen bin ich telefonisch [45].\n\nMit freundlichen Grüßen\nHassan A.',
[
 [['an','aus','mit'],1,'Aus Ihrer Anzeige erfahren means to learn from the advert.'],
 [['als','wie','bei'],0,'Als Verkäufer expresses the job role.'],
 [['über','für','nach'],1,'Verantwortlich für is a fixed combination.'],
 [['angefangen','anfing','anfangen'],2,'Könnte takes an infinitive.'],
 [['werde','würde','wurde'],1,'Würde is the polite conditional.'],
 [['erreichbar','erreichen','erreicht'],0,'Erreichbar means contactable.']
]),
    build(7,'Wohnen und unterwegs',4,
'Bürgerhaus West – Wegweiser\nEG: Empfang / Bürgerbüro (Ausweise und Meldebescheinigungen) / Fundbüro\n1. OG: Wohngeldstelle / Sozialberatung / Rentenberatung\n2. OG: Standesamt / Familienbüro / Jugendamt\n3. OG: Volkshochschule (Anmeldung) / Musikschule / Veranstaltungsraum\nHofgebäude: Abfallberatung / Bauamt / Fahrradparkhaus',
[
 ['Sie sind umgezogen und benötigen eine Meldebescheinigung. Wohin gehen Sie?',['Wohngeldstelle im 1. OG','Bürgerbüro im EG','Bauamt im Hofgebäude'],1,'The Bürgerbüro handles registration certificates.'],
 ['Sie haben eine Tasche auf dem Marktplatz gefunden. Wohin bringen Sie sie?',['Fundbüro im EG','Sozialberatung im 1. OG','Empfang im EG'],0,'The lost-property office receives found items.'],
 ['Sie möchten einen Abendkurs in Deutsch buchen. Wohin gehen Sie?',['Familienbüro im 2. OG','Bürgerbüro im EG','Volkshochschule im 3. OG'],2,'The adult education centre handles language-course enrolment.'],
 ['Sie wollen heiraten und benötigen einen Termin für die Anmeldung der Eheschließung. Wohin gehen Sie?',['Rentenberatung im 1. OG','Standesamt im 2. OG','Jugendamt im 2. OG'],1,'The Standesamt registers marriages.'],
 ['Sie wissen nicht, wohin eine alte Matratze gebracht werden muss. Wohin gehen Sie?',['Abfallberatung im Hofgebäude','Bauamt im Hofgebäude','Wohngeldstelle im 1. OG'],0,'Waste advice explains disposal of bulky items.']
],
[
 'Zwei Zimmer, 52 m², Balkon, Erdgeschoss, nahe Bahnhof. Frei ab März. Keine Haustiere erlaubt. 780 Euro warm.',
 'WG-Zimmer in einer ruhigen Dreier-WG für Berufstätige. Möbliert, gemeinsame Küche, frei für maximal sechs Monate. 420 Euro monatlich.',
 'Transport Timo: Kleintransporter mit Fahrer für Möbel und Geräte, montags bis samstags. Aufbau von Möbeln nicht im Preis enthalten.',
 'Mieterverein: Hilfe bei Fragen zu Nebenkosten, Kündigung oder Mietverträgen. Persönliche Beratung nur für Mitglieder; Neuanmeldung vor Ort möglich.',
 'Nachmieter gesucht: Helle Dreizimmerwohnung im dritten Stock ohne Aufzug. Hunde erlaubt. Einzug ab sofort, 970 Euro warm.',
 'Möbelbörse: Gebrauchte Tische, Schränke und Betten zu kleinen Preisen. Selbstabholung dienstags und donnerstags, Lieferung nicht möglich.',
 'Reparaturservice Fix: Wir montieren Schränke, Lampen und Regale in Ihrer Wohnung. Termine auch abends. Keine Transporte.',
 'Ferienwohnung Am See: Wochenweise zu vermieten, bis vier Personen, keine Waschmaschine. Endreinigung inklusive.'
],
[
 ['Lea arbeitet vier Monate in der Stadt und sucht ein bereits eingerichtetes Einzelzimmer.','b','The WG offers furnished temporary rooms for up to six months.'],
 ['Familie Yilmaz hat einen Hund und sucht sofort eine Wohnung mit drei Zimmern.','e','This three-room apartment allows dogs and is available immediately.'],
 ['Die Nebenkostenabrechnung von Frau Schuster ist ungewöhnlich hoch. Sie möchte sie fachlich prüfen lassen und würde dafür Mitglied werden.','d','The tenants’ association advises on utility cost statements.'],
 ['Ben hat einen Schrank gekauft und benötigt jemanden, der ihn am Abend in seiner Wohnung aufbaut.','g','Fix assembles cupboards and offers evening appointments.'],
 ['Frau Kunz braucht eine rollstuhlgerechte Dreizimmerwohnung mit Aufzug für unter 800 Euro warm.','x','No advertised apartment satisfies all these conditions.']
],
[
 ['Liebe Hausgemeinschaft,\nim Keller unseres Hauses gab es in den letzten Wochen wiederholt Probleme mit Wasser. Eine Fachfirma wird deshalb am 6. und 7. Mai die Rohre kontrollieren. Bitte räumen Sie Ihre persönlichen Gegenstände bis zum 5. Mai von den Flächen direkt unter den Wasserleitungen weg. Ihre Kellerabteile müssen nicht vollständig leer sein. Da die Mitarbeiter Zugang zu den Abteilen brauchen, bitten wir Sie, entweder selbst zu Hause zu sein oder einen Schlüssel bei einer Vertrauensperson im Haus zu hinterlegen.\nIhre Hausverwaltung',
 'Alle Kellerabteile müssen vollständig ausgeräumt werden.',false,'The notice explicitly says a full clearance is not necessary.',
 'Was sollen Bewohner tun, wenn sie nicht zu Hause sind?',['Den Schlüssel bei einer Vertrauensperson im Haus lassen','Die Arbeiten selbst durchführen','Die Gegenstände in den Hausflur stellen'],0,'They can leave a key with someone they trust in the building.'],
 ['Die Bahn informiert: Am Wochenende finden zwischen Neustadt und Südbahnhof Arbeiten an den Gleisen statt. Für die Züge der Linie S3 fahren auf diesem Abschnitt Busse. Fahrgäste, die Fahrräder mitnehmen möchten, müssen leider eine andere Verbindung nutzen. Kinderwagen und Rollstühle können in den Ersatzbussen transportiert werden. Wegen der längeren Fahrtzeit werden Anschlüsse am Südbahnhof nicht in jedem Fall erreicht. Die genauen Abfahrtszeiten der Busse finden Sie in der Fahrplan-App.',
 'Die Ersatzbusse können Fahrräder mitnehmen.',false,'Cyclists must use another connection.',
 'Wo finden Fahrgäste die aktuellen Abfahrtszeiten?',['Nur am Schalter','In der Fahrplan-App','Beim Fahrer der S3'],1,'The notice directs travellers to the timetable app.'],
 ['Reparatur statt Neukauf – so heißt unsere Aktion am Samstag. Freiwillige Fachleute unterstützen Sie dabei, kleine elektrische Geräte wieder in Ordnung zu bringen. Sie müssen die Geräte selbst mitbringen und können bei der Reparatur helfen. Die Teilnahme ist kostenlos; für benötigte neue Teile müssen Sie jedoch selbst bezahlen. Große Haushaltsgeräte, zum Beispiel Waschmaschinen und Kühlschränke, können wir leider nicht annehmen. Anmeldungen sind bis Freitagabend möglich.',
 'Wer ein Ersatzteil benötigt, bezahlt dieses selbst.',true,'The participant pays for new parts.',
 'Welches Gerät kann man zur Aktion mitbringen?',['Eine Waschmaschine','Einen Kühlschrank','Einen kleinen Toaster'],2,'Small electrical appliances are accepted; large ones are not.']
],
'Information zum Bewohnerparkausweis\nWer im Parkgebiet C mit Hauptwohnsitz gemeldet ist und ein Fahrzeug dauerhaft nutzt, kann einen Bewohnerparkausweis beantragen. Der Ausweis gilt zwölf Monate ab dem ausgewählten Gültigkeitsbeginn. Er berechtigt zum Parken im ausgewiesenen Gebiet, garantiert jedoch keinen freien Parkplatz. Bei einem Fahrzeugwechsel muss der neue Fahrzeugschein eingereicht werden, damit der Ausweis geändert werden kann. Anträge können online oder im Bürgerbüro gestellt werden. Für persönliche Vorsprachen ist ein Termin erforderlich. Wer den Ausweis verloren hat, muss den Verlust melden und kann gegen eine Gebühr einen Ersatzausweis erhalten.',
[
 ['Mit einem Bewohnerparkausweis ist ein freier Parkplatz garantiert.',false,'The notice explicitly states no guaranteed space.'],
 ['Bei einem Fahrzeugwechsel muss man einen neuen Fahrzeugschein vorlegen.',true,'The new registration document must be submitted.'],
 ['Einen Antrag kann man ausschließlich im Bürgerbüro stellen.',false,'Applications can also be submitted online.']
],
'Sehr geehrte Damen und Herren,\n\nich interessiere mich [40] die Wohnung in der Gartenstraße, die Sie gestern angeboten haben. Ich wohne zurzeit [41] meinem Bruder und suche eine eigene Wohnung in der Nähe meiner Arbeitsstelle. Die Größe der Wohnung passt gut [42] meinen Bedürfnissen. Bevor ich einen Vertrag unterschreibe, möchte ich die Wohnung gern [43]. Wäre es möglich, einen Termin am Freitag [44] vereinbaren? Ich bin ab 16 Uhr verfügbar und freue mich [45] Ihre Rückmeldung.\n\nMit freundlichen Grüßen\nDilan M.',
[
 [['auf','für','über'],1,'Sich interessieren für + accusative.'],
 [['bei','zu','an'],0,'Living with someone uses bei + dative.'],
 [['nach','für','zu'],2,'Passen zu + dative expresses suitability.'],
 [['besichtigen','besichtigt','Besichtigung'],0,'Möchte requires the infinitive.'],
 [['zur','zu','zum'],1,'Einen Termin zu vereinbaren is the infinitive clause.'],
 [['mit','für','auf'],2,'Sich freuen auf refers to a future reply.']
]),
    build(8,'Einkauf, Lernen und Freizeit',9,
'Messe für Weiterbildung und Beruf – Hallenplan\nHalle A: Sprachkurse / Schulabschlüsse nachholen / Anerkennung ausländischer Zeugnisse\nHalle B: IT-Weiterbildung / Büro und Verwaltung / Buchhaltung\nHalle C: Ausbildung im Handwerk / technische Berufe / Werkstatt zum Ausprobieren\nHalle D: Pflege und soziale Berufe / Gastronomie / Handel\nFoyer: Kinderbetreuung / Bewerbungsfoto / Informationsstand',
[
 ['Sie haben im Ausland studiert und möchten wissen, ob Ihr Abschluss in Deutschland gilt. Wohin gehen Sie?',['Halle B','Halle C','Halle A'],2,'Recognition of foreign certificates is listed in Hall A.'],
 ['Sie möchten die Arbeit eines Elektrikers praktisch kennenlernen. Wohin gehen Sie?',['Halle C','Halle D','Halle A'],0,'Hall C covers technical trades and a hands-on workshop.'],
 ['Sie möchten erfahren, wie man in Deutschland Altenpflegerin wird. Wohin gehen Sie?',['Halle B','Halle D','Halle C'],1,'Hall D covers care and social professions.'],
 ['Sie brauchen ein aktuelles Foto für Ihre Bewerbung. Wohin gehen Sie?',['Halle B','Foyer','Halle A'],1,'Application photos are offered in the foyer.'],
 ['Sie möchten lernen, wie man Rechnungen eines Unternehmens bearbeitet. Wohin gehen Sie?',['Halle D','Halle C','Halle B'],2,'Accounting (Buchhaltung) is in Hall B.']
],
[
 'Fotoclub Lichtblick: Gemeinsame Spaziergänge mit Kamera, Bildbesprechung am Ende. Samstags ab 10 Uhr, Anfänger willkommen.',
 'Stadtmuseum: Sonntags Führungen für Familien mit Kindern ab fünf Jahren. Anmeldung erforderlich. Eintritt für Kinder frei.',
 'Kulturkarte: Ermäßigungen auf Konzerte, Kino und Theater für Menschen mit geringem Einkommen. Antrag im Kulturamt mit entsprechendem Nachweis.',
 'Volkshochschule: Computerkurs für Personen ohne Vorkenntnisse, dienstags vormittags. Eigener Laptop nicht erforderlich.',
 'Kino am Park: Jeden Mittwoch Originalfilme auf Englisch, deutsche Untertitel. Vorstellung jeweils um 20 Uhr.',
 'Wandergruppe: Tageswanderungen im Umland, 12–16 km, festes Schuhwerk nötig. Abfahrt sonntags um 8 Uhr.',
 'Spieleabend: Gesellschaftsspiele für Erwachsene im Nachbarschaftshaus. Freitag 19 Uhr, Spiele vorhanden, ohne Anmeldung.',
 'Kunstwerkstatt: Malen und Zeichnen für Jugendliche von zwölf bis sechzehn Jahren. Ferienkurs von Montag bis Freitag.'
],
[
 ['Ida möchte sich am Samstag mit anderen beim Fotografieren ausprobieren, hat aber noch nie einen Kurs besucht.','a','Beginners are welcome at the Saturday photography walks.'],
 ['Jonas verdient wenig und möchte für Theaterbesuche weniger bezahlen.','c','The culture card provides discounts for low-income residents.'],
 ['Eine Familie sucht am Sonntag ein kulturelles Angebot für ihre sechsjährige Tochter.','b','Sunday museum tours are for families with children aged five and over.'],
 ['Carlos möchte mit Freunden Karten spielen und sich nicht vorher anmelden müssen.','g','Friday board-game evenings require no registration.'],
 ['Mei sucht einen Film auf Französisch mit englischen Untertiteln am Mittwochabend.','x','The only cinema ad offers English films with German subtitles.']
],
[
 ['Sehr geehrter Herr Nouri,\nSie haben am 9. August über unseren Onlineshop eine Lampe bestellt. Leider mussten wir feststellen, dass die gewünschte Farbe zurzeit nicht verfügbar ist. Wir können Ihnen entweder die gleiche Lampe in Weiß sofort liefern oder den bereits bezahlten Betrag zurücküberweisen. Die blaue Ausführung kommt voraussichtlich erst in drei Wochen wieder in unser Lager. Bitte teilen Sie uns mit, welche Möglichkeit Sie bevorzugen. Ohne Rückmeldung behalten wir Ihre Bestellung bis Ende des Monats.\nIhr Kundenservice',
 'Die blaue Lampe ist im Moment nicht lieferbar.',true,'The blue version is expected back in three weeks.',
 'Was bietet der Kundenservice Herrn Nouri sofort an?',['Eine größere Lampe in Blau','Eine Lampe des gleichen Modells in Weiß','Einen Gutschein für den nächsten Einkauf'],1,'The same lamp in white is offered for immediate delivery.'],
 ['In unserem Haus wird ab kommender Woche eine neue Regel für Besucher eingeführt. Bislang konnten Besucher ihre Autos kostenlos im Innenhof abstellen. Da dort nun Ladestationen für Elektroautos errichtet werden, stehen weniger Plätze zur Verfügung. Besucher dürfen nur noch mit einer Tageskarte im Innenhof parken. Die Tageskarte erhalten Bewohner über die Hausverwaltung. Anwohner selbst nutzen weiterhin ihre fest zugeteilten Stellplätze. Wer keinen eigenen Platz hat, kann sich auf eine Warteliste setzen lassen.',
 'Besucher können weiterhin ohne Tageskarte im Innenhof parken.',false,'Visitors now need a day permit.',
 'Was können Bewohner ohne eigenen Stellplatz tun?',['Eine Ladestation reservieren','Im Innenhof kostenlos überall parken','Sich auf eine Warteliste setzen lassen'],2,'Residents lacking a space may join the waiting list.'],
 ['Der Verein Kochfreunde bietet ab Januar einen Kochkurs für Berufstätige an. An fünf Abenden lernen die Teilnehmer, einfache Gerichte für mehrere Tage vorzubereiten. Die Teilnahme kostet 60 Euro, darin sind alle Lebensmittel enthalten. Wer Lebensmittel nicht verträgt, muss dies vor Kursbeginn mitteilen. Die Teilnehmer sollen lediglich Behälter mitbringen, um ihre zubereiteten Gerichte nach Hause transportieren zu können. Messer, Töpfe und weitere Küchengeräte stellt der Verein zur Verfügung.',
 'Die Teilnehmer müssen eigene Küchengeräte mitbringen.',false,'The club provides knives, pots and kitchen equipment.',
 'Was sollen Teilnehmer vor dem Kurs mitteilen?',['Ob sie bestimmte Lebensmittel nicht vertragen','Welche Töpfe sie besitzen','Welche Gerichte sie zu Hause gegessen haben'],0,'Food intolerances should be communicated in advance.']
],
'Teilnahmebedingungen für einen Volkshochschulkurs\nDie Anmeldung ist verbindlich, sobald Sie unsere Bestätigung per E-Mail erhalten haben. Kursgebühren werden frühestens sieben Tage vor Kursbeginn eingezogen. Eine kostenlose Abmeldung ist bis zehn Tage vor dem ersten Kurstermin schriftlich möglich; später ist die volle Kursgebühr zu zahlen. Wenn die Volkshochschule einen Kurs wegen zu geringer Teilnehmerzahl absagt, entstehen den angemeldeten Personen keine Kosten. Bei einer Erkrankung nach Kursbeginn kann die Teilnahmegebühr nicht zurückgezahlt werden. Unterrichtsmaterial ist nur dann in der Gebühr enthalten, wenn dies in der Kursbeschreibung ausdrücklich steht.',
[
 ['Eine kostenlose Abmeldung ist noch einen Tag vor dem Kurs möglich.',false,'The deadline is ten days before the first lesson.'],
 ['Wenn die Volkshochschule den Kurs absagt, müssen die Teilnehmer nichts zahlen.',true,'Cancellation due to insufficient enrolment incurs no costs.'],
 ['Unterrichtsmaterial ist immer in der Kursgebühr enthalten.',false,'Materials are included only if the course description says so.']
],
'Liebe Frau Sommer,\n\nwir haben uns letzte Woche [40] den Ausflug am Samstag unterhalten. Ich habe bereits die Fahrkarten gekauft, [41] sie waren im Internet günstiger. Leider ist der Zug, [42] wir ursprünglich nehmen wollten, an diesem Tag nicht verfügbar. Deshalb treffen wir uns eine halbe Stunde [43] am Bahnhof. Bitte denken Sie daran, etwas zu essen [44]. Ich hoffe, [45] das Wetter schön bleibt.\n\nBis Samstag und viele Grüße\nMaria',
[
 [['über','für','von'],0,'Sich unterhalten über means talk about.'],
 [['obwohl','denn','weil'],1,'Denn is followed by normal main-clause word order (sie waren).'],
 [['dem','der','den'],2,'The relative pronoun is accusative masculine: wir wollten den Zug nehmen.'],
 [['frühen','früher','frühest'],1,'Früher means earlier.'],
 [['mitzubringen','zu mitbringen','mitbringen zu'],0,'With separable verbs, zu sits between prefix and stem.'],
 [['das','dass','denn'],1,'Dass introduces the content of a hope.']
])
  ];
})();
