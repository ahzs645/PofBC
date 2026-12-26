const WHITE = '#f1eff4'
const INK = '#1c2435'
const GREEN = '#6b9c3f'
const BLUE = '#3f8fd4'
const BROWN = '#b06a35'
const YELLOW = '#e6d837'
const SKIN = '#eabf9f'

export default {
  id: 'fernie-griz-days-2003',
  title: 'Griz Days 2003',
  place: 'Fernie',
  topic: 'festivals',
  listings: ['257120490429'],
  kind: 'brooch',
  size: [262, 300], mm: 45, sizeFrom: 'ruler', ground: WHITE, when: '2003', maker: 'Fernie Chamber of Commerce',
  blurb: 'Fernie’s bearded mountain man holds up the sign for his own festival.',
  about: ['The Griz is Fernie’s mountain man, the one who brings the snow. Griz Days is the winter festival held in his honour.', 'He peers over a rough plank sign with a musket in one hand, a coonskin cap over his eyes and a pair of banana yellow skis on his bare feet.'],
  details: [
    { part: 'The Griz', label: 'The Griz', words: 'All you see of his face is a round nose and a great white beard. A feather stands up from the back of his cap.' },
    { part: 'Sign', label: 'The sign', words: 'Two planks, one green and one blue, carry the festival, the year and the town in rough carved letters.' },
    { part: 'Skis', label: 'The skis', words: 'His toes poke out over short yellow skis with curled up tips.' }
  ],
  links: [{ label: 'Fernie identity', to: { view: 'gallery', logos: 'collected-municipality-fernie' } }, { label: 'Fernie, mountain banner', to: { view: 'flags', flag: 'cha-345-flag-2' } }],
  backColor: WHITE, backSeen: true, backStory: 'A steel safety pin sits under a clear strip on the white back, above the words Fernie Chamber of Commerce.',
  cut: 'M7 93Q8 90 12 90L35 88Q33 86 34 82Q32 60 42 52Q55 43 78 41Q80 24 100 14Q128 3 158 10L170 14Q182 0 204 0Q222 2 236 15Q243 22 239 31L229 41Q232 46 229 52L225 64L223 84Q240 88 246 95Q253 118 257 138Q260 150 260 166Q262 170 262 178L259 205L253 240Q251 247 245 247L237 246Q241 252 239 260L235 289Q234 298 227 299L199 300Q193 299 188 295L138 256Q132 252 127 256L75 296Q71 300 65 299L24 296Q19 295 17 288L13 272L15 258L10 244Q3 240 3 232L1 192Q-1 176 2 160Q1 146 3 132Q4 112 7 93Z',
  draw(k) {
    const t = (name) => k.traced(this.id, name)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sign', k.p('M15 99H234L243 134L249 172H9L10 150L10 130Z', GREEN), k.p('M9 171H249L245 200L243 233H14L11 200Z', BLUE), k.p(t('sign'), INK)),
      k.layer('Skis', k.p(t('toes'), SKIN), k.p(t('ski'), YELLOW), k.p(t('feet'), INK)),
      k.layer('The Griz', k.p('M52 92H71V110H52ZM192 82H216V98H192Z', SKIN), k.p('M90 82H170L172 104Q165 122 140 129Q112 129 97 115Q87 104 90 82Z', WHITE), k.p(t('skin'), SKIN),
        k.p('M82 52Q84 24 126 21Q170 22 182 50Q184 76 164 80L126 76L104 80Q82 74 82 52Z', BROWN, BROWN, 3), k.p('M40 70Q42 48 76 46L78 72Q60 82 44 77Z', BROWN, BROWN, 2), k.p(t('feather'), YELLOW), k.p(t('ink'), INK))
    ]
  }
}
