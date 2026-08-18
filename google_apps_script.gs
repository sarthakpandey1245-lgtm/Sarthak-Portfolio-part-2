const SHEET_ID = "1ZmtdCzhiv5lBslqZ15zrdU3WMCkwwHZ542Sx18YHMBQ";
const OWNER_EMAIL = "sarthak.pandey1245@gmail.com";
const SHEET_NAME = "Visitors";

function doPost(e) {
  try {
    const p = e.parameter || {};

    // Spam protection
    if (String(p.website || "").trim() !== "") {
      return json({ ok: false, error: "spam" });
    }

    const name = String(p.name || "").trim();
    const email = String(p.email || "").trim();
    const message = String(p.message || "").trim();
    const consent = String(p.consent || "").trim();
    const source = String(p.source || "direct").trim().slice(0, 500);
    const page = String(p.page || "").trim().slice(0, 500);

    // Required fields
    if (!name || !email || !message || consent !== "on") {
      throw new Error("Required fields are missing.");
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email address.");
    }

    // Get Google Sheet
    const sheet = getSheet();

    // Save visitor/message
    sheet.appendRow([
      new Date(),
      name,
      email,
      message,
      source,
      page
    ]);

    // Email to YOU
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "New Portfolio Visitor: " + name,
      htmlBody:
        "<h2>New portfolio message</h2>" +
        "<p><b>Name:</b> " + escapeHtml(name) + "</p>" +
        "<p><b>Email:</b> " + escapeHtml(email) + "</p>" +
        "<p><b>Source:</b> " + escapeHtml(source) + "</p>" +
        "<p><b>Page:</b> " + escapeHtml(page) + "</p>" +
        "<p><b>Message:</b><br>" +
        escapeHtml(message).replace(/\n/g, "<br>") +
        "</p>"
    });

    // Thank-you email to visitor
    MailApp.sendEmail({
      to: email,
      subject: "Thanks for visiting Sarthak's Portfolio!",
      htmlBody:
        "<p>Hi " + escapeHtml(name) + ",</p>" +
        "<p>Thank you for visiting my portfolio and taking the time to send a message.</p>" +
        "<p>I really appreciate your visit. I will get back to you if a reply is needed.</p>" +
        "<p>— Sarthak Pandey</p>"
    });

    return json({
      ok: true,
      message: "Message sent successfully."
    });

  } catch (error) {

    return json({
      ok: false,
      error: error.message
    });

  }
}


function getSheet() {

  const spreadsheet =
    SpreadsheetApp.openById(SHEET_ID);

  let sheet =
    spreadsheet.getSheetByName(SHEET_NAME);

  // Create Visitors sheet if it doesn't exist
  if (!sheet) {

    sheet =
      spreadsheet.insertSheet(SHEET_NAME);

    sheet.appendRow([
      "Timestamp",
      "Name",
      "Email",
      "Message",
      "Source",
      "Page"
    ]);

    sheet.setFrozenRows(1);
  }

  return sheet;
}


function json(data) {

  return ContentService
    .createTextOutput(
      JSON.stringify(data)
    )
    .setMimeType(
      ContentService.MimeType.JSON
    );

}


function escapeHtml(value) {

  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}