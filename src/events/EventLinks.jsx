import { SiteLink } from '../site/navigation.jsx'
import { eventsFor } from './eventLinks.js'

/** From a logo or a plate to the events it belongs to (eventLinks.js). Nothing when there are none. */
export const EventLinks = ({ kind, id, className }) => eventsFor(kind, id).map(({ title, to }) => (
  <SiteLink key={to.event} className={className} to={to}>Event: {title} →</SiteLink>
))
