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
Reports arrive in Google Analytics as the event `report_question`. The event's page title starts with "REPORT" and holds the game, the reason, the question and the answer.

## Daily Race

One race a day, the same 10 questions for everyone, changing at midnight India time. Each weekday has a theme (`THEMES` in `daily/index.html`).
Questions are in `daily/q/`, one file per week. There are 12 weeks, and then they start again from the first.
`node daily/build.mjs` picks questions from the games' banks for any week file that is missing, and copies the games' explanations into all of them. Run it again after adding explanations.
