# Workout log

A web app for writing a training plan and logging every session: weights, reps and sets, cardio and padel. It also tracks body weight, measurements and steps, and uses Claude AI for exercise search, plan reviews, plan building and workout summaries. It's built for a phone at the gym and works on a computer too.

**📘 User manual (PDF, with pictures): [docs/Workout-log-manual.pdf](docs/Workout-log-manual.pdf)**

<p>
<img src="docs/images/01-train.png" width="200" alt="Train screen">
<img src="docs/images/04-workout.png" width="200" alt="A workout in progress">
<img src="docs/images/10-body-map.png" width="180" alt="Body map">
<img src="docs/images/17-weekly-report.png" width="180" alt="Weekly report">
</p>

The whole app is one file, [`index.html`](index.html) (HTML, CSS and plain JavaScript). It has no build step. The only thing it loads from outside is the jsPDF library, and only when you save the plan as a PDF.

## Features

### Plan
- Training days (for example Push / Pull / Legs) with exercises, sets, reps, starting weight and rest. Days and exercises can be added, reordered (↑ ↓) and deleted (two taps, with Undo).
- **Rep ranges** such as `8-12` with double progression: one more rep each time, then more weight once every set reaches the top of the range.
- A **weight step** per exercise (for example 1 kg for dumbbells), plus a default.
- **Supersets:** link an exercise to the next one (A1, A2).
- **Cardio exercises** with minutes, distance and calories.
- **Exercise suggestions** as you type, by name, muscle ("upper chest"), equipment ("cable") or Persian ("سیم کش"), from about 230 exercises. **Search with AI** finds anything else.
- **AI plan builder:** choose days, time, goal, experience, equipment and focus, and Claude writes a plan you preview, then replace, add or discard.
- **What your plan trains:** a front and back body map coloured by weekly sets per muscle group, bars per group, and an optional AI review.

### Train
- **Weekly goal** (1–7 days) with circles and a **streak** of weeks in a row.
- **Breaks:** sick (orange), travel (pink) and rest (light green). The streak is kept, the week's goal is lowered, and the first workout after 10+ days off starts lighter.
- **Calendar:** month view (default) and a 12-week grid, with colours for training, records, padel and breaks, plus a one-line monthly summary. Tap a day to see it or to log a missed workout.
- **Steps** typed by hand (Garmin sync isn't possible for free).
- **Padel** card and **Log an earlier workout** for past days.

### During a workout
- Sets are pre-filled from last time and the rep-range target. Tick a set when it's done.
- **Silent rest timer** (+15 s / Skip); the bar flashes yellow when rest is over, so music is never interrupted.
- **New record** alerts (heaviest ever, best set, most reps at a weight).
- **How to:** an animated figure of the movement with form tips (217 of 240 library exercises).
- Per exercise: **History** (best set, mini chart, last sessions, "Use"), **Swap** to a same-muscle exercise, notes that come back next time, add/remove sets, move up/down, remove.
- Supersets with "Next: A2" prompts, cardio with pace, and **Cancel** (two taps) to throw a workout away.
- Finished exercises fold to one line. A workout in progress survives closing the app.
- **AI coach summary** when you finish (can be turned off).

### History, Body, Progress
- **History:** every workout (edit, delete with Undo), its coach summary, and the list of breaks.
- **Body:** body weight (trend, 7-day average, goal), measurements (waist, chest, arm… with charts) and steps (30-day chart, goal).
- **Progress:** weekly report compared with the week before (with an optional Claude comment), cardio and sports, and lift charts (estimated 1RM, top set, volume, reps) with personal records.
- Sections fold to one line so pages stay short.

### Saving and moving data
- **All data (CSV, zip):** plan, workouts, body weight, steps, measurements, breaks, custom exercises and settings as separate spreadsheets.
- **Plan as PDF**, **Plan (CSV)**, **History (CSV)**, and body weight, steps and measurements as CSV.
- **Full backup** (JSON) that restores everything exactly.
- **Import or restore:** reads the zip, any of its CSVs (also edited in Excel or Numbers, with semicolons, decimal commas, day/month dates, kg or lb), or a backup. Choose **Add to my data** (no duplicates) or **Replace**.

### General
- kg / lb switch (distances in km or miles, measurements in cm or inches). Data is stored in kg, km and cm.
- Decimal comma accepted everywhere (`7,5`).
- A loading screen while data loads. Example data is shown only to a new, empty account.

## Running it

- **As a Claude artifact (how it's used now):** data saves to the viewer's own Claude account through the artifact `db` capability, which is private to each person. AI features use that person's Claude account.
- **Anywhere else:** open `index.html` in a browser, for example via GitHub Pages. Data is then saved in that browser's `localStorage`, and the AI features and account sync aren't available.

## Install as an app

- **Computer (Mac, Windows, Linux):** open the app in the Claude desktop app and tap **Install as app** at the top. It gets its own window and the dumbbell icon; the button then says **Open app**.
- **iPhone:** Claude can't install artifacts as standalone apps on phones, so use the Home Screen shortcut below. The round buttons at the top of the iPhone Claude app (close, comment, share, ⋯) belong to Claude and stay.

## App Store (planned)

The plan for publishing Workout log as a real iPhone and Android app, built from Windows 11 without a Mac, is in [docs/APP-STORE-GUIDE.md](docs/APP-STORE-GUIDE.md).

## Home Screen icon (iPhone)

`assets/icon-1024.png` is the app icon. To use it:

1. Save `icon-1024.png` to Photos or Files.
2. In the **Shortcuts** app, tap **+**, add the action **Open URLs**, and paste the app's link.
3. Tap the shortcut's name at the top, choose **Add to Home Screen**, tap the small icon, pick the saved picture, and name it "Workout log".

## Project files

| Path | What it is |
|------|------------|
| `index.html` | The whole app |
| `docs/Workout-log-manual.pdf` | User manual with screenshots |
| `docs/manual-source.html` | Source of the manual (print it to PDF to update) |
| `docs/images/` | Screenshots used in the manual and this README |
| `docs/APP-STORE-GUIDE.md` | Step-by-step plan for the App Store and Google Play |
| `docs/REQUIREMENTS.md` | Every request from the owner, word for word, with its status |
| `CHANGELOG.md` | What changed in each version |
| `assets/` | App icon |

## Third-party code and assets

- **three.js** (MIT licence, `vendor/THREE-LICENSE.txt`): 3D rendering for the How to animations.
- **human-muscle-rig** 1.1.0, the muscular figure in How to (`assets/muscle-rig.js`: the lighter model plus the metadata it needs, packed as a JS file). human-muscle-rig © 2026 Robin Neubauer, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted from BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/). Source: https://github.com/robin38n/human-muscle-rig. Changes: posed from the app's exercise poses and recoloured to highlight working muscles. The credit is also shown under every 3D figure in the app.
- **meshopt decoder** (MIT, part of three.js, `vendor/jsm/libs/meshopt_decoder.module.js`): unpacks the compressed model.
- **X Bot** (backup figure, used only if the muscle model can't load) character by Mixamo (Adobe), taken from the three.js examples (`assets/xbot.glb`, packed as `assets/xbot-model.js`). Mixamo characters are free to use in apps; before publishing on the App Store, download X Bot from mixamo.com with your own free Adobe account and replace the file.
