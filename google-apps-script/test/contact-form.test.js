const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

const scriptSource = fs.readFileSync(path.join(__dirname, '..', 'Code.gs'), 'utf8')

function createContactScriptContext({ notificationFails = false, missingConfiguration = false } = {}) {
  const properties = {
    SPREADSHEET_ID: 'test-spreadsheet',
    SHEET_NAME: 'Contact Inquiries',
    ALLOWED_ORIGINS: 'http://localhost:5173',
    NOTIFICATION_EMAIL: missingConfiguration ? '' : 'notifications@example.com',
  }
  const rows = []
  const sentEmails = []
  const sheet = {
    getLastRow: () => rows.length,
    appendRow(row) {
      rows.push(Array.from(row))
    },
    getRange(startRow, startColumn, rowCount) {
      return {
        createTextFinder(value) {
          return {
            matchEntireCell() { return this },
            findNext() {
              return rows
                .slice(startRow - 1, startRow - 1 + rowCount)
                .find((row) => String(row[startColumn - 1] || '') === value) || null
            },
          }
        },
      }
    },
  }
  const context = {
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: (key) => properties[key] || '' }),
    },
    SpreadsheetApp: {
      openById: () => ({
        getSheetByName: () => sheet,
        insertSheet: () => sheet,
      }),
    },
    LockService: {
      getScriptLock: () => ({ waitLock() {}, releaseLock() {} }),
    },
    Utilities: {
      getUuid: () => 'generated-submission-id',
      formatDate: (date) => date.toISOString(),
    },
    Session: {
      getScriptTimeZone: () => 'UTC',
    },
    MailApp: {
      sendEmail(recipient, subject, body) {
        if (notificationFails) throw new Error('Email delivery failed.')
        sentEmails.push({ recipient, subject, body })
      },
    },
    HtmlService: {
      XFrameOptionsMode: { ALLOWALL: 'ALLOWALL' },
      createHtmlOutput(html) {
        return {
          html,
          setXFrameOptionsMode() { return this },
        }
      },
    },
    console: { error() {} },
  }
  vm.createContext(context)
  vm.runInContext(scriptSource, context)

  return { context, rows, sentEmails }
}

function readResponse(output) {
  const match = output.html.match(/var response = (.*?);var targetOrigin = /)
  assert.ok(match, 'Expected an Apps Script response payload.')
  return JSON.parse(match[1])
}

function validParameters(overrides = {}) {
  return {
    responseOrigin: 'http://localhost:5173',
    submissionId: '12345678-1234-4123-8123-123456789012',
    name: 'Taylor Example',
    email: 'taylor@example.com',
    phone: '5550100',
    subject: 'Website enquiry',
    message: 'Please contact me about a project.',
    ...overrides,
  }
}

test('saves a new enquiry and sends its notification', () => {
  const script = createContactScriptContext()
  const result = readResponse(script.context.doPost({ parameter: validParameters() }))

  assert.equal(result.success, true)
  assert.equal(result.notificationSent, true)
  assert.equal(result.submissionId, '12345678-1234-4123-8123-123456789012')
  assert.equal(script.rows.length, 2)
  assert.equal(script.rows[1][0], '12345678-1234-4123-8123-123456789012')
  assert.equal(script.rows[1][1], 'Taylor Example')
  assert.equal(script.rows[1][2], 'taylor@example.com')
  assert.equal(script.rows[1][3], '5550100')
  assert.equal(script.rows[1][4], 'Website enquiry')
  assert.equal(script.rows[1][5], 'Please contact me about a project.')
  assert.equal(typeof script.rows[1][6].toISOString, 'function')
  assert.equal(script.rows[1][7], 'NEW')
  assert.equal(script.sentEmails.length, 1)
  assert.equal(script.sentEmails[0].recipient, 'notifications@example.com')
  for (const value of ['Taylor Example', 'taylor@example.com', '5550100', 'Website enquiry', 'Please contact me about a project.']) {
    assert.ok(script.sentEmails[0].body.includes(value))
  }
})

test('a repeated submission ID does not append another row or send another notification', () => {
  const script = createContactScriptContext()
  const parameters = validParameters()

  readResponse(script.context.doPost({ parameter: parameters }))
  const repeatedResult = readResponse(script.context.doPost({ parameter: parameters }))

  assert.equal(repeatedResult.success, true)
  assert.match(repeatedResult.message, /already received/)
  assert.equal(repeatedResult.submissionId, parameters.submissionId)
  assert.equal(script.rows.length, 2)
  assert.equal(script.sentEmails.length, 1)
})

test('invalid enquiries return an error without saving or notifying', () => {
  const script = createContactScriptContext()
  const result = readResponse(script.context.doPost({
    parameter: validParameters({ subject: '   ' }),
  }))

  assert.equal(result.success, false)
  assert.match(result.message, /required fields/)
  assert.equal(script.rows.length, 0)
  assert.equal(script.sentEmails.length, 0)
})

test('email failure reports notification status while preserving the saved enquiry', () => {
  const script = createContactScriptContext({ notificationFails: true })
  const result = readResponse(script.context.doPost({ parameter: validParameters() }))

  assert.equal(result.success, true)
  assert.equal(result.notificationSent, false)
  assert.equal(result.submissionId, '12345678-1234-4123-8123-123456789012')
  assert.equal(script.rows.length, 2)
  assert.match(result.message, /sent successfully/)
})

test('missing notification configuration returns an error without saving', () => {
  const script = createContactScriptContext({ missingConfiguration: true })
  const result = readResponse(script.context.doPost({ parameter: validParameters() }))

  assert.equal(result.success, false)
  assert.match(result.message, /not configured/)
  assert.equal(script.rows.length, 0)
  assert.equal(script.sentEmails.length, 0)
})

test('honeypot submissions are rejected without saving or notifying', () => {
  const script = createContactScriptContext()
  const result = readResponse(script.context.doPost({
    parameter: validParameters({ website: 'spam.example' }),
  }))

  assert.equal(result.success, false)
  assert.equal(script.rows.length, 0)
  assert.equal(script.sentEmails.length, 0)
})

test('disallowed response origins are rejected before validation or saving', () => {
  const script = createContactScriptContext()
  const output = script.context.doPost({
    parameter: validParameters({ responseOrigin: 'https://untrusted.example' }),
  })

  assert.match(output.html, /origin is not allowed/)
  assert.equal(script.rows.length, 0)
  assert.equal(script.sentEmails.length, 0)
})

test('spreadsheet text that starts with a formula prefix is stored as plain text', () => {
  const script = createContactScriptContext()
  readResponse(script.context.doPost({
    parameter: validParameters({ name: '=HYPERLINK("https://example.com","test")' }),
  }))

  assert.equal(script.rows[1][1].startsWith("'="), true)
})
