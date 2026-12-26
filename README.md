# Comb

A free, interactive study guide for the **CompTIA CySA+** exam, version 4 (**CS0-004**).

**Open it: https://planter50.github.io/comb-cysa/**

- **54 lessons** in nine units, from ports to incident reports. They follow the CS0-004 exam outline.
- **592 written questions**, many with logs, scans or code to read, and **90 question makers** that build new logs and numbers every time.
- **86 hands-on tools:** a small SIEM to search, a packet viewer, a decoder, a regex bench, a CVSS calculator, log hunts, email red flags, a timeline builder and more.
- **19 investigations** where each choice limits the damage or lets it spread, **flashcards** with spaced review, and a lab with a timed night shift at the alert desk.
- **Practice exam:** 85 questions in 165 minutes, as on the real exam, or a 40-question version. Flags, a calculator, a review at the end and an estimated score on the 100 to 900 scale.
- Reference pages for ports, event IDs, commands, tools, scores, ATT&CK, laws, playbooks and terms.
- Works offline after the first visit. No sign-up, ads or tracking. Progress stays in your browser.

Comb is a study aid. It is not connected to or endorsed by CompTIA, and it contains no real exam questions. CompTIA and CySA+ are trademarks of CompTIA. Facts were checked in December 2026, and sources are listed in the site under Reference. All logs are made up, and use addresses and names that are reserved for teaching. Attacks are shown so that you can recognize and stop them.

## Android test app

A test build for Android 7 or newer is on the [releases page](https://github.com/planter50/comb-cysa/releases/tag/android-test).

## Run it on your computer

There is no build step.

    python3 -m http.server 8000

Then open http://localhost:8000.

## Edit the content

Everything you study is plain text in `data/`.

- `data/lessons/u1.txt` to `u9.txt`: lessons
- `data/questions/q1.txt` to `q9.txt`: questions
- `data/cards.txt`, `data/cases.txt`, `data/ref.txt`: flashcards, investigations and reference pages

A question looks like this. The first word is the exam area (`so`, `vm`, `ir`, `rc`) and the level (1 recall, 2 interpret, 3 problem-solving). `=` marks the right answer, `-` a wrong one and `:` the explanation. Lines that begin with a backtick and a space are shown as a log.

    so2 What do these connections suggest?
    ` 02:00:01  10.1.4.31 > 203.0.113.50:443   512 bytes
    ` 02:05:01  10.1.4.31 > 203.0.113.50:443   508 bytes
    = Beaconing to a controller
    - A user who is watching long videos
    - A full backup of the file server
    - A port scan of the outside address
    : Steady gaps and steady size, at night.

After a change, run the checks:

    node tests/validate.mjs

Found a mistake? Please [open an issue](https://github.com/planter50/comb-cysa/issues/new).

Fonts: Red Hat Display, Red Hat Text and Red Hat Mono, under the SIL Open Font License (see `fonts/LICENSES.txt`).
