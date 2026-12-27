# DTZ Lab — Deutsch A2–B1

An independent, mobile-first German study companion for the Deutsch-Test für Zuwanderer (DTZ).

- 825 vocabulary cards, including chapter-linked headwords, individual pronunciations, examples, and spaced recall in textbook order.
- 290 focused grammar exercises with English explanations, German instructions, and responsive grammar tables.
- 44 individual reading tasks, 30 individual listening recordings, 10 writing prompts, 10 speaking scenarios, and mixed grammar practice.
- Eight complete original DTZ-format booklets, with 200 new reading questions (five parts), 160 new listening questions (four parts), and 128 multi-speaker German audio clips. The strict mode presents grouped questions and permits one playback per listening source; the relaxed mode enables replay, scrubbing, transcripts and immediate feedback. Booklet progress and combined receptive scores remain independent.
- 47 original learning steps aligned with the ten chapters of *Schritt für Schritt zum DTZ*, plus core grammar foundations.
- Three appearance modes: botanical, plain, and dark.
- Independent **Lernen** and **Prüfung** modes: relaxed feedback in study, time-limited original exam simulations with delayed feedback and one-play listening.
- A spaced weak-spot review queue for missed vocabulary, grammar, reading, and listening items.
- Writing drafts and a self-check rubric; speaking prompts and on-device recording/playback.
- DTZ score calculator based on the published g.a.s.t. scoring thresholds, with self-assessed writing/speaking clearly marked as estimates.
- Validated local JSON backups, dated exports, and installable offline-ready web app. No backend or account required.

This is independent supplemental learning material, not an official exam or reproduction of the licensed coursebook. The book remains with its publisher, Hueber. The vocabulary uses isolated German headwords; definitions, examples, drills, audio scripts, and supplemental lessons were independently prepared. German listening and pronunciation audio is synthesized; it uses separate clips rather than the continuous audio of the official listening exam. The botanical illustration is original.

## Run locally

Serve the repository directory with any static HTTP server, e.g.:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. All assets use relative paths, including audio.

## Privacy and progress

Progress is saved in browser local storage. No API credentials, private enrollment data, or user chat history are included. Use **Fortschritt → Exportieren / Importieren** to move an existing backup between browsers or site origins. Backups explicitly replace local progress only after confirmation; store exported files somewhere safe. The exam deadline is an absolute timestamp, so leaving or refreshing does not pause it. Spoken practice recordings are held locally in the browser, never sent to a server.

For the mobile home screen, open the GitHub Pages site in Safari on iPhone/iPad and use Share → Add to Home Screen; on other supported browsers use the install command. Offline access requires the initial online load and any optional audio download. The app is a learning simulation, not a secured or certified examination.

## Official resources

- [DTZ exam information and sample tests](https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick)
- [Hueber learner resources](https://www.hueber.de/reihe/schritt-fuer-schritt/lernen)


## Grammar coverage audit (2026-12-26)

Every original mixed grammar question was checked against its teaching topic and every existing concept drill was reviewed; ambiguous prompts were clarified without renumbering historical IDs. The new searchable Grammatik overview groups foundational topics, additional A2–B1 topics and the ten book-aligned chapters. Study questions and completed grammar simulations link to the rule being assessed. The extension includes independently written lessons, examples, tables and recall questions; it is not an authoritative list of future DTZ questions. The DTZ does not have a separate grammar section.

# Additional grammar gaps: source and coverage note

Compared against DTZ Lab's existing `FOUNDATION` (seven sections including both possessive topics) and all ten `LESSONS` (40 sections). The twelve priorities in the companion file complement those existing sections, not replace them. They deliberately expand cases, modal verbs, and pronouns from incidental examples into systematic practical teaching.

The DTZ assesses functional language proficiency at A2–B1, not memorisation of a closed independent grammar exam. The historic DTZ handbook contains a language inventory, but is not a guarantee of any specific question pattern. All explanatory text, examples, tables, and fill-in drills in the JSON are newly authored.

- [BAMF, Deutsch-Test für Zuwanderer, section 8.4 (structures), printed pp. 97–100](https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Integrationskurse/Kurstraeger/Modellsaetze/dtz-handbuch_pdf.pdf?__blob=publicationFile&v=6#page=100). Verified the inventory covering personal pronouns, determiners/indefinites, modal verbs, Konjunktiv II, passive (including modal passive), verb complements/fixed prepositions, da-/wo- compounds, comparison, temporal/local/modal prepositions, negation, W-/yes-no and subordinate questions. Historic reference, not a current question bank.
- [BAMF, Rahmencurriculum for integration courses](https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Integrationskurse/Kurstraeger/KonzepteLeitfaeden/rahmencurriculum-integrationskurs.pdf?__blob=publicationFile&v=8#page=70). Section E 2.7 distinguishes applied grammar practice, spotting forms and independent exercises. Curriculum prioritises real communicative action.
- [Goethe-Institut, Deutsch Online A2 grammar overview](https://lernplattform.goethe.de/pluginfile.php/1534638/mod_folder/content/0/DTonlineA2_gesamt_K01-18_GR-RM_Rueckschau_DE.pdf). Verified chapter 13, printed pp. 60–61 covers comparison, local and two-way prepositions, demonstrative pronouns.
- [Goethe-Institut, Deutsch Online B1 grammar overview](https://lernplattform.goethe.de/pluginfile.php/1499547/mod_folder/content/0/DTonlineB1_GR-RM_Rueckschau_DE.pdf). Verified printed pp. 23 (indirect question), 26–27 (indefinites, verb-preposition complements, da-/wo-forms); pp. after chapter 16 opening cover order of dative/accusative complements.
- [Goethe-Institut, general German grammar](https://www.goethe.de/ins/de/de/prf/grm.html). Verified pronoun paradigms, auxiliary constructions, comparative/superlative and direct question positions. The general reference is not itself a level-specific syllabus.
- [VHS-Lernportal, A1–B1 web series](https://www.vhs-lernportal.de/wws/websoap.php). Its published structure and learning-goals list includes questions, verb complements, modal verbs, comparison, passive, passive with modal verbs, as well as many already covered lesson topics.
- [g.a.s.t., current official DTZ overview and exam structure](https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick). Confirms the four tested communicative skills (no separate grammar section), the A2/B1 assessment and official mock materials.

DW search failed due to the site's robots restriction; the accessible primary BAMF, Goethe and VHS material was sufficient. No claim is made to an exhaustive modern grammar checklist or to extraction from inaccessible pages.


## Learning language (English / Türkçe)

Use the globe button in the header to switch between English (EN, the
default) and Turkish (TR). The choice is stored locally, independently of
your learning progress. The German navigation, original examples, answer
keys, listening audio, and timed exam questions are unchanged.

Turkish support includes all 825 built-in vocabulary meanings, all 62 grammar
topic explanations, all 348 grammar/example phrase glosses, and all 434
individual or mock reading/listening answer explanations. Grammar drill feedback uses reviewed Turkish explanations of the relevant rule; additional lesson instructions use offline machine-assisted translation. Turkish content has not been reviewed by a native Turkish teacher.
The original English content remains accessible via EN. Custom vocabulary can
optionally store a Turkish meaning and is never sent to a translation service.
