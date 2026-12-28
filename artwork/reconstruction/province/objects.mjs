import { sculpture } from './sculpture.mjs'
import { chair } from './chair.mjs'
import { draw } from '../contours.mjs'

const inks = palette => palette.split(' ').map(c => '#' + c)

async function jubilee({ id, title }) {
  const source = new URL('../../../research/identity/arms-acquisition-2026-11-16/assets/provincial/bc-1895-window-makaristos.jpg', import.meta.url)
  return draw({
    id, title, source, note: 'The central panel after the Makaristos photograph. Includes the lion, ornamented circular border, the three roses and the motto on three scrolls. Preserves the leading, support bars and changes in the colour of the light. The Assembly photographs differ in perspective and exposure.',
    settings: {
      crop: [212, 0, 2560, 2160], size: 1696, dust: 11, corner: .94, tolerance: .59, underlay: true,
      inks: inks('1d1008 392010 61330e 875626 b69460 c9bda3 e7dece fdf9ec 7c8271 acb4a4 e7d481 e5b742 b27820 d1856d 8d2619 cc3521 f56144 f5a68a 3c4618 77803c 665042 68395a 173446 447183')
    }
  })
}

export const objects = {
  27: { build: sculpture, rect: [46, 4, 508, 611] },
  8: { build: chair, rect: [133, 76, 425, 538] },
  7: { build: jubilee, placement: [-34.217, -59.106, 891.635, 745.068, .001377, -.011444] }
}
