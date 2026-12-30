# Feedback: danishforcitizenship
The app structure is a good start, but please replace the exercises for
all 7 days. Use a strong model for the Danish, for example the newest
Claude Sonnet. Hawk-redtail can do the code.

Make ONE day first and show me before you make the others.

RULES FOR THE EXERCISES
- Write every question by hand. No templates, and no word used twice.
- Three different options, and only one can be correct.
- The right answer must not usually be the longest option.
- Læseteknik: choose the right word in a sentence. Not questions about
  reading strategy.
- Stavning: always a full sentence with a gap.
- Explanations in simple English that give the meaning or the rule.
- Reading texts of 200-300 words, with paragraphs and headings.
- Model answers of 120-150 words.

EXAMPLES
Læseteknik: Lejligheden skal være ___, når du afleverer nøglerne.
  Right: rengjort. Wrong: redegjort, regnet
  Why: Rengjort = cleaned. Redegjort = explained. Regnet = calculated.
Stavning: Jeg kan ikke finde mine ___.
  Right: briller. Wrong: briler, brillder
  Why: Short i, so double l: briller = glasses.

Short answer: Hvem skal man tale med, før man søger om udsat skolestart?
  Accept any answer with: pædagog... or børnehave...

FIX IN THE APP
- On a phone, every page is too wide and the text is cut off.
- An answer must be final. Now you can click again and get 10 of 10.
- Save answers and the chosen day, so a reload does not delete them.
- The timer must keep running during the exercises.
- Short answers must accept natural sentences, not only exact text.
- Word cards must come back after 1, 3, 7 and 14 days.
- The student must write the planning notes. Now they are already written.
- The app must open without internet after the first visit.
- After sign-out, the next person must not get the old progress.
- Correct "Læsforståelse" to "Læseforståelse" everywhere.

Add tests for: identical options, repeated questions, answer length and
word counts. Show me the real test output.
A native Danish speaker must check everything before it is published.
this is an example of one file day
day1.ts:

import type { DayInput } from "../build.ts";
import { letterChecks, letterPhrases } from "./checks.ts";

export const day1: DayInput = {
  day: 1,
  title: "Beskeder i hverdagen",
  difficulty: 1,

  reading: {
    textType: "Everyday information",
    title: "Nyt bookingsystem i vaskeriet",
    text: `Fra mandag den 1. marts 2027 skal du booke tid i vaskeriet på en ny måde. Den gamle tavle bliver taget ned. Fremover booker du på beboernes hjemmeside eller på skærmen ved døren til vaskeriet.

# Sådan gør du

1. Log ind med dit lejlighedsnummer og den kode, du får i din postkasse inden den 20. februar.
2. Vælg dag, tid og maskine. Du kan booke op til 14 dage frem.
3. Hold din nøglebrik op foran skærmen, når du kommer. Så starter din tid.

# Regler

Hver lejlighed kan højst have to bookede tider ad gangen. En tid varer tre timer. Hvis du ikke er kommet senest 20 minutter efter, at din tid er begyndt, må en anden beboer overtage den.

Kan du ikke bruge din tid, skal du afbestille den. Det er gratis, hvis du gør det mindst to timer før. Ellers koster det 25 kr., som bliver lagt oven i din næste husleje.

# Priser

Det koster 18 kr. at vaske og 8 kr. at bruge tørretumbleren i en halv time. Pengene bliver trukket sammen med huslejen, så du skal ikke længere bruge mønter.

# Brug for hjælp?

Vi ved, at det kan være svært at lære et nyt system. Derfor står viceværten klar i vaskeriet onsdag den 24. og torsdag den 25. februar kl. 16-18. Her kan du prøve systemet og stille spørgsmål.

Har du mistet din nøglebrik, kan du købe en ny på kontoret for 100 kr.

Venlig hilsen
Boligforeningen Skovkanten`,
    glossary: [
      { danish: "fremover", english: "from now on" },
      { danish: "en nøglebrik", english: "a key tag" },
      { danish: "ad gangen", english: "at a time" },
      { danish: "at overtage", english: "to take over" },
      { danish: "at afbestille", english: "to cancel" },
      { danish: "en vicevært", english: "a caretaker" },
    ],
    questions: [
      {
        id: "las-1",
        q: "Hvad er nyt fra den 1. marts?",
        right: "Man skal booke tid digitalt.",
        wrong: ["Vaskeriet flytter til en anden bygning.", "Det bliver gratis at vaske."],
        why: "“Fremover booker du på beboernes hjemmeside eller på skærmen.” Fremover means from now on.",
        tags: ["reading"],
      },
      {
        id: "las-2",
        q: "Din tid begynder kl. 10.00, men du er ikke kommet. Hvornår må en anden overtage tiden?",
        right: "Efter kl. 10.20.",
        wrong: ["Med det samme kl. 10.00.", "Først kl. 13.00."],
        why: "The rule is 20 minutes after your time starts. 13.00 is when the three hours end.",
        tags: ["reading"],
      },
      {
        id: "las-3",
        q: "Du afbestiller din tid én time før. Hvad sker der?",
        right: "Du skal betale 25 kr.",
        wrong: ["Det er gratis.", "Du mister din nøglebrik."],
        why: "It is only free “mindst to timer før”. Ellers (otherwise) it costs 25 kr. One hour is too late.",
        tags: ["reading"],
      },
      {
        id: "las-4",
        q: "Hvordan betaler man for at vaske?",
        keywords: [["husleje*"]],
        answer: "Man betaler sammen med huslejen.",
        why: "“Pengene bliver trukket sammen med huslejen.” You do not use coins (mønter) any more.",
        tags: ["short-answer"],
      },
      {
        id: "las-5",
        q: "Hvem kan hjælpe dig med det nye system?",
        keywords: [["vicevært*"]],
        answer: "Viceværten kan hjælpe i vaskeriet den 24. og 25. februar.",
        why: "Look under “Brug for hjælp?”. En vicevært is a caretaker. Står klar means is ready to help.",
        tags: ["short-answer"],
      },
    ],
  },

  // prettier-ignore
  teknik: [
    { id: "lt-01", q: "Kan du ___ mig nummeret på din læge?", right: "sende", wrong: ["sænke", "sinke"], why: "Sende = send. Sænke = lower. Sinke = delay.", tags: ["similar-words"] },
    { id: "lt-02", q: "Jeg har ___ min pung på bordet.", right: "lagt", wrong: ["lavt", "ligget"], why: "Lægge, har lagt = put something down. Lavt = low. Har ligget = has been lying.", tags: ["similar-words"] },
    { id: "lt-03", q: "Der er meget ___ på vejene mellem kl. 7 og 9.", right: "trafik", wrong: ["taktik", "teknik"], why: "Trafik = traffic. Taktik = tactics. Teknik = technique.", tags: ["similar-words"] },
    { id: "lt-04", q: "Min bror er ___ end mig. Han er 40, og jeg er 32.", right: "ældre", wrong: ["ældste", "elsker"], why: "Ældre end = older than. Ældste = oldest. Elsker = loves.", tags: ["similar-words"] },
    { id: "lt-05", q: "Vil du ___ døren efter dig? Det trækker.", right: "lukke", wrong: ["lokke", "lykke"], why: "Lukke = close. Lokke = tempt. Lykke = happiness. The vowel changes the word.", tags: ["similar-words"] },
    { id: "lt-06", q: "Jeg kan ikke komme i morgen, ___ jeg skal til tandlæge.", right: "fordi", wrong: ["derfor", "selvom"], why: "Fordi gives the reason. Derfor gives the result. Selvom = although.", tags: ["linking-words"] },
    { id: "lt-07", q: "Kommunen har sendt dig et brev. Du skal ___ på det inden fredag.", right: "svare", wrong: ["spare", "sværge"], why: "Svare på et brev = answer a letter. Spare = save money. Sværge = swear.", tags: ["similar-words"] },
    { id: "lt-08", q: "Vi skal ___ flybilletterne i god tid.", right: "bestille", wrong: ["bestå", "beskytte"], why: "Bestille = order, book. Bestå = pass an exam. Beskytte = protect.", tags: ["similar-words"] },
    { id: "lt-09", q: "Børnene skal have ___ på, når de cykler.", right: "hjelm", wrong: ["hjem", "hjul"], why: "Hjelm = helmet. Hjem = home. Hjul = wheel.", tags: ["similar-words"] },
    { id: "lt-10", q: "Det er ___ at parkere foran porten.", right: "forbudt", wrong: ["forbundet", "forbedret"], why: "Forbudt = not allowed. Forbundet = connected. Forbedret = improved.", tags: ["similar-words"] },
  ],

  // prettier-ignore
  stavning: [
    { id: "st-01", q: "Du må ikke ___ din nøgle.", right: "glemme", wrong: ["gleme", "glæmme"], why: "The e is short, so the m is double: glemme.", tags: ["double-consonants"] },
    { id: "st-02", q: "___ på vores vej er meget gamle.", right: "Husene", wrong: ["Husende", "Husne"], why: "Husene = the houses. -ene means “the” + plural.", tags: ["ene-ende"] },
    { id: "st-03", q: "Han glemte sin ___ i bussen.", right: "madpakke", wrong: ["mad pakke", "madpake"], why: "Mad + pakke = one word. Keep the double k from pakke.", tags: ["compound-words"] },
    { id: "st-04", q: "Skriv din ___ og dit postnummer.", right: "adresse", wrong: ["addresse", "adrese"], why: "Danish adresse has one d and double s. English has double d.", tags: ["foreign-patterns"] },
    { id: "st-05", q: "Hun ___ i København.", right: "bor", wrong: ["bo", "bår"], why: "At bo, hun bor. In the present tense the verb ends in -r.", tags: ["common-mistakes"] },
    { id: "st-06", q: "Min datter har fået mange nye ___ i klassen.", right: "venner", wrong: ["vener", "vænner"], why: "En ven, flere venner: double n. Vænner comes from vænne sig til = get used to.", tags: ["double-consonants"] },
    { id: "st-07", q: "Filmen var både sjov og ___.", right: "spændende", wrong: ["spændene", "spænende"], why: "Spændende = exciting. It ends in -ende and keeps the silent d in the middle: spænd-ende.", tags: ["ene-ende"] },
    { id: "st-08", q: "Læg brevet i ___.", right: "postkassen", wrong: ["post kassen", "postekassen"], why: "Post + kasse = one word, with no extra letter.", tags: ["compound-words"] },
    { id: "st-09", q: "Jeg er begyndt på et ___ i regnskab.", right: "kursus", wrong: ["cursus", "kurssus"], why: "Danish writes k here, and there is only one s in the middle: kursus.", tags: ["foreign-patterns"] },
    { id: "st-10", q: "Jeg ved ikke, ___ han arbejder.", right: "hvor", wrong: ["vor", "hvår"], why: "The h is silent, but you must write it: hvor, hvad, hvem, hvornår.", tags: ["common-mistakes"] },
  ],

  planning: {
    recipient: { id: "pl-recipient", q: "Hvem skal læse beskeden?", right: "Naboerne i opgangen", wrong: ["Håndværkerne, der laver køkkenet", "Boligforeningens kontor"], why: "You write to the people who will hear the noise. You can be friendly: Kære naboer.", tags: ["planning"] },
    purpose: { id: "pl-purpose", q: "Hvad er formålet med beskeden?", right: "At fortælle om støjen og undskylde", wrong: ["At klage over støj fra naboerne i opgangen", "At invitere naboerne til at se køkkenet"], why: "The purpose decides the tone. Here you are the one who makes noise, so you explain and say sorry.", tags: ["planning"] },
    notes: [
      { label: "Hvad skal ske?", help: "What will happen, and where do you live?", example: "nyt køkken, 2. sal tv., støj i opgangen" },
      { label: "Hvornår?", help: "Dates and times.", example: "11.–15. januar, kl. 8–16, mest larm mandag" },
      { label: "Undskyld og hjælp", help: "What do you do to make it easier?", example: "pause kl. 12–13, trappen bliver gjort ren" },
      { label: "Kontakt", help: "How can they reach you?", example: "bank på efter kl. 17, eller ring" },
    ],
    orderExplanation: "Start with the news, then the details. Say sorry when the reader knows what it is about. End with how to contact you.",
  },

  writing: {
    topic: "Everyday message",
    title: "Støj i opgangen",
    instruction: "Du får nyt køkken, og håndværkerne larmer i en uge. Skriv en besked til dine naboer.",
    points: [
      "Fortæl, hvad der skal ske, og hvornår.",
      "Undskyld for støjen, og fortæl, hvad du gør for at hjælpe.",
      "Skriv, hvordan naboerne kan kontakte dig.",
    ],
    phrases: letterPhrases,
    checklist: [
      "I say what will happen, where and when.",
      "I say sorry and tell what I do to help.",
      "I say how the neighbours can contact me.",
      ...letterChecks,
    ],
    model: `Kære naboer

Jeg bor på anden sal til venstre, og i næste uge får jeg nyt køkken. Derfor vil der desværre være en del støj i opgangen.

Håndværkerne arbejder fra mandag den 11. januar til fredag den 15. januar. De begynder kl. 8 og slutter senest kl. 16. Det larmer mest om mandagen, for der river de det gamle køkken ned. De andre dage bliver det mere roligt.

Jeg er ked af, at det giver problemer for jer. Jeg har bedt håndværkerne om at holde pause mellem kl. 12 og 13, så små børn kan sove til middag. De gør også trappen ren hver dag, før de går hjem.

Hvis I har spørgsmål, er I velkomne til at banke på min dør efter kl. 17. I kan også ringe eller skrive til mig på 12 34 56 78.

Tak for jeres tålmodighed.

Venlig hilsen
Leila Karimi, 2. tv.`,
    modelExplanation: "The neighbours get the facts first: what, where and when. The tone is friendly, and she offers something in return for the noise.",
  },
};



Ignore the thing that ask for attach file as I could not attach but take the point that will improve the solution:
# Feedback: danishforcitizenship

Checked: `main` at commit `654bed3` (30 December 2026). I read all the code, ran the tests and the build, and used the app in Edge at phone size.

**Goal:** the repo should become the same as the Dansk4Pas app you receive with this feedback (the `app` folder).

**Main point:** please do not repair the current exercises. Replace them. All 11 tests pass, but the material has faults that the tests do not look for.

## 1. What to do

1. Make a new branch.
2. Replace the current app with the `app` folder. Do not copy `node_modules`, `dist` or `.env` files.
3. Remove the old material: `src/content.ts`, `src/data/days2-7.ts`, `src/data/vocabulary.ts` and `reference-exercises.html`.
4. Keep `AGENTS.md` and `HANDOFF.md`, but update them. They describe the old files and an attachment that only existed in one Codespace.
5. Run `npm install`, `npm run check:content`, `npm test` and `npm run build` (Node 22.18 or newer).

Moving single screens into the old app is more work and more risk: the new one uses newer versions of React, Vite and Tailwind and saves progress in another way. Progress saved in the old app is not carried over.

## 2. Rules for the material

- Copy `src/exams/` **exactly as it is**. Do not let an AI rewrite, translate, shorten or "improve" it.
- Do not generate questions from templates.
- Do not change an `id`. Saved progress uses it.
- Correct a mistake by hand, one at a time, and run `npm run check:content` after it.
- No native Danish speaker has checked either version yet. That must happen before the app is published.

## 3. Why the current material must go

| | Current repo | Dansk4Pas |
|---|---|---|
| Spelling questions with the right answer listed twice | **12** | 0 |
| Different læseteknik questions in Days 2-7 | **10 of 60** | 60 of 60 |
| Different spelling answers | 39 of 70 | 70 of 70 |
| Spelling questions inside a sentence | 1 of 70 | 70 of 70 |
| Reading: right answer is the longest option | 14 of 21 | 0 of 21 |
| Explanations in simple English, as the specification asks | 0 of 175 | All |
| Reading texts divided into paragraphs | 0 of 7 | 7 of 7 |

**Questions that cannot be answered fairly**
- The right answer is there twice, and the app marks one of them as wrong: `d2-s06`, `d3-s02`, `d3-s09`, `d4-s02`, `d4-s03`, `d5-s03`, `d6-s02`, `d6-s03`, `d6-s09`, `d7-s02`, `d7-s03`, `d7-s09`.
- Two options are correctly spelled, and there is no sentence to decide: `d1-s04` (afdeling / afdelingen), `d5-s01` (låneordning / låneordninger), `d5-s02` (tilbagelevering / tilbageleveringer).
- The question does not fit the word: *cyklister*, *beskadiget* and *bekymrede* are not compound words, and *busserne* is not an -ene form.

**Too much repetition**
- Læseteknik in Days 2-7 is the same 10 questions with a new topic. They ask about reading strategy. The exam part is about choosing the right word in a sentence.
- *Middag*, *arbejdende*, *chauffør* and *information* come back on all seven days, and *busserne* on six.
- Most spelling explanations only say that the right answer is right. They do not give a rule.

**Mistakes in the Danish** (examples, not a full list)

| Where | Now | Should be |
|---|---|---|
| Menu and headings | Læsforståelse | Læseforståelse |
| Writing page | Model svar | Modelsvar |
| Day 5, text | forlange lånet (= demand) | forlænge lånet (= extend) |
| Days 3 and 7 | jernbanebane (not in Den Danske Ordbog) | jernbane |
| Day 3, text | fra både kommunal budget | fra både kommunens budget |
| Day 5, text | en digital målebåndsæt | et digitalt målebånd |
| Day 6, text | virksomhedlicens | virksomhedslicens |
| Day 6, model answer | en skærmfoto; kan I e-mail mig | et skærmbillede; kan I skrive til mig |
| Day 7, model answer | klima erhvervsliv | klima og erhvervsliv |
| Spelling, Days 2-7 | den rigtige bestemt form | den rigtige bestemte form |

The last sentences of the texts in Days 5 and 6 look like filler to reach 200 words. The one in Day 6 is not a complete sentence.

## 4. Problems in the app

**Seen in the running app**

| Problem | In Dansk4Pas |
|---|---|
| On a phone, every page is much too wide (891 px on a 390 px screen), so the reading text is cut off | Fits from 320 px |
| You can click again after you see the right answer. My score went from 3 to 10 | An answer is final |
| All answers are lost when you reload, and the app goes back to Day 1 | Answers are saved, and you continue where you stopped |
| The timer goes back to 0:00 when you open an exercise | Counts during the exercises, saved for each day |
| Short answers must match exactly. 0 of 10 natural answers were accepted, for example "Man skal sortere affald hjemme" | Looks for key words, and the student decides when the app is unsure |
| Word cards are only a list. The review page shows codes such as `day-1-spelling-3` | Real cards that come back after 1, 3, 7 and 14 days |
| The plan for the text is already written | The student makes the plan in three steps, and sees the notes while writing |
| Blank page when the server is off | Works offline |

If you must keep the old app for now, `min-w-0` on the `<nav>` fixes the phone width, and `{ ignoreVary: true }` in `caches.match` in `sw.js` should fix the blank offline page. I tested the first one, not the second in this repo.

**Seen in the code**
- **Privacy:** after sign-out, the progress stays on the device. The next person who signs in and syncs gets it in their account.
- **Sync:** texts and reviews are never sent to the account, only scores.
- **Support form:** until the webhook is set up, the Worker says the message is accepted, but nothing is sent. The hidden field against robots is not in the form.
- **Tests:** the tests for spaced repetition, progress percentage and saving test functions that the app does not use.
- **Progress:** one letter in the writing box counts as a finished writing task.

## 5. Keep these from the current repo

- The rule to check the official exam and citizenship requirements regularly, including whether FVU trin 4 is accepted.
- The rule that a qualified Danish speaker must review everything before release.
- Search and level filter in the vocabulary list. Dansk4Pas does not have search yet.

## 6. It is finished when

- [ ] `npm run check:content` shows 7 days, 189 questions and 66 word cards, and "The question bank is OK"
- [ ] `npm test` shows 107 passed tests, and the build works
- [ ] `src/exams/` has no differences from the folder you received
- [ ] Day 1 can be done from start to finish on a real phone, also after a reload
- [ ] The app opens without internet after the first visit
- [ ] No passwords, keys or private email addresses are in the repo, because it is public
- [ ] The real output of the commands is in the pull request







Checked: `main` at commit `654bed3` (30 December 2026). I read all the code, ran the tests and the build, and used the app in Edge at phone size.

**Goal:** the repo should become the same as the Dansk4Pas app you receive with this feedback (the `app` folder).

**Main point:** please do not repair the current exercises. Replace them. All 11 tests pass, but the material has faults that the tests do not look for.

## 1. What to do

1. Make a new branch.
2. Replace the current app with the `app` folder. Do not copy `node_modules`, `dist` or `.env` files.
3. Remove the old material: `src/content.ts`, `src/data/days2-7.ts`, `src/data/vocabulary.ts` and `reference-exercises.html`.
4. Keep `AGENTS.md` and `HANDOFF.md`, but update them. They describe the old files and an attachment that only existed in one Codespace.
5. Run `npm install`, `npm run check:content`, `npm test` and `npm run build` (Node 22.18 or newer).

Moving single screens into the old app is more work and more risk: the new one uses newer versions of React, Vite and Tailwind and saves progress in another way. Progress saved in the old app is not carried over.

## 2. Rules for the material

- Copy `src/exams/` **exactly as it is**. Do not let an AI rewrite, translate, shorten or "improve" it.
- Do not generate questions from templates.
- Do not change an `id`. Saved progress uses it.
- Correct a mistake by hand, one at a time, and run `npm run check:content` after it.
- No native Danish speaker has checked either version yet. That must happen before the app is published.

## 3. Why the current material must go

| | Current repo | Dansk4Pas |
|---|---|---|
| Spelling questions with the right answer listed twice | **12** | 0 |
| Different læseteknik questions in Days 2-7 | **10 of 60** | 60 of 60 |
| Different spelling answers | 39 of 70 | 70 of 70 |
| Spelling questions inside a sentence | 1 of 70 | 70 of 70 |
| Reading: right answer is the longest option | 14 of 21 | 0 of 21 |
| Explanations in simple English, as the specification asks | 0 of 175 | All |
| Reading texts divided into paragraphs | 0 of 7 | 7 of 7 |

**Questions that cannot be answered fairly**
- The right answer is there twice, and the app marks one of them as wrong: `d2-s06`, `d3-s02`, `d3-s09`, `d4-s02`, `d4-s03`, `d5-s03`, `d6-s02`, `d6-s03`, `d6-s09`, `d7-s02`, `d7-s03`, `d7-s09`.
- Two options are correctly spelled, and there is no sentence to decide: `d1-s04` (afdeling / afdelingen), `d5-s01` (låneordning / låneordninger), `d5-s02` (tilbagelevering / tilbageleveringer).
- The question does not fit the word: *cyklister*, *beskadiget* and *bekymrede* are not compound words, and *busserne* is not an -ene form.

**Too much repetition**
- Læseteknik in Days 2-7 is the same 10 questions with a new topic. They ask about reading strategy. The exam part is about choosing the right word in a sentence.
- *Middag*, *arbejdende*, *chauffør* and *information* come back on all seven days, and *busserne* on six.
- Most spelling explanations only say that the right answer is right. They do not give a rule.

**Mistakes in the Danish** (examples, not a full list)

| Where | Now | Should be |
|---|---|---|
| Menu and headings | Læsforståelse | Læseforståelse |
| Writing page | Model svar | Modelsvar |
| Day 5, text | forlange lånet (= demand) | forlænge lånet (= extend) |
| Days 3 and 7 | jernbanebane (not in Den Danske Ordbog) | jernbane |
| Day 3, text | fra både kommunal budget | fra både kommunens budget |
| Day 5, text | en digital målebåndsæt | et digitalt målebånd |
| Day 6, text | virksomhedlicens | virksomhedslicens |
| Day 6, model answer | en skærmfoto; kan I e-mail mig | et skærmbillede; kan I skrive til mig |
| Day 7, model answer | klima erhvervsliv | klima og erhvervsliv |
| Spelling, Days 2-7 | den rigtige bestemt form | den rigtige bestemte form |

The last sentences of the texts in Days 5 and 6 look like filler to reach 200 words. The one in Day 6 is not a complete sentence.

## 4. Problems in the app

**Seen in the running app**

| Problem | In Dansk4Pas |
|---|---|
| On a phone, every page is much too wide (891 px on a 390 px screen), so the reading text is cut off | Fits from 320 px |
| You can click again after you see the right answer. My score went from 3 to 10 | An answer is final |
| All answers are lost when you reload, and the app goes back to Day 1 | Answers are saved, and you continue where you stopped |
| The timer goes back to 0:00 when you open an exercise | Counts during the exercises, saved for each day |
| Short answers must match exactly. 0 of 10 natural answers were accepted, for example "Man skal sortere affald hjemme" | Looks for key words, and the student decides when the app is unsure |
| Word cards are only a list. The review page shows codes such as `day-1-spelling-3` | Real cards that come back after 1, 3, 7 and 14 days |
| The plan for the text is already written | The student makes the plan in three steps, and sees the notes while writing |
| Blank page when the server is off | Works offline |

If you must keep the old app for now, `min-w-0` on the `<nav>` fixes the phone width, and `{ ignoreVary: true }` in `caches.match` in `sw.js` should fix the blank offline page. I tested the first one, not the second in this repo.

**Seen in the code**
- **Privacy:** after sign-out, the progress stays on the device. The next person who signs in and syncs gets it in their account.
- **Sync:** texts and reviews are never sent to the account, only scores.
- **Support form:** until the webhook is set up, the Worker says the message is accepted, but nothing is sent. The hidden field against robots is not in the form.
- **Tests:** the tests for spaced repetition, progress percentage and saving test functions that the app does not use.
- **Progress:** one letter in the writing box counts as a finished writing task.

## 5. Keep these from the current repo

- The rule to check the official exam and citizenship requirements regularly, including whether FVU trin 4 is accepted.
- The rule that a qualified Danish speaker must review everything before release.
- Search and level filter in the vocabulary list. Dansk4Pas does not have search yet.

## 6. It is finished when

- [ ] `npm run check:content` shows 7 days, 189 questions and 66 word cards, and "The question bank is OK"
- [ ] `npm test` shows 107 passed tests, and the build works
- [ ] `src/exams/` has no differences from the folder you received
- [ ] Day 1 can be done from start to finish on a real phone, also after a reload
- [ ] The app opens without internet after the first visit
- [ ] No passwords, keys or private email addresses are in the repo, because it is public
- [ ] The real output of the commands is in the pull request