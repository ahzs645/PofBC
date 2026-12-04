// Bodies the Province funds that publish no named salary list: what each discloses of its pay instead,
// shown by PayTotals.jsx on its page. Every figure is as printed, with the note and page it is on.
//
// A BC society must state in its audited financial statements what it paid each employee and
// contractor it paid $75,000 or more (the threshold since 4 May 2023; before then, its ten best-paid),
// but may give the number of them and their total instead of names (Societies Act, s. 36; Societies
// Regulation, ss. 8 and 9). The named lists in Salaries are a different law, the Financial Information
// Act, which reaches ministries, Crown corporations and the other bodies its regulation names: none of
// these. A federal not-for-profit corporation, or a corporation made by its own Act, is not a society
// and has no such note. A registered charity's return to the CRA (T3010, Schedule 3) gives its number
// of full-time positions, their total compensation and, in ranges, what its ten best-paid were paid.
//
// Researched 4 December 2026 from each body's statements, BC Registries (OrgBook BC), Corporations
// Canada and the CRA's List of charities open data.

const source = (title, url) => ({ title, url })

export const PAY_LAW = {
  act: source('Societies Act, SBC 2015, c. 18, s. 36', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/15018_01#section36'),
  regulation: source('Societies Regulation, B.C. Reg. 216/2015, ss. 8 and 9', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/216_2015'),
  fia: source('Financial Information Act, RSBC 1996, c. 140, Schedules 1 and 2', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96140_01')
}

const NOT_FIA = 'The named lists in Salaries are published under the Financial Information Act, which does not name it.'
export const PAY_RULES = {
  'societies-act': `It publishes no list of names. As a society, it must state in its audited financial statements what it paid employees and contractors paid $75,000 or more, and it states them as a total rather than by name, as the Societies Act allows (s. 36). ${NOT_FIA}`,
  'society-unpublished': `It is a society, so its audited financial statements must state what it paid employees and contractors paid $75,000 or more, if only as a total (Societies Act, s. 36). It does not publish those statements, so that figure is not shown here. ${NOT_FIA}`,
  'federal-nfp': `It publishes no pay disclosure. It is a federal not-for-profit corporation, not a BC society, so the Societies Act’s pay note does not apply, and its audited statements have none. ${NOT_FIA}`,
  'federal-nfp-unpublished': `It publishes no pay disclosure. It is a federal not-for-profit corporation, not a BC society, so the Societies Act’s pay note does not apply. It files its financial statements with Corporations Canada but does not publish them. ${NOT_FIA}`,
  'statutory-trust': `It publishes no pay disclosure. It is a corporation made by its own Act, not a society, and the Act requires none; its audited statements give one figure for all salaries and benefits. ${NOT_FIA}`
}

// Each body's statements, as cited by its rows.
const MSFHR = 'https://www.healthresearchbc.ca/wp-content/uploads/'
const msfhr = (year, path) => source(`Michael Smith Health Research BC, financial statements, year ended 31 March ${year}`, MSFHR + path)
const iaf = (year, url) => source(`B.C. Investment Agriculture Foundation, Annual Report ${year - 1}/${String(year).slice(2)} (audited statements)`, url)
const cai = (year, url) => source(`Community Action Initiative, financial statements, year ended 31 March ${year}`, url)
const viasport = (year, url) => source(`viaSport British Columbia Society, financial statements, year ended 31 March ${year}`, url)
const nrt = (year, url) => source(`New Relationship Trust, Financial Report ${year - 1}–${String(year).slice(2)} (audited statements)`, url)
const ndit = (year, url) => source(`Northern Development Initiative Trust, Annual Report ${year} (audited statements)`, url)
const CRA_2025 = source('CRA, List of charities 2025, Schedule 3 (compensation), open data', 'https://open.canada.ca/data/dataset/4b60228a-2b78-45d3-8e05-f7150b8fe8d8/resource/78899a2b-e6e4-4c93-8bf4-8eea88798c07/download/schedule_3_compensation_2025_updated.csv')
const CRA_2024 = source('CRA, List of charities 2024, Schedule 3 (compensation), open data', 'https://open.canada.ca/data/dataset/80c00cdb-1358-415c-bb8b-0de7f12675b8/resource/37fe5088-b30c-4713-9a42-5a3e7e08fcb0/download/schedule_3_compensation_2024_updated.csv')

/**
 * id → {
 *   rule: a PAY_RULES key, directors?: what is said of directors' pay,
 *   years?: [{ end, people | employees + contractors, total, threshold, source, locator }]  the s. 36 note,
 *   staffCosts?: [{ end, amount, source, locator }]  all salaries and benefits, where nothing finer is given,
 *   charity?: [{ end, fullTime, total, top: { 'from-to': count }, source }]  the T3010's Schedule 3
 * }
 */
export const PAY_TOTALS = {
  'michael-smith-health-research-bc': {
    rule: 'societies-act',
    directors: 'Its directors are not paid (note 10).',
    years: [
      { end: '2026-03-31', people: null, total: 6604942, threshold: 75000, source: msfhr(2026, '2026/07/2026-03-31-Health-Research-BC_Financial_Statements.pdf'), locator: 'note 10, PDF p. 19' },
      { end: '2025-03-31', people: null, total: 6103603, threshold: 75000, source: msfhr(2025, '2026/07/2025-03-31-Health-Research-BC_Financial_Statements.pdf'), locator: 'note 10, PDF p. 19' },
      { end: '2024-03-31', people: 43, total: 5290967, threshold: 75000, source: msfhr(2024, '2025/10/2024-03-31-Michael-Smith-Health-Research-BC_Financial-Statements.pdf'), locator: 'note 10, PDF p. 18' },
      { end: '2023-03-31', people: 32, total: 3589951, threshold: 75000, source: msfhr(2024, '2025/10/2024-03-31-Michael-Smith-Health-Research-BC_Financial-Statements.pdf'), locator: 'note 10, PDF p. 18 (prior year)' }
    ],
    charity: [
      { end: '2025-03-31', fullTime: 75, total: 10109502, top: { '120000-159999': 4, '160000-199999': 2, '200000-249999': 3, '300000-349999': 1 }, source: CRA_2025 },
      { end: '2024-03-31', fullTime: 72, total: 9262248, top: { '120000-159999': 4, '160000-199999': 4, '200000-249999': 1, '300000-349999': 1 }, source: CRA_2024 }
    ]
  },
  'investment-agriculture-foundation': {
    rule: 'societies-act',
    directors: 'It paid its directors $45,500 in the year ended 31 March 2026 ($49,519 in 2025, $41,344 in 2024) (note 7).',
    years: [
      { end: '2026-03-31', people: 11, total: 1582189, threshold: 75000, source: iaf(2026, 'https://iafbc.ca/wp-content/uploads/2026/09/IAF_Annual-Report-2025-26.pdf'), locator: 'note 7, PDF p. 33' },
      { end: '2025-03-31', people: 10, total: 1205178, threshold: 75000, source: iaf(2025, 'https://bciaf.ca/wp-content/uploads/2026/07/Annual-Report-2024-25_Digital.pdf'), locator: 'note 7, PDF p. 29' },
      { end: '2024-03-31', people: 10, total: 1290432, threshold: 75000, source: iaf(2024, 'https://bciaf.ca/wp-content/uploads/2026/07/IAF-Annual-Report-2023-24.pdf'), locator: 'note 7, PDF p. 31' },
      { end: '2023-03-31', people: 7, total: 664940, threshold: 75000, source: iaf(2024, 'https://bciaf.ca/wp-content/uploads/2026/07/IAF-Annual-Report-2023-24.pdf'), locator: 'note 7, PDF p. 31 (prior year)' }
    ]
  },
  'community-action-initiative': {
    rule: 'societies-act',
    directors: 'Its note covers employees and contractors; it says nothing of directors.',
    years: [
      { end: '2026-03-31', employees: 8, contractors: 1, total: 1124044, threshold: 75000, source: cai(2026, 'https://caibc.ca/wp-content/uploads/2026/10/Financialstatement2026.pdf'), locator: 'note 9, PDF p. 13' },
      { end: '2025-03-31', employees: 7, contractors: 2, total: 1052002, threshold: 75000, source: cai(2025, 'https://caibc.ca/wp-content/uploads/2025/10/2025-FinancialStatement.pdf'), locator: 'note 9, PDF p. 13' },
      { end: '2024-03-31', employees: 10, contractors: 0, total: 1260674, threshold: 75000, source: cai(2024, 'https://caibc.ca/wp-content/uploads/2025/08/FS24-final-CAI-1.pdf'), locator: 'note 8, PDF p. 14' }
    ]
  },
  'viasport-bc': {
    rule: 'societies-act',
    directors: 'It paid its directors nothing, and no contractor $75,000 or more (note 10).',
    years: [
      { end: '2026-03-31', employees: 13, contractors: 0, total: 1361250, threshold: 75000, source: viasport(2026, 'https://viasport.ca/wp-content/uploads/2026/07/Signed-2026-03-31-viaSport-British-Columbia-Society-FS-AR.pdf'), locator: 'note 10, PDF p. 15' },
      { end: '2025-03-31', employees: 10, contractors: 0, total: 1165857, threshold: 75000, source: viasport(2025, 'https://viasport.ca/wp-content/uploads/2026/01/FY2025-03-31-Financial-Statements.pdf'), locator: 'note 9, PDF p. 14' },
      { end: '2024-03-31', employees: 7, contractors: 0, total: 764566, threshold: 75000, source: viasport(2025, 'https://viasport.ca/wp-content/uploads/2026/01/FY2025-03-31-Financial-Statements.pdf'), locator: 'note 9, PDF p. 14 (prior year)' }
    ]
  },
  'fraser-basin-council': {
    rule: 'society-unpublished',
    charity: [
      { end: '2025-03-31', fullTime: 50, total: 5048661, top: { '80000-119999': 3, '120000-159999': 5, '160000-199999': 1, '200000-249999': 1 }, source: CRA_2025 },
      { end: '2024-03-31', fullTime: 40, total: 4615887, top: { '80000-119999': 4, '120000-159999': 5, '200000-249999': 1 }, source: CRA_2024 }
    ]
  },
  'bc-parks-foundation': {
    rule: 'society-unpublished',
    directors: 'Its directors serve as unpaid volunteers, it says.',
    charity: [
      { end: '2025-03-31', fullTime: 39, total: 3684220, top: { '80000-119999': 6, '120000-159999': 2, '200000-249999': 1, '350000-': 1 }, source: CRA_2025 },
      { end: '2024-03-31', fullTime: 26, total: 2434174, top: { '80000-119999': 5, '120000-159999': 4, '350000-': 1 }, source: CRA_2024 }
    ]
  },
  'rural-coordination-centre-bc': { rule: 'society-unpublished' },
  'creative-bc': { rule: 'society-unpublished' },
  'genome-british-columbia': { rule: 'federal-nfp' },
  mitacs: { rule: 'federal-nfp' },
  'quantum-algorithms-institute': { rule: 'federal-nfp-unpublished' },
  'new-relationship-trust': {
    rule: 'statutory-trust',
    directors: 'Its directors may receive only expenses and a daily amount set in consultation with the First Nations Leadership Council (New Relationship Trust Act, s. 11).',
    staffCosts: [
      { end: '2026-03-31', amount: 1911206, source: nrt(2026, 'https://newrelationshiptrust.ca/wp-content/uploads/2026/10/NRT-2025_26-Financial-Report.pdf'), locator: 'Statement of Operations, PDF p. 7' },
      { end: '2025-03-31', amount: 1954445, source: nrt(2025, 'https://newrelationshiptrust.ca/wp-content/uploads/2025/10/NRT-2024_25-Financial-Report.pdf'), locator: 'Statement of Operations' }
    ]
  },
  'northern-development-initiative-trust': {
    rule: 'statutory-trust',
    directors: 'Its directors may not be paid beyond reasonable travelling and out-of-pocket expenses (Northern Development Initiative Trust Act, s. 11).',
    staffCosts: [
      { end: '2025-12-31', amount: 1588100, source: ndit(2025, 'https://www.northerndevelopment.bc.ca/wp-content/uploads/2026/04/4-NDIT-AR-2025_Approved.pdf'), locator: 'Statement of Operations, PDF p. 41' },
      { end: '2024-12-31', amount: 1624083, source: ndit(2024, 'https://www.northerndevelopment.bc.ca/wp-content/uploads/2025/05/NDIT_2024-AR_Web.pdf'), locator: 'Statement of Operations, PDF p. 39' }
    ]
  }
}

export const payTotalsOf = (id) => (Object.hasOwn(PAY_TOTALS, id) ? PAY_TOTALS[id] : null)
