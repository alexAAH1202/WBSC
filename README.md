# WBSC Umpire Mechanics Training portal

A temporary training site (not the official WBSC website) for the WBSC 2026-2029 Softball Umpire Mechanics
program, hosted on GitHub Pages at <https://alexaah1202.github.io/WBSC/>. Results are saved by a Google Apps
Script Web App into a Google Sheet.

| Path | What it is |
|---|---|
| `index.html` | Home page (front page of the site) |
| `manuals.html` | The six official manuals (PDFs on Google Drive), each with its Knowledge Check |
| `presentations.html` | The training presentations (MP4 and PowerPoint, opened from the Umpires Commission drive) |
| `assessment-widget.html` | The 12 assessments |
| `privacy.html` | What is recorded and how long it is kept |
| `apps-script/Code.gs` | The Apps Script backend (deployed in Google, not served by Pages) |
| `images/` | The WBSC logo and the demo's photos. Only the WBSC logo is allowed on this site |
| `fonts/` | Roboto and Roboto Condensed (SIL Open Font License), hosted here so visitors do not contact Google |
| `tests/` | `bank`, `site` and `code-gs` tests run in CI; `widget` needs Playwright |
| `demo/` | The earlier generic quiz site (own README). Kept in the repository but **not published**: the Pages workflow leaves out `demo/`, `tests/`, `apps-script/` and `private/` |

## Publishing
`.github/workflows/pages.yml` publishes the site on every push to `main`: it runs the checks, copies the site files (without `demo/`, `tests/`, `apps-script/`, `private/`, `.git`, `.github`) into `_site`, and deploys. GitHub's Pages service sometimes refuses a deploy ("Deployment failed, try again later"); the workflow now tries once more automatically. If both fail, open the run in the Actions tab and choose Re-run jobs.

## Pages
- `index.html`: the program home page (hero, temporary-site notice, Four Pillars, Required Learning Sequence, how to complete, Appendix 4 and 5).
- `manuals.html`: the six official manuals (Read), each linked to its Manual Knowledge Check and its presentation. The PDFs are on Google Drive and are not hosted here.
- `presentations.html`: the four training presentations (modules 01-05 share one; module 06 has three parts). Each links to the matching Presentation Competency Assessment, and each Knowledge Check's Continue button lands on the right presentation. The videos and PowerPoints are on Google Drive and are not hosted here.
- `questions.js`: the question bank (edit this to add questions; see its header). `assessment-widget.html` loads it.
- `assessment-widget.html`: the 14 assessments (6 Knowledge Checks, 8 Presentation Competency Assessments). Each module has an anchor (`#module-01` to `#module-06`) that the home page links to.
- `privacy.html`: who is responsible (Leigh Evans, Director of Umpires), what is recorded, why, who sees it, retention (to end 2031), cookies and browser storage, rights. Update it whenever what the site collects changes.
- `notice.js`: the cookies and privacy pop-up shown once per browser on every page. The site sets no cookies, so it is an information notice with an OK button; it remembers the dismissal in one localStorage setting. If analytics or embeds are ever added, it must become a real consent choice.
- `results.html`: the Director of Umpires' results page (password, `noindex`, linked only from the footer as "Director login"): completion tiles, per-module progress, per-umpire detail, printable completion summary, CSV downloads.

## Pass mark and attempts
- **Marked on the server.** The site is public, so the marked assessments (`-pca`) carry **no answers** in `questions.js`. The page sends the option chosen for each question; `Code.gs` marks them against a private key (Script property `ANSWER_KEY`) and replies with the score. The right answers to missed questions are sent back only once both attempts of the month are used. Each question is fingerprinted, so a result is refused (not mis-marked) if the page and the key disagree. **Keeping the key:** the answers live in `private/answers.json` (git-ignored, one array per assessment in question order). After adding or editing a marked question, add its answer there, run `node tests/answer-key-build.js`, and paste `private/ANSWER_KEY.json` into the `ANSWER_KEY` Script property. If the file is lost, rebuild it from the last public copy: `git show b481983:questions.js > old.js && node tests/answer-key-build.js --from-legacy old.js`. Old versions of `questions.js` in the public git history still contain the previous answers, so replace questions over time. Practice quizzes (`-mkc`) keep their answers in the page: they are unmarked.
- **Pass mark 85%.** Decided on the server from the answers (`PASS_MARK` in `Code.gs`), never from the browser. It is 85% of however many questions an assessment has (9 of 10, 17 of 20, 26 of 30), so the bank can grow without code changes.
- **Two kinds of assessment.** The **Presentation Competency Assessment** is the marked one: it needs the email code, is limited to 2 attempts, is recorded, and is the only thing that counts towards completion. The **Manual Knowledge Check** is unmarked practice: no details or code, unlimited tries, correct answers shown, nothing saved. The server refuses to record a Knowledge Check.
- **Feedback on the marked assessment.** While answering, the page only says the answer was recorded. As soon as the attempt is marked (pass or not) the questions missed are listed with their right answers and the manual section. Script property `REVIEW_AFTER=last` holds the answers back until the month's attempts are used without a pass (it protects the question pool from being learnt between attempts); the default is `every`.
- **Attempts are renewed on the 1st of every month.** Maximum 2 attempts **a month** per person for each module (`MAX_ATTEMPTS` in `Code.gs`): only attempts made in the current calendar month (script time zone) count, for a module the learner has not passed. Earlier rows stay in the Sheet as history, and the "Attempt Number" column counts from 1 again each month. A module that has been **passed** keeps counting all its attempts, so a passer does not get fresh attempts. The page and receipt say when attempts are renewed; the Director's page and weekly summary treat "needs attention" as "used every attempt this month".
- (Previously: Maximum 2 attempts in total per person for each module.) A third attempt in the same month is refused by the server: nothing is saved or emailed, and the learner is told when attempts are renewed and to contact the Director of Umpires.
- Before an assessment starts, the page asks the server how many attempts are used (`doGet?action=attempts`, JSONP). If that lookup fails the learner can still start; the server checks again when saving. The quiz is not shown until an assessment is started.
- A new **Result** column (PASS / NOT PASSED) is added to the Sheet. The notification email shows the result and "Attempt n of 2".
- Attempts are matched by email **or** Umpire ID (ignoring case and spacing). This is only as strong as the details entered: someone who enters a different email and no Umpire ID looks like a new person. A login (for example My.WBSC) would be needed to make the limit tamper-proof.
- Rows already in the Sheet count towards attempts. Delete your own test rows, or test with a different email.
- `PASS_MARK`, `MAX_ATTEMPTS` and the contact address are repeated in `assessment-widget.html` for display only. Keep them equal to `Code.gs`.

## How a result is saved
1. The widget posts a hidden `<form>` (field `payload`, JSON) into a hidden `<iframe>`. Google Sites blocks
   `fetch()`/XHR (`connect-src`) but allows form posts (`form-action`).
2. The form is submitted immediately after the iframe is attached. It never waits for the iframe's `load`
   event, which a new iframe with no `src` never fires.
3. `doPost` validates, saves the row, then replies with a small page that `postMessage()`s the outcome to the
   widget. **"Recorded" is shown only when that message arrives** for that attempt's `submissionId`.
4. Only then is the administrator emailed. A mail failure is written to the `Email Status` column and never
   affects the saved row.
5. If no reply arrives in 25 s the learner sees "could not confirm" and a **Try saving again** button. Retrying
   is safe: a repeated `submissionId` creates no second row or email.

## Email code login, receipts, results page, alerts
- **Login.** Before an assessment, the learner enters their email and a 6-digit code emailed to them (valid 10 minutes, 5 tries, 3 codes per address per hour). The server then issues a 6-hour session token; saves and attempt lookups need it, and the **verified** email replaces whatever was typed. Learners must be able to read that inbox.
- **Receipts.** After each saved attempt the learner is emailed a receipt (result, attempt n of 2, reference, progress, "not an official WBSC certificate"). The Director is emailed the notice as before. When a learner first passes all 6 modules, a completion notice goes to the Director. Statuses are in the `Email Status` and `Receipt Status` columns. A mail failure never undoes a save.
- **Results page.** `/results.html` asks for the password held in the Script property `RESULTS_PASSWORD` (never in the repo). 10 wrong passwords in 15 minutes locks it for 15 minutes (this is global, so it can lock the Director out too; the owner is alerted).
- **Bot checks.** A hidden honeypot field (a filled one gets a fake success and no email), per-address and global limits on login codes, and a minimum of 2 seconds per question before a marked result is accepted (the page sends the time taken). These stop simple scripts only. If bots become a problem, Cloudflare Turnstile can be added to the login step; it needs a free Cloudflare account and a server-side check in `Code.gs`, so it is not built in.
- **Alerts and daily health check.** Failures (mail, unexpected errors, code floods, results lockout) email the owner, at most one per kind per hour. `dailyHealthCheck` runs about 07:00 and reports header mismatches, FAILED emails in the last 7 days, results stuck `pending`, low mail quota and logged errors.
- Mail quota: each attempt sends a receipt and a Director notice, plus login codes. A consumer Google account allows about 100 emails a day; Workspace allows 1500.

### One-time setup after pasting Code.gs
1. Project Settings -> Script properties: add `RESULTS_PASSWORD`. Optional: `ALERT_EMAIL` (default is the script owner) and `HEALTH_REPORT` = `problems` (only email when something is wrong).
2. Run `installTriggers` once (approve the permissions), then `sendTestAlert` and check the email arrives.
3. Deploy -> Manage deployments -> pencil -> **New version**.
4. The Sheet gains the new columns on the first save. Delete old test rows first, as they count towards attempts.

## Changes to Code.gs
- Reads `e.parameter.payload` (form) and still accepts a raw JSON body.
- New columns at the end: `Submission ID`, `Email Status`. Headers are added to the existing sheet automatically.
- Score is validated and `Percentage` is recomputed on the server.
- Attempt number is computed on the server (ignoring case/spacing; numeric Umpire IDs are stored as text).
- Text starting with `= + - @` is stored as text, so it cannot run as a spreadsheet formula.
- The write is wrapped in a script lock so simultaneous submissions get different attempt numbers.

## Deploying
1. Paste `apps-script/Code.gs` into the Apps Script project and `assessment-widget.html` into its `assessment-widget` file.
2. Deploy -> Manage deployments -> pencil -> **New version** -> Deploy. The Web App URL does not change.
3. Submit one test result from the live page and check: the page says "recorded", a row appears with
   `Email Status` = `sent`, and pressing Retry (or submitting again) adds no duplicate row.

## Widget behaviour
- Answer options are shuffled on every attempt (the answer key is remapped), because the correct answer was B in 53 of 90 questions.
- Options are announced as a radio group; focus moves to each new question and to the result.
- A browser warning appears if you leave mid-assessment or before a result is confirmed.
- Name, email, ID and association are remembered for the visit (this tab only) so a refresh does not mean retyping them.

## Tests
- `node tests/bank.test.js`: 16 assessments in `questions.js` (a practice Knowledge Check and a marked assessment for every module) (Appendix 5 is split into Modules 06, 07 and 08 for Appendix 5a, 5b and 5c & d; each marked assessment has a pool of 20 questions and asks 10), at least 5 questions per Knowledge Check and 10 per Competency Assessment (more is fine, up to 100), answer keys in range, no duplicate options or questions. Runs in CI.
- `node tests/site.test.js`: every local link, script, stylesheet and image on every page exists. Runs in CI.
- `node tests/code-gs.test.js`: `Code.gs` against a mock of Sheets, Mail and Lock (39 checks, including login, receipts, results password, alerts and the health check). Runs in CI.
- `node tests/widget.test.js` (needs `npm i -D playwright`): the widget in a real browser with Google's reply simulated (about 40 checks, including the question pool and progress on the server). It takes a few minutes.
- `node tests/notice.test.js` (needs Playwright): the pop-up on every page, no cookies, dismissal, phone width, blocked storage (9 checks).
- `node tests/results.test.js` (needs Playwright): `results.html` with simulated replies (25 checks).
- `node tests/a11y.test.js` (needs Playwright): heading order, landmarks, skip link, alt text and labels on every page, 320px reflow, the language menu and quiz answers by keyboard.
- `node tests/certificate.test.js`: the certificate template still has its two fields and `certificate/template.js` is up to date.
- `node tests/i18n.test.js` (needs Playwright): the language selector, that every visible string and every quiz question has a Spanish translation, pages open in each language at desktop and phone width, and the practice quizzes run in Spanish with the right answer still marked right.

The browser tests do **not** prove the real Apps Script reply reaches the widget on the live site;
step 3 under "Deploying" is the check that does.

## Modules, watch-first and presentations
- **Eight required modules.** 01-04 Foundations, 05 Appendix 4, 06 Appendix 5a (Key Concepts), 07 Appendix 5b (Three-Umpire System), 08 Appendix 5c & d (Four, Five and Six-Umpire Systems). Completion means a PASS on the Presentation Competency Assessment for all eight (`TOTAL_MODULES` in `Code.gs`; `TOTAL_MODULES` in the widget is display only).
- **Watch first.** The Appendix 4, 5a, 5b and 5c & d assessments set `watchFirst` in `questions.js`; the page asks the learner to confirm they watched the full presentation before the questions appear. This is a confirmation, not proof: Google Drive does not tell us whether a video was watched.
- **Presentations are MP4 only.** The PowerPoint downloads were removed (animations and sound did not play reliably, and Mac rendering was poor).
- **Question explanations.** A question may have an optional `why` (see the header of `questions.js`).
- **Resume.** An unfinished marked attempt is kept in the browser's localStorage (`wbscResume`, one attempt at a time) for 24 hours: question reached, the options chosen so far and the shuffled option order (no score: the server marks the finished attempt). It is tied to the verified email, ignored if the question bank changed, and cleared on finish or "Start again". It does not follow the learner to another device. Practice quizzes are not saved.

## Languages
The site and the quiz questions can be shown in English and Spanish, using the same
language menu idea as the WBSC site. English is the source and the fallback: a string without a translation stays in English,
so a gap can never break a page. Manuals, presentations and the Director results page stay in English; the login code and receipt emails follow the language chosen.
Both languages are live. (French, Japanese, Korean and Chinese were built earlier and removed; they are in the git history if they are ever wanted again.)
To add a language: translate every `.tsv` string and question (see `i18n/README.md`), list it in `LANGS` and `LIVE` in `i18n.js`, add its wording to `EMAIL_TEXT` and `EMAIL_LANGS` in `Code.gs`, and add its code to `LANGS` in `tests/i18n.test.js`. Keep it out of `LIVE` until a native speaker has reviewed it:
reviewers can look at it before that with `?langs=all` on any page (adds the menu) or `?lang=xx`.
How it works, how to edit a translation, and the glossary are in [`i18n/README.md`](./i18n/README.md).

## Emails in the learner's language
The login code email and the receipt are sent in the language the learner was using (the site sends `lang`; `EMAIL_TEXT` in `Code.gs` holds the wording for English and Spanish, with English as the fallback). Emails to the Director and the owner stay English. The pass/fail decision never depends on language. **Changing this needs the Apps Script redeployed as a new version of the existing deployment.**

## Question pools
A marked assessment can hold more questions than it asks: add `draw: 10` to its entry in `questions.js` and put the extra questions after the first ten.
Each attempt asks `draw` questions chosen at random from the pool, preferring ones the learner did not see on their previous attempt (the browser remembers
which, with the email address, until the browser data is cleared), so a retake is not the same ten questions. The pass mark is 85% of `draw`. All eight marked assessments (Modules 01 to 08) have a pool of 20 questions and ask 10. In a language other than English only translated questions are drawn: the first ten of each must be
translated in every language, the extras in any language that is switched on. A new question can therefore be added in English first.
`node tests/bank.test.js` checks `draw`; `node tests/i18n.test.js` checks the translations.

## Question bank spreadsheet (export, review, import)

Reviewers work in a spreadsheet instead of Word files. `python3 tests/question-bank.py export` writes
`private/WBSC-question-bank.xlsx` (git-ignored, **confidential: it holds the assessment answers**): an Index tab and one tab per
practice quiz and assessment, with the ID used in the Monday email and the Director's Questions tab (`M06.8` = Module 06
assessment, question 8; `P` = practice), options, the correct letter, manual reference, explanation, fingerprint and a
**Wording check** column. Edited files come back with `python3 tests/question-bank.py import <file> --dry-run`, then without
`--dry-run`: it checks every row (two or more options, a valid correct letter, a manual reference, pool size and `5d` group),
changes nothing if any row is wrong, otherwise updates `questions.js` and `private/answers.json`, rebuilds
`private/ANSWER_KEY.json` and lists the questions that need Spanish. Then paste the key into the Script property, translate,
run the tests. Needs `pip install openpyxl`.

`python3 tests/question-bank.py audit` lists questions whose right answer may be guessable from its wording (UAT feedback): the
right answer clearly the longest, absolute words ("always", "regardless") only in wrong options, or only the right answer
qualified ("generally", "depending on"). Good practice: put the condition in the question and keep the options short and alike.

`python3 tests/question-guess.py` is the stricter test: it plays a candidate who has never read the manuals and picks answers from
wording alone (the longest option, the one most like the others, the one without "always", and so on), plus a model trained on the
other modules' answers. Each score is compared with blind guessing (25%) and given a p-value. Run it after changing questions; a
result well above 25% means the wording is giving answers away. Needs numpy and `private/answers.json`.

## Saved progress (resume on another device)
After each answer of a marked assessment the browser saves the attempt to the browser (localStorage) and, once the email is verified, to a **Progress** tab of the
results Sheet (created automatically): the questions drawn, the question reached, the options chosen so far and the answer order (no score or answer key). The learner is
stored only as a hash of the email address. A saved attempt is ignored after 24 hours and deleted after 48 (by the daily check), when the learner starts again,
and when the result is recorded. The page asks for it with the attempts lookup (`pkey`). Practice quizzes are never saved. **Needs the Apps Script redeployed.**

## Weekly summary and the Director's dashboard
- Every Monday about 08:00 `weeklySummary()` emails the Director: who completed the program that week, who has used every attempt on a module without passing,
  who started and then went quiet (no activity for 14 days: `STALLED_DAYS`, also in `results.html`), and totals by association/federation. Nothing is sent to learners.
  Only people who have saved a result appear: the site has no roster. **Run `installTriggers()` once from the editor after deploying** to schedule it
  (it re-creates the daily check too). `weeklySummary()` can also be run by hand to see the email.
- **Failed 3+ times.** A module failed three or more times without ever being passed (counted across months, so the monthly renewal does not hide it) is flagged: a badge, a tile, a filter and a CSV column on `results.html`, and a section in the Monday summary (`REPEAT_FAILS` in `Code.gs` and `results.html`). People who later pass the module are not flagged.
- `results.html` gained an association/federation filter, a "Went quiet" filter and tile, a by-association table and a "Went quiet" column in the summary CSV.

## Certificate of completion
A learner who has passed Appendix 4 and Appendix 5 (Modules 05, 06, 07 and 08; `CERT_MODULES` in `Code.gs`) can download or be emailed the official WBSC certificate of completion (the PDF supplied by WBSC,
`certificate/certificate-template.pdf`, with two fill-in fields `umpire_name` and `completion_date`) with their name and completion date filled in.
- **Who and when.** The server decides: `certificateReply_` in `Code.gs` (looked up with the verified session token) returns the name from the learner's
  most recent result and the date they first passed the last required module (script time zone). The final save reply carries the same data, so the button
  appears on the result screen straight after the last pass. A later retake does not move the date.
- **How.** The certificate is made in the learner's browser: `vendor/pdf-lib.min.js` (MIT, licence in `vendor/`) fills the two fields, flattens the form and saves the PDF.
  The library and `certificate/template.js` (the template as base64, built by `node tests/certificate-build.js`) are loaded only when a certificate is requested. Downloading stores and sends nothing. **"Email me my certificate"** sends the PDF the browser made to the server (`handleEmailCertificate_`), which checks the verified session and that Modules 05-08 are passed, then emails it to the verified address only (3 requests per 6 hours; uses one of the ~100 emails a day).
- **Names.** Latin letters and accents print. Anything the certificate font cannot print (for example Japanese or Chinese names) shows a message to contact the Director.
- **Changing the template.** Replace `certificate/certificate-template-unsigned.pdf` (keep the two field names), run `node tests/certificate-sign.js && node tests/certificate-build.js` (the first replaces the printed signatory with Leigh Evans and adds the signature image), then `node tests/certificate.test.js`.
- The certificate wording lists Appendix 4 and 5a to 5d, as supplied by WBSC. `node tests/certificate.test.js` checks the template and its base64 copy.

## Fewer emails
A free Gmail account sends about 100 emails a day, so the site sends as few as it can (all switchable with Script properties):
- **The Director** is not emailed for every result (the results page, the Monday summary and the program-completed notice cover it). `DIRECTOR_RESULT_EMAILS` = `on` brings back one email per result.
- **Learners** get a receipt when they pass or use the last attempt of the month; after a first failed attempt the page says the result is on screen. `RECEIPT_EMAILS` = `all` sends one for every attempt. The Sheet's "Email Status" / "Receipt Status" columns say "not sent" for these rows and the health check ignores them.
- **Question statistics** (anonymous): each recorded marked attempt adds one to *Asked* (and to *Missed* if wrong) for every question it contained, on a **Question stats** tab of the Sheet (assessment, question number, fingerprint, counts; no name or email). The Director page has a **Questions** tab ranking the most-missed questions (answered wrongly more than 3 times, all-time, ranked by times missed; matched to the question text by fingerprint, so an edited question is not shown under old text), and the Monday summary email lists the top 10 with the question text and manual reference (read from the public `questions.js` on the site, so the script asks for permission to connect to an external service the first time). Practice quizzes are not counted. Needs the updated `Code.gs` deployed as a new version; counting starts from then.
- **Sign-in** lasts 14 days (`SESSION_DAYS`): the token is kept in the browser's localStorage with the details typed, and the server keeps a record (hash of the token, email, expiry) on a **Sessions** tab of the Sheet, purged by the daily check, because the script cache holds a value for 6 hours at most. "Use a different email address" signs out. This means one login code per device per fortnight instead of one per visit.
- **The daily health check** is emailed only when something is wrong. `HEALTH_REPORT` = `daily` restores the daily email.
**Needs the Apps Script redeployed.** Privacy page and pop-up say all of this.
