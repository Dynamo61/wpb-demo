WPB FRONT-END DEMONSTRATION

Files:
- index.html: public demo portal
- admin.html: demo admin settings portal
- styles.css, app.js, admin.js: interface assets

To preview: open index.html in a browser. For the admin portal, open admin.html.
For the two pages to share local settings, serve both from the same origin (same domain and protocol). Browser localStorage is used only for this prototype.

Important limitations:
- This is a fictional banking demonstration, not a bank or payment service.
- Balances and transfers are simulated; no funds move and no fee is payable.
- Demo settings are stored locally in the browser, not in a secure shared database.
- The admin page has no production authentication. Do not deploy as-is or enter real financial or personal data.
- A production system requires secure server-side authentication, authorization, database, audit logging, and a regulated payment provider.
