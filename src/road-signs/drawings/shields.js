import { fit, layer, line, path, label, white } from './parts.js'

// Outlined destination shields indicate that the road number is an
// example. Preserve the differing tops on the crow and crest designs.
export function maple(x,y,w,h,ink=white,outline=1.8) {
  const leaf = 'M68 1C78 3 75 18 82 20Q89 21 98 14C93 29 107 28 101 42Q109 48 116 41Q117 50 135 45Q126 54 132 66L131 73L137 73Q134 86 114 91Q101 96 111 102Q104 112 91 113L75 111L70 123H65L63 111L46 114Q30 113 25 105Q37 99 22 92Q6 87 1 73L7 71Q11 65 2 45Q20 48 21 40L30 45Q43 48 37 37Q45 32 40 15Q49 21 55 20C62 18 58 5 68 1Z'
  return layer('maple leaf',fit(x,y,w,h,138,124,outline ? line(leaf,ink,outline) : path(leaf,ink)))
}

export function shield(x,y,w,h,number,ink=white) {
  const crow = number === '3'
  const form = 'M1 13H42V1H84V13H126L116 27V93C116 113 89 129 63 129C37 129 11 113 11 93V27Z'
  const edge = line(form,ink,1.6)+line('M7 16H45V4H81V16H120L113 26V93C113 110 88 126 63 126S14 110 14 93V26Z',ink,1)
  const bird = line('M25 72Q44 71 51 53L66 41Q73 24 85 30L98 29L89 36H82L76 48L82 61L104 53L92 67L103 75L83 73L74 87L65 84L60 98L49 87L45 101L34 93L25 94L32 81Z',ink,1.5)
  const crest = line('M43 1H83V38L63 46L43 38ZM43 12H83M43 17H83M43 24L53 22L62 25L73 22L83 24M63 1V17M46 2L79 17M79 2L46 17',ink,1.6) +
    line('M47 39Q63 15 79 39M50 39Q63 24 76 39M54 41L54 28M62 43V25M71 40V27',ink,1.7)
  return layer('route '+number,fit(x,y,w,h,127,130,edge + (crow ? bird : crest) +
    label(number,63,crow ? 49 : 52,crow ? 21 : 67,crow ? 32 : 46,ink,'d',{hollow:.045}) +
    label('B.C.',63,105,36,11,ink,'serif')))
}

export function ferryShield(x,y,w,h,ink=white) {
  const water = 'M5 75l7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4 7 4 7 -4v9l-7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4 -7 -4 -7 4Z'
  return layer('ferry',fit(x,y,w,h,135,101,
    line('M12 1H123Q134 1 134 12V89Q134 100 123 100H12Q1 100 1 89V12Q1 1 12 1ZM13 4H122Q131 4 131 13V88Q131 97 122 97H13Q4 97 4 88V13Q4 4 13 4Z',ink,1.6) +
    line('M13 46H122L119 68L111 64L104 68L97 64L90 68L83 64L76 68L69 64L62 68L55 64L48 68L41 64L34 68L27 64ZM28 41L35 35H102L109 41ZM65 31L71 18H82L76 31Z',ink,2.2)+line(water,ink,2)))
}
