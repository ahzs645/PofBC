// The illustrated stories on the front page (LawHome.jsx).
import { SiteLink } from '../site/navigation.jsx'
import { StoryShelf } from './TopicArt.jsx'
import { SHELVES, storyLink } from './lawStories.js'

const more = [
  [{ view: 'laws', lawScope: 'points' }, 'Find driving points →'],
  [{ view: 'laws', lawScope: 'places' }, 'Explore by place →'],
  [storyLink('23015'), 'Find an electoral district →']
]
export default function StoryShelves() {
  return SHELVES.map(([title, keys], i) => <StoryShelf key={title} level="h3" title={title} keys={keys} aim={storyLink}
    more={<SiteLink to={more[i][0]}>{more[i][1]}</SiteLink>} />)
}
