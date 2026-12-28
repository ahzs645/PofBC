import { fireEmblemsForMark } from '../site/fireArtwork.js'
import { Fragment } from 'react'
import { datesInText } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { armsLinkForMark, indexedInArms } from '../site/armorialLinks.js'
import { artworkReview, relatedArtwork } from './artworkRelationships.js'

export const RelatedArtwork = ({ id }) => {
  const arms = armsLinkForMark(id)
  const review = artworkReview(id)
  return <>
    {arms && <p className="gallery__note">{arms.shared ? 'Shared drawing' : 'Related arms'} · <SiteLink to={arms.arms}>{datesInText(arms.description)}</SiteLink></p>}
    {indexedInArms(id) && <p className="gallery__note"><SiteLink to={{ view: 'arms' }}>Browse coats of arms, crests and seals</SiteLink></p>}
    {fireEmblemsForMark(id).map(({ title, to }) => (
      <p className="gallery__note" key={to.specimen}><SiteLink to={to}>{datesInText(title)}</SiteLink></p>
    ))}
    {review && <p className="gallery__note">{datesInText(review)}</p>}
    {relatedArtwork(id).map(({ part, links }) => (
      <p key={part} className="gallery__note">
        {datesInText(part)}
        {links.map(({ title, to }) => (
          <Fragment key={title}> · <SiteLink to={to}>{datesInText(title)}</SiteLink></Fragment>
        ))}
      </p>
    ))}
  </>
}
