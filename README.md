# Mind-Racing Games

Live at https://dj2768developments.github.io

| Game | Folder | Music |
|---|---|---|
| MATHS Racing | `maths-racing/` | Arcade Dash |
| LAW Racing | `law-racing/` | Night Drive |
| UPSC (GS) Racing | `upsc-racing/` | Chill Study |
| CAT Racing | `cat-racing/` | Turbo Rush |
| JEE Racing | `jee-racing/` | Circuit Pulse |
| UPSC (CSAT) Racing | `csat-racing/` | Raga Run |
| NEET Racing | `neet-racing/` | Heartbeat |
| IQ Racing | `iq-racing/` | Neon Synapse |
| GEO Racing | `geo-racing/` | Globe Trotter |
| HSTRY Racing | `hstry-racing/` | Chronicle March |
| ENGLISH Racing | `english-racing/` | Quill and Ink |
| FMM Racing | `fmm-racing/` | Bull Run |
| SCIENCE Racing | `science-racing/` | Reactor |
| SPORTS Racing | `sports-racing/` | Kick Off |
| LLM Racing | `llm-racing/` | Gavel |
| SSC & BANK Racing | `ssc-racing/` | Payday |
| Daily Race | `daily/` | Sunny Side |

Every game has one fixed background music track (players can only turn it on or off), and no two games share a track.
All four tracks are now in use (their settings are in commit 141d002, `TRACKS` in either game).
Set it with `DEFAULT_TRACK` and give each game its own `MUSIC_KEY` for saving the on/off choice.

## Explanations and reports

Each game has an `explain.js` with one short explanation per question, shown under the answer in "Review answers". `shared/review.js` draws it, along with the small Report button.
The key for an explanation is `explainKey(question, right answer)`, so if you reword a question or its right answer, give the explanation its new key (run `explainKey` in the browser console on any game page).
Maths and IQ questions are made by generators, so their `explain.js` also has `EXPLAIN_MAKE`, which builds the working from the question text. If you add a new kind of question, add a rule for it there. An IQ generator can also pass its own working as `x` (see `genBlocks`), which is shown as it is.
Reports arrive in Google Analytics as the event `report_question`. The event's page title starts with "REPORT" and holds the game, the reason, the question and the answer.

FMM Racing has questions on things that change: the repo rate, tax slabs, GST, market rules, and who holds an office. They were checked in December 2026. Look at them again after each Union Budget (February), and when RBI or SEBI changes a rule. The bank is in `fmm-racing/index.html`, and a changed question needs a new key in its `explain.js`.

SPORTS Racing has questions on records, champions and scoring rules. They are right as of December 2026. Questions about one event name its year. Look at the ones on "most", "highest" and "world record" again after big events, such as a World Cup, an IPL season or a Grand Slam.

LLM Racing (Master of Laws entrance: CUET PG law, CLAT PG, AILET PG) uses the law as of December 2026, with the BNS, BNSS, BSA, the labour codes and the Income-tax Act, 2025. Look again at the questions that name 2025 or 2026 when Parliament changes a law or a larger bench rules.

SSC & BANK Racing has maths and reasoning answers that were worked out and checked by script, and facts on banking and general knowledge. Look again at the questions on the repo rate, the MSF rate, the premiums and limits of government schemes, and deposit insurance when the RBI or the Government changes them. They are right as of December 2026.

## Feedback

- `shared/feedback.js` is the form: 1 to 5 stars, a few words, an optional name, and a box that allows the review to be shown to others. Anything with the attribute `data-feedback` opens it. `player.js` adds the buttons to every game, and `feedback/` is the form as its own page, to send to people.
- Reviews are saved in Firestore under `feedback`. The owner reads and deletes them on `feedback/read/`, signed in with the Google account named in `owner()` in `firestore.rules`. They can also be seen in the Firebase console.
- Guests can send reviews, so there is no limit on how many one person sends. If somebody floods it, remove `allow create` for `feedback` in the rules and publish them. The form then offers email instead.
- Google Analytics gets `feedback_open` and `feedback_sent` (with `stars`), never the text.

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

## Live rooms

- `shared/rooms.js` holds the connections for all the games. Each player uses two free public servers (HiveMQ and EMQX) at the same time, so a room survives one of them being slow or down. The message format is explained at the top of that file.
- A player who drops keeps racing, and their score catches up when they are back. Friends see them as offline after 25 seconds without a sign of life, and the race stops waiting for them after 60 seconds. These times are at the top of `shared/rooms.js`.
- The host is the first driver in the list who is not offline, so a room is never stuck when the host leaves.
- The room code is in the page address while a player is in a room, so a reload offers that room again.
- To test with other servers, add `?broker=ws://localhost:9001|ws://localhost:9002` to a game's address. If the message format changes, raise `v2` in `shared/rooms.js`, so that old and new pages don't mix in one room.
- A new game needs `NET`, `players`, `host`, `enter`, `onPeers` and `paintEnd`. Copy them from another game.

## Privacy page

`privacy/` tells players what the site saves and who can see it. Update it, and its date, whenever the site starts saving, sharing or showing something new.

## Home page and site look

- The first screen of `index.html` is a three-question race on the 3D road. Each right answer moves the car 34 m. Its questions are in `SETS` in `index.html`, and the set changes every day. Its styles are in `home/home.css`, on top of `shared/race3d.css`.
- The place pictures in `home/` are used by the daily, leaderboard and progress pages.
- `shared/site.css` holds the fonts, colours and menu for the home, daily, leaderboard, progress and privacy pages. The games use it too, see below.
- Guests see a sign-in card under the first screen, and one reminder per visit when they open a race (`mrg-asked` in session storage). Both offer "Play as a guest" as a full button, and so does the sign-in panel on `progress/`. Both lead to `progress/`, where `?next=<game or daily>` adds a button to the race they chose.
  Google Analytics gets `signin_prompt`, `signin_click` (with `from`) and `signin_skip` for these.
- Google Analytics gets `home_race_start`, `home_race_finish` (with `right`, 0 to 3) and `home_race_again`.

## The 3D race look

- `shared/race3d.css` and `shared/race3d.js` hold the race look: the question card, the place and fuel chips, and the messages. `shared/road3d.js` draws the 3D road. The home page and all the games use them. Each game sets its two colours in a small `<style>` and its scenery with `LOOK={scene:'<game>'}`.
- `shared/road3d.js` is built from `tools/road3d/road3d.js` and three.js 0.180. Change the source, then run `npm i three@0.180 esbuild` in a folder outside the site and `npx esbuild road3d.js --bundle --minify --format=iife --outfile=<site>/shared/road3d.js`, and raise `?v=` where the pages load it.
- `M` in that file is the road length of one race metre, so it sets how large every gap looks. `NEAR` is how far behind a rival can be, in metres, before the car leaves the screen and only the name tag stays.
- Each game's scenery is in `THEME` in that file: `scene` picks what stands beside the road (city, garden, school, blocks, glass, court, avenue, mountain, beach, fort, library, market, lab, stadium or supreme) and `plant` the trees. A new game needs an entry there, or it gets JEE's city.
- Every third right answer in a row is a turbo: flames and a boost from `road3d.js`, the message from `race3d.js`, and the sound `bonus` in each game.
- A device without 3D gets a flat side track, with the car pictures `shared/cars/<colour number>-side.webp`, in the order of `COLORS` in each game.
- `LOOK={…,low:true}` (LLM) lowers the road on a phone when the answers do not fit, before a question has to scroll.
- Question text never goes below 24 px, or 21 px for a passage. A question that needs more room scrolls inside its card, so the cars stay in view.
- To undo this look, revert the commit "3D race look for the other nine games, and turbo" and then "3D race look for JEE Racing and the home page". `jee-racing/old.html` is JEE Racing in its first look, unlisted. Questions are inside each page, so change them in both files while both exist.

## Garage

- `garage/` is the showroom where players see, test drive and choose their car. `shared/garage.js` holds the list of cars, their names and what each one needs (`CARS`), and shows the "New car unlocked" screen.
- Cars are won by right answers (25 cars, 100 to 15,000 in total), by finishing races, by a Daily Race streak (the longest one counts), by beating Hard computers or friends, by finishing 5 races in each of any ten games, and in the Monthly Cup: 400 right answers in one month, with other colours each month. To make a car easier or harder to win, change its `need`. Players keep cars that they have already won.
- Everything is worked out from the progress in `player.js`, so older races count and no Firestore rule is needed. Won cars, the chosen car and the wins are saved in `marks` (`cars`, `pick`, `wins`) and follow the account.
- The road cars look like real kinds of cars, but they are our own designs with our own names. The site is public, so never use real makers' names, badges or exact copies.
- The 3D models are in `tools/road3d/cars.js` (the road cars in `roadcars.js` and `roadcars2.js`), and the showroom in `tools/road3d/garage3d.js`. Both are part of `shared/road3d.js`, so build that again after a change (see "The 3D race look") and then run `tools/road3d/pictures.mjs` for the pictures in `shared/cars/`.
- To add a car: a model in `MAKE` in `cars.js`, a line in `CARS` in `garage.js` with the same id (`kind` puts it under one of the buttons in the garage), its id in `pictures.mjs`, then build. Never rename an id, because players' progress uses it.
- Every car has its own turbo, show-off move and horn (`STYLE` in `garage.js` for names and horns, `tools/road3d/style.js` for the looks). They are only for show: never let a car change metres, fuel, time or questions. The turbo comes with every third right answer in a row, the move with every fifth, at the start line and at the finish. A car that overtakes another one sounds its horn. A new car needs a line in both.
- Friends see each other's cars in live rooms (`car` in the player message) and in challenge links (`&car=`). In practice races the third computer drives the next car that the player could win.
- Google Analytics gets `car_unlock`, `car_pick` and `car_test`, each with `car`.
- A new game needs `car` in `NET`, `players`, `renderTrack` and `raceFriend`, and `vs` in `Player.race`. Copy them from another game.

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
