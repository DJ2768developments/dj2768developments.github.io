# Mind-Racing Games

Live at https://dj2768developments.github.io

| Game | Folder | Music |
|---|---|---|
| Maths Racing | `maths-racing/` | Arcade Dash |
| Law Racing | `law-racing/` | Night Drive |
| UPSC (GS) Racing | `upsc-racing/` | Chill Study |
| CAT Racing | `cat-racing/` | Turbo Rush |
| JEE Racing | `jee-racing/` | Circuit Pulse |
| UPSC (CSAT) Racing | `csat-racing/` | Raga Run |
| NEET Racing | `neet-racing/` | Heartbeat |
| IQ Racing | `iq-racing/` | Neon Synapse |
| GEO Racing | `geo-racing/` | Globe Trotter |
| HSTRY Racing | `hstry-racing/` | Chronicle March |
| Daily Race | `daily/` | Sunny Side |

Every game has one fixed background music track (players can only turn it on or off), and no two games share a track.
All four tracks are now in use (their settings are in commit 141d002, `TRACKS` in either game).
Set it with `DEFAULT_TRACK` and give each game its own `MUSIC_KEY` for saving the on/off choice.

## Explanations and reports

Each game has an `explain.js` with one short explanation per question, shown under the answer in "Review answers". `shared/review.js` draws it, along with the small Report button.
The key for an explanation is `explainKey(question, right answer)`, so if you reword a question or its right answer, give the explanation its new key (run `explainKey` in the browser console on any game page).
Maths and IQ questions are made by generators, so their `explain.js` also has `EXPLAIN_MAKE`, which builds the working from the question text. If you add a new kind of question, add a rule for it there.
Reports arrive in Google Analytics as the event `report_question`. The event's page title starts with "REPORT" and holds the game, the reason, the question and the answer.

## Daily Race

One race a day, the same 10 questions for everyone, changing at midnight India time. Each weekday has a theme (`THEMES` in `daily/index.html`).
Questions are in `daily/q/`, one file per week. There are 12 weeks, and then they start again from the first.
`node daily/build.mjs` picks questions from the games' banks for any week file that is missing, and copies the games' explanations into all of them. Run it again after adding explanations.

## Privacy page

`privacy/` tells players what the site saves and who can see it. Update it, and its date, whenever the site starts saving, sharing or showing something new.

## Player progress and login

- `player.js` is shared by every page. It saves races, answers and topics on the device, and syncs them once a player signs in.
- `progress/` is the My progress page and the only place where players sign in, pick a unique name, sign out or delete their account.
- Login uses the Firebase project `mind-racing-games-41f17` (Google sign-in and Firestore), set as `FIREBASE` in `player.js`. Publish `firestore.rules` in the Firebase console whenever that file changes. Setting `FIREBASE` to `null` hides login.
- A new game needs three calls: `Player.answers(review)` in `stopAll` and on `pagehide`, and `Player.race({win,d,fin})` in `checkEnd`. Add its name to `GAMES` in `progress/index.html`.

## Being found and shared

- `sitemap.xml` lists every public page for Google, and `robots.txt` points to it. Add a line for each new page.
- Each game page has its own title, description, preview tags (`og:`) and a short "about" card at the end of its home section. Copy these from another game when you add one.
- `share.jpg` in each game's folder is its WhatsApp preview picture. `node tools/share-cards.mjs <game>` draws it.
