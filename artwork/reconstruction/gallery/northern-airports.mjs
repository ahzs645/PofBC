import { contour, decode } from '../contours.mjs'
import { place } from './layers.mjs'
import { published } from './native.mjs'

// The plane and the openings through YPR coincide on both of the
// airport's own files. Keep the different inks and the offset disc.
function rupert(round) {
  const aircraft = '<path id="aircraft" fill="#c7c8ca" d="M154 42L159 38.4L223.5 22.9C242 12.5 266 -1.6 268.35 .1C270.6 1.7 243.2 23 234.3 31.9L238.1 56.7L234.5 61.4L217.3 42L192.9 57.4L196.4 65.9L191.5 66L183.3 59.3H162L168.8 55.8L185 53.4L200.4 39.2Z"/>'
  const initials = `<g id="ypr" fill="${round ? '#005cb9' : '#0b69b4'}">
<path id="y" d="M.5 66.45H44L52.3 106.3Q37.3 99.2 20.2 80.9C37.3 108 62.1 122.7 94.5 115L50.9 198.3H6.4L25.35 161.3ZM54.5 107.2L76.6 66.45H120.6L103.2 99.9C85.1 106.7 68.7 111.1 54.5 107.2ZM113.55 95.3L128.1 66.9L160.3 67.3Q136.7 83.1 113.55 95.3Z"/>
<path id="pr" d="M59.8 198.3L104.2 112.6Q133.7 103.4 188.2 67.35C206.4 67.3 224 67.6 229.4 86.6L239.2 68.15H314.1C343.2 68.15 350.6 89 339.9 108.7C329.8 127.7 313.3 130.4 303.9 137.9C330 148.3 292.3 183 295.9 198.3H251.35C252.9 188.3 264.7 172.3 265.4 160.1C266.2 151.8 251.8 152.4 237.6 154.3L214.3 198.3H169.6L200.4 140.75C182.6 154.6 150.9 160.4 124.2 158.5L105.1 198.3ZM143.7 122.55H156.4C179.7 122.6 194.8 98.4 172.4 98.4H157.3ZM253.95 123.4H268.2C283.2 123.4 288.8 114.4 290.6 106.5Q292.2 99.5 280 99.5H264.4Z"/>
</g>`
  return round ? '<circle id="disc" fill="#fff" cx="172" cy="130.4" r="115.45"/>\n' +
    place(aircraft + initials, [17.001, 46.947, .827652, .827217]) : aircraft + initials
}

const mountain = 'M0 164.35C74.4 65.7 156.5 -.9 189.4 0C205 .2 204 13 195.4 29.3C181.9 56.3 184.1 102.3 212.5 102.3C240.9 102.3 243.1 56.3 229.6 29.3C221 13 220 .2 235.6 0C268.5 -.9 350.6 65.7 425 164.35C376.7 118.3 291 38.55 265.6 38.55C249.4 38.55 271.9 93.9 243.4 106.5C279.1 101.5 272 79.7 295.6 79.7C322.5 79.7 369.9 117.4 425 164.35C360.2 123.9 286 106.7 236.1 109H188.9C139 106.7 64.8 123.9 0 164.35C55.1 117.4 102.5 79.7 129.4 79.7C153 79.7 145.9 101.5 181.6 106.5C153.1 93.9 175.6 38.55 159.4 38.55C134 38.55 48.3 118.3 0 164.35Z'

const smithersName = `<g id="smithers">
<path d="M72.4 167.75V178.55C65.3 174.65 53 173 53 177.4C53 182.7 77.45 180.7 77.45 196C77.45 211.4 55.85 214.65 39.35 205.55V193.84C50.25 201.2 63.75 202.2 63.75 197.35C63.75 191.8 39.75 193.65 39.75 178.45C39.75 163.6 58.35 161.65 72.4 167.75Z"/>
<path d="M82.2 210.55L87.95 165.25H97.1L108.85 185.35L120.75 165.25H129.9L135.65 210.55H123.4L121 186.1L112.6 200.7H105L96.5 186.1L94.1 210.55Z"/>
<path d="M144.1 165.25H156.7V210.55H144.1ZM162.35 165.25H201.1V175H188V210.55H175.3V175H162.35ZM206.45 165.25H218.85V181.9H233.55V165.25H245.95V210.55H233.55V191.75H218.85V210.55H206.45Z"/>
<path d="M290.55 165.8V175.85C279.2 174.1 267.8 173.1 267.8 178.25Q267.8 181.9 274.2 181.9H288.5V192H273.6Q266.7 192 266.7 196.2C266.7 201.35 274.75 201.7 291.5 199.95V210C271 211.4 254.4 213.8 254.4 197.4Q254.4 189.85 261.55 186.8Q256.15 184 256.15 177.8C256.15 166.7 266.35 162.6 290.55 165.8Z"/>
<path d="M300.5 210.55V165.25H321.5C340 165.25 344.75 183.6 333.55 190.9C350.05 208.15 373.45 207.25 373.45 197.8C373.45 191 349.6 193.5 349.6 178.4C349.6 163.6 367.4 161.8 382.5 167.75V178.55C373.7 174.6 362.4 173.05 362.4 177.35C362.4 182.55 387 180.8 387 196.05C387 208.8 373.9 215.1 359.1 215.1C332.8 215.1 324.05 189.8 312.65 194.6V210.55ZM312.65 174.9V184.1H321.5C329.2 184.1 329.2 174.9 321.5 174.9Z"/>
</g>`

async function smithers({ reference }, banner) {
  const { native } = await decode(reference('airport-cyyd-signature').source)
  const fill = banner ? '#ffffff' : '#343e46'
  const line = (id, top, bottom) => contour(native, (r,g,b,x,y) =>
    y >= top && y < bottom ? (255 - g) / 193 : 0, { id, fill, corner: .81, tolerance: .63, scale: 6 })
  const peak = `<path id="twin-peaks" fill="${banner ? '#ee3342' : '#e43242'}" d="${mountain}"/>`
  const name = `<g fill="${fill}">${smithersName}</g>`
  const lower = await line('regional-airport', 217, 267)
  if (!banner) return [peak, name, lower, await line('your-way-up', 278, 344)].join('\n')
  return [
    place(peak, [6.437, 7.268, .821171, .818935]),
    place(name, [6.4, 8, .820984, .818935]),
    place(lower, [6.28, 7.72, .821988, .819]),
  ].join('\n')
}

const terrace = () => {
  const part = stroke => published('airport-cyxt-advertising-signature-2024', stroke ? 'white-edge' : 'airport-name', {
    count: 44, grid: [900, 173], fit: [25.94, -5.013, .904786, .892445],
    colours: { '#004673': '#214181', '#c43427': '#c33427' },
    adapt(doc, paths) {
      if (stroke) for (const path of paths) {
        path.setAttribute('fill', '#ffffff')
        path.setAttribute('stroke', '#ffffff')
        path.setAttribute('stroke-linejoin', 'round')
        path.setAttribute('stroke-width', '4.72')
      }
    },
  })
  return part(true) + '\n' + part(false)
}

export const northernAirports = {
  'airport-cypr-monogram': {
    notes: 'The aircraft rises to the right above the white channel in YPR. Its short tail ends just above the P.',
    fidelityNote: 'The website header and circular version agree on the nose, swept wings and openings in the three joined letters.',
    body: () => rupert(false),
  },
  'airport-cypr-round-mark': {
    notes: 'The website monogram sits on a white disc with the aircraft high on the right.',
    fidelityNote: 'The drawing shares the aircraft and initials with the airport header. The bluer ink and offset backing follow the round file.',
    body: () => rupert(true),
  },
  'airport-cyyd-signature': {
    notes: 'The two peaks meet above SMITHERS. The curved leg of the R continues under the final S.',
    fidelityNote: 'The terminal banner confirms the joined letters and the gap between the peaks. The smaller airport name and “Your way up.” follow the proposal cover.',
    body: data => smithers(data, false),
  },
  'airport-cyyd-terminal-banner': {
    notes: 'The white lettering and red peaks appear in the sky above the terminal.',
    fidelityNote: 'The shapes also appear on the airport café proposal. The white banner lettering ends at “regional airport”.',
    body: data => smithers(data, true),
  },
  'airport-cyxt-signature': {
    notes: 'The red symbol and two lines of blue lettering use the paths in the airport’s advertising rate card.',
    fidelityNote: 'The white edge follows the website version. Its thickness and the short gaps between the letters are estimated.',
    body: terrace,
  },
}
