# Waitlist in Google Sheets

The website's waitlist form saves emails to a Google Sheet. No database, free. Pick one option.

| | Option A: Google Form (recommended) | Option B: Apps Script |
|---|---|---|
| Setup | ~3 minutes, no code | ~10 minutes, paste a script, deploy |
| What you paste into the site | 1 link | 1 URL + 1 secret |
| Skips duplicate emails | No (remove them in the sheet, see below) | Yes |

The website sends the email from its server, so neither link ever reaches visitors' browsers.

## Option A: Google Form (recommended)

1. **Make the form.** Go to [forms.new](https://forms.new). Title: `AionOS Waitlist`. Change the first question to **Short answer**, titled `Email`.
2. **Settings tab > Responses:**
   - Collect email addresses: **Do not collect** (the website sends the email as the answer)
   - **Off:** "Restrict to users in your organisation" and "Limit to 1 response" (both need a Google sign-in)
3. **Responses tab > Link to Sheets** > choose your sheet (or create one). New signups appear there as rows.
4. **Get the pre-filled link.** Three dots (top right) > **Get pre-filled link** > type `test@example.com` in Email > **Get link** > **Copy link**.
5. **Give it to the website.**
   - Local: in `AION-WEBSITE/.env.local` add
     ```
     GOOGLE_FORM_PREFILL_URL=paste-the-copied-link
     ```
   - Live site: Vercel > project `aionos` > **Settings > Environment Variables**, add the same, then redeploy.
6. **Test.** Submit an email on the site. A row appears in the linked sheet within a few seconds.

Duplicates: if someone signs up twice, you'll see two rows. To see each email once, add a new tab with `=UNIQUE('Form Responses 1'!B2:B)`.

## Option B: Apps Script (skips duplicates)

1. In your sheet, open **Extensions > Apps Script**. Delete what's there, paste everything from `waitlist.gs`, **Save**.
2. **Project Settings** (gear) > **Script Properties** > add `SECRET` = a long random string
   (`python -c "import secrets; print(secrets.token_urlsafe(32))"`).
3. **Deploy > New deployment** > gear > **Web app**. Execute as: **Me**. Who has access: **Anyone**.
   Deploy, authorise (Google warns "hasn't verified this app": **Advanced > Go to ... > Allow**; it's your own script), and copy the URL ending in `/exec`.
   "Anyone" only lets people *call* it; without the secret the script refuses to write.
4. In `.env.local` and in Vercel:
   ```
   GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
   GOOGLE_SHEET_SECRET=the-same-secret
   ```
   Changing the script later: **Deploy > Manage deployments > Edit > New version**, so the URL stays the same.

If both are set, the Form (Option A) is used.

## Privacy

The sheet holds people's email addresses. Keep its sharing **Restricted** (never "Anyone with the link"). Don't put the sheet link, form link or secret in code, commits or chats: only in `.env.local` and Vercel. Use the emails only for what the form promises: one email when the first build is ready.
