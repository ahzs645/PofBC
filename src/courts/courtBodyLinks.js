// Identity links only: these do not describe appeal routes or executive control.
// This small index can be imported by the government view without loading the
// court-route catalogue and its legal sources.
export const GOVERNMENT_TO_COURT = {
  'provincial-court': 'bc-provincial',
  'supreme-court': 'bc-supreme',
  'court-of-appeal': 'bc-appeal',
  'sub-civil-resolution-tribunal': 'crt',
  'bc-human-rights-tribunal': 'bc-human-rights',
  'sub-residential-tenancy-branch': 'residential-tenancy',
  'workers-compensation-board': 'worksafebc',
  'sub-workers-compensation-appeal-tribunal': 'wcat',
  'sub-employment-standards-branch': 'employment-standards-branch',
  'sub-employment-standards-tribunal': 'employment-standards-tribunal',
  'labour-relations-board': 'labour-relations',
  'sub-environmental-appeal-board': 'environmental-appeal',
  'sub-forest-appeals-commission': 'forest-appeals',
  'bc-assessment': 'bc-assessment',
  'sub-property-assessment-review-panels': 'assessment-review-panel',
  'sub-property-assessment-appeal-board': 'assessment-appeal-board',
  'sub-bc-farm-industry-review-board': 'farm-industry',
  'sub-mental-health-review-board': 'mental-health-review',
  'bc-securities-commission': 'bc-securities',
  'sub-bc-review-board': 'bc-review-board'
}

const COURT_TO_GOVERNMENT = new Map(Object.entries(GOVERNMENT_TO_COURT).map(([governmentId, courtId]) => [courtId, governmentId]))
export const governmentIdForCourt = (courtId) => COURT_TO_GOVERNMENT.get(courtId)
export const courtPlaceForGovernmentBody = (governmentId) => {
  const court = GOVERNMENT_TO_COURT[governmentId]
  return court ? { view: 'courts', court } : null
}
