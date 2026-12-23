# Hexed Access — one-time setup (about 10 minutes)

This lets you approve new players, see who uses Hexed and revoke anyone. A new
player's Hexed stays off (with no message) until an admin approves them; each
player's username is logged (first and last seen), and admins approve, deny,
revoke or restore players from the **Hexed Access** panel in the game. Admins
get a glowing red notice in the middle of the screen the moment someone new
shows up; it stays until they open the panel.

## 1. Make the Sheet
1. Go to https://sheets.new (signed in to the Google account you want to own it).
2. Name it **Hexed Access** (top left).

## 2. Add the backend code
1. In the Sheet: **Extensions → Apps Script**.
2. Delete everything in the editor, then paste the whole of
   [`hexed-access.gs`](hexed-access.gs).
3. Click **Save** (the disk icon).

## 3. Set your admin key
1. In the Apps Script editor, click the **gear (Project Settings)** on the left.
2. Scroll to **Script Properties → Add script property**.
3. Property: `ADMIN_KEY` — Value: a long secret phrase only you know
   (for example four random words). **Save script properties.**
4. Don't share this key and don't post it anywhere. It's what lets you approve people.

## 4. Deploy it
1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" → **Web app**.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click **Deploy**, then **Authorize access** and allow it (choose your account;
   if Google warns the app isn't verified, click **Advanced → Go to … (unsafe)** —
   it's your own script).
5. Copy the **Web app URL** (it ends in `/exec`).

## 5. Hook it up
Send the Web app URL to Claude (it isn't secret: without your key it can only
log a username and answer "has this player been revoked?"). After it's added:

1. Install the separate admin script (only you need it):
   https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed-admin.user.js
2. In the game, click the Settings gear (bottom right) → **Hexed Access** → type
   your admin key once. You'll see everyone using Hexed, with Revoke / Restore.
   Anyone else who installs the admin script can't do anything without your key.
3. A new player's Hexed does nothing until an admin approves them under
   **Waiting for approval** (then it switches on by itself within a minute).
   Denied players never get it, and aren't told. A revoked player sees
   "Your privileges to Hexed have been revoked..." and Hexed stays off for them.

If you ever change the code, use **Deploy → Manage deployments → edit (pencil) →
Version: New version → Deploy** so the URL stays the same.
