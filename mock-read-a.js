/* Original practice material; inspired by the published DTZ task structure, not official questions. */
const MOCK_READ_A=(()=>{
 const sets=[];
 function build(number,title,unit,directory,directions,ads,matches,passages,notice,statements,letter,cloze){
  const items=[];
  function add(part,text,q,options,correct,why){
   const n=21+items.length;
   items.push({id:'mr'+number+'-'+n,number:n,part,u:unit,tag:'Lesen Teil '+part,text,q,options,a:options[correct],why});
  }
  directions.forEach(([q,o,c,w])=>add(1,directory,q,o,c,w));
  const options=['a','b','c','d','e','f','g','h','x'];
  const advertText=ads.map((a,i)=>options[i]+') '+a).join('\n\n');
  matches.forEach(([q,c,w])=>add(2,advertText+'\n\nx) Keine passende Anzeige',q,options,c,w));
  passages.forEach(([t,s,truth,why,q,o,c,w])=>{
   add(3,t,s,['Richtig','Falsch'],truth,why);
   add(3,t,q,o,c,w);
  });
  statements.forEach(([q,c,w])=>add(4,notice,q,['Richtig','Falsch'],c,w));
  cloze.forEach(([o,c,w],i)=>add(5,letter,'Welches Wort passt in Lücke '+(40+i)+'?',o,c,w));
  sets.push({number,title,items});
 }
 build(1,'Ankommen im Alltag',1,
 `STADTHAUS – Wegweiser
Erdgeschoss: Infotheke · Fundbüro · Bürgerbüro (Pass, Ausweis, Wohnsitz)
1. OG: Standesamt (Geburt, Heirat) · Einbürgerung · Familienberatung
2. OG: Wohngeldstelle · Sozialberatung · Rentenberatung
3. OG: Stadtplanung · Gewerbeanmeldung · Finanzverwaltung
Untergeschoss: Stadtarchiv · öffentliches WC · Kopierautomat`,
 [
 ['Sie haben Ihren Schlüssel im Stadtbus verloren. Wohin gehen Sie?',['Erdgeschoss','1. OG','Untergeschoss'],0,'The Fundbüro handles lost property.'],
 ['Sie möchten eine Geburtsurkunde für Ihr Kind beantragen.',['2. OG','1. OG','Erdgeschoss'],1,'Geburt is listed under Standesamt.'],
 ['Sie eröffnen einen kleinen Friseursalon und müssen das Geschäft anmelden.',['1. OG','2. OG','3. OG'],2,'Gewerbeanmeldung is registration of a business.'],
 ['Sie verdienen wenig und möchten einen Zuschuss zur Miete beantragen.',['3. OG','2. OG','Erdgeschoss'],1,'Wohngeldstelle handles housing benefit.'],
 ['Sie benötigen eine Kopie Ihres Mietvertrags.',['Untergeschoss','Erdgeschoss','1. OG'],0,'The Kopierautomat is in the basement.']
 ],
 [
 'Sprachcafé im Quartier: donnerstags 18 Uhr, kostenlos, ohne Anmeldung. Gespräche für Erwachsene ab A2. Kein Unterricht.',
 'Fahrradwerkstatt: samstags 10–14 Uhr. Unter Anleitung reparieren Sie selbst. Ersatzteile kosten extra.',
 'Kita Sonnenhof: freie Plätze für Kinder ab drei Jahren, Montag bis Freitag 7–15 Uhr. Anmeldungen im Büro.',
 'Büroservice: Hilfe beim Ausfüllen deutscher Formulare, auch auf Englisch. Termine nach Vereinbarung, 15 Euro pro Stunde.',
 'Deutsch am Abend: B2-Intensivkurs, Montag und Mittwoch 18:30 Uhr; Einstufungstest erforderlich.',
 'Stadtbibliothek: kostenloser Vorlesenachmittag für Kinder ab sechs Jahren am Dienstag um 16 Uhr.',
 'Haushaltshilfe gesucht: werktags 9–12 Uhr, zwei Stunden pro Einsatz, Erfahrung erwünscht.',
 'Familienzentrum: offene Spielgruppe für Kinder unter drei Jahren mit einer Begleitperson, Freitag 9 Uhr.'
 ],
 [
 ['Mina braucht Unterstützung bei einem deutschen Antragsformular. Sie spricht Englisch.',3,'Büroservice explicitly offers form help in English.'],
 ['Hassan möchte nach der Arbeit kostenlos mit anderen Deutsch sprechen. Sein Niveau ist A2.',0,'Sprachcafé is free, at 18 Uhr, and accepts A2 learners.'],
 ['Nina sucht eine regelmäßige Betreuung für ihren vierjährigen Sohn, während sie arbeitet.',2,'Kita offers weekday care for children aged three and older.'],
 ['Robert möchte sein Fahrrad nicht in einer Werkstatt abgeben, sondern selbst reparieren.',1,'Unter Anleitung reparieren Sie selbst is the required arrangement.'],
 ['Lina sucht einen kostenlosen B1-Kurs mit schriftlichen Übungen am Sonntag.',8,'No advertisement offers a Sunday B1 course with written exercises.']
 ],
 [
 [`Liebe Nachbarinnen und Nachbarn,
wegen Arbeiten an der Wasserleitung wird am Mittwoch zwischen 8 und 13 Uhr im gesamten Gebäude das Wasser abgestellt. Bitte legen Sie vorher einen kleinen Wasservorrat an. Die Arbeiten können früher beendet sein; eine Verlängerung ist jedoch nicht ausgeschlossen. Falls Ihr Wasser danach braun ist, lassen Sie es einige Minuten laufen. Sollte die Farbe sich nicht ändern, melden Sie sich bitte beim Hausmeister. Die Heizung ist von den Arbeiten nicht betroffen.
Ihre Hausverwaltung`,'Am Mittwoch kann das Wasser länger als bis 13 Uhr abgestellt bleiben.',0,'Eine Verlängerung ist nicht ausgeschlossen.', 'Was sollen Bewohner tun, wenn das Wasser dauerhaft braun bleibt?',['Die Heizung ausschalten.','Den Hausmeister verständigen.','Bis zum nächsten Mittwoch warten.'],1,'Melden Sie sich bitte beim Hausmeister.'],
 [`Hallo Frau Klein,
vielen Dank für Ihre Bewerbung. Wir möchten Sie am kommenden Montag um 11 Uhr zu einem Gespräch einladen. Bitte bringen Sie Ihre Zeugnisse mit. Da unser Parkplatz derzeit gesperrt ist, empfehlen wir die Anfahrt mit öffentlichen Verkehrsmitteln. Wenn Sie den Termin nicht wahrnehmen können, geben Sie uns bis Donnerstag Bescheid. Dann finden wir gemeinsam einen anderen Termin.
Freundliche Grüße
Personalabteilung`,'Frau Klein muss am Montag zum Gespräch kommen, auch wenn sie verhindert ist.',1,'An alternative appointment can be arranged.', 'Bis wann sollte sie sich melden, falls sie nicht kommen kann?',['Bis Montag.','Bis Freitag.','Bis Donnerstag.'],2,'The message explicitly specifies bis Donnerstag.'],
 [`Der Stadtteilverein veranstaltet am 12. Mai ein Nachbarschaftsfest. Wer einen Kuchen mitbringen möchte, meldet sich bitte vorher bei Frau Koch. Die Teilnahme ist kostenlos. Bei Regen findet das Fest wie geplant statt, allerdings in der Turnhalle statt auf dem Schulhof. Getränke werden verkauft; Wasser steht kostenlos zur Verfügung. Helferinnen und Helfer für den Abbau sind willkommen.`,'Das Fest fällt bei Regen aus.',1,'Bei Regen findet das Fest statt — in der Turnhalle.', 'Welche Getränke sind kostenlos?',['Nur Wasser.','Alle Getränke.','Keine Getränke.'],0,'Wasser steht kostenlos zur Verfügung.']
 ],
 `Information zur Verlängerung eines Bibliotheksausweises
Ihr Bibliotheksausweis gilt zwölf Monate. Beantragen Sie die Verlängerung frühestens vier Wochen vor Ablauf online oder an der Ausleihtheke. Für Erwachsene kostet die Verlängerung 18 Euro, für Kinder und Jugendliche ist sie kostenlos. Wer offene Gebühren von mehr als zehn Euro hat, muss diese zunächst bezahlen. Eine Verlängerung des Ausweises verlängert nicht automatisch die Leihfrist der ausgeliehenen Medien. Diese müssen weiterhin rechtzeitig zurückgegeben oder separat verlängert werden. Bei Verlust des Ausweises informieren Sie die Bibliothek umgehend. Die Ersatzkarte kostet fünf Euro.`,
 [
 ['Man kann den Ausweis schon zwei Monate vor Ablauf verlängern.',1,'Frühestens vier Wochen before expiry is permitted.'],
 ['Ein Jugendlicher muss für die Verlängerung nichts bezahlen.',0,'For Kinder und Jugendliche the renewal is free.'],
 ['Mit einem verlängerten Ausweis darf man automatisch alle Bücher länger behalten.',1,'The loan dates are separate from membership renewal.']
 ],
 `Sehr geehrte Frau Berger,
ich wende mich an Sie, [40] ich nächste Woche umziehe. Ich möchte Sie bitten, mir [41] Bestätigung über meine neue Adresse zu schicken. Den Mietvertrag habe ich Ihnen bereits [42] E-Mail geschickt. Könnten Sie mir bitte mitteilen, [43] ich noch persönlich vorbeikommen muss? Ich bin am Dienstag leider verhindert, [44] ich am Mittwoch oder Donnerstag Zeit hätte. Vielen Dank [45] Ihre Unterstützung.
Mit freundlichen Grüßen
Nora Demir`,
 [
 [['denn','weil','trotzdem'],1,'Weil introduces a reason and sends the finite verb to the end.'],
 [['einen','einem','eine'],2,'Bestätigung is feminine, accusative eine.'],
 [['per','durch','zu'],0,'Per E-Mail is the idiomatic expression.'],
 [['als','ob','wenn'],1,'Ob introduces an indirect yes/no question.'],
 [['während','damit','deshalb'],0,'Während contrasts her unavailable Tuesday with her free days.'],
 [['an','von','für'],2,'Vielen Dank für + accusative.']
 ]);
 build(2,'Arbeit und Mobilität',3,
 `HAUPTBAHNHOF – Serviceübersicht
Halle A: Reisezentrum · Fahrkarten · Sitzplatzreservierung · internationale Verbindungen
Halle B: Gepäckschließfächer · Fundstelle · Paketannahme
Halle C: Mobilitätsservice · barrierefreie Zugänge · Fahrradverleih
Galerie: Bäckerei · Drogerie · Apotheke · Reisebedarf
Unterführung: U-Bahn · Buslinien · Taxistand · Nachtbus`,
 [
 ['Ihr Koffer ist zu schwer. Sie möchten ihn für zwei Stunden sicher abstellen.',['Halle B','Halle C','Galerie'],0,'Gepäckschließfächer are luggage lockers.'],
 ['Sie fahren im Rollstuhl und benötigen Hilfe beim Einsteigen.',['Halle A','Galerie','Halle C'],2,'Mobilitätsservice handles accessibility.'],
 ['Sie wollen einen Platz im Fernzug im Voraus buchen.',['Halle C','Halle A','Unterführung'],1,'Sitzplatzreservierung is seat booking.'],
 ['Sie brauchen nach Mitternacht eine Verbindung in die Innenstadt.',['Unterführung','Halle B','Halle A'],0,'Nachtbus is listed in the underpass.'],
 ['Sie möchten Medikamente gegen Reiseübelkeit kaufen.',['Halle B','Unterführung','Galerie'],2,'The Apotheke is in the Galerie.']
 ],
 [
 'Logistikfirma sucht Lagerkräfte mit Staplerschein, Nachtschicht möglich; Vollzeit.',
 'Café Morgenrot sucht Servicekräfte am Wochenende, 8–14 Uhr, Minijob möglich; Erfahrung nicht erforderlich.',
 'Computerhilfe für Senioren: Einzeltermine zu Hause, Hilfe mit Smartphone und E-Mail, montags bis freitags.',
 'Berufsberatung für Zugewanderte: Unterstützung bei Anerkennung ausländischer Zeugnisse, kostenlose Termine.',
 'Fahrschule Nord: Intensivkurs Theorie ab 18 Uhr, Fahrstunden individuell vereinbar.',
 'Schreibwerkstatt: Bewerbungsunterlagen werden in einer Gruppe überarbeitet, jeden Mittwoch 17 Uhr.',
 'Autovermietung City: Transporter für Umzüge, Tagespreise, Führerschein Klasse B erforderlich.',
 'Rentner sucht Schüler oder Studenten für Gartenarbeit, drei Stunden am Donnerstag, 14 Euro pro Stunde.'
 ],
 [
 ['Emre hat einen ausländischen Berufsabschluss und möchte wissen, ob er in Deutschland anerkannt wird.',3,'Anerkennung ausländischer Zeugnisse is the advertised service.'],
 ['Sara ist Studentin und möchte samstags und sonntags vormittags etwas verdienen.',1,'The café offers weekend shifts from 8–14 Uhr.'],
 ['Ben hat keinen Führerschein und sucht einen Transporter mit Fahrer für seinen Umzug.',8,'The rental van requires a licence and no driver is offered.'],
 ['Paul möchte abends Führerscheintheorie lernen, weil er tagsüber arbeitet.',4,'Theorie begins at 18 Uhr.'],
 ['Frau Bader kann keine E-Mails am neuen Handy öffnen und möchte zu Hause Hilfe.',2,'Computerhilfe offers individual home visits for smartphones and email.']
 ],
 [
 [`Mitteilung für alle Mitarbeitenden
Wegen der Inventur bleibt unser Geschäft am Montag bis 13 Uhr geschlossen. Mitarbeitende mit Frühschicht beginnen trotzdem um 7 Uhr, da sie bei der Bestandsaufnahme helfen. Die Spätschicht beginnt wie üblich. Wer am Montag Urlaub hat, ist nicht betroffen. Bitte achten Sie darauf, die erfassten Artikel sofort in das neue System einzutragen. Bei technischen Fragen helfen die Kolleginnen aus dem Büro.`,'Die Frühschicht beginnt am Montag später als sonst.',1,'The early shift begins at 7 Uhr despite the shop being closed.', 'Wer unterstützt bei Problemen mit dem System?',['Die Mitarbeitenden aus dem Lager.','Die Kundinnen und Kunden.','Die Kolleginnen aus dem Büro.'],2,'The last sentence names the office colleagues.'],
 [`Sehr geehrter Herr Wolf,
Ihre Monatskarte für den Nahverkehr gilt ab Januar nicht mehr in der Tarifzone C. Wenn Sie regelmäßig dorthin fahren, können Sie bis zum 15. Dezember online einen Tarifwechsel beantragen. Ohne Wechsel bleibt Ihr Vertrag unverändert; für Fahrten in Zone C benötigen Sie dann einen zusätzlichen Fahrschein. Eine schriftliche Kündigung ist bis zum Monatsende möglich. Der bisherige Preis bleibt ohne Tarifwechsel bestehen.`,'Herr Wolf muss seinen Vertrag ändern, wenn er die Karte behalten möchte.',1,'Ohne Wechsel bleibt Ihr Vertrag unverändert.', 'Was braucht er ab Januar für Zone C ohne Tarifwechsel?',['Einen zusätzlichen Fahrschein.','Eine neue Bankkarte.','Eine schriftliche Kündigung.'],0,'The letter says an extra ticket is needed.'],
 [`Hallo zusammen,
ich organisiere für unser Team einen Ausflug zur Kletterhalle am Freitag. Wer nicht klettern möchte, kann sich im Café mit den anderen treffen. Wir fahren gemeinsam mit der S-Bahn. Die Firma bezahlt den Eintritt für alle, jedoch keine Speisen und Getränke. Bitte gebt mir bis Dienstag Bescheid, ob ihr mitkommt. Die Rückfahrt ist gegen 21 Uhr geplant; wer früher gehen muss, kann selbst zurückfahren.
Viele Grüße, Anna`,'Niemand muss klettern, wenn er nicht möchte.',0,'The cafe is an alternative for non-climbers.', 'Was übernimmt die Firma?',['Die Getränke.','Den Eintritt.','Das Essen.'],1,'Die Firma bezahlt den Eintritt, not refreshments.']
 ],
 `Hinweise zur Teilnahme an einer beruflichen Weiterbildung
Der Kurs dauert zehn Wochen. Unterricht ist montags bis donnerstags von 9 bis 13 Uhr. Am Freitag bearbeiten Teilnehmende Aufgaben zu Hause. Eine Teilnahmebescheinigung erhalten alle, die mindestens 80 Prozent der Unterrichtsstunden besucht und die schriftliche Abschlussaufgabe abgegeben haben. Bei Krankheit melden Sie sich vor Unterrichtsbeginn per E-Mail. Ab dem dritten Krankheitstag ist eine ärztliche Bescheinigung notwendig. Versäumte Aufgaben können innerhalb von zwei Wochen nachgeholt werden. Die Abschlussaufgabe muss spätestens am letzten Kurstag eingereicht werden. Für die Fahrtkosten kann bei entsprechender Bewilligung ein Zuschuss beantragt werden.`,
 [
 ['Auch am Freitag wird im Kursraum unterrichtet.',1,'Friday tasks are completed zu Hause.'],
 ['Für die Bescheinigung muss man auch eine schriftliche Aufgabe abgeben.',0,'Attendance alone is not enough; the written final task is mandatory.'],
 ['Eine Erstattung der Fahrtkosten erfolgt grundsätzlich ohne Antrag.',1,'A subsidy requires an application and approval.']
 ],
 `Sehr geehrter Herr Lang,
ich interessiere mich [40] die ausgeschriebene Stelle in Ihrem Lager. Seit zwei Jahren [41] ich in einem Supermarkt. Dort bin ich unter anderem [42] die Warenannahme zuständig. Ich kann erst [43] dem 1. März bei Ihnen anfangen, da mein Arbeitsvertrag bis Ende Februar läuft. Über eine Einladung [44] Vorstellungsgespräch würde ich mich freuen. Meine Unterlagen finden Sie [45] Anhang.
Mit freundlichen Grüßen
Ali Kaya`,
 [
 [['für','an','über'],0,'Sich interessieren für + accusative.'],
 [['gearbeitet','arbeite','arbeiten'],1,'Since two years and still ongoing, use present tense ich arbeite.'],
 [['bei','an','für'],2,'Zuständig für indicates responsibility for something.'],
 [['seit','ab','bis'],1,'Ab dem 1. März means from 1 March onward; dem is dative.'],
 [['zu einem','bei ein','auf einem'],0,'Einladung zu einem Vorstellungsgespräch requires zu + dative.'],
 [['auf','in','im'],2,'Im Anhang is the idiom for attached files.']
 ]);
 build(3,'Familie und Gesundheit',5,
 `GESUNDHEITSZENTRUM AM PARK
Erdgeschoss: Anmeldung · Allgemeinmedizin · Labor (Blutentnahme)
1. OG: Kinderarztpraxis · Impfberatung für Kinder · Stillberatung
2. OG: Physiotherapie · Rückenschule · Ergotherapie
3. OG: Zahnarztpraxis · Kieferorthopädie
Nebengebäude: Augenarztpraxis · Hörgeräteakustik · Sanitätshaus`,
 [
 ['Ihre Tochter braucht eine Untersuchung vor der Einschulung.',['1. OG','2. OG','Nebengebäude'],0,'Kinderarztpraxis is where children receive medical checks.'],
 ['Ihr Zahnarzt hat Ihnen eine Zahnspange empfohlen.',['2. OG','3. OG','Erdgeschoss'],1,'Kieferorthopädie is orthodontic care.'],
 ['Sie sehen in der Ferne schlecht und brauchen eine Untersuchung.',['1. OG','Erdgeschoss','Nebengebäude'],2,'The Augenarztpraxis handles eyesight examinations.'],
 ['Nach einem Unfall sollen Sie Bewegungsübungen unter Anleitung machen.',['3. OG','2. OG','Nebengebäude'],1,'Physiotherapie is movement rehabilitation.'],
 ['Ihr Arzt möchte Ihren Blutzucker im Labor prüfen lassen.',['Erdgeschoss','3. OG','1. OG'],0,'Blutentnahme (blood sampling) is offered in the laboratory.']
 ],
 [
 'Schwimmverein: Anfängerunterricht für Erwachsene dienstags um 19 Uhr. Acht Termine, Anmeldung erforderlich.',
 'Seniorentreff: gemeinsam kochen und essen, mittwochs 11 Uhr, auch ohne Anmeldung.',
 'Elternschule: Online-Vortrag über gesunde Ernährung von Babys. Kostenlos, Link nach Anmeldung.',
 'Radsportgruppe: sonntags 60 km mit sportlichem Tempo, eigenes Rennrad erforderlich.',
 'Sport im Park: kostenlose Gymnastik für alle, donnerstags 17 Uhr; bei Regen kein Training.',
 'Gesundheitsberatung: persönliche Hilfe bei Fragen zur Krankenversicherung, Sprachmittlung auf Anfrage.',
 'Schülerhilfe: Hausaufgabenbetreuung für Kinder der 5.–8. Klasse am Montag und Mittwoch.',
 'Familienbad: Eltern-Kind-Schwimmen für Kinder von zwei bis fünf Jahren samstags 10 Uhr.'
 ],
 [
 ['David kann gar nicht schwimmen und möchte nach Feierabend einen Kurs besuchen.',0,'Adult beginner swimming is at 19 Uhr on Tuesdays.'],
 ['Frau Weber versteht einen Brief von ihrer Krankenkasse nicht und benötigt Beratung.',5,'The health advice service specializes in insurance questions.'],
 ['Alex will sonntags mit geübten Leuten längere Strecken auf dem Rennrad fahren.',3,'Radsportgruppe rides 60 km Sundays at a sporty pace.'],
 ['Maya möchte ihr vierjähriges Kind am Samstag beim Schwimmen begleiten.',7,'The Familienbad offers parent-child swimming for ages 2–5.'],
 ['Laura sucht kostenfreie Kinderbetreuung für ihr acht Monate altes Baby am Vormittag.',8,'None provides daytime childcare for babies. The baby nutrition talk is not care.']
 ],
 [
 [`Liebe Eltern,
in der kommenden Woche wird unsere Schulmensa renoviert. An den ersten drei Tagen erhalten die Kinder statt eines warmen Essens ein belegtes Brot und Obst. Eltern, die für diese Tage kein Ersatzessen wünschen, können es bis Freitag kostenlos abbestellen. Ab Donnerstag gibt es wieder warme Gerichte. Die Getränkeversorgung bleibt während der gesamten Woche unverändert. Kinder mit bekannten Allergien bekommen eine passende Mahlzeit.`,'Am Montag, Dienstag und Mittwoch gibt es kein warmes Essen in der Mensa.',0,'The first three days offer sandwiches and fruit instead.', 'Was müssen Eltern tun, die kein Ersatzessen möchten?',['Am Donnerstag anrufen.','Bis Freitag abbestellen.','Eine ärztliche Bescheinigung bringen.'],1,'Bis Freitag kostenlos abbestellen is the instruction.'],
 [`Guten Tag, Herr Nguyen,
wir erinnern Sie an Ihren Untersuchungstermin am Mittwoch um 8:30 Uhr. Kommen Sie bitte zehn Minuten früher zur Anmeldung. Da bei Ihnen eine Blutuntersuchung geplant ist, sollen Sie vorher nichts essen; Wasser dürfen Sie trinken. Ihre üblichen Medikamente dürfen Sie nur nach Rücksprache mit dem Arzt verändern. Bringen Sie Ihre Versichertenkarte und möglichst Ihre aktuelle Medikamentenliste mit.`,'Herr Nguyen darf vor der Untersuchung Wasser trinken.',0,'Wasser dürfen Sie trinken.', 'Wann soll Herr Nguyen ungefähr in der Praxis sein?',['Um 8:30 Uhr.','Um 8:40 Uhr.','Um 8:20 Uhr.'],2,'Ten minutes before 8:30 is 8:20.'],
 [`Hallo Fatima,
der Familienausflug am Sonntag findet nicht am See, sondern im Wildpark statt. Wegen des schlechten Wetters in den letzten Tagen sind die Wege am See gesperrt. Bitte bring feste Schuhe mit; wir werden etwa eine Stunde zu Fuß unterwegs sein. Das Restaurant im Park öffnet erst nach zwölf Uhr, daher packen wir etwas zu essen ein. Ich hole euch um neun ab.
Liebe Grüße
Elena`,'Der Treffpunkt wurde wegen einer Sperrung geändert.',0,'The paths at the lake are closed.', 'Warum wollen sie Essen mitnehmen?',['Das Restaurant ist vormittags geschlossen.','Im Wildpark gibt es gar kein Restaurant.','Die Kinder mögen das Essen dort nicht.'],0,'The restaurant opens only after noon.']
 ],
 `Städtischer Ferienpass – Teilnahmebedingungen
Der Ferienpass bietet Kindern von sechs bis vierzehn Jahren verschiedene Aktivitäten in den Sommerferien. Den Pass erhalten Familien im Bürgerbüro oder online. Die meisten Veranstaltungen sind kostenlos, für Ausflüge können jedoch Gebühren anfallen. Auch kostenlose Veranstaltungen haben manchmal begrenzte Plätze; eine Buchung ist deshalb grundsätzlich erforderlich. Bei Verhinderung können Sie kostenpflichtige Termine bis drei Werktage vorher kostenlos stornieren. Danach werden Gebühren nicht erstattet. Die Buchungsbestätigung muss am Veranstaltungstag vorgezeigt werden; ein Foto der Bestätigung auf dem Handy genügt. Kinder unter acht Jahren müssen bei Ausflügen von einer erwachsenen Person begleitet werden.`,
 [
 ['Für kostenlose Veranstaltungen kann man ohne Buchung erscheinen.',1,'Booking is generally required even for free events.'],
 ['Die Bestätigung muss auf Papier ausgedruckt sein.',1,'A photo of the confirmation on a phone is sufficient.'],
 ['Bei einem Ausflug muss ein siebenjähriges Kind von einem Erwachsenen begleitet werden.',0,'Under-eight children need adult accompaniment on excursions.']
 ],
 `Liebe Frau Neumann,
leider kann meine Tochter heute nicht zur Schule kommen, [40] sie seit gestern Fieber hat. Wir waren bereits [41] Arzt. Er hat empfohlen, dass sie sich einige Tage ausruht. Ich weiß noch nicht, [42] sie wieder am Unterricht teilnehmen kann. Könnten Sie ihr die Aufgaben bitte per E-Mail [43]? Dann kann sie die Aufgaben machen, sobald es [44] besser geht. Vielen Dank [45] Voraus.
Herzliche Grüße
Amira Hassan`,
 [
 [['weil','obwohl','deshalb'],0,'The subordinate clause gives the reason.'],
 [['zum','beim','vom'],1,'Wir waren beim Arzt means we were at the doctor’s.'],
 [['wenn','als','wann'],2,'Wann asks when in an indirect question.'],
 [['schicken','geschickt','schickt'],0,'Modal Könnten requires the infinitive schicken.'],
 [['sie','ihr','ihren'],1,'Es geht ihr besser takes dative.'],
 [['am','zu','im'],2,'The fixed expression is im Voraus.']
 ]);
 build(4,'Wohnen und Freizeit',7,
 `EINKAUFSZENTRUM – ALLES AUF EINEN BLICK
EG: Lebensmittel · Bäckerei · Getränkemarkt · Feinkost
1. OG: Mode · Schuhe · Änderungsschneiderei · Reinigung
2. OG: Elektronik · Reparaturdienst · Handyverträge
3. OG: Möbel · Haushaltswaren · Heimtextilien
Untergeschoss: Parkplatz · Fahrradservice · Schlüsseldienst`,
 [
 ['Sie haben eine Hose gekauft, die zu lang ist. Wo können Sie sie kürzen lassen?',['3. OG','1. OG','EG'],1,'Änderungsschneiderei alters clothes.'],
 ['Ihr neuer Staubsauger funktioniert nicht. Sie möchten ihn überprüfen lassen.',['2. OG','Untergeschoss','1. OG'],0,'Reparaturdienst handles electronic repairs.'],
 ['Sie benötigen neue Vorhänge für Ihr Wohnzimmer.',['EG','2. OG','3. OG'],2,'Heimtextilien include curtains.'],
 ['Ihr Wohnungsschlüssel ist abgebrochen. Wo suchen Sie Hilfe?',['Untergeschoss','3. OG','EG'],0,'The Schlüsseldienst is a locksmith.'],
 ['Sie möchten mehrere Getränkekisten für eine Feier kaufen.',['1. OG','EG','2. OG'],1,'Getränkemarkt sells beverages.']
 ],
 [
 'Wohnung 2 Zimmer: ab 1. Juni, 58 m², Balkon, 780 Euro kalt, Hunde nach Absprache. Keine WG.',
 'WG-Zimmer: 15 m², möbliert, 390 Euro warm, nur für Studierende, frei ab sofort.',
 'Umzugshelfer: zwei Personen tragen Möbel, auch am Wochenende. Kein Fahrzeug.',
 'Mieterverein: Beratung zu Mieterhöhung und Nebenkosten, für Mitglieder kostenlos.',
 'Werkzeug mieten: Bohrmaschine, Schleifgerät, Leiter; Abholung Mo–Sa, Rückgabe sonntags nicht möglich.',
 'Kulturtreff: internationaler Kochabend, Freitag 19 Uhr. Zutaten werden gemeinsam bezahlt.',
 'Reparaturcafé: jeden ersten Samstag, defekte Kleingeräte gemeinsam mit Freiwilligen reparieren.',
 'Ferienwohnung: für Urlaubsgäste, maximal zwei Wochen, familienfreundlich, mit Küche.'
 ],
 [
 ['Joel studiert und braucht sofort ein günstiges, eingerichtetes Einzelzimmer.',1,'The WG room is furnished, student-only, and available immediately.'],
 ['Nadia vermutet, dass ihre letzte Nebenkostenabrechnung falsch ist. Sie ist Mitglied im Mieterverein.',3,'The association advises members about additional housing costs.'],
 ['Karim kann einen Lieferwagen ausleihen, aber zwei Personen sollen seine schweren Möbel tragen.',2,'The advertised helpers carry furniture but do not provide transport.'],
 ['Sophia möchte eine Leiter am Sonntag mieten und am selben Tag zurückgeben.',8,'Tool pickup is Mo–Sa and Sunday return is not available.'],
 ['Oleg möchte mit anderen aus verschiedenen Ländern kochen und seine Zutaten mitfinanzieren.',5,'International cooking evening with shared ingredient costs.']
 ],
 [
 [`Sehr geehrte Mieterinnen und Mieter,
ab nächster Woche wird der Müllplatz hinter unserem Haus saniert. Während dieser Zeit stehen Ersatztonnen auf dem Parkplatz gegenüber. Bitte entsorgen Sie Kartons weiterhin im Papiercontainer und stellen Sie nichts daneben. Die Hausverwaltung wird am Freitag prüfen, ob der Platz sauber ist. Wer größere Gegenstände entsorgen möchte, muss diese wie bisher beim städtischen Sperrmüll anmelden. Nach Abschluss der Arbeiten werden die Ersatztonnen wieder entfernt.`,'Die Bewohner dürfen während der Sanierung Kartons neben den Tonnen abstellen.',1,'The notice explicitly says not to leave anything beside the bins.', 'Wie werden größere Gegenstände entsorgt?',['Sie kommen in die Ersatztonnen.','Man meldet sie beim Sperrmüll an.','Sie werden am Freitag vom Hausmeister abgeholt.'],1,'Larger items must be registered with bulky-waste collection.'],
 [`Hallo Herr Meier,
Ihre Waschmaschine wurde bereits repariert. Sie können sie morgen zwischen 10 und 18 Uhr abholen. Leider haben wir kein passendes Fahrzeug, um das Gerät zu Ihnen nach Hause zu bringen. Wenn Sie erst nächste Woche kommen können, lagern wir es bis Mittwoch kostenlos. Danach entstehen Lagerkosten von drei Euro pro Tag. Den Rechnungsbetrag zahlen Sie bitte bei der Abholung. Kartenzahlung ist möglich.
Ihr Reparaturservice`,'Die Werkstatt kann die Waschmaschine an Herrn Meier liefern.',1,'The workshop lacks a suitable vehicle.', 'Wann entstehen zusätzliche Lagerkosten?',['Sobald die Maschine repariert ist.','Bei Bezahlung mit Karte.','Nach Mittwoch nächster Woche.'],2,'Free storage lasts through Wednesday; afterward charges apply.'],
 [`Theater am Markt: Aufgrund einer Erkrankung im Ensemble muss die Vorstellung am Samstag verschoben werden. Die Karten behalten ihre Gültigkeit für den neuen Termin am 18. März. Wer an diesem Tag keine Zeit hat, kann den Eintrittspreis bis 10. März zurückfordern. Der Kartentausch für andere Vorstellungen ist möglich, wenn dort noch Plätze frei sind. Bitte wenden Sie sich dafür an die Theaterkasse, nicht an den Ticketautomaten.`,'Wer den neuen Termin wahrnehmen kann, benötigt keine neue Eintrittskarte.',0,'The original tickets remain valid.', 'Was muss man beim Umtausch beachten?',['Bei der Theaterkasse nach freien Plätzen fragen.','Einen neuen Ticketautomaten benutzen.','Spätestens am Vorstellungstag reklamieren.'],0,'Exchange depends on available seats and is handled at the box office.']
 ],
 `Anmeldung für die städtischen Musikkurse
Die Kurse beginnen jeweils Anfang September und dauern ein Schuljahr. Eine Probestunde ist nach Vereinbarung möglich. Leihinstrumente stehen nur in begrenzter Zahl zur Verfügung; deshalb empfiehlt sich eine frühzeitige Anfrage. Der Unterricht findet während der Schulferien nicht statt. In den monatlichen Gebühren sind die Ferien bereits berücksichtigt. Bei einem Wohnortwechsel kann der Vertrag mit einem Monat Frist schriftlich beendet werden. Eine vorzeitige Kündigung aus anderen Gründen ist nur in begründeten Ausnahmefällen möglich. Wer im nächsten Schuljahr nicht mehr teilnehmen möchte, muss sich bis 30. Juni abmelden. Andernfalls läuft die Anmeldung automatisch weiter.`,
 [
 ['Ein Leihinstrument erhält jeder angemeldete Teilnehmer garantiert.',1,'The supply of rental instruments is limited.'],
 ['Während der Schulferien findet kein Unterricht statt.',0,'The instruction explicitly excludes school holidays.'],
 ['Wenn man nicht verlängern möchte, braucht man nichts zu tun.',1,'Cancellation by 30 June is required; otherwise continuation is automatic.']
 ],
 `Sehr geehrte Frau König,
seit einigen Wochen gibt es in meiner Wohnung Probleme [40] der Heizung. Besonders nachts wird es sehr kalt, [41] ich die Heizung voll aufdrehe. Ich habe bereits versucht, den Hausmeister telefonisch zu [42]. Leider war er nicht erreichbar. Daher bitte ich Sie, möglichst bald einen Termin mit einem Handwerker zu vereinbaren. Ich bin täglich [43] 16 Uhr zu Hause. Bitte sagen Sie mir rechtzeitig Bescheid, [44] der Handwerker kommt. Ich hoffe, [45] das Problem bald gelöst wird.
Mit freundlichen Grüßen
Jonas Beck`,
 [
 [['mit','bei','von'],0,'Probleme mit + dative is the usual construction.'],
 [['weil','obwohl','damit'],1,'Obwohl expresses the contrast: cold despite turning the heating up.'],
 [['erreicht','erreiche','erreichen'],2,'Versucht, ... zu requires an infinitive.'],
 [['seit','ab','bis'],1,'Ab 16 Uhr means from 4 p.m. onward.'],
 [['wann','wenn','als'],0,'Wann introduces an indirect question about the appointment time.'],
 [['das','dass','denn'],1,'Dass introduces the subordinate clause, with wird at the end.']
 ]);
 return sets;
})();
