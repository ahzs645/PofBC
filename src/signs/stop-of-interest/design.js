export const families = {
  province: 'Dated provincial shields',
  department: 'Department of Recreation and Conservation',
  renewal: 'Renewal shields',
  panel: 'Crest and inset panels',
  bc150: 'BC150 anniversary shields',
  rectangle: 'Rectangular plaques',
  dogwood: 'Dogwood shields',
  sunrise: 'Single sunrise mark',
  obscured: 'Obscured footer',
  unknown: 'Unconfirmed designs'
}

export const idFor = key => 'stop-of-interest-' + key.toLowerCase()
export const isPanel = record => record.family === 'panel' || ['137', '143'].includes(record.key)
export const size = record => isPanel(record)
  ? { w: 1000, h: 1720, scale: 0.00076 }
  : { w: 1000, h: record.family === 'rectangle' ? 730 : 980, scale: 0.0012192 }

export const palette = record => {
  if (isPanel(record)) return { rim: '#aeada5', shade: '#747870', highlight: '#d7d6cb', green: '#18564c', type: '#f1efdf' }
  const ochre = ['124', '155'].includes(record.key)
  const modern = record.family === 'renewal'
  const dark = ['3', '13', '17'].includes(record.key)
  return {
    rim: ochre ? '#e4b842' : modern ? '#f4e4a6' : '#d5bf97',
    shade: ochre ? '#9c7114' : '#9c825e',
    highlight: '#f1dbac',
    green: record.key === '47' ? '#17435c' : dark ? '#242d2b' : ochre ? '#466948' : modern ? '#07533e' : '#124b40',
    type: ochre ? '#ffce50' : dark || modern ? '#ffe5a9' : '#e5c58d'
  }
}

export const headings = {
  47: ['EARLY CHINESE', '卑詩華人'],
  85: ['PONDEROSA PINE', '(WESTERN YELLOW PINE)'],
  100: ["CANADIAN NORTHERN PACIFIC’S", 'LAST SPIKE'],
  126: ['Park Bridge', 'Kicking Horse Canyon'],
  127: ['The Okanagan Mountain', 'Fire of 2003'],
  128: ["Tk’ermstiwix’tn", '(Tske-tem-stu-weekh-tin)', '“The swim across to each other place”'],
  129: ['Ootsa Lake', 'Nechako Reservoir'],
  130: ['FISHERVILLE', 'THE TOWN THAT SAT ON A GOLD MINE'],
  133: ['GEORGE MERCER DAWSON', '(1849–1901)'],
  134: ['KOOTENAY RIVER', 'AND LUMBER MILLS'],
  135: ['NATAL, MICHEL AND MIDDLETOWN', '(1898–1976)'],
  140: ['CASCADE', 'Gateway to the Boundary Country'],
  142: ['EHOLT', 'Divisional Point of the Boundary'],
  143: ['GRAND FORKS', 'Mining and Agriculture'],
  144: ['MIDWAY', 'Railways and Hotels'],
  146: ['SALMO', 'Mining and Logging'],
  150: ['GINGER GOODWIN'],
  166: ['diitiida'],
  174: ['KAMLOOPS INDIAN', 'RESIDENTIAL SCHOOL']
}
export const historical = 'https://www.explorenorth.com/library/roads/BC_Stop_of_Interest_Signs-Inventory2015.pdf'
export const provincial = 'https://catalogue.data.gov.bc.ca/dataset/bc-stop-of-interest-signs'
export const statusFor = r => r.status === 'Unflagged' ? 'Listed in 2022, present condition unknown' : r.status
export function markFor (r) {
  if (r.family === 'unknown') return 'Unverified profile study. No unverified year or logo is added.'
  if (r.family === 'obscured') return 'The footer is hidden in the source photograph. Its lettering and emblem are left open.'
  if (r.family === 'rectangle') return 'Straight border, full year and province credit. No floral device.'
  if (r.family === 'panel') return 'A simplified relief with forest, supporters, provincial shield and dogwood. Illustration spaces stay empty where original art is unavailable.'
  if (r.family === 'sunrise') return 'Single sunrise mark adapted from the provincial vector. The placement and colours are estimates.'
  if (r.family === 'bc150') return 'Provincial sunrise and BC150 anniversary marks. The latter retains the paths of the published 2008 mark.' +
    (['128', '153'].includes(r.key) ? ' The partner emblem remains open until the correct artwork is identified.' : '')
  if (r.family === 'department') return 'Split departmental credit around a reconstructed dogwood. This version carries no year.'
  if (r.key === '74') return 'The photographed date surrounds an empty space. The missing flower has been left off.'
  if (r.family === 'dogwood') return 'A flower without a readable date. Only visible credits are reproduced.'
  return 'Five raised white bracts and green leaves. A readable year is split across the two sides of the flower.'
}
