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

