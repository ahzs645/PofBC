// What a visitor reads about each pin, patch and badge drawn from the collector's photographs: what
// it is, and what to look at. The catalogue (public/pins/catalogue.json) keeps the research notes.
// `made` is a date for the card and the facts, where one is known.

const pin = (about, front, made) => ({ about, front, made })

const SMILE = 'It belongs to the Smile buttons Tourism British Columbia gave out in the late 1970s.'
const SUN = 'It belongs to Tourism British Columbia’s run of smiling sun buttons.'
const BOARD = 'It is one of fourteen small pins from a 1989 display of British Columbia’s municipal police departments.'

export const PHOTO_PIN_COPY = {
  'matsqui-enamel': pin('The Matsqui Police shield, small enough for a lapel. Gold lines carry the helmet, wings and river of the district’s arms.', 'A thunderbird spreads its wings over the shield, with the brick kiln, the dairy and the river below. Black enamel sets off the gold.'),
  'matsqui-badge': pin('The arms of Matsqui cut out as a badge, with no field behind them. The outline follows the wings, the mantling and the curling scroll.', 'Dark cells fill the wings and the shield is green, with a long scroll rolled up at both ends.'),
  'matsqui-cloth': pin('The Matsqui Police shoulder patch, a black wedge bound in silver.', 'The sewn version of the arms has room for more: brick joints in the kiln, a blue river and broad feathers in the wings.'),
  deputy: pin('A Deputy Sheriff’s shoulder patch, with the province’s stag and ram in gold on a dark, pointed field.', 'A crowned lion stands over the provincial shield. Three folds of gold scroll sit below, and a yellow border runs down to the point.'),
  delta: pin('A fan-shaped Delta Police patch built round the flag of British Columbia.', 'The flag stands on end in a narrow centre panel, with the dark field curving out to either side.'),
  'vpd-arms': pin('A long, pointed Vancouver Police patch carrying the city’s arms.', 'Two figures hold up a shield with a red wedge. The letters of POLICE step down and up again round the point.'),
  'vpd-city': pin('A curved shoulder title for the Vancouver City Police.', 'The word CITY fills out the top line, so the lettering reaches both tapered ends.'),
  vpd: pin('A curved black shoulder title for the Vancouver Police.', 'With only one word to a line, the letters are wide and well spaced.'),
  abbotsford: pin('The Abbotsford Police patch, with a gold thunderbird over the city’s arms.', 'Eight gold and blue rays spread across the shield, and two lions stand beside it wearing collars of flowers and raspberries.'),
  surrey: pin('The shoulder patch of the Surrey Police Service, on a broad black field.', 'Three rows of chequers, six stars, a maple wreath and a dogwood surround the crest.'),
  'west-van': pin('A West Vancouver Police shoulder patch with a scalloped lower edge.', 'The gold rim dips twice along the bottom before it flattens out under the word POLICE.'),
  'prince-rupert': pin('A tall arched shoulder title for the Prince Rupert Fire Department.', 'The city’s name follows the curve of the white rim, above a straight line of capitals.'),
  centennial: pin('A patch for a hundred years of Matsqui, 1892 to 1992.', 'Three thunderbirds overlap across a green panel, with the two dates in gold in the corners.', '1992'),
  courtenay: pin('The Courtenay Fire Department’s patch, a wide cream rectangle with a narrow blue edge.', 'A helmet sits over crossed tools, all drawn in red line.'),
  'school-34': pin('A round patch for School District 34, Abbotsford.', 'A red 3 and 4 share one crossbar. A torch, a schoolhouse and an open book fill the space around them.'),

  'bc-initials': pin('A moulded plastic pin in the shape of the provincial flag in the wind, with two large initials underneath.', 'The flag’s sun, waves and Union Jack are printed over three sloping crests. A bold BC fills the base.'),
  'bc-full': pin('The provincial flag in moulded plastic, with the whole name spelled out on the base.', 'The flag ripples in three crests along the top edge. The name runs in two lines below it.'),
  'bc-high': pin('The provincial flag in moulded plastic, printed so that it reaches the very top of the wave.', 'The flag sits high and leaves a broad white margin under Columbia.'),
  'games-opening': pin('A souvenir of the opening ceremonies of the World Police and Fire Games, held in Vancouver in 1989.', 'The domed stadium stands on navy, with its row of small openings picked out in gold.', '1989'),
  'games-closing': pin('A souvenir of the closing ceremonies of the World Police and Fire Games, held in Vancouver in 1989.', 'The same domed stadium as the opening pin, this time on gold with dark letters.', '1989'),
  ferries: pin('A passenger ship of the BC Ferries fleet in profile, on a plinth that carries the company’s name.', 'Stepped decks, a funnel and a line of portholes make up the ship. The dogwood flag flies beside the wordmark below.'),
  spirit: pin('A pin for the Spirit of BC, a program of 2010 Legacies Now in the years before the Vancouver Winter Games.', 'Four brush-stroke figures radiate in four colours above the name.'),
  lottery: pin('The British Columbia Lottery Corporation’s sun, cut to its own outline.', 'Two red panels fold away from a rising sun. The full name slants across the white base in four lines.'),
  falklands: pin('A Lottery Corporation pin for the 1994 Commonwealth Games in Victoria. This one is for the Falkland Islands.', 'The corporation’s sun rises on the left. Beside it are the islands’ flag, with its sheep and ship, and the emblem of the Games.', '1994'),
  food: pin('A pin to mark food grown and made in British Columbia.', 'The provincial flag folds out over the top edge. Look for the red dot over every i, and the small maple leaf.'),
  'super-green': pin(`British Columbia has a super smile for you, in green on cream. ${SMILE}`, 'SMILE is drawn as one, with a scooped top edge that curls up at the ends.', '1978'),
  'super-reverse': pin(`The super smile again, turned inside out: cream letters on a green field. ${SMILE}`, 'The five letters of SMILE keep the same scooped top edge as on the cream button.', '1978'),
  'super-blue': pin(`The super smile in blue on cream. ${SMILE}`, 'The first line curves over SUPER, and the word below it bends into a grin.', '1978'),
  'special-red': pin(`British Columbia has a special smile, in white on bright red. ${SMILE}`, 'SMILE is squared off across the top and cut straight at the sides, with a curve underneath.', '1977'),
  'special-blue': pin(`The special smile in white on blue. ${SMILE}`, 'British and Columbia have a line each, above a smile that stretches from rim to rim.', '1977'),
  fun: pin(`A grinning sun with an invitation to have fun in British Columbia. ${SUN}`, 'Curled rays frame a pair of dark, shining eyes. The sun is setting into bands of blue water.', '1980'),
  'good-time': pin(`A sleepy, smiling sun wishing everyone a good time. ${SUN}`, 'The two O’s of GOOD squeeze up against their neighbours. The sun below has a hooked nose and two small dimples.', '1979'),
  'mor-dem': pin(`“Enjoy yourself in British Columbia”, in Danish. ${SUN}`, 'Four lines of Danish stand over the same sun as on the English buttons.'),
  'fall-love': pin('Tourism British Columbia’s autumn button, made for a campaign to bring travellers back in the fall.', 'A heart grows out of the top of a maple leaf. The tail of the g dips into the green band below.', '1981'),
  'fall-friends': pin('Two maple leaves arm in arm, from Tourism British Columbia’s autumn promotion.', 'The leaves overlap with folded points and a soft shadow, over a looping script.', '1982'),
  parks: pin('A love letter to the provincial parks in three words.', 'The B and C are drawn by hand and lean together. PARKS bends round the bottom of the rim.'),
  stanley: pin('A square button with a pun for Vancouver’s Stanley Park.', 'Leaf your mark, it says, in capitals that start each word a size larger. The green film folds round to the back.'),
  williston: pin('Mackenzie stands on Williston Lake, and its brooch says so round the rim.', 'A broad conifer shelters a blue monogram, inside two printed rings.'),
  mackenzie: pin('A cream brooch for the District of Mackenzie, in brown and green.', 'A slim tree stands beside a brown M whose last stroke sweeps away like a road.'),
  beautiful: pin('Three dogwoods, the flower of British Columbia, on a button that borrows the province’s favourite phrase.', 'Each flower has four broad white bracts veined in blue, round a cluster of yellow.'),
  quesnel: pin('Quesnel calls itself Goldpan City. Its brooch is cut to the shape of the hills, the flowers and a curling banner.', 'GOLDPAN CITY follows the edge in eleven hand-drawn capitals, over a paddlewheel and a line of trees.'),
  kami: pin('Kami the trout is the mascot of Kamloops, first seen in 1967.', 'Kami wears a yellow cowboy hat over a spotted body and stands on a forked tail.'),
  all: pin('British Columbia has it all, and most of it is on this button.', 'A skier, an orca, a sailboat, a bird and a rainbow share one round picture under the sun.'),
  'gap-arrival': pin('Proof of arrival at Three Valley Gap, the lakeside stop west of Revelstoke.', 'A traveller with a red bedroll waves from a gold foreground, with dark forest behind.'),
  gap: pin('A prospector and a pack animal at Three Valley Gap, west of Revelstoke.', 'The lead loops back to a yellow pack. The place name and CANADA arch round the cream field.'),
  coquihalla: pin('For the crews who built the Coquihalla, Highway 5, through the mountains between Hope and Merritt.', 'The highway runs away into the forest inside an oval, under the provincial flag. A yellow ribbon carries the number 5.'),

  'board-1': pin(`Port Moody’s police title, in miniature. ${BOARD}`, 'Green banks close in on a blue inlet, under a small shield with a tree.', '1989'),
  'board-2': pin(`Matsqui’s police title, in miniature. ${BOARD}`, 'A short, round-shouldered fan with a green shield edged in gold.', '1989'),
  'board-3': pin(`New Westminster’s police title, in miniature. ${BOARD}`, 'Two red supporters stand beside a green cross, with a bird over the shield.', '1989'),
  'board-4': pin(`Nelson’s police title, in miniature. ${BOARD}`, 'Bright foliage surrounds the shield, over a curved red scroll.', '1989'),
  'board-5': pin(`West Vancouver’s police title, in miniature. ${BOARD}`, 'A dark fan comes down to a single point, with a gold chevron and birds in the middle.', '1989'),
  'board-6': pin(`Delta’s police badge, in miniature. ${BOARD}`, 'A red crown tops a dark, rounded face, with a maple wreath round the centre.', '1989'),
  'board-7': pin(`Vancouver’s police shield, in miniature. ${BOARD}`, 'Two pale figures hold the city’s arms, and the letters of POLICE step round the point.', '1989'),
  'board-8': pin(`The provincial flag as a small enamel plate. ${BOARD}`, 'The sun sets into the waves under the Union Jack, inside a thin metal rim.', '1989'),
  'board-9': pin(`The Canadian flag, a partner to the provincial one. ${BOARD}`, 'A plain enamel plate with a thin metal rim, a little shallower than its neighbour.', '1989'),
  'board-10': pin(`Victoria’s police shield, in miniature. ${BOARD}`, 'Two winged figures hold a crowned red triangle, over a scroll with the city’s motto, SEMPER LIBER.', '1989'),
  'board-11': pin(`Saanich’s police title, in miniature. ${BOARD}`, 'A broad fan narrows towards the foot, with a green shield held by two animals.', '1989'),
  'board-12': pin(`Esquimalt’s police title, in miniature. ${BOARD}`, 'ESQUIMALT arches over an eagle, a red band and a small scroll.', '1989'),
  'board-13': pin(`Central Saanich’s police title, in miniature. ${BOARD}`, 'A pointed shield fills the fan, over a scroll that reads LAND OF PLENTY.', '1989'),
  'board-14': pin(`Oak Bay’s police title, in miniature. ${BOARD}`, 'A red crown shaped like a city wall sits over a green shield, with a motto on either side.', '1989')
}
