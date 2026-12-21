import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { DATE_ORDER, datesInText, formatDate, formatDateRange } from './dates.js'

test('a date is written day first, as precisely as it is known', () => {
  assert.equal(DATE_ORDER, 'day-first')
  assert.equal(formatDate('1996-12-02'), '2 December 1996')
  assert.equal(formatDate('1996-12-02', { short: true }), '2 Dec 1996')
  assert.equal(formatDate('1996-12-02T08:00:00Z'), '2 December 1996')
  assert.equal(formatDate('1996-12'), 'December 1996')
  assert.equal(formatDate('1996'), '1996')
  assert.equal(formatDate('about 1996'), 'about 1996')
  assert.equal(formatDate(null), null)
  assert.equal(formatDate(undefined, { missing: 'Date unknown' }), 'Date unknown')
})

test('the order can be changed in one place', () => {
  assert.equal(formatDate('1996-12-02', { order: 'month-first' }), 'December 2, 1996')
  assert.equal(formatDateRange('2026-10-16', '2026-10-21', { order: 'month-first' }), 'October 16–21, 2026')
  assert.equal(datesInText('Opened 2 December 1996.', { order: 'month-first' }), 'Opened December 2, 1996.')
})

test('a span does not repeat what its ends share', () => {
  assert.equal(formatDateRange('2026-10-16', '2026-10-21'), '16–21 October 2026')
  assert.equal(formatDateRange('1990-03', '1990-06'), 'March–June 1990')
  assert.equal(formatDateRange('1957', '1961-03'), '1957 – March 1961')
  assert.equal(formatDateRange('1957', null), '1957')
})

test('a note’s dates take the site’s order and the rest of it is untouched', () => {
  assert.equal(datesInText('On December 2, 1996, it opened.'), 'On 2 December 1996, it opened.')
  assert.equal(datesInText('From March 3 to April 5, 2004'), 'From 3 March to 5 April 2004')
  assert.equal(datesInText('Held June 9–11, 2008.'), 'Held 9–11 June 2008.')
  assert.equal(datesInText('Captured 2015-10-15.'), 'Captured 15 October 2015.')
  assert.equal(datesInText('Says “effective January 1, 1982” on June 9, 2008.'), 'Says “effective January 1, 1982” on 9 June 2008.')
  assert.equal(datesInText('In May 2004, 12 schools'), 'In May 2004, 12 schools')
  for (const same of ['logo-2015-10-15.png', '/files/2015-10-15/a', '2015-10-15.pdf', null]) assert.equal(datesInText(same), same)
})

test('no view formats dates on its own', () => {
  const own = readdirSync(new URL('../', import.meta.url), { recursive: true })
    .filter((name) => /\.jsx?$/.test(name) && !/\.test\.js$|Data\.js$/.test(name) && name !== 'site/dates.js')
    .filter((name) => /toLocaleDateString|DateTimeFormat|\['January'|\['Jan'|month: '(?:long|short)'/.test(readFileSync(new URL(`../${name}`, import.meta.url), 'utf8')))
  assert.deepEqual(own, [], 'use src/site/dates.js')
})

test('a date written into a page goes through the shared setting', () => {
  const written = /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b/
  const own = readdirSync(new URL('../', import.meta.url), { recursive: true })
    .filter((name) => name.endsWith('.jsx'))
    .filter((name) => {
      const source = readFileSync(new URL(`../${name}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
      return written.test(source) && !source.includes('datesInText(')
    })
  assert.deepEqual(own, [], 'use formatDate or datesInText from src/site/dates.js')
})
