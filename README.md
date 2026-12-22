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

## Challenge a friend

- After any race, the result screen can send a WhatsApp link. The friend who opens it races the same questions, for the same length of time, against a car that repeats the sender's race. Nobody signs in and nothing is stored on a server: the link holds everything.
- The code is in `shared/challenge.js`, which also explains the link format. Each game has small hooks: `CHAL`, `raceFriend` and `duel`.
- The questions come from the race's seed, so they change when a game's question bank changes. Old links still work: the friend is told that the questions are different, and races the same score.
- Challenge races count for My progress but never for the leaderboard, because the same link can be raced again and again. A second race on the same device is practice and can't be sent on.
- Google Analytics gets `challenge_open`, `race_start` and `race_finish` with `race_mode` set to `challenge`, and `share` with `content_type` set to `challenge`.
- A new game needs these hooks too. Copy them from another game.

## Privacy page

`privacy/` tells players what the site saves and who can see it. Update it, and its date, whenever the site starts saving, sharing or showing something new.

## Home page and site look

- The first screen of `index.html` is a three-question race. Each right answer adds 100 km/h and drives to the next place on the day's route. Its questions are in `SETS` and its routes in `ROUTES`, both in `index.html`. The set and the route change every day.
- To add a place, put `home/<place>.webp` (1920 x 1080) and `home/<place>-phone.webp` (860 x 1060) in `home/`, then add it to `PLACES` and `ROUTES`. All places share one road, camera and car position. A picture is only downloaded when the player reaches that place.
- `shared/site.css` holds the fonts, colours and menu for the home, daily, leaderboard, progress and privacy pages. JEE Racing uses it too, see below. The other nine games have their own styles.
- Google Analytics gets `home_race_start`, `home_race_finish` (with `right`, 0 to 3) and `home_race_again`.

## The new look of the games

- `shared/race.css` and `shared/race.js` draw the road, the cars, the speed dial and the map. Only JEE Racing uses them so far.
- Each place also needs `home/<place>-race.webp` (880 x 800, the middle of the large picture) for phones. Car pictures are `shared/cars/<colour number>-<day or night>.webp`, in the order of `COLORS` in each game.
- `jee-racing/old.html` is JEE Racing in its old look, unlisted and kept for comparison. To go back to it, revert the commit "JEE Racing: new look". Questions are inside each page, so change them in both files while both exist.

## Player progress and login

- `player.js` is shared by every page. It saves races, answers and topics on the device, and syncs them once a player signs in.
- `progress/` is the My progress page and the only place where players sign in, pick a unique name, sign out or delete their account.
- Login uses the Firebase project `mind-racing-games-41f17` (Google sign-in and Firestore), set as `FIREBASE` in `player.js`. Publish `firestore.rules` in the Firebase console whenever that file changes. Setting `FIREBASE` to `null` hides login.
- A new game needs three calls: `Player.answers(review)` in `stopAll` and on `pagehide`, and `Player.race({win,d,fin,t})` in `checkEnd`. Add its name to `GAMES` in `progress/index.html`.

## Being found and shared

- `sitemap.xml` lists every public page for Google, and `robots.txt` points to it. Add a line for each new page.
- Each game page has its own title, description, preview tags (`og:`) and a short "about" card at the end of its home section. Copy these from another game when you add one.
- `share.jpg` in each game's folder is its WhatsApp preview picture. `node tools/share-cards.mjs <game>` draws it.

## Leaderboards

- `leaderboard/` shows two boards: today's Daily Race (most right answers, then faster) and each game's best single race of the week (metres, then accuracy, then time). Days and weeks follow India time, and weeks start on Monday.
- Players appear only after pressing "Join the leaderboard". That sets `board: true` on their `users` document, and leaving deletes their entries.
- Each player has one entry per board, `/boards/{game}/scores/{uid}`, which is replaced each day or week. The scoring is in `player.js` and is checked again in `firestore.rules`, so change both together.
- Scores are worked out in the player's browser. The rules refuse impossible results, but a skilled cheater can still send a believable fake one. To remove an entry, delete it in the Firebase console under Firestore > `boards` > the game > `scores`. To stop a name being used, add it to the word list in `player.js` and `firestore.rules`.
- A new game also needs its name in `BOARDS` in `player.js`, `GAMES` in `leaderboard/index.html` and the list in `firestore.rules`.

## Trial looks (not linked from the site)

`new-looks/` holds a comparison page of three looks for JEE Racing and the home page, next to the old one. The games are `jee-racing/new-a.html` (side track), `new-b.html` (3D road, three.js bundled in `road3d.js`) and `new-c.html` (circuit). Delete `new-looks/` and these pages once a look is chosen and applied.
