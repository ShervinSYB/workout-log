# Requirements

This file collects the owner's requests. Each new request is added here, then built.

## R1: Original request (2026-12-10)

> "I want to design a web app or application that I can write my workout plan in it and record the weight and repetition and so on."

| ID | Requirement | Status |
|----|-------------|--------|
| R1.1 | Write a workout plan: days, exercises, sets, reps, weight | Done |
| R1.2 | Record weight and reps for each set during a workout | Done |
| R1.3 | Keep a history of past workouts | Done |
| R1.4 | Show progress over time and personal records | Done |
| R1.5 | Save data so it is there next time | Done (Claude account, or browser storage) |
| R1.6 | Work on a phone (iPhone) | Done |

## R2: Bug reports (2026-12-10)

| ID | Problem | Status |
|----|---------|--------|
| R2.1 | The iPhone keyboard was very slow while typing the plan | Fixed: the screen no longer redraws while a box is being typed in |
| R2.2 | Adding an exercise cleared the typing straight away | Fixed: an older saved copy no longer overwrites newer edits, and the add-exercise box keeps its text |

## R3: Project on GitHub (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R3.1 | Keep the code in the owner's GitHub account as a project | Done (github.com/ShervinSYB/workout-log) |
| R3.2 | Keep the owner's requirements with the code | Done (this file) |

## R4: Exercise name suggestions (2026-12-10)

> "Can you make auto correct options for the exercises I am trying to write? So when I am trying to write upper chest then it shows upper chest dumbbell, barbell, fly (cable machine) … or if I wanted to type something else I still can do it."

| ID | Requirement | Status |
|----|-------------|--------|
| R4.1 | Show suggestions while typing an exercise name (plan, workout, "add an exercise") | Done |
| R4.2 | Search by muscle, e.g. "upper chest" → incline dumbbell press, incline barbell press, incline dumbbell fly, low-to-high cable fly … | Done |
| R4.3 | Search by equipment: dumbbell, barbell, cable (cable machine / cable crossover = دستگاه سیم‌کش), machine | Done |
| R4.4 | Persian words also work, e.g. سیم کش, سینه, دمبل, پشت بازو | Done |
| R4.5 | Free text still allowed: suggestions never replace what you type unless you tap one | Done |
| R4.6 | Exercises you have used before are suggested first | Done |

## R5: Bug report (2026-12-10)

| ID | Problem | Status |
|----|---------|--------|
| R5.1 | Tapping a suggestion on iPhone did not add the exercise; the list just disappeared | Fixed: the list now reacts to the touch itself, before the keyboard closes and the page moves |
| R5.2 | Searching a muscle (e.g. "hamstr") listed exercises that only partly train it first | Fixed: matches on the muscle rank above matches on extra keywords |
| R5.3 | Plan exercise names and new exercises were not saved; the typed text and new rows disappeared | Fixed: data loaded from the account is read-only, so the app now edits a copy of it. Before, every edit after the first load was silently ignored |

## R6: Decimal comma (2026-12-10)

| ID | Problem | Status |
|----|---------|--------|
| R6.1 | Typing "7,5" kg on the iPhone keypad (which has a comma, not a dot) became 75 | Fixed: weight boxes accept both comma and dot, and show weights with the phone's own decimal mark |

## R7: Clearer labels (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R7.1 | Explain the outlined square in the 12-week grid (it is today) | Done: all seven days labelled, legend says "Outlined: today" |
| R7.2 | Show "no weight set" instead of "BW" when an exercise has no weight; keep "BW" for real bodyweight exercises (pull-up, dip, push-up, plank…) | Done |
| R7.3 | The three figures on the Train screen should not wrap awkwardly on a phone | Done: always three columns, shorter labels |

## R8: Muscles each plan trains (2026-12-10)

> "Based on the exercises and AI, the app should say which muscles each plan is attacking."

| ID | Requirement | Status |
|----|-------------|--------|
| R8.1 | Each plan day shows the muscles it trains, with sets per muscle (main muscles highlighted, secondary muscles count as half a set) | Done (Plan and Train screens) |
| R8.2 | The whole plan shows weekly sets for 10 muscle groups, with the usual 10–20 sets range shaded, and names groups that are missing or low | Done |
| R8.3 | An AI review (Claude) works out muscles for exercises the library doesn't know, describes each day, and gives 3–5 suggestions | Done (on a button; saved with the plan) |

## R9: Reorder exercises (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R9.1 | Move exercises up and down inside a plan day (days could already be moved) | Done: ↑ and ↓ buttons on every exercise in the Plan |

## R10: More exercises (2026-12-10)

> "There are a lot of moves that are not in your suggestion database, for example hammer grip dumbbell front raise."

| ID | Requirement | Status |
|----|-------------|--------|
| R10.1 | A much bigger exercise library, including grip, angle, equipment and single-arm/leg variations | Done: about 225 exercises (was 86), including Hammer grip dumbbell front raise |
| R10.2 | Find exercises that still aren't in the library | Done: "Search with AI" at the end of the suggestion list asks Claude for matching exercises with their muscles |
| R10.3 | Exercises found with AI are remembered for later searches and the muscle chart | Done |
| R10.4 | Similar words match each other: single/one arm, hammer/neutral grip, underhand/reverse | Done |

## R11: Bug report (2026-12-10)

| ID | Problem | Status |
|----|---------|--------|
| R11.1 | "Search with AI" asked to allow Claude, then nothing happened | Fixed: the permission window took focus away and closed the list, so the answer was thrown away. Results now show even when the box has lost focus, and errors are shown with a way to try again |
| R11.2 | Show Persian names of exercises next to the English ones | Cancelled by the owner (not needed) |

## R12: AI search always visible (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R12.1 | Show "Search with AI" as soon as the cursor is in an exercise box, before typing | Done: shown with up to 5 recently used exercises; tapping it while empty explains to type or describe the move first |
| R12.2 | Keep the AI option visible while typing | Done: shown for any text (was 3+ letters) and pinned to the bottom of the list |

## R13: Long exercise names (2026-12-10)

| ID | Problem | Status |
|----|---------|--------|
| R13.1 | Long names (e.g. "Overhead cable triceps extension") were cut off in the plan's exercise box on a phone | Fixed: on phones the name gets the whole row; ↑ ↓ × sit beside the numbers |
| R13.2 | Same on the workout sheet | Fixed: "Remove exercise" moved to the bottom of each exercise so the name has the full width |
| R13.3 | Number boxes must still fit values like 150 and 112,5 on narrow phones | Done (checked at 360 and 390 px wide) |

## R14: Save and back up (2026-12-10)

Claude's own Export / Print menu opened a PDF on iPhone and closed it without saving. That menu is part of Claude, not the app, so the app now saves its own files.

| ID | Requirement | Status |
|----|-------------|--------|
| R14.1 | Save the plan as a PDF: days, exercises, sets, reps, weight, rest, muscles per day, weekly sets per muscle group, AI review | Done ("Plan as PDF" on History, "Save as PDF" on Plan) |
| R14.2 | Save the history as a spreadsheet: one row per set with date, day, exercise, weight, reps, volume, notes | Done (CSV; opens in Excel, Numbers, Google Sheets) |
| R14.3 | Full backup of plan, history and settings, and restore from it | Done ("Full backup" and "Restore from backup"; restore asks for confirmation and replaces current data) |

## R15: Home Screen icon (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R15.1 | A proper app icon instead of Claude's generic chart symbol | Done: `assets/icon-1024.png` (source `assets/icon.svg`), added to the Home Screen with the iPhone Shortcuts app |

## R16: Tap a day in the 12-week grid (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R16.1 | Tapping a day in the grid shows that day's workout(s): exercises, sets, records, notes, with Edit and Delete | Done |
| R16.2 | A day without a workout says so; for past days you can log a workout for that date (any plan day or empty) | Done |

## R17: Months in the calendar (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R17.1 | Month names above the 12-week grid; tapping one opens that month | Done |
| R17.2 | A month view: calendar with date numbers, trained and record days coloured, ‹ › to change month, totals for the month, tap a day to see its workout | Done |
| R17.3 | Month buttons to jump to any month (last 12 months, or back to the first workout) and back to "16 weeks" | Done |

## R18: 12 weeks instead of 16 (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R18.1 | Show the last 12 weeks in the grid, with bigger squares | Done |
| R18.2 | The calendar opens on the current month by default; "12 weeks" is one tap away | Done |
| R18.3 | Only two buttons above the calendar, "12 weeks" and "Month" (no row of past months); ‹ › move to the previous / next month without limit, including future months | Done |

## R19: Body weight tracking (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R19.1 | Log body weight with a date (default today); one entry per day, saving again replaces it | Done (Progress screen) |
| R19.2 | Show current weight, change since the previous entry, change over 30 days, and 7-day average | Done |
| R19.3 | Chart of weight over time with a 7-day average line (from 5 entries) | Done |
| R19.4 | Optional goal weight shown on the chart, with how much is left to lose or gain | Done |
| R19.5 | List of entries with edit and delete (with undo) | Done |
| R19.6 | Quick link on the Train screen showing the latest weight | Done |
| R19.7 | Body weight in the full backup / restore and as its own CSV | Done |
| R19.8 | kg and lb, decimal comma or dot | Done |

## R20: Reorder during a workout (2026-12-10)

| ID | Request | Status |
|----|---------|--------|
| R20.1 | Move exercises up and down during a workout (e.g. when a machine is busy), keeping the sets already entered | Done: "↑ Up" and "↓ Down" under each exercise; only that workout changes, not the plan |

## R21: Notes per exercise (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R21.1 | Add a note to each exercise during a workout ("+ Add note") | Done |
| R21.2 | Last time's note is filled in next time for that exercise (good for setup like seat height); it can be edited or cleared | Done |
| R21.3 | Notes show in History and in the calendar day view, and are in the CSV ("Exercise note" column) and backups | Done |

## R22: Rep ranges and double progression (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R22.1 | Reps in the plan can be a range: type "8,12" or "8-12" (the iPhone number keypad has a comma but no dash); a single number still works | Done |
| R22.2 | With a range, the workout sheet suggests one more rep per set than last time, up to the top of the range | Done |
| R22.3 | When every set reaches the top of the range, suggest adding the weight step and starting again at the bottom of the range | Done |
| R22.4 | Weight step per exercise (blank = default), plus a default weight step for the whole plan (2.5 kg / 5 lb) | Done |
| R22.5 | Suggestions only pre-fill the boxes; the owner can always type their own weight and reps, and what is typed is saved | Done |

## R23: Record alerts during a workout (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R23.1 | When a ticked set beats the best for that exercise, show "New record!" straight away | Done |
| R23.2 | Record kinds, checked in order: heaviest weight ever; best set ever (highest estimated 1RM); most reps at that weight or heavier | Done |
| R23.3 | Mark the set (yellow set number), explain it under the sets, and count records in the top bar and the finish message | Done |
| R23.4 | Save the record with the workout so History shows the Record tag | Done |
| R23.5 | The first time an exercise is logged does not count as a record | Done |
| R23.6 | During a workout, messages appear at the top, just under the workout bar, so they don't cover the sets; record messages are yellow | Done |

## R24: Exercise history during a workout (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R24.1 | A "History" button on each exercise in the workout sheet opens its past sessions inside the card | Done |
| R24.2 | Show the best set ever with its date, a mini chart (estimated 1RM per session, or total reps for bodyweight), and the last 8 sessions with notes | Done |
| R24.3 | "Use" copies a past session's weights and reps into today's sets (ticked sets are kept); every box stays editable | Done |

## R25: Cardio entries (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R25.1 | Log cardio as minutes, distance and calories (all optional) instead of weight × reps | Done |
| R25.2 | Cardio exercises are recognised automatically (treadmill, bike, rowing, elliptical, stair climber, running, walking, cycling, swimming…); any exercise can be switched with the "Cardio" button in the plan | Done |
| R25.3 | Pace and speed worked out from minutes and distance; last time's numbers pre-filled | Done |
| R25.4 | Cardio appears in History, the day view, exercise History ("Use" copies it), the top bar, the CSV (Minutes, Distance, Calories) and backups | Done |
| R25.5 | Progress shows cardio for the last 30 days: sessions, time, distance and longest per activity | Done |
| R25.6 | Distance in km with kg, miles with lb; decimal comma or dot | Done |

## R26: Steps (2026-12-10)

Garmin Connect can't be connected for free (the only connector, athletedata, is a paid third-party service) and the Garmin Connect app has no steps export, so steps are typed in by hand.

| ID | Requirement | Status |
|----|-------------|--------|
| R26.1 | Type daily steps with a date (default today) on the Train screen and on Progress; one entry per day, saving again replaces it | Done |
| R26.2 | Progress shows the latest day, 30-day average, days at goal (or best day), and a bar chart of the last 30 days with the goal line | Done |
| R26.3 | Optional daily step goal | Done |
| R26.4 | Edit and delete entries (delete can be undone); the calendar day view shows that day's steps | Done |
| R26.5 | Steps CSV export and included in the full backup / restore | Done |
| R26.6 | Garmin Connect sync | Not possible for free (see above) |
| R26.7 | On iPhone the date box in the Steps card ran past the card's edge and sat higher than the Steps box | Fixed: date boxes everywhere drop Safari's built-in minimum width and use the same height as other boxes |

## R27: Body map of muscles (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R27.1 | Front and back body drawing on the Plan screen, each muscle coloured by weekly sets: grey none, blue under 10, red 10–20, yellow over 20 | Done |
| R27.2 | Switch between the plan ("Plan") and what was actually logged ("Last 7 days") | Done |
| R27.3 | Tap a muscle to see its sets and which exercises train it | Done |
| R27.4 | The map coloured each shoulder head separately while the bar showed the Shoulders group, so they disagreed | Fixed: map regions take the colour of their muscle group (as in the bars); tapping shows the muscle's own sets and the group total |
| R27.6 | Figure looked bulky compared with anatomy charts | Redrawn in anatomy-chart style: athletic proportions, muscles fitted together with thin lines, fibre texture, skin-coloured joints, hands and feet; four-part thigh, two-part calves, diamond trapezius, wide lats |
| R27.5 | A more realistic figure | Done: human proportions, rounded shoulder caps, curved chest, six-pack, obliques, two-part quads and hamstrings, V-shaped back, two-headed calves, soft shading |

## R28: AI coach summary after a workout (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R28.1 | When a workout is finished, Claude writes 2–3 sentences comparing it with last time (same plan day, or the last time each exercise was done) and one "Next time:" tip | Done |
| R28.2 | The summary is saved with the workout and shown in a "Coach" box in History and the calendar day view, with "Redo" | Done |
| R28.3 | Older workouts get "Summarize with AI" | Done |
| R28.4 | A switch next to "Finish workout" turns automatic summaries off | Done |
| R28.5 | "Save and back up" on History folds into one line so the latest workout is visible first | Done |

## R29: Padel and other sports (2026-12-10)

| ID | Requirement | Status |
|----|-------------|--------|
| R29.1 | Log padel sessions: minutes, calories (optional) and a note such as the score | Done ("Log padel" card on the Train screen) |
| R29.2 | Sports skip the distance box; last time's minutes are pre-filled | Done |
| R29.3 | Padel days count as trained in the calendar and appear in History, the CSV, the coach summary and "Cardio and sports" on Progress | Done |
| R29.4 | Other sports in the library: tennis, squash, badminton, table tennis, football, basketball, volleyball (Persian names searchable) | Done |
| R29.5 | Log a missed padel day from the calendar day view | Done |
| R29.6 | Padel (and other sport) days are light blue in the calendar; a day with both lifting and padel is split red and blue | Done |

## R30: Rest timer sound (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R30.1 | Three short beeps when the rest time is over (rest starts when a set is ticked; length = the exercise's rest time, or the default) | Done |
| R30.2 | "+15s" moves the beeps, "Skip", finishing or discarding cancels them | Done |
| R30.3 | "Sound on / Sound off" button in the workout bar, remembered; turning it on plays a test beep | Done |
| R30.4 | The beep was not heard on iPhone | Fixed: the beep is now a short audio file played like media (ignores the silent switch, uses media volume), prepared when a set is ticked; Web Audio is only a fallback |
| R30.5 | Limit: no beep while the phone is locked or the app is in the background (web page limit) | Noted |
| R30.10 | With the clip started at the tap, tapping done stopped the music and it didn't resume | Resolved by removing sound completely (R30.11) |
| R30.11 | Remove the beep completely so music is never interrupted; the user watches the timer | Done: no sound, no speaker button, no "Rest beep" setting; the workout bar flashes yellow when rest is over |
| R30.9 | Still no beep (third exercise, music playing, not silent) | Changed: inside the Claude app iPhone only lets a page start sound during a tap, so the beep started later was blocked. Now ticking a set starts one clip at the tap: silence for the rest time, then the beeps; +15s restarts it; Skip, Finish and Discard stop it |
| R30.8 | With mix mode, music kept playing but no beep was heard | Changed: an inaudible tone keeps the page's sound ready during rest; new setting "Rest beep" in the Plan: "Mix with music" (default; needs the silent switch off) or "Always beep" (ignores the silent switch, pauses music) |
| R30.7 | With the notification-type sound, music still stopped and didn't resume | Changed: the beep now uses the "mix with other audio" mode (ambient), which plays on top of music without interrupting it; it follows the silent switch. Turning sound off leaves only the yellow flash |
| R30.6 | The beep stopped music completely, and then didn't play | Changed: the beep is now a short notification-type sound that plays over music (lowering it briefly) instead of taking over; nothing is played when a set is ticked; the workout bar also flashes yellow when rest is over |

## R31: Cancel a workout from the top (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R31.1 | A "Cancel" button in the workout bar at the top, always in reach; tap twice to confirm; nothing is saved to History | Done |
| R31.2 | The sound on/off button becomes a speaker icon so the bar fits on narrow phones | Done |

## R32: Weekly report (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R32.1 | Weekly report at the top of Progress (Monday to Sunday), "This week so far" by default, ‹ › for other weeks | Done |
| R32.2 | Shows workouts, weight lifted, padel/sport minutes, records, average steps (and days at goal), body weight change, cardio minutes, records by exercise, sets per muscle group and groups not trained | Done |
| R32.3 | Compares each figure with the week before (▲ ▼) | Done |
| R32.4 | "Ask Claude about this week": a short comment and a tip for next week, saved per week (last 12 weeks kept) | Done |
| R32.5 | On Monday and Tuesday a banner on Train says last week's report is ready and opens it | Done |

## R33: Weekly goal and streaks (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R33.1 | Weekly goal of training days (1–7, default 3), changed with − / + on the Train screen; lifting, padel and cardio days all count, one per date | Done |
| R33.2 | "X of Y days this week" with circles that fill in, days left this week | Done |
| R33.3 | Streak of weeks in a row that met the goal, and best streak; the current week doesn't break the streak until it ends | Done |
| R33.4 | Each past week is judged by the goal that was set at the time | Done |
| R33.5 | Yellow "Weekly goal reached!" message when a workout completes the goal; the weekly report shows met / missed | Done |

## R34: Supersets (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R34.1 | In the plan, "Superset ↓" links an exercise to the next one; chains of 3+ allowed; labelled A1, A2 (B1, B2…) with a blue bar | Done |
| R34.2 | In a workout, linked exercises sit in one "Superset A" box | Done |
| R34.3 | No rest between exercises in a superset: ticking a set shows "Next: A2 … set N"; ticking the last exercise starts the rest timer with that exercise's rest time | Done |
| R34.4 | ↑ ↓ move a whole superset together (plan and workout); "Unlink" in a workout unlinks for that workout only | Done |
| R34.5 | History shows A1/A2 labels; records, volume, body map and coach summary count each exercise as before | Done |

## R35: Bug report (2026-12-11)

| ID | Problem | Status |
|----|---------|--------|
| R35.1 | "Delete day" turned into a blank red button and the day wasn't deleted | Fixed: on iPhone the tapped button kept a red hover colour, hiding the "Tap again" text (red on red), so the needed second tap wasn't obvious. Two-tap buttons now always show white "Tap again" on red, for 4 seconds |
| R35.2 | The cardio row's "Minutes" placeholder was cut off ("Minu") | Fixed: shows "min" |

## R36: Less scrolling (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R36.1 | Collapse and expand sections on every tab, each with a one-line summary; open/closed state remembered | Done |
| R36.2 | Train: Steps box and calendar fold; plan-day cards show "N exercises" until opened | Done |
| R36.3 | Workout: an exercise folds to a one-line summary once all its sets (or the cardio entry) are ticked; "Show" reopens, "Fold up" closes | Done |
| R36.4 | Plan: each day folds to name, exercise count and main muscles; "What your plan trains" and the help text fold; a new day opens | Done |
| R36.5 | History: each workout folds to date, day, sets, weight and Record tag; the newest is open | Done |
| R36.6 | Progress: weekly report open; body weight, steps, cardio and lifts fold with their headline as summary | Done |
| R36.7 | Every section on History, Body and Progress starts folded (newest workout, Body sections, weekly report and lifts were open); remembered open/closed state reset once; Progress folds named "Weekly report" and "Lifts and records" | Done |

## R37: Breaks: sick, travel, rest (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R37.1 | Log a break with type (Sick, Travel, Rest), from–to dates and a note; from the Train tab, or one day at a time from the calendar (adjacent days of the same type join up); past or future | Done |
| R37.2 | Colours in the calendar (month and 12 weeks) and in History: sick orange, travel pink, rest light green | Done |
| R37.3 | Break days lower that week's goal in proportion (e.g. 4 of 7 days off: goal 4 → 2); a full break week pauses the streak instead of breaking it | Done |
| R37.4 | After 10+ days without lifting, weights start lighter: 90% of last time (80% after 21+ days), with a "Welcome back" note; normal progress resumes afterwards; every box stays editable | Done |
| R37.5 | Weekly report and AI coach know about breaks | Done |

## R38: Log a workout for an earlier day (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R38.1 | "Log an earlier workout" on Train: pick a date (yesterday by default) and a plan day, Padel or an empty workout; it opens dated that day | Done |
| R38.2 | Already possible: tap a past day in the calendar ("Forgot to log it?"), or change the Date box on the workout sheet | Done |
| R38.3 | Workouts entered later don't show a misleading duration | Done |
| R38.4 | No rest timer, beeps or superset prompts when logging an earlier day or editing a past workout; record alerts still show | Done |

## R39: Body tab and measurements (2026-12-11)

| ID | Requirement | Status |
|----|-------------|--------|
| R39.1 | New Body tab (Train · Plan · History · Body · Progress) holding body weight, measurements and steps; Progress keeps the weekly report, cardio/sports and lifts | Done |
| R39.2 | Body measurements: choose what to track (neck, chest, waist, hips, arm, thigh, calf; default waist, chest, arm), enter by date, how-to-measure tip under each | Done |
| R39.3 | Card per measurement: latest value, mini chart, change over 30 days and since the first entry; headline shows the first tracked measurement | Done |
| R39.4 | cm with kg, inches with lb; decimal comma or dot; edit/delete entries (delete can be undone) | Done |
| R39.5 | Measurements in backups, a Measurements CSV, and a "Measured" line in the weekly report | Done |

## R40: Swap an exercise during a workout (2026-12-12)

| ID | Requirement | Status |
|----|-------------|--------|
| R40.1 | "Swap" on each exercise in a workout lists up to 8 exercises for the same main muscles (library and AI-found), with what you did last time; exercises already in the workout are left out | Done |
| R40.2 | Or type any exercise (with the usual suggestions and "Search with AI") and tap Use | Done |
| R40.3 | Sets and reps carry over; weight comes from the last time the new exercise was done | Done |
| R40.4 | Sets already done stay under the old exercise; the new one gets the remaining sets | Done |
| R40.5 | This workout only, unless "Also change it in my plan" is ticked | Done |

## R41: Month summary line (2026-12-12)

A full monthly summary was judged unnecessary (the month calendar, weekly report and Body tab already cover it). Instead:

| ID | Requirement | Status |
|----|-------------|--------|
| R41.1 | One extra line under the month calendar: padel/sport time, cardio minutes, records, body weight change, change in the first tracked measurement, average steps, and break days by type; only parts with data are shown | Done |

## R42: Bug report (2026-12-12)

| ID | Problem | Status |
|----|---------|--------|
| R42.2 | On iPhone the exercise menu on Progress stayed open after choosing | Fixed: after the page redraws, focus is no longer put back on menus (or date boxes), which made iPhone reopen them |
| R42.1 | Personal records (and the cardio table) showed numbers without labels on a phone | Fixed: every value is labelled (Best set, Est. max for 1 rep, Sessions, Last done) with the exercise name as a heading |

## R43: No example data flash (2026-12-12)

| ID | Requirement | Status |
|----|-------------|--------|
| R43.1 | While the account data loads, show "Loading your workouts…" instead of example data (an in-progress workout still shows straight away) | Done |
| R43.2 | Once the owner has saved anything, the app remembers it and never shows example data on that device; example data only appears for a truly empty account | Done |

## R44: AI plan builder (2026-12-12)

| ID | Requirement | Status |
|----|-------------|--------|
| R44.1 | "Build with AI" on the Plan tab: days per week, minutes per session, goal, experience, equipment, focus and notes; optionally start from the current plan | Done |
| R44.2 | Claude returns a plan using library exercise names where possible (others get their muscles mapped); rep ranges, rest times and short tips | Done |
| R44.3 | Preview before anything changes: days with muscles, exercises (sets × reps, rest), weekly sets per muscle group and groups not trained | Done |
| R44.4 | "Replace my plan" (two taps, with Undo), "Add these days", or "Discard"; weights filled in from history where available | Done |
| R44.5 | Needs Claude only while building; the saved plan works like a hand-written one | Done |

## R45: App check-up (2026-12-12)

| ID | Check | Result |
|----|-------|--------|
| R45.1 | Code check: syntax, duplicate names, every button has an action | Passed |
| R45.2 | Saved data can't grow without limit (AI library, breaks, weekly comments, goal log are capped) | Passed |
| R45.3 | Long test with slow, delayed saving like the real account: AI plan builder, plan edits, superset, body weight, steps, measurements, break, weekly report, backup, workout with superset, swap, note and cardio, finish, edit, delete and undo, then reload | Passed: everything was still there after reloading |

## R46: Export everything as CSV, and import it into a fresh app (2026-12-12)

> "add both, but what I want also is the possibility to import the csv to a fresh app and get all the data"

| ID | Requirement | Status |
|----|-------------|--------|
| R46.1 | Plan (CSV): one row per exercise with day, type, sets, reps or rep range, weight, rest, weight step, superset, cardio minutes/distance/calories | Done |
| R46.2 | All data (CSV, zip): plan, workouts, body weight, steps, measurements, breaks, custom (AI-found) exercises and settings as separate CSV files in one zip | Done |
| R46.3 | Workouts CSV gains Workout ID, Exercise #, Superset, Record, Start, End, Day ID and AI summary columns, so workouts can be rebuilt exactly | Done |
| R46.4 | Import or restore: takes the zip, one or more of its CSV files, or a full backup; shows what was found and asks before replacing | Done |
| R46.5 | Only the kinds of data in the chosen files are replaced; everything else stays | Done |
| R46.6 | Works with files edited in Excel or Numbers: semicolons, decimal commas, day/month dates, kg or lb, km or miles, cm or inches | Done |
| R46.7 | Tested: export from a full app and import into an empty one gives identical data (10 of 10 records) | Done |

## R47: Add CSV data to what's already in the app (2026-12-12)

> "if i add new data with the csv format the app accepts for logs and such will the app accept it and add the csv data to the log it already has?"

| ID | Requirement | Status |
|----|-------------|--------|
| R47.1 | After choosing files, the import offers **Add to my data** as well as **Replace** | Done |
| R47.2 | Workouts: new ones are added; one with the same Workout ID, or the same date and day name, is not added twice | Done |
| R47.3 | Body weight, steps, measurements: new dates are added; an existing date gets the file's number (measurements merge per body part) | Done |
| R47.4 | Plan: new days are added; for a day with the same name, exercises with the same name are updated and new ones added, others kept | Done |
| R47.5 | Breaks added without duplicates; settings in the file are applied | Done |
| R47.6 | Tested: adding a file with only new rows kept all old data; adding the same file again added nothing | Done |

## R48: README and user manual (2026-12-12)

> "ok now update the read me and also create a help pdf file as a manual for the app with picture"

| ID | Requirement | Status |
|----|-------------|--------|
| R48.1 | README describes everything the app does now, with screenshots and a link to the manual | Done |
| R48.2 | User manual as a PDF with pictures: `docs/Workout-log-manual.pdf` (17 pages, 10 chapters) | Done |
| R48.3 | Manual source and screenshots kept in the repo (`docs/manual-source.html`, `docs/images/`) so it can be updated | Done |

## R49: Install as an app (2026-12-12)

> "lets go with the app idea"

| ID | Requirement | Status |
|----|-------------|--------|
| R49.1 | On a computer, the Claude desktop app can install Workout log as its own app (own window, dumbbell icon); an **Install as app** / **Open app** button shows where available | Done |
| R49.2 | Hide Claude's Share / Comment / people row | Declared, but the iPhone Claude app still shows its own round buttons at the top (close, comment, share, ⋯); a page can't remove those |
| R49.3 | A standalone iPhone app isn't possible: on phones artifacts always open inside Claude. The Shortcuts Home Screen icon stays the way to open it on iPhone | Not possible |

## R50: Publish on the App Store, from Windows 11 (2026-12-12)

> "if I want to have this as an app later and publish it in app store can it be done?" · "I dont have a Mac, I have a windows 11" · "add all of the steps"

| ID | Requirement | Status |
|----|-------------|--------|
| R50.1 | A full step-by-step plan for an iPhone (and optional Android) app built without a Mac: [APP-STORE-GUIDE.md](APP-STORE-GUIDE.md) | Done |
| R50.2 | Turn the app into a Capacitor phone app, with on-device storage, Apple Health steps, a cloud Mac build, TestFlight and store submission | Planned, not started: waiting for the owner's go-ahead and the Phase 0 decisions (AI on or off, sync) |

## R51: Weekly report reminder timing (2026-12-14)

> "prepare it after half a day is passed in the next week, for example i hadnt put the steps of yesterday yet and the report was already there"

| ID | Requirement | Status |
|----|-------------|--------|
| R51.1 | The "report for last week is ready" note on Train shows from **Monday 12:00** until the end of Tuesday (it used to show from Monday 00:00) | Done |
| R51.2 | If Sunday's steps aren't logged, the note says so, with an **Add them** link that opens the steps box set to Sunday | Done |

## R52: Steps title (2026-12-14)

> "this title is misleading. it should be for the last 7 days not this week"

| ID | Problem | Status |
|----|---------|--------|
| R52.1 | The Steps title said "a day this week", but the number is the average of the last 7 days | Fixed: now "Steps: 4,776 a day, last 7 days" |

## R53: Shoulder health warm-up (2026-12-23)

> After reading a post on shoulder injuries from bench pressing: "yes add them to my plan"

| ID | Requirement | Status |
|----|-------------|--------|
| R53.1 | New library exercises: Band external rotation, Prone Y-T raise, Scapular push-up (with their muscles) | Done |
| R53.2 | Chest day and Shoulder day start with a 10-minute warm-up: band external rotation 2×15, face pull (light) or band pull-apart 2×15, prone Y-T raise 2×10, scapular push-up 2×12 | Done (written to the owner's plan) |
| R53.3 | Back day gets a seated cable row, 3×8–12, so pulling sets come closer to pushing sets (21 vs 24 working sets) | Done (written to the owner's plan) |

## R54: Exercise animations (2026-12-23)

> "can you create animation for each exercise?"

| ID | Requirement | Status |
|----|-------------|--------|
| R54.1 | An animated figure showing how to do an exercise, with 2–3 form tips | Done: **How to** button on each exercise during a workout |
| R54.2 | Cover the exercise library | Done: 36 movement types cover 217 of 240 library exercises, including every exercise in the owner's plan. Sports, bikes and a few floor exercises have none |
| R54.3 | Works in dark and light mode and on phone width; respects "reduce motion" (shows start and end positions instead) | Done |
| R54.4 | Bug: in the leg press animation the knee bent backward | Fixed: the knee now bends toward the chest; every figure's knee direction was checked |
| R54.5 | Bug: feet were a fixed line pointing forward (through the leg press platform), with no heel | Fixed: feet sit at a right angle to the shin, with a heel; flat on platforms and floors, toes tucked in push-ups and planks |
| R54.6 | Bug: Seated calf raise was drawn standing; cable woodchopper arms crossed in a tangle | Fixed: a real seated calf raise (pad on knees, feet on a block); woodchopper keeps both hands on the handle and turns the upper body |
| R54.7 | Bug: when arms swing toward the viewer (woodchopper, flies, pec deck, face pull, pull-apart) they folded into a knot | Improved: arms pointing at the viewer are drawn shorter, as seen from the front; the woodchopper passes through a middle pose. A real 3D figure was asked about next |

## R55: 3D exercise figures (2026-12-23)

> "couldnt you make a 3d?" · "yes start with the 3D for my plan"

| ID | Requirement | Status |
|----|-------------|--------|
| R55.1 | A 3D figure, so arms and legs moving toward or away from the viewer look right | Done: joints are worked out in 3D, nearer parts are brighter and drawn on top |
| R55.2 | Turn the figure by dragging sideways | Done |
| R55.3 | Step 1: every exercise in the owner's plan (29 movement types, 46 plan entries) | Done |
| R55.4 | Step 2: the rest of the library in 3D | Planned; until then other exercises keep the 2D figure |
| R55.5 | Bug: in the 3D figures the feet pointed backward; face pull showed reverse fly tips | Fixed: feet point forward and stay flat on the floor; face pull has its own tips |

## R56: Audit of all animations and tips (2026-12-23)

> "consider these issues as a bug and then test all the other drawings and tips for the same or similar issues"

Automated checks on every figure (start, end and in-between frames): knee direction, toe direction, feet and body through the floor, hands reaching their handle; plus a visual review and a review of every tip.

| ID | Bug found | Fix |
|----|-----------|-----|
| R56.1 | 3D: hands short of the handle in 15 exercises (worst: woodchopper hands separated by up to 39 cm; wall push-up hands not touching the wall) | Every target is now within reach; the woodchopper finds a point both hands reach together. Automated check passes on all 82 exercises shown in 3D (74 library names plus the owner's own exercise names) |
| R56.2 | 3D: wall and leg press platform were solid and hid the body when turned | Now see-through |
| R56.3 | Tips not matching the exercise (e.g. incline press "lower chest", preacher and Bayesian "elbows at sides", chest-supported and seal row "chest up", overhead and push press "sit tall", reverse pec deck showing pec deck tips) | Exercise-specific tips for about 35 exercises |
| R56.4 | Tip matching by name was too loose ("straight-bar pushdown" matched "t-bar row"; "V-bar pushdown" matched pulldown tips) | Matching tightened |
| R56.5 | About 35 library exercises showed a figure of a different movement (e.g. skull crusher as standing extension, glute bridge as bench hip thrust, side plank as front plank, straight-arm pulldown as seated pulldown, cable chest press as bench press, lying and standing leg curl as seated, cable and reverse crunch as floor crunch) | No How to button for these until they get a correct figure |
| R56.6 | Standing dumbbell shoulder press drawn seated; dumbbell overhead extension drawn with a cable | Standing and dumbbell versions added |
| R56.7 | 2D: hip thrust hands through the floor; treadmill, spider curl and kickback hands out of reach | Fixed; automated check passes on all 105 2D exercises |

Library coverage now (240 exercises): 74 in 3D, 105 in 2D, 61 without an animation (sports, cardio machines and the exercises above). Every exercise in the owner's plan is in 3D.

## R57: Muscular 3D figure (2026-12-23)

> "the dummy should be with muscle. why so simple?"

| ID | Requirement | Status |
|----|-------------|--------|
| R57.1 | A muscular body instead of a stick figure: V-shaped torso, shoulder caps, glutes, and arms and legs shaped by their muscles (biceps/triceps, forearms, thighs, calves), correct from any angle | Done |
| R57.2 | Muscle lines: chest, abs and centre line on the front; spine and shoulder blades on the back | Done |
| R57.3 | Working muscles highlighted: main muscles in strong red, helper muscles in light red, from the exercise's muscle data | Done |

## R58: Realistic 3D model (2026-12-23)

> "why cant u design similar to this? a more realistic dummy with muscles?" · "yes go ahead with A"

| ID | Requirement | Status |
|----|-------------|--------|
| R58.1 | A realistic, rigged human model with lighting instead of a drawn figure | Done: X Bot (Mixamo) shown with three.js, posed from the app's own audited exercise poses |
| R58.2 | Working muscles shown on the model | Done: the skin over the working muscles is coloured red (main muscles strong, helpers light) |
| R58.3 | Turn by dragging; equipment (benches, seats, cables, bars, plates) in 3D; hands closed around handles | Done |
| R58.4 | Loads inside Claude's viewer and offline | Done: three.js and the model are bundled with the app (model 1.8 MB, packed as a JS file); the drawn figure shows while it loads and stays if a phone can't do 3D |
| R58.5 | Licences | three.js: MIT (`vendor/THREE-LICENSE.txt`). X Bot: Mixamo character, taken from the three.js examples. Mixamo characters are free to use in apps; before an App Store release, download X Bot from mixamo.com with your own free Adobe account |

## R59: Muscle model for How to (2026-12-23)

> "https://github.com/robin38n/human-muscle-rig I found this one" · "yes start the trial" · "I see that in seated leg press the feet are not in the correct pose" · "yes"

| ID | Requirement | Status |
|----|-------------|--------|
| R59.1 | A realistic muscular body (like anatomy GIFs) in How to, instead of the smooth X Bot | Done: human-muscle-rig 1.1.0 (lighter model, 0.6 MB compressed, 0.85 MB packed) |
| R59.2 | The real working muscles turn red: main muscles strong, helpers lighter | Done: each app muscle group mapped to the model's own muscles (for example Upper chest = clavicular head of pectoralis major) |
| R59.3 | Poses come from the app's audited exercise poses; hands and feet reach the equipment | Done: hands and feet go where the pose puts them, elbows and knees are worked out from there; shoulder blades and collarbones follow the arms using the model's own rules; fingers close round handles |
| R59.4 | Bug: leg press feet hung down instead of resting on the platform | Fixed: feet follow the pose's ankle-to-toe line, so soles sit flat on a floor or a platform |
| R59.5 | All exercises in the plan checked | Done: 46 plan entries (34 different exercises) in dark and light mode, no errors |
| R59.6 | Seated leg press had no muscle data | Fixed: "Seated leg press" added to the exercise library |
| R59.7 | Fallback | If the muscle model can't load, X Bot is used; if 3D isn't available, the drawn figure stays |
| R59.8 | Licence | CC BY 4.0 (commercial use allowed, no share-alike). The required credit is shown under every 3D figure and in the README |
| R59.9 | Bug: on the narrow (neutral) grip pulldown the arms wrapped round the head | Fixed: at the top the hands are in front of the face, and the elbows come down in front of the body |
| R59.10 | The caption under 3D figures still said "Simplified figure" | Fixed: "Red shows the muscles this exercise works; the equipment is red too." |

## Ideas not wanted

| Idea | Decision |
|------|----------|
| Plate calculator (which plates to load on each side of the bar) | Not wanted by the owner (2026-12-10) |
| Warm-up sets, effort per set (RPE), progress photos | Not wanted for now (2026-12-11) |
| Padel stats (wins/losses, hours per month) | Not wanted (2026-12-11) |
| Duplicate a plan day; more than one plan | Not needed for now (2026-12-11) |
| Gym mode (bigger buttons, weight steppers) | Not needed (2026-12-12) |
