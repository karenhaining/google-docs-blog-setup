// you can edit this function with basic programming knowledge!
function createEmail(title, link) {
  var emailSubject = "NEW BLOG POST FROM UR FAV BLOGGER"
  var emailBody = "See my new post titled " + title + " at " + link

  // do NOT modify this
  return [emailSubject, emailBody]
}

///////////////////////////////////////////////////////////////////////////////
// DO NOT TOUCH ANYTHING BELOW THIS POINT UNLESS YOU KNOW WHAT YOU ARE DOING //
///////////////////////////////////////////////////////////////////////////////

// CONFIG SHEET CELLS
const CONFIG_SHEET_NAME         = "Configuration"
const C_POSTS_SHEET_NAME        = "B5"
const C_POSTS_START_ROW         = "B6"
const C_NOTIFIED_COL            = "B7"
const C_POST_TITLE_COL          = "B8"
const C_POST_LINK_COL           = "B9"
const C_ROW_TO_SEND             = "B10"
const C_NOTIFIED_VALUE          = "B11"
const C_SUBSCRIBERS_SHEET_NAME  = "D5"
const C_SUBSCRIBERS_COL         = "D6"
const C_SUBSCRIBERS_START_ROW   = "D7"
const CONFIG_SHEET              = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG_SHEET_NAME)

// posts sheet configuration
const POSTS_SHEET_NAME          = CONFIG_SHEET.getRange(C_POSTS_SHEET_NAME).getValue()
const POSTS_START_ROW           = CONFIG_SHEET.getRange(C_POSTS_START_ROW).getValue()
const NOTIFIED_COL              = CONFIG_SHEET.getRange(C_NOTIFIED_COL).getValue()
const POST_TITLE_COL            = CONFIG_SHEET.getRange(C_POST_TITLE_COL).getValue()
const POST_LINK_COL             = CONFIG_SHEET.getRange(C_POST_LINK_COL).getValue()
const ROW_TO_SEND               = CONFIG_SHEET.getRange(C_ROW_TO_SEND).getValue()
const NOTIFIED_VALUE            = CONFIG_SHEET.getRange(C_NOTIFIED_VALUE).getValue()
const POSTS_SHEET               = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(POSTS_SHEET_NAME)

// subscribers sheet configuration
const SUBSCRIBERS_SHEET_NAME    = CONFIG_SHEET.getRange(C_SUBSCRIBERS_SHEET_NAME).getValue()
const SUBSCRIBERS_COL           = CONFIG_SHEET.getRange(C_SUBSCRIBERS_COL).getValue()
const SUBSCRIBERS_START_ROW     = CONFIG_SHEET.getRange(C_SUBSCRIBERS_START_ROW).getValue()
const SUBSCRIBERS_SHEET         = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SUBSCRIBERS_SHEET_NAME)

// pops up a message to the user, returns true if they clicked "yes"
function displayWarning(messageHeader, messageBody) {
  var ui = SpreadsheetApp.getUi()
  
  var response = ui.alert(
    messageHeader,
    messageBody, 
    ui.ButtonSet.YES_NO
  )
  
  return response == ui.Button.YES
}

// sends emails to subscribers list
function notify() {
  var row = POSTS_SHEET.getRange(ROW_TO_SEND).getValue()

  // make sure row exists
  if (row === "") {
    Logger.log("No row selected")
    throw new Error("No row selected")
  }

  // check if it is already sent
  var isNotified = POSTS_SHEET.getRange(NOTIFIED_COL + row).getValue() == NOTIFIED_VALUE
  if (isNotified) {
    var cont = displayWarning("Email has already been sent for row " + row, "Do you want to proceed?")
    if (!cont) return
  } 

  // make sure it has a title
  var hasTitle = POSTS_SHEET.getRange(POST_TITLE_COL + row).getValue()
  if (!hasTitle) {
    var cont = displayWarning("Post on row " + row + " has no title", "Do you want to proceed?")
    if (!cont) return
  }
  
  // make sure it has a link
  var hasLink = POSTS_SHEET.getRange(POST_LINK_COL + row).getValue()
  if (!hasLink) {
    var cont = displayWarning("Post on row " + row + " has no link", "Do you want to proceed?")
    if (!cont) return
  }

  // okay, actually send the email
  sendEmail(row)
}


function sendEmail(row) {
  var postTitle = POSTS_SHEET.getRange(POST_TITLE_COL + row).getValue()
  var postLink = POSTS_SHEET.getRange(POST_LINK_COL + row).getValue()

  // get customized email
  var [emailSubject, emailBody] = createEmail(postTitle, postLink)

  // get the subscribers
  const subscribers = SUBSCRIBERS_SHEET.getRange(SUBSCRIBERS_COL + SUBSCRIBERS_START_ROW + ":" + SUBSCRIBERS_COL).getValues().flat()
  var subscribersUnique = [...new Set(subscribers)].filter(String)
  const bccString = subscribersUnique.join(",")

  // sends email to you + bcc your subscribers
  const selfEmail = Session.getActiveUser().getEmail()
  MailApp.sendEmail(selfEmail, emailSubject, emailBody, {
    bcc: bccString
  })

  Logger.log("emailed: " + subscribersUnique)

  // set values
  POSTS_SHEET.getRange(NOTIFIED_COL + row).setValue(NOTIFIED_VALUE)
  POSTS_SHEET.getRange(ROW_TO_SEND).clearContent()
}
