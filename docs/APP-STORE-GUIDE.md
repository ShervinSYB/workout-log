# Publishing Workout log on the App Store (from Windows 11)

This is the full plan for turning Workout log into a real iPhone app (and optionally an Android app) and publishing it, **without owning a Mac**.

Status: **planned, not started.** The app keeps working inside Claude until you decide to start. Your data can move over later with **History → Save and back up → All data (CSV, zip)** and **Import** in the new app.

Each step is marked with who does it:
**👤 You** · **🤖 Claude** (code in this repo, guides, texts) · **🍎 Apple website** · **☁️ Cloud Mac** (Codemagic or GitHub Actions, not Apple)

---

## Overview: who does what

| Part | Where | Who |
|------|-------|-----|
| Code (app, build setup, AI server) | This GitHub repo | 🤖 Claude |
| Developer account, app ID, signing certificates | developer.apple.com | 👤 You on 🍎 |
| Store listing, API key, TestFlight, review | appstoreconnect.apple.com | 👤 You on 🍎 |
| Data sync between devices (optional) | iCloud / CloudKit (Apple's cloud) | 🤖 code + 👤 one switch on 🍎 |
| Building and signing the iPhone app | Codemagic or GitHub Actions (a Mac in the cloud) | ☁️, set up once by 👤 with 🤖's guide |
| Testing on your phone | TestFlight app on your iPhone | 👤 You |
| Android version (optional) | Android Studio on Windows 11 + Google Play Console | 👤 You + 🤖 |

---

## Where each part runs

The cloud Mac that builds the app **isn't Apple's**: it's Codemagic or GitHub. Apple's own online services handle the account, signing, testing and store steps.

### 1. Apple's own websites (you, in a browser on Windows) 🍎
- **Apple Developer account** (developer.apple.com): sign up and pay the $99/year.
- **Certificates, Identifiers & Profiles** (also on developer.apple.com): register the app's ID, for example `com.yourname.workoutlog`, and turn on **HealthKit** for steps. The cloud build service can create the signing certificates for you.
- **App Store Connect** (appstoreconnect.apple.com):
  - create the app entry, with name, icon, description, screenshots and privacy answers
  - create an **API key**, so the cloud build can upload new versions for you
  - run **TestFlight** to send test versions to your iPhone
  - **submit for review** and release to the App Store
- **iCloud (CloudKit), optional:** Apple's cloud for storing data. It can sync your workouts between your iPhone and iPad without running your own server. It's free within Apple's limits and set up in the same developer account.

### 2. The cloud Mac: Codemagic or GitHub Actions (not Apple) ☁️
- Builds the iPhone app from the code in this GitHub repo.
- Signs it with your Apple certificate.
- Uploads it to App Store Connect, where it shows up in TestFlight.

You set this up once; after that each new version builds by itself.

### 3. Your Windows 11 PC 👤
- Using the websites above.
- Building the **Android** version in Android Studio, if you want one.

### 4. Your iPhone 📱
- The **TestFlight** app, to install and test each version before release.
- The **Apple Developer** app, if you'd rather sign up from your phone.

### 5. Claude 🤖
- The code in this GitHub repo, the cloud build setup, the store texts and privacy policy, and step-by-step guides for the parts you click through yourself.

**In short:** Apple's cloud handles your account, signing, testing (TestFlight), the store, and optionally data sync (iCloud). The build itself runs on Codemagic or GitHub.

---

## Phase 0: Decisions before starting 👤

- [ ] **AI features in the first version?**
  - *Without AI:* simplest and free to run. AI search, plan builder, coach summary and weekly comment are hidden.
  - *With AI:* needs a small server of your own that calls the Claude API, **paid per use by you** (see Phase 3).
- [ ] **Sync between devices?**
  - *No sync:* data stays on the phone. Back it up with the existing All data export.
  - *iCloud sync:* free within Apple's limits, no sign-in screen, iPhone and iPad only.
  - *Own sync service (for example Supabase or Firebase):* works on iPhone and Android, but needs sign-in and an account with that service.
- [ ] **App name** shown on the store, for example "Workout log". The name must be free on the App Store.
- [ ] **Android too?** It's optional and can come later.
- [ ] **Your country:** the Apple Developer Program isn't available in every country (for example, where sanctions apply). Check that yours is supported before paying.

---

## Phase 1: Apple Developer account 👤 🍎

1. [ ] Make sure your **Apple ID** has two-factor authentication turned on (iPhone → Settings → your name → Sign-In & Security).
2. [ ] Enroll in the **Apple Developer Program** ($99 a year):
   - on iPhone: install the **Apple Developer** app → Account → Enroll now, **or**
   - on Windows: developer.apple.com/programs/enroll in a browser.
   - Choose **Individual** (your own name shows as the seller) or **Organization** (needs a company and a D-U-N-S number).
3. [ ] Wait for the confirmation email. This can take from a few hours to a couple of days.

---

## Phase 2: Turn the web app into a phone app 🤖

All of this happens in this repo; you don't need to install anything.

1. [ ] **Capacitor project:** add `package.json`, `capacitor.config.json` and the `ios/` (and `android/`) folders, with `index.html` as the app.
   - App ID (bundle ID), for example `com.<yourname>.workoutlog`.
   - App name, icon (from `assets/icon-1024.png`) and launch screen.
2. [ ] **Storage on the phone:** replace Claude account storage with on-device storage (Capacitor Preferences or SQLite). Plain browser storage can be cleared by iOS when the phone runs low on space, so it isn't used for the real data.
3. [ ] **Import from the Claude version:** the existing **Import or restore** reads the "All data" zip, so moving your history is one step.
4. [ ] **Apple Health steps:** read daily steps from Apple Health with a HealthKit plugin. Garmin can sync steps into Apple Health, so Garmin steps arrive too. Manual typing stays as a fallback.
   - Adds the Health permission text: *"Workout log reads your daily steps to show them next to your workouts."*
5. [ ] **Hide or switch the Claude-only parts:** the AI features (unless Phase 3 is done) and the desktop install button.
6. [ ] **Saving files:** CSV, PDF and backup use the iPhone share sheet (Capacitor Filesystem and Share plugins).
7. [ ] **Optional iCloud sync** (if chosen in Phase 0): CloudKit for plan, workouts, body weight and measurements.
   - Apple's rules don't allow **Apple Health data in iCloud**, so steps read from Health stay on the phone. Steps you type yourself can sync.
8. [ ] **Phone polish:** safe areas around the notch and home bar, keeping the screen awake during a workout (optional), and the status bar colour.
9. [ ] **Tests:** the existing test scripts adapted to the phone version.

---

## Phase 3: AI server (only if you want AI) 🤖 👤

The app must **never** contain an API key, because anyone could take it out of the app. A tiny server keeps the key safe.

1. [ ] 🤖 Write a small server, for example a Cloudflare Worker or a Vercel function, with three jobs: exercise search, plan building, and summaries. It holds the Claude API key as a secret.
2. [ ] 🤖 Add limits per device (for example 30 AI requests a day) so costs can't run away.
3. [ ] 👤 Create an account at **console.anthropic.com**, add billing, create an **API key**, and paste it into the server's secret settings (never into chat or code).
4. [ ] 👤 Create a free account with the host (Cloudflare or Vercel) and connect it to this repo. 🤖 writes the steps.
5. [ ] 🤖 The privacy policy (Phase 6) says that workout text is sent to Anthropic for AI features.

Cost: you pay Anthropic per use. Short summaries cost very little each, but it adds up with many users.

---

## Phase 4: Register the app with Apple 👤 🍎

On **developer.apple.com → Certificates, Identifiers & Profiles**:

1. [ ] **Identifiers → +** → *App IDs* → *App* → enter a description and the **bundle ID** from Phase 2 (for example `com.<yourname>.workoutlog`).
2. [ ] Tick the capabilities: **HealthKit** (for steps), and **iCloud** with CloudKit if you chose iCloud sync.
3. [ ] Certificates and profiles: **you don't need to make these by hand.** The cloud build (Phase 5) creates them with the API key below.

On **appstoreconnect.apple.com**:

4. [ ] **Apps → + → New App:** platform iOS, name, primary language, the bundle ID from step 1, and an SKU (any code, for example `workoutlog001`).
5. [ ] **Users and Access → Integrations → App Store Connect API → Team Keys → +:**
   - name it "Cloud build" and give it the **App Manager** role
   - **download the .p8 key file.** It can be downloaded only once, so keep it safe and never put it in the repo
   - note the **Issuer ID** and the **Key ID** shown on that page

---

## Phase 5: Cloud Mac build (one-time setup) 👤 ☁️ 🤖

Choose **one**.

### Option A: Codemagic (recommended, simplest)

1. [ ] 👤 Sign up at **codemagic.io** with your GitHub account and allow access to `workout-log`.
2. [ ] 👤 In Codemagic: **Teams → Integrations → Developer Portal → Connect**, then enter the Issuer ID, Key ID and the .p8 file from Phase 4.
3. [ ] 🤖 Add `codemagic.yaml` to the repo. It:
   - installs the packages and runs `npx cap sync ios`
   - fetches or creates the signing certificate and profile automatically (App Store distribution)
   - sets the build number automatically
   - builds the `.ipa`
   - uploads it to App Store Connect and sends it to **TestFlight**
4. [ ] 👤 Press **Start new build** in Codemagic, or let it build on each push to `main`.

Codemagic has a free tier of Mac build minutes each month; one build takes roughly 10–20 minutes.

### Option B: GitHub Actions

1. [ ] 👤 In the repo: **Settings → Secrets and variables → Actions**, then add the Issuer ID, Key ID and the .p8 contents as secrets. 🤖 writes the exact names.
2. [ ] 🤖 Add `.github/workflows/ios.yml`, which runs on a GitHub **macOS** machine with fastlane to sign, build and upload to TestFlight.
3. [ ] 👤 Run it from the repo's **Actions** tab.

For private repos, macOS minutes count 10× against GitHub's free minutes, so Codemagic is usually cheaper.

---

## Phase 6: Store listing and privacy 🤖 👤 🍎

🤖 prepares, 👤 pastes into App Store Connect:

1. [ ] **Description, subtitle, keywords, promotional text.**
2. [ ] **Category:** Health & Fitness.
3. [ ] **Screenshots** in the size App Store Connect asks for (currently the 6.9-inch iPhone size). 🤖 makes them from the app with example data.
4. [ ] **Privacy policy page:** 🤖 writes it and hosts it free on GitHub Pages. You paste the link.
5. [ ] **App Privacy questions** ("nutrition label"): what data is collected. Without sync or AI the answer is "Data not collected"; with sync or AI, 🤖 writes the exact answers.
6. [ ] **Age rating** questionnaire, **price** (free or paid) and **countries**.
7. [ ] **Export compliance:** the app uses only standard encryption (HTTPS), so the answer is "no non-exempt encryption". 🤖 sets this in the app's settings so Apple doesn't ask each time.
8. [ ] **Support URL:** for example the GitHub repo or a simple page.

---

## Phase 7: Test with TestFlight 👤 📱

1. [ ] Install **TestFlight** from the App Store on your iPhone.
2. [ ] In App Store Connect → your app → **TestFlight → Internal Testing**, add yourself. Internal testers don't need Apple's review.
3. [ ] Open TestFlight on your iPhone and install Workout log.
4. [ ] Use it at the gym for a week. Check:
   - [ ] plan, workouts, history, body and progress all work
   - [ ] importing your "All data" zip from the Claude version
   - [ ] Apple Health steps (allow access when asked)
   - [ ] exports open in Files and the share sheet
   - [ ] (if chosen) AI features and iCloud sync
5. [ ] Report problems to 🤖. Each fix is a new build (Phase 5), and TestFlight updates it.

---

## Phase 8: Submit for review and release 👤 🍎

1. [ ] In App Store Connect → your app → the version page, choose the TestFlight build.
2. [ ] Check the listing (Phase 6), add notes for the reviewer (🤖 writes them: what the app does and how to test it), and press **Submit for Review**.
3. [ ] Review usually takes one to a few days. If Apple rejects something, paste their message to 🤖 and we fix it.
   - Common issues: **"minimum functionality"** (apps that feel like a website; this app works offline and uses Apple Health, which helps), and a **missing or unclear privacy policy or Health permission text**.
4. [ ] When approved, press **Release**, or choose automatic release.

**Updates later:** 🤖 changes the code → the cloud build makes a new TestFlight build → 👤 tests → submit the new version.

---

## Phase 9: Android, optional (all on Windows 11) 👤 🤖

1. [ ] 👤 Install **Android Studio** on Windows 11.
2. [ ] 🤖 The `android/` folder from Phase 2, plus Health Connect for steps (Android's version of Apple Health).
3. [ ] 👤 Create a **Google Play Console** account ($25, one time).
4. [ ] 👤 Build a signed **app bundle (.aab)** in Android Studio (🤖 writes the steps), or with a cloud build in Codemagic.
5. [ ] 👤 Upload it to Play Console and fill in the listing, data safety form and content rating (🤖 prepares the texts).
6. [ ] New personal Play accounts must first run a **closed test with at least 12 testers for 14 days** before publishing to everyone.

---

## Costs at a glance

| Item | Cost |
|------|------|
| Apple Developer Program | $99 per year |
| Codemagic | free tier of monthly build minutes; pay only if you need more |
| GitHub Actions (alternative) | free minutes included; macOS minutes count extra on private repos |
| iCloud sync | free within Apple's limits |
| AI features (optional) | Claude API, paid per use, plus a free or cheap server host |
| Google Play (optional) | $25 once |

---

## Order of work when you say "start"

1. 👤 Phase 0 decisions and Phase 1 enrollment (the account can take a few days, so start it first).
2. 🤖 Phase 2 (and 3 if AI) in this repo, at the same time.
3. 👤 Phase 4 with 🤖's guide.
4. 👤 + 🤖 Phase 5 build setup, then the first TestFlight build.
5. 👤 Phase 7 testing, 🤖 fixes.
6. 🤖 + 👤 Phase 6 listing, then 👤 Phase 8 submit.
