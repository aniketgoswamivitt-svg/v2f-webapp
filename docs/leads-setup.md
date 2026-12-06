# Receiving website leads

Every lead form on the site (Apply Now, Callback, Contact, Eligibility, Sign In) posts to
`/api/leads`. That route checks the fields and forwards the lead as JSON to the URL in the
`LEADS_WEBHOOK_URL` environment variable. Until that variable is set, the forms tell visitors
the request could not be sent and show the phone number, so no lead is silently lost.

Each lead looks like this:

```json
{
  "submittedAt": "2026-12-06T09:30:00.000Z",
  "name": "Ravi Kumar",
  "loanType": "Personal loan",
  "applicantType": "Salaried",
  "balanceTransfer": false,
  "mobile": "9876543210",
  "company": "Example Pvt Ltd",
  "companyId": "578fee69-58ef-436f-8a92-eca05be25ace",
  "location": "Noida",
  "monthlySalary": 75000,
  "existingEmis": 12000,
  "loanAmount": 800000,
  "callbackTime": "11:00 AM - 1:00 PM",
  "page": "/callback - Request a callback",
  "consent": "I consent to be contacted by V2F and to my details being used for loan eligibility screening and application assistance."
}
```

`callbackTime` is empty on forms that do not ask for it. `companyId` is set when the visitor
picked their employer from the suggestions, and empty when they typed a name that is not listed.

## Free option: a Google Sheet

1. Create a Google Sheet for leads. Share it only with the people who call customers: it holds
   names, phone numbers and salaries.
2. In the sheet, open **Extensions > Apps Script**, replace the code with the script below and save.
3. Click **Deploy > New deployment**, choose **Web app**, set **Execute as: Me** and
   **Who has access: Anyone**, then **Deploy** and copy the web app URL.
4. Set `LEADS_WEBHOOK_URL` to that URL where the site is hosted (on Vercel: Project Settings >
   Environment Variables), then redeploy. For local testing, put it in `.env.local`.

```js
function doPost(e) {
  var lead = JSON.parse(e.postData.contents);
  var columns = ["submittedAt", "name", "mobile", "company", "companyId", "loanType", "applicantType", "balanceTransfer", "location", "monthlySalary",
    "existingEmis", "loanAmount", "callbackTime", "page", "consent"];
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(columns);
  sheet.appendRow(columns.map(function (key) {
    return lead[key] === undefined ? "" : lead[key];
  }));
  return ContentService.createTextOutput("ok");
}
```

Zapier, Make and n8n "catch webhook" URLs work the same way if you would rather get each lead
by email or WhatsApp.
