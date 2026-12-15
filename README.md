# GDFC Christmas Tournament ⚽🎄

A live scoreboard for the tournament. Refs tap a game, enter the score and penalties, and the fixtures and league tables update on everyone's phone straight away.

- **Top row** (6 teams) play a round robin on pitches 1–3.
- **Bottom row** (6 teams) play a round robin on pitches 4–6.
- There are 5 rounds of 6 games (30 games in all), and every team plays the other 5 in its row once.
- **Points:** win 3, draw 1, loss 0, plus 1 per penalty scored (2 each per game), so a team can get at most 5 points from a game.
- **Table order:** points, then goal difference, then goals scored.

The site is hosted on GitHub Pages. Scores are stored in a free Firebase Realtime Database.

---

## Setup (about 10 minutes, one time)

### 1. Create the Firebase database

1. Go to <https://console.firebase.google.com> and sign in with a Google account.
2. Click **Create a project**, name it, e.g. `gdfc-tourney`, and click through the steps. You can turn Google Analytics off.
3. In the left menu, open **Build → Realtime Database** and click **Create Database**. Pick a location such as *europe-west1*, then choose **Start in locked mode**.
4. Open the **Rules** tab, delete what's there, paste in the contents of [`database.rules.json`](database.rules.json), and click **Publish**.
   These rules let anyone read scores and enter or clear a result for a real fixture, but nothing else.
5. Click the ⚙️ cog next to *Project Overview*, open **Project settings**, scroll down to **Your apps** and click the **`</>`** (Web) icon. Give it any nickname, leave Hosting unticked, and click **Register app**.
6. Firebase shows a `firebaseConfig = { ... }` block. Copy its values into [`firebase-config.js`](firebase-config.js).
   Check that it includes `databaseURL`. If it doesn't, copy the URL shown at the top of the Realtime Database page, e.g. `https://gdfc-tourney-default-rtdb.europe-west1.firebasedatabase.app`.

> The Firebase "apiKey" is safe to publish. It only identifies the project. The database rules are what protect the data.

### 2. Put it on GitHub Pages

1. On <https://github.com>, click **New repository**, name it e.g. `gdfc-tourney`, and set it to **Public**. Free accounts can only use Pages on public repos.
2. On the new repo page, click **uploading an existing file** and drag in all the files from this folder: `index.html`, `tournament.js`, `firebase-config.js`, `database.rules.json` and `README.md`. Then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set the Source to **Deploy from a branch**, choose **main** and **/ (root)**, and click **Save**.
4. After a minute or two the link appears at the top of that page, e.g. `https://<your-username>.github.io/gdfc-tourney/`. Share that link with everyone.

### 3. Test before the day

Open the link on two phones. Enter a score on one; it should appear on the other within a second. Then tap the game again and use **Clear** to reset it.

---

## On the day

- **Refs:** open the link, tap your pitch number at the top so you only see your games, then tap a game to enter goals and penalties.
- **Everyone else:** use the **League Tables** tab.
- The **Up now** badge marks the first round that still has games without a result.
- The dot in the top right shows **Live** when the phone is connected. If the signal drops, scores still save on the phone and sync when it reconnects.
- Anyone with the link can edit scores. To fix a mistake, tap the game and re-enter it. To wipe everything after the event, go to Firebase console → Realtime Database, hover over `matches` and click the bin icon.

## Demo mode

Until `firebase-config.js` is filled in, the page runs in **demo mode** and shows a yellow banner. Scores are kept only in that browser, which is handy for a test run but not shared with anyone.

## Changing teams or colours

Team names and kit colours are at the top of [`tournament.js`](tournament.js).
