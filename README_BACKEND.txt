PORTFOLIO CONTACT FORM BACKEND SETUP
====================================

This portfolio uses Google Sheets + Google Apps Script as the backend.
It can:
1. Save visitor form submissions into your private Google Sheet.
2. Email you when someone submits the form.
3. Send the visitor an automatic thank-you email.
4. Record source/page information.

STEP 1 - CREATE THE SHEET
-------------------------
1. Open Google Sheets.
2. Create a new spreadsheet.
3. Copy the spreadsheet ID from the URL.
   Example:
   https://docs.google.com/spreadsheets/d/THIS_IS_THE_ID/edit
4. Keep the sheet private.

STEP 2 - CREATE THE APPS SCRIPT
-------------------------------
1. In the Google Sheet, open Extensions -> Apps Script.
2. Delete the default code.
3. Copy everything from google_apps_script.gs into Apps Script.
4. Replace:
   PASTE_YOUR_GOOGLE_SHEET_ID_HERE
   with your real Google Sheet ID.
5. Save the project.

STEP 3 - DEPLOY THE BACKEND
---------------------------
1. Click Deploy -> New deployment.
2. Select Web app.
3. Execute as: Me.
4. Who has access: Anyone.
5. Click Deploy.
6. Complete Google's authorization screens.
7. Copy the Web app URL.

STEP 4 - CONNECT YOUR WEBSITE
-----------------------------
Open script.js and replace:

PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE

with your Web app URL.

Example:
const FORM_ENDPOINT = "https://script.google.com/macros/s/YOUR_ID/exec";

STEP 5 - TEST
-------------
1. Upload the website to GitHub Pages.
2. Open the Contact tab.
3. Submit a test message using another email address.
4. Check your Google Sheet.
5. Check your Gmail.
6. Check the visitor's email for the thank-you message.

IMPORTANT
---------
- Do not put your Gmail password in the website code.
- Keep the Google Sheet private.
- The visitor must tick the consent checkbox before submission.
- The form records the source URL/referrer supplied by the browser; it does not reveal private information about the visitor.
- Google Apps Script has usage/email quotas, so this is suitable for a personal portfolio rather than a high-traffic production application.
