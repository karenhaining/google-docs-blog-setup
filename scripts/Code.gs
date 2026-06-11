// configuring the Posts sheet
const POSTS_SHEET_NAME = "Posts"    // name of the posts sheet
const POSTS_START_ROW = 3           // the first non-header row
const NOTIFIED_COL = "A"            // the column that indicates whether or not notification has been sent
const POST_TITLE_COL = "C"          // the column with the title of the posts
const POST_LINK_COL = "E"           // the column with the links of the posts

// configuring the subscribers list
const SUBSCRIBERS_SHEET_NAME = "Subscribers"    // name of the subscribers sheet
const SUBSCRIBERS_COL = "F"                     // the column that the subscribers are in
const SUBSCRIBERS_START_ROW = 2                 // the first non-header row

// don't touch these
const POSTS_SHEET = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(POSTS_SHEET_NAME)
const SUBSCRIBERS_SHEET = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SUBSCRIBERS_SHEET_NAME)
const NOTIFIED_VALUE = "SENT!"

// sends a notification email for the first blank notified column
function notify() {
  const notifiedRange = POSTS_SHEET.getRange(NOTIFIED_COL + POSTS_START_ROW + ":" + NOTIFIED_COL); 
  const values = notifiedRange.getValues();
  
  for (let i = 0; i < values.length; i++) {
    if (values[i][0] === "") {
      const blankRowNumber = i + POSTS_START_ROW;
      Logger.log("Sending email for row: " + blankRowNumber);

      sendEmails(blankRowNumber)
      POSTS_SHEET.getRange(NOTIFIED_COL + blankRowNumber ).setValue(NOTIFIED_VALUE)
      return;
    }
  }
}

// sends emails to subscribers list
function sendEmails(row) {
  var postTitle = POSTS_SHEET.getRange(POST_TITLE_COL + row).getValue()
  var postLink = POSTS_SHEET.getRange(POST_LINK_COL + row).getValue()

  var emailSubject = "NEW BLOG POST FROM KAREN :)"
  var emailBody = "See my new post titled " + postTitle + " at " + postLink

  const subscribers = SUBSCRIBERS_SHEET.getRange(SUBSCRIBERS_COL + SUBSCRIBERS_START_ROW + ":" + SUBSCRIBERS_COL).getValues();
  
  for (let i = 0; i < subscribers.length; i++) {
    var email = subscribers[i].toString();
    if (email == "") return;  // assume once you hit the first blank the rest are blank  

    Logger.log("emailing: " + email);
    MailApp.sendEmail(email, emailSubject, emailBody);
  }
}
