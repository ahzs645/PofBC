// Bodies the Province funds that disclose what they pay their best-paid people only as a total, with
// no names: the rows PayTotals.jsx shows. Every year is as printed in that year's audited financial
// statements, with the note and page it is printed on.
//
// A BC society must state in its financial statements what it paid each employee and contractor it
// paid $75,000 or more (the threshold since 4 May 2023; before then, its ten best-paid), but may give
// the number of them and their total instead of names (Societies Act, s. 36; Societies Regulation,
// ss. 8 and 9). The named lists in Salaries are a different law, the Financial Information Act, which
// reaches ministries, Crown corporations and other bodies its regulation names, not most societies.

const source = (title, url) => ({ title, url })

export const PAY_RULES = {
  'societies-act': 'It publishes no list of names. As a society, it must state in its audited financial statements what it paid employees and contractors paid $75,000 or more, but it may give their number and total instead of names (Societies Act, s. 36). The named lists in Salaries come from the Financial Information Act, which does not reach it.'
}

export const PAY_LAW = {
  act: source('Societies Act, SBC 2015, c. 18, s. 36', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/15018_01#section36'),
  regulation: source('Societies Regulation, B.C. Reg. 216/2015, ss. 8 and 9', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/216_2015')
}

/** id → { rule, note?, directors?, named?, years: [{ end, people | employees + contractors, total, threshold, source, locator }] } */
export const PAY_TOTALS = {}

export const payTotalsOf = (id) => PAY_TOTALS[id] ?? null
