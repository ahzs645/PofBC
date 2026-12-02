// Keep the employer’s guidance within reach when a recruiter has separate boards or sign-in routes.
export const postingLinks = (careers) => {
  if (!careers?.boards?.length) return []
  const information = { url: careers.url, label: careers.infoLabel ?? 'Careers information' }
  const hasPublicBoard = careers.boards.some((board) => board.audience !== 'employees')
  return hasPublicBoard && !careers.preferInformation ? [...careers.boards, information] : [information, ...careers.boards]
}
