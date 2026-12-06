# Waitlist in Google Sheets

The website's waitlist form saves emails to a Google Sheet. No database needed, and it's free.

How it works: a small Apps Script (`waitlist.gs`) turns your sheet into a private web address. The website sends `{ secret, email, source }` to it, and the script adds a row: **Time | Email | Source**. The same email is never added twice. The secret makes sure only your website can write to the sheet.

## Setup (about 10 minutes, once)

1. **Make the sheet.** Go to [sheets.new](https://sheets.new) and name it `AionOS Waitlist`.
2. **Add the script.** In the sheet, open **Extensions > Apps Script**. Delete what's there, paste everything from `waitlist.gs`, and click **Save**.
3. **Set the secret.** In Apps Script, open **Project Settings** (gear icon) > **Script Properties** > **Add script property**:
   - Property: `SECRET`
   - Value: a long random string. One way to make one: run `python -c "import secrets; print(secrets.token_urlsafe(32))"`.
4. **Deploy.** Click **Deploy > New deployment** > gear icon > **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy**, allow access with your Google account, and copy the **Web app URL** (it ends in `/exec`).

   "Anyone" only means anyone can *call* the address. Without the secret, the script refuses to write anything.
5. **Give the website the URL and secret.**
   - Local: add to `AION-WEBSITE/.env.local`:
     ```
     GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
     GOOGLE_SHEET_SECRET=the-same-secret-as-step-3
     ```
   - Live site: Vercel > project `aionos` > **Settings > Environment Variables**, add the same two, then redeploy.
6. **Test.** Submit an email on the site. A row appears in the `Waitlist` tab within a second or two.

## If you change the script later

Use **Deploy > Manage deployments > Edit (pencil) > Version: New version**, so the URL stays the same.

## Privacy

The sheet holds people's email addresses. Keep it private (don't use "Anyone with the link" sharing), and only use the emails for what the form promises: one email when the first build is ready.
