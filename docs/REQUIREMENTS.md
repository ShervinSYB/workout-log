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
| R7.1 | Explain the outlined square in the 16-week grid (it is today) | Done: all seven days labelled, legend says "Outlined: today" |
| R7.2 | Show "no weight set" instead of "BW" when an exercise has no weight; keep "BW" for real bodyweight exercises (pull-up, dip, push-up, plank…) | Done |
| R7.3 | The three figures on the Train screen should not wrap awkwardly on a phone | Done: always three columns, shorter labels |
