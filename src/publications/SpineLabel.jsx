// Browsing labels, for publications without legible spine text. These illustrations identify
// the subjects of the museum handbooks. They are never used in the record or its downloads.
const symbols = {
  frog: 'M3 19C1 14 5 10 9 9 8 3 14 3 15 6L20 6C21 2 27 3 27 8 34 14 26 18 21 18L19 22 23 24H13L16 17 10 19 6 23H1ZM21 8a1.7 1.7 0 1 0 3.4 0 1.7 1.7 0 1 0-3.4 0',
  turtle: 'M1 17 5 14C7 1 23 1 25 13 28 8 33 11 31 14L26 17H23L26 22 22 23 18 18H12L9 22 5 21 8 17ZM12 12 14 15H19L21 11 17 8H14Z',
  star: 'M16 1Q17 1 20 10L31 10Q32 11 23 16L26 25Q25 26 16 20 7 26 6 25L9 16Q0 11 1 10L12 10Q15 1 16 1Z',
  ram: 'M4 13C-3 4 9 0 15 5 22-1 34 6 29 14L24 18 26 11C25 6 20 7 22 10L21 18 17 25H14L10 18 9 11C12 6 4 6 6 14L8 18ZM11 13 13 16 14 14ZM20 13 17 14 18 16Z',
  bird: 'M1 16c4-1 5-6 10-5 3-2 7-7 8-10 1 4 0 7-1 9 3-1 7-2 10-5-1 4-4 8-9 11l7 5-9-2C10 21 9 15 5 16z',
  fish: 'M1 13Q5 8 12 8l3-3 4 4q4 1 6 3l6-4-2 6 2 6-6-4q-4 3-10 3l-2 3-3-4Q4 17 1 13Zm6-1a1 1 0 1 0 0 2 1 1 0 1 0 0-2',
  leaf: 'M14 25v-5L6 22l2-3-7-5 4-1-1-6 7 6L9 3l4 3 3-6 3 6 4-3-2 10 7-6-1 6 4 1-7 5 2 3-9-2v5Z',
  shell: 'M11 23C8 18-3 11 4 8Q3 4 9 5q2-5 7-2 5-3 7 2 6-1 5 3 7 3-7 15ZM7 9l6 11-4-11Zm7-3 2 14V6Zm8 3-3 11 5-11Z',
  cap: 'M2 14Q5 2 16 2q11 0 14 12H19l2 10H11l2-10ZM9 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0m9 1a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  insect: 'M15 9C-2-8-4 9 13 11-3 11 2 22 15 13l1 13 1-13C30 22 35 11 19 11 36 9 34-8 17 9l1-5h-4Z',
  tree: 'M14 25v-4H4l7-8H7l6-7h-3l6-6 6 6h-3l6 7h-4l7 8H18v4Z'
}

const subject = (title) => {
  if (/Amphibians/.test(title)) return 'frog'
  if (/Reptiles/.test(title)) return 'turtle'
  if (/Mammals|Alien Animals/.test(title)) return 'ram'
  if (/Sea Stars/.test(title)) return 'star'
  if (/Birds/.test(title)) return 'bird'
  if (/Fishes|Marine Life/.test(title)) return 'fish'
  if (/valves|Barnacles|Crabs/.test(title)) return 'shell'
  if (/Mushrooms/.test(title)) return 'cap'
  if (/Dragonflies|Mosquitoes/.test(title)) return 'insect'
  if (/Forest|Conservation|Trees and Shrubs/.test(title)) return 'tree'
  return 'leaf'
}

const shortTitles = {
  4: 'Mushrooms and Fungi', 14: 'Alien Animals', 20: 'Edible Plants', 24: 'Common Mushrooms', 27: 'Common Seaweeds',
  29: 'Diving Birds', 34: 'Food Plants · Part 1', 36: 'Food Plants · Part 2', 38: 'Plants in B.C. Indian Technology',
  40: 'Crabs and Relatives', 43: 'Sedge Family'
}

export const SpineLabel = ({ record }) => {
  const museum = record.series?.id === 'bc-provincial-museum-handbooks'
  const title = museum
    ? shortTitles[record.series.number] ?? record.title.replace(/^The Birds of British Columbia: |^The |^Guide to /, '').replace(/ of British Columbia$/, '')
    : record.kind === 'Annual report' ? 'Annual Report' : record.title
  return (
    <span className="pubs__label" aria-hidden="true">
      <span className="pubs__number">{record.series?.number}</span>
      <span className="pubs__lettering" data-long={title.length > 24 || undefined}>{title}</span>
      <svg viewBox="0 0 32 26" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={symbols[subject(record.title)]} /></svg>
    </span>
  )
}
