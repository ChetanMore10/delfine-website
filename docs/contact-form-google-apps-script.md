# Contact form: Google Apps Script and Sheets

The React contact form posts to a Google Apps Script Web App. The script validates the inquiry, saves it to a Google Sheet, then attempts to send an email notification. A notification failure does not undo the saved inquiry.

The browser posts through a hidden iframe rather than using an opaque `no-cors` fetch. Apps Script returns an HTML response that sends a small `postMessage` result back to the page. The page accepts responses only from the expected iframe or one of its nested frames, and verifies the response origin and matching submission ID. Opaque sandbox origins are accepted only from that verified frame tree.

Each form payload gets a UUID that Apps Script stores in the existing `ID` column. A retry of the same payload reuses that ID, and Apps Script checks it under a script lock before appending. This prevents a delayed or lost browser confirmation from creating a second row without changing the sheet columns.

## 1. Create the spreadsheet and script

1. Create a Google spreadsheet for contact inquiries.
2. Create a standalone project at [script.google.com](https://script.google.com/).
3. Replace its `Code.gs` contents with [`google-apps-script/Code.gs`](../google-apps-script/Code.gs).
4. In the spreadsheet URL, copy the ID between `/d/` and `/edit`.
5. In Apps Script, open **Project Settings** → **Script Properties** and add:
   - `SPREADSHEET_ID`: the spreadsheet ID.
   - `NOTIFICATION_EMAIL`: the Delfine email address that should receive notifications.
   - `SHEET_NAME` (optional): tab name; defaults to `Contact Inquiries`.
   - `ALLOWED_ORIGINS`: comma-separated exact website origins allowed to receive the response message, with no trailing slashes. For local development, include `http://localhost:5173`. Also include the exact production origin, for example `https://www.example.com`, replacing it with Delfine's deployed website origin.

The script creates the tab and its header row the first time a submission arrives. Store configuration in Script Properties, not in the React app or the script source.

The form submits its current origin as a field. Apps Script checks it against `ALLOWED_ORIGINS` and sends the response to its parent and top-level page with that exact target origin; requests from unlisted origins are not saved.

This deployment handles public contact submissions. Keep its owner-executed, public submission settings unchanged.

## 2. Deploy the Web App

1. Select **Deploy** → **New deployment**, then select **Web app**.
2. Set **Execute as** to your account, so Sheets and Gmail use the script owner’s authorization.
3. Set access to **Anyone** so website visitors can submit without signing in (your Workspace administrator may restrict this).
4. Deploy and authorize the requested spreadsheet and email permissions.
5. Copy the deployed URL ending in `/exec`.

After changing `Code.gs`, publish a new version of the existing deployment: select **Deploy** → **Manage deployments**, edit the Web App deployment, choose **New version**, and select **Deploy**. Keep the existing deployment URL configured in the frontend. Confirm the deployment still executes as your account and allows **Anyone** to access it.

If the form times out or shows no confirmation, open the deployed `/exec` URL in a private/incognito browser window. It should not show a Google “You need access” or 403 page. If it does, change **Who has access** to **Anyone** and publish a new deployment version.

Keep the script owner’s Google account active. Apps Script quotas and your organization’s deployment/access policies apply.

## 3. Configure the React app

In `frontend`, copy `.env.example` to `.env` and set:

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

Replace the example URL with the deployed `/exec` URL, then restart the Vite development server or rebuild/redeploy the frontend. The web-app URL is public configuration, not a credential. Never put the spreadsheet ID, passwords, or other private configuration in this frontend environment variable.

## 4. Test

1. Confirm the Apps Script deployment URL is set in `frontend/.env`.
2. Deploy the latest Apps Script version with the settings above.
3. Open the website Contact page and submit a valid inquiry.
4. Verify a row appears in the configured sheet with an ID, timestamp, and `NEW` status.
5. Verify the notification arrives at `NOTIFICATION_EMAIL`.
6. Submit missing fields, whitespace-only required fields, and an invalid email; the browser should reject them before sending.
7. Test a failed submission by temporarily using an invalid deployment URL; the form should show an error and keep its values. Restore the correct URL afterward.
8. To verify notification failure handling, temporarily set an invalid notification email and submit once: the inquiry should still be saved, and the page should report that notification delivery failed. Restore the correct email.
9. Confirm the Contact form layout and responsive styling are unchanged. The loading label and feedback message use the existing form styles.

Do not treat the honeypot as complete spam protection. The web app is publicly callable; monitor Apps Script quotas and sheet submissions.
