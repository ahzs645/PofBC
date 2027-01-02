// Geometry for the elevations and the model, in millimetres, from the upper left.
// Keep the evidence date with its meaning. It is never inherited by a physical part.
const post = (id, x, material, width, top = 0, z = 0) => ({ id, x, material, width, top, z, installed: null })
const pair = (left, right, kind = 'steel', width = 52, top = 0) =>
  [post('left-' + left, left, kind, width, top), post('right-' + right, right, kind, width, top)]

const board = (id, label, family, date, basis, rect, options) => {
  const [x, y, w, h] = rect
  const { fix, material = 'aluminum', z = 0, radius = material === 'aluminum' ? 38 : 0, ...evidence } = options
  const depth = material === 'plywood' ? 19 : material === 'wood' ? 25 : 2
  const bolts = fix[0].flatMap(bx => fix[1].map(by => ({
    id: id + '-' + bx + '-' + by, x: bx, y: y + by, installed: null
  })))
  return {
    id, label, family, date, basis, x, y, w, h, material, depth, z, radius, bolts,
    installed: null, identity: { family, date, applied: null }, ...evidence
  }
}

const old = { material: 'plywood', fix: [[55, 1145], [45, 555]], size: 'Model · 2:1 manual format' }
const entry = { fix: [[175, 1025], [70, 1130]], code: 'Fi-008-3B', size: 'Nominal · combined entry', sources: ['entry', 'engineering', 'field'] }
const rr = { code: 'Fi-008-13', size: 'Nominal · small tab' }

export const assemblies = [
  {
    id: 'managed-forest', title: 'A Managed Forest', place: 'Xaxli’p Community Forest',
    when: '1977 design', confidence: 'Photograph', sources: ['managedPhoto', 'bull', 'bullChart', 'build', 'mount', 'paint'],
    text: 'Four lines explain why the young stand was thinned. The low divider leaves nearly the whole board to the explanation, then gives the Ministry of Forests one narrow strip to sign it.',
    posts: pair(297, 2134, 'timber', 152), clearance: 1.22,
    boards: [
      board('information', 'Thinning and growth', 'vip', '1977-09', 'Manual edition', [0, 0, 2438, 1219], {
        material: 'plywood', size: 'Model · 8 × 4 ft example', fix: [[297, 2134], [62, 1174]],
        grid: [5, 491], sources: ['grid', 'type', 'policy'],
        note: 'The title, four lines and signature follow the Xaxli’p photograph. The Bull River chart allows several physical sizes with the same proportions. Later production remains possible.'
      })
    ]
  },
  {
    id: 'putnam-creek', title: 'Putnam Creek FSR', place: 'Okanagan Shuswap · 0962.12',
    when: '1977 design to 2015 conversion', confidence: 'Photograph', sources: ['putnamPhoto', 'tenure'],
    text: 'Three boards share two timber posts. A small yellow tab bridges a joint and covers the printed frequency. The timber stake in front belongs to a different marker.',
    posts: [...pair(55, 1145, 'timber', 102), post('stake', 385, 'timber', 28, 1305, 65)], clearance: 0.75,
    boards: [
      board('name', 'Putnam Creek', 'vip', '1977-09', 'Manual edition', [0, 0, 1200, 600], {
        ...old, grid: [3, 300], sources: ['ranger', 'rangerChart', 'policy'],
        note: 'Compare Ranger Station on page 11. The rule bisects the face, with the Province and ministry above it. Putnam Creek uses capitals for just the first line of the road name.'
      }),
      board('warning', 'Company radio warning', 'local', null, 'Before the RR overlay', [0, 610, 1200, 600], {
        ...old, grid: [5, 480], sources: ['warning', 'control', 'law', 'glen'],
        note: 'The road name is still legible beside the company field. A replacement covers the old frequency and part of the signature. The drawing leaves the number blank.'
      }),
      board('vernon', 'Vernon Forest District', 'local', '2003-04-01', 'Successor district on map', [0, 1220, 1200, 600], {
        ...old, sources: ['vernon', 'districts', 'maintenance'],
        note: 'The BC Gazette records 558-1700 as a Vernon Forest District contact in 1996. The map places Vernon in Okanagan Shuswap by 2003. The obscured warning lines are reconstructed in part.'
      }),
      board('channel', 'RR-28', 'radio', '2015-05-04', 'District conversion', [548, 998, 450, 300], {
        ...rr, z: 20, fix: [[773], [24, 276]], sources: ['ok', 'okMap', 'small'],
        note: 'The new tab reads RR-28. Unlike the company frequency it covers, the tab identifies a channel in a common provincial system. The rollout gives context for the replacement.'
      }),
      board('stake', 'Numbered stake', 'local', null, 'Unidentified marker', [195, 1310, 380, 144], {
        material: 'wood', z: 65, size: 'Estimate from photograph', fix: [[385], [20, 124]], sources: [],
        note: 'A narrow stake carries a small weathered board in front of the district warning. Its numerals are partly legible. Its function and ownership are unknown.'
      })
    ]
  },
  {
    id: 'soo-river', title: 'Soo River FSR', place: 'Sea to Sky · 7910.01',
    when: '1977 design to 2014 conversion', confidence: 'Inferred layout', sources: ['seaMap', 'sea', 'tenure'],
    text: 'The reported stack brings together a crest-era warning, a Forests and Range name and a resource road channel. Their order, dimensions and wording are provisional. RR-12 comes from the district map.',
    posts: [...pair(55, 1145, 'timber', 102), post('tab', 600, 'steel', 52, 1235)], clearance: 1,
    boards: [
      board('name', 'Forests and Range', 'range', '2005-06-16', 'Ministry name begins', [0, 0, 1200, 600], {
        ...old, until: '2010-10-25', sources: ['rangeStart', 'rangeEnd', 'oldHarrison'],
        note: 'The ministry held this name from 2005 to 2010. The brown field and sunrise footer use the older Harrison East board as a comparison. The Soo River lettering is illustrative.'
      }),
      board('warning', 'Horizontal warning', 'vip', '1977-09', 'Manual comparison', [0, 620, 1200, 600], {
        ...old, grid: [5, 450], sources: ['warning', 'oldHarrison'],
        note: 'The reported divider sits noticeably higher than the fifth grid line. This could be a local adaptation. The sample wording follows the earlier Harrison East warning, with the company and frequency left blank.'
      }),
      board('channel', 'RR-12', 'radio', '2014-08-23', 'Sea to Sky conversion', [375, 1235, 450, 300], {
        ...rr, fix: [[600], [25, 275]], sources: ['small'],
        note: 'The protocol map associates Soo River with RR-12. The photograph is needed to check the plate style, position and inscription.'
      })
    ]
  },
  {
    id: 'mabel-lake', title: 'Mabel Lake FSR', place: 'Okanagan Shuswap · 1111.01',
    when: '2010 standard · 2015 conversion', confidence: 'Inferred layout', sources: ['okMap', 'ok', 'tenure'],
    text: 'The district road list associates Mabel Lake with RR-24. This reconstruction puts the road name, channel and sample call on a single square sheet. The precise local wording and arrow pattern still need photographic confirmation.',
    posts: pair(175, 1025), clearance: 1.5,
    boards: [
      board('entry', 'Mabel Lake · RR-24', 'radio', '2010-07', 'Provincial sign standard', [0, 0, 1200, 1200], {
        ...entry, note: 'The reported 3B identification points to the one-line arrangement. The earlier example has an exception clause. Later order artwork moves the radio call to its own line. The form specifies ClearviewHwy 4-B, 3-B and 2-B.'
      })
    ]
  },
  {
    id: 'harrison-east', title: 'Harrison East FSR', place: 'Chilliwack · 5748.01 · 70 km',
    when: '2015 conversion · 2018 change', confidence: 'Photograph', sources: ['harrisonPhoto', 'harrisonDetail', 'tenure'],
    text: 'Near the far end of Harrison East, a notice gives the day to change channels. Four independent panels let the district change one instruction and keep the rest. Compare the earlier photograph at kilometre zero.',
    posts: pair(123, 1077), clearance: 1.25,
    boards: [
      board('change', 'Channel change', 'district', '2018-01-15', 'Effective date on notice', [0, 0, 1200, 600], {
        fix: [[123, 1077], [42, 558]], size: 'Estimate from photograph', radius: 0, sources: ['chilliwackMap'],
        note: 'The notice says to use RR-18 from 2018-01-15. The district map confirms RR-18 later that month. The earlier RR-19 attribution comes from the research brief. The fine print is too soft to transcribe.'
      }),
      board('name', 'Gold road name', 'radio', '2010', 'Comparable order artwork', [0, 632, 1200, 600], {
        fix: [[123, 1077], [110, 495]], size: 'Nominal · substrate uncertain', code: 'Fi-008-1 / 2', sources: ['aluminum', 'plywood', 'oldHarrison'],
        note: 'Rounded corners suggest the aluminum version. A white line separates the two-line road name from the blue field. The earlier entrance photograph shows a different brown board.'
      }),
      board('channel', 'Road Channel RR-18', 'radio', '2018-01-15', 'Channel effective date', [0, 1248, 1200, 238], {
        fix: [[123, 1077], [119]], size: 'Estimate · single line', code: 'Fi-008-13 family', sources: ['chilliwack', 'long', 'tab'],
        note: 'The inscription runs across a long yellow strip. The border and single line differ from the two-line tab in the later form. The exact order code is uncertain.'
      }),
      board('call', '70 km · DOWN', 'radio', '2010-07', 'Provincial sign standard', [0, 1512, 1200, 600], {
        fix: [[123, 1077], [55, 545]], size: 'Nominal · separate procedures', code: 'Fi-008-4', sources: ['procedure', 'study'],
        note: 'The example call starts at 70 km and travels down the road. That detail distinguishes this assembly from the 2011 photograph near kilometre zero.'
      })
    ]
  },
  {
    id: 'gorge', title: 'Gorge FSR', place: 'Okanagan Shuswap · 0839.01',
    when: '2015 conversion · 2023 restriction', confidence: 'Photograph', sources: ['gorgePhoto', 'gorgeRule', 'districtRule', 'tenure'],
    text: 'Two pairs of perforated posts carry different messages. The square board gives a sample call. A lower notice with two radios makes their use mandatory during the season described by the local association.',
    posts: [...pair(55, 1045, 'steel', 42, 312), ...pair(2125, 2975, 'steel', 48)], clearance: 1.15,
    boards: [
      board('entry', 'Gorge · RR-9', 'radio', '2015-05-04', 'District conversion', [1950, 0, 1200, 1200], {
        ...entry, fix: [[2125, 2975], [70, 1130]], sources: [...entry.sources, 'ok'],
        note: 'The one-line title and example call sit above the even and odd arrows. A faint earlier message shows through the yellow channel band in the photograph. The drawing omits the small sticker.'
      }),
      board('notice', 'Mandatory radios', 'district', '2023-10-31', 'Reported seasonal start', [0, 310, 1100, 1100], {
        fix: [[55, 1045], [40, 1060]], size: 'Estimate from photograph', radius: 0, sources: ['successor'],
        note: 'The association describes a requirement from 31 October to 1 May, seven days a week. The sign itself gives a channel and frequency without those dates. The small contact line is omitted.'
      })
    ]
  }
]

// A separate viewpoint on one of the six roads. Keep these comparisons out of the 70 km stack.
export const comparison = {
  id: 'harrison-zero', title: 'Harrison East · 0 km', place: 'Chilliwack · earlier entrance',
  when: 'Seen in 2011', confidence: 'Comparison photograph', sources: ['oldHarrison'],
  text: 'This earlier photograph records a different place on the road. Three details are reproduced for comparison. A camping notice and insurance sign are outside this selection.',
  posts: [...pair(85, 1115), post('km', 1675, 'steel', 65, 140), ...pair(2110, 3190)],
  clearance: 1,
  boards: [
    board('name', 'Brown road name', 'range', '2011-07-19', 'Photograph', [0, 0, 1200, 600], {
      fix: [[85, 1115], [75, 525]], size: 'Estimate from photograph', radius: 0, sources: ['rangeStart', 'rangeEnd'],
      note: 'The brown name sign survives past the change in ministry name. The light edging and signature strip distinguish it from the later gold and blue sign at 70 km.'
    }),
    board('zero', 'Kilometre zero', 'local', '2011-07-19', 'Photograph', [1440, 480, 470, 440], {
      fix: [[1675], [32, 390]], size: 'Estimate from photograph', sources: ['km'],
      note: 'A yellow square marks the starting point with a large zero and an UP arrow. The proportions differ from the later rectangular kilometre order form.'
    }),
    board('warning', 'Company frequency', 'local', '2011-07-19', 'Photograph', [2050, 0, 1200, 600], {
      ...old, fix: [[2110, 3190], [40, 560]], sources: ['warning', 'law'],
      note: 'The photograph shows a company name and a frequency above the ministry signature. This is an earlier example of the kind of information covered by the Putnam Creek tab.'
    })
  ]
}
export const studies = [...assemblies, comparison]
