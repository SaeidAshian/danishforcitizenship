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