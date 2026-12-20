const CONTACT_HEADERS = [
  'ID',
  'Name',
  'Email',
  'Phone',
  'Subject',
  'Message',
  'Created At',
  'Status',
]

const CONTACT_RESPONSE_TYPE = 'delfine-contact-response'

function doPost(e) {
  const parameters = e && e.parameter ? e.parameter : {}
  const responseOrigin = getText_(parameters.responseOrigin)
  const submissionId = getText_(parameters.submissionId)
  let responseOriginIsAllowed = false

  try {
    const properties = PropertiesService.getScriptProperties()
    const allowedOrigins = (properties.getProperty('ALLOWED_ORIGINS') || '')
      .split(',')
      .map(function (origin) { return origin.trim() })
      .filter(Boolean)

    if (!allowedOrigins.includes(responseOrigin)) {
      console.error('Contact form response origin is not allowed.')
      return HtmlService.createHtmlOutput('Contact form origin is not allowed.')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    }
    responseOriginIsAllowed = true

    if (parameters.website && String(parameters.website).trim()) {
      return createResponse_({
        success: false,
        message: 'We could not submit your inquiry. Please try again.',
      }, responseOrigin, submissionId)
    }

    const inquiry = {
      name: getText_(parameters.name),
      email: getText_(parameters.email),
      phone: getText_(parameters.phone),
      subject: getText_(parameters.subject),
      message: getText_(parameters.message),
    }
    const validationMessage = validateInquiry_(inquiry)

    if (validationMessage) {
      return createResponse_({ success: false, message: validationMessage }, responseOrigin, submissionId)
    }

    if (submissionId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId)) {
      return createResponse_({
        success: false,
        message: 'We could not verify this submission. Please refresh the page and try again.',
      }, responseOrigin, submissionId)
    }

    const spreadsheetId = properties.getProperty('SPREADSHEET_ID')
    const notificationEmail = properties.getProperty('NOTIFICATION_EMAIL')

    if (!spreadsheetId || !notificationEmail) {
      console.error('Contact form configuration is incomplete.')
      return createResponse_({
        success: false,
        message: 'The contact form is not configured yet. Please try again later.',
      }, responseOrigin, submissionId)
    }

    const createdAt = new Date()
    const lock = LockService.getScriptLock()
    lock.waitLock(10000)
    let alreadySaved = false

    try {
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId)
      const sheetName = properties.getProperty('SHEET_NAME') || 'Contact Inquiries'
      const sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName)

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(CONTACT_HEADERS)
      }

      if (submissionId && sheet.getLastRow() > 1) {
        alreadySaved = Boolean(sheet
          .getRange(2, 1, sheet.getLastRow() - 1, 1)
          .createTextFinder(submissionId)
          .matchEntireCell(true)
          .findNext())
      }

      if (!alreadySaved) {
        sheet.appendRow([
          submissionId || Utilities.getUuid(),
          asPlainText_(inquiry.name),
          asPlainText_(inquiry.email),
          asPlainText_(inquiry.phone),
          asPlainText_(inquiry.subject),
          asPlainText_(inquiry.message),
          createdAt,
          'NEW',
        ])
      }
    } finally {
      lock.releaseLock()
    }

    if (alreadySaved) {
      return createResponse_({
        success: true,
        message: 'This inquiry was already received.',
      }, responseOrigin, submissionId)
    }

    let notificationSent = true
    try {
      sendNotification_(notificationEmail, inquiry, createdAt)
    } catch (error) {
      notificationSent = false
      console.error('Inquiry was saved, but its email notification failed: ' + error.message)
    }

    return createResponse_({
      success: true,
      notificationSent: notificationSent,
      message: 'Thank you! Your message has been sent successfully. We will contact you soon.',
    }, responseOrigin, submissionId)
  } catch (error) {
    console.error('Contact form submission failed: ' + error.message)
    const result = {
      success: false,
      message: 'We could not submit your inquiry. Please try again later.',
    }

    if (responseOriginIsAllowed) {
      return createResponse_(result, responseOrigin, submissionId)
    }

    return HtmlService.createHtmlOutput(result.message)
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
  }
}

function getText_(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function validateInquiry_(inquiry) {
  if (!inquiry.name || !inquiry.email || !inquiry.subject || !inquiry.message) {
    return 'Please complete all required fields.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inquiry.email)) {
    return 'Please enter a valid email address.'
  }

  if (
    inquiry.name.length > 100
    || inquiry.email.length > 150
    || inquiry.phone.length > 20
    || inquiry.subject.length > 150
    || inquiry.message.length > 2000
  ) {
    return 'One or more fields exceed the allowed length.'
  }

  return ''
}

function asPlainText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value
}

function sendNotification_(recipient, inquiry, createdAt) {
  const submittedAt = Utilities.formatDate(
    createdAt,
    Session.getScriptTimeZone(),
    'yyyy-MM-dd HH:mm:ss z',
  )
  const body = [
    'A new contact inquiry was submitted.',
    '',
    'Name: ' + inquiry.name,
    'Email: ' + inquiry.email,
    'Phone: ' + (inquiry.phone || 'Not provided'),
    'Subject: ' + inquiry.subject,
    'Message:',
    inquiry.message,
    '',
    'Submitted: ' + submittedAt,
  ].join('\n')

  MailApp.sendEmail(recipient, 'New website contact inquiry', body)
}

function createResponse_(result, targetOrigin, submissionId) {
  const payload = JSON.stringify({
    type: CONTACT_RESPONSE_TYPE,
    success: result.success,
    notificationSent: result.notificationSent,
    message: result.message,
    submissionId: submissionId,
  }).replace(/</g, '\\u003c')
  const originLiteral = JSON.stringify(targetOrigin).replace(/</g, '\\u003c')
  const html = '<!doctype html><html><body><script>'
    + 'var response = ' + payload + ';'
    + 'var targetOrigin = ' + originLiteral + ';'
    + 'window.parent.postMessage(response, targetOrigin);'
    + 'if (window.top !== window.parent) { window.top.postMessage(response, targetOrigin); }'
    + '</script></body></html>'

  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
}
