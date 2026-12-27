/**
 * The illustrated stories and the current law each one belongs with. A story keeps its own address
 * (`lawTab: 'story'`), so the law itself always opens as the law. An older link to `section` opens the
 * story too (lawRoute.js).
 */
export const STORIES = [
  { law: '96436', section: 'body:9.6', title: 'BC Parks plates', question: 'Where does the money from a plate go?', act: '96436' },
  { law: '96318', section: 'body:150', title: 'Driving on the right', question: 'When did BC switch sides?', act: '96318' },
  { law: '262_2023', section: 'body:2', title: 'Transit and housing', question: 'How does lot size affect housing near transit?', act: 'r15001' },
  { law: 'vanch', section: 'body:305.', title: 'Vancouver bylaws', question: 'Who handles vacant buildings?', act: 'vanch' },
  { law: '293_2001', section: 'body:2', title: 'Health regions', question: 'Which authority took over from a local board?', act: '96180' },
  { law: '14_2004', section: 'body:66', title: 'Wildlife trees', question: 'What must be left standing after logging?', act: '02069' },
  { law: '137_2014', section: 'body:4', title: 'Forest districts', question: 'Which region includes Prince George?', act: '96300' },
  { law: '213_99', section: 'body:5', title: 'School wards', question: 'Which districts share a francophone school ward?', act: '96412' },
  { law: '96380', section: 'body:3', title: 'Provincial emblems', question: 'Which flower is on this ferry flag design?', act: '96380' },
  { law: '371_93', section: 'sch1:6', title: 'Public pay', question: 'When is someone listed by name?', act: '96140' },
  { law: '96415', section: 'body:2', title: 'Changing names', question: 'What was the Innovate BC Act called before?', act: '96415' },
  { law: '96066', section: 'body:13', title: 'Ministries and laws', question: 'Which ministry looks after each Act?', act: '96066' },
  { law: '23015', title: 'Electoral districts', question: 'Which districts elect an MLA?', act: '23015' }
]
/** The story cards on the front page, by shelf. */
export const SHELVES = [
  ['Roads and neighbourhoods', ['96436', '96318', '262_2023', 'vanch']],
  ['Land and public services', ['293_2001', '14_2004', '137_2014', '213_99']],
  ['Government and public life', ['96380', '371_93', '96415', '96066']]
]
export const storyOf = (key) => STORIES.find((story) => story.law === key) ?? null
/** The story itself. The law alone, without `lawTab`, opens the law. */
export const storyLink = (key, extra) => ({ view: 'laws', law: key, lawTab: 'story', ...extra })
