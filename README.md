# Workout log

A web app for writing a workout plan and logging every session: weight, reps and sets, with a rest timer, history, progress charts and personal records.

The whole app is one file, [`index.html`](index.html) (HTML, CSS and plain JavaScript). It has no build step and no dependencies.

## Features

- **AI plan builder:** describe your goal, days, time, equipment and focus; Claude writes a plan you preview and keep.
- **Plan:** training days (for example Push / Pull / Legs), each with exercises, sets, reps, target weight and rest time. Days can be added, renamed, reordered and deleted.
- **Train:** start a day and fill in a sheet of sets.
  - Each set shows what you did last time.
  - Ticking a set starts a rest timer (+15 s / Skip).
  - Suggests a weight increase (2.5 kg / 5 lb) when you hit every rep last time.
  - Add exercises during the workout and write notes.
  - A workout in progress is kept in the browser if the page closes.
- **History:** every workout with its date, duration, sets and volume. Workouts can be edited or deleted, and a delete can be undone.
- **Progress:** a chart per exercise of estimated 1RM (Epley), top set, volume or reps, and a table of personal records.
- **Exercise suggestions:** type a name, a muscle ("upper chest"), equipment ("cable") or a Persian word ("سیم کش") and pick from the list, or keep typing your own name.
- **Save and back up:** plan as PDF, history as CSV spreadsheet, full backup file, and restore from backup (History screen).
- **Body tab:** body weight (trend, 7-day average, goal), body measurements (waist, chest, arms… with charts) and steps.
- **Weekly report:** each week compared with the one before, with an optional Claude comment (Progress screen).
- **Steps:** type your daily steps (e.g. from your watch); see a 30-day chart, averages and a goal.
- **Cardio:** log minutes, distance and calories; pace and speed are worked out for you.
- **Units:** switch between kg and lb at any time. Weights are stored in kg.
- **First run:** example data (a Push/Pull/Legs plan and four weeks of sessions) shows how the app works. Choose "Use this plan" or "Start blank".

## Running it

- **As a Claude artifact:** data saves to the viewer's Claude account through the artifact `db` capability, which is private to each person.
- **Anywhere else:** open `index.html` in a browser. Data is saved in that browser's `localStorage`.

## Docs

- [Requirements](docs/REQUIREMENTS.md): what the app must do, from the owner's requests.
- [Changelog](CHANGELOG.md)

## Home Screen icon (iPhone)

`assets/icon-1024.png` is the app icon. To use it:

1. Save `icon-1024.png` to Photos or Files.
2. In the **Shortcuts** app, tap **+**, add the action **Open URLs**, and paste the app's link.
3. Tap the shortcut's name at the top, choose **Add to Home Screen**, tap the small icon, pick the saved picture, and name it "Workout log".

## Moving your data
History → Save and back up → **All data (CSV, zip)** saves everything as spreadsheets. In a fresh copy of the app, **Import or restore** reads that zip (or any of its CSV files) and brings all the data back.
