// What the atlas is drawn from and how far to trust it, behind the "i" beside the card's heading and
// built only while it is open: the short notes first, then every source, how much the data covers,
// the historical rosters and the compiler's accounting. The history's sources alone are some 1,250
// links that almost no visit reads. The King's Printer attribution stays on the card (amrLicence.js).

import { formatDate } from '../site/dates.js'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { Coverage, HistoricalRosters, ImportAccounting } from './AtlasCards.jsx'
import { AMR_ATTRIBUTION, AMR_COLLECTION, AMR_LICENCE } from './amrLicence.js'
import { BODY_CHECKED, CURRENT_AS_OF, CURRENT_SOURCES } from './currentData.js'
import { EVENT_SOURCES } from './events.js'
import { HISTORY_SOURCES } from './historyData.js'
import { HISTORICAL_CENSUSES } from './researchData.js'
import { TIMELINE_SOURCES } from './timelineData.js'
import { ORGANIZATION_LINKS_CHECKED } from './organizationLinks.js'
import organizationLinksUrl from './organizationLinks.json?url'

const MAIN_SOURCES = [...TIMELINE_SOURCES, ...CURRENT_SOURCES]
const ROSTERS = HISTORICAL_CENSUSES.reduce((sum, census) => sum + census.rosters.length, 0)

const External = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

export const SourcesCard = () => (
  <section className="gov-card gov-sources" aria-labelledby="gov-sources-title">
    <div className="ui-titled">
      <h2 id="gov-sources-title" className="gov-card__heading">Sources and caveats</h2>
      <InfoDialog title="Sources and caveats">
        {() => (
          <>
            <ul className="gov-sources__points">
              <li><strong>Ministries and their lineage:</strong> the BC Archives’ ministry history diagram (to December 2024), corrected where it leaves ends open and extended since.</li>
              <li><strong>Ministers:</strong> the Legislative Library’s Executive Council Appointments 1871–1986 and its cabinet lists since. Cabinet appointments and portfolio transfers checked on {formatDate(CURRENT_AS_OF)}.</li>
              <li><strong>Other bodies and office-holders:</strong> former Crown corporations and agencies, and past Speakers, officers and chief justices, from BC Archives, the Library, Orders in Council and Wikipedia. Other agency leadership checked on {formatDate(BODY_CHECKED)}.</li>
              <li><strong>Official websites and careers:</strong> organization links reviewed on {formatDate(ORGANIZATION_LINKS_CHECKED)}.{' '}
                <a href={organizationLinksUrl} download="organization-links.json">Download the link directory (JSON)</a>.
              </li>
              <li><strong>Staff:</strong> 2025/26 full-time equivalents from the Public Accounts.</li>
              <li><strong>Events</strong> (origins, name and logo changes, appointments, the 2026 election’s schedule): the BC government atlas research package of 25 September 2026 and the research that followed it ({EVENT_SOURCES.length.toLocaleString('en-CA')} sources).</li>
            </ul>
            <p>
              Which ministry answered for a body is shown where a source states it, and otherwise inferred and marked so. The dates of
              the four identities are estimates, most of all the crest’s. A date is shown only as precisely as its source gives it; an
              unknown start is not treated as proof a body did not exist.
            </p>

            <h3>Main sources <span className="gov-muted">{MAIN_SOURCES.length}</span></h3>
            <ul className="gov-sources__list">
              {MAIN_SOURCES.map((source) => <li key={source.id}><External href={source.url}>{source.title}</External></li>)}
            </ul>

            <h3>Coverage</h3>
            <Coverage />

            <h3>Historical source rosters <span className="gov-muted">{ROSTERS}</span></h3>
            <HistoricalRosters />

            <h3>Import accounting</h3>
            <ImportAccounting />

            <h3>Sources behind the history <span className="gov-muted">{HISTORY_SOURCES.length.toLocaleString('en-CA')}</span></h3>
            <ul className="gov-sources__list">
              {HISTORY_SOURCES.map((url) => <li key={url}><External href={url}>{url.replace(/^https?:\/\/(www\.)?/, '')}</External></li>)}
            </ul>
          </>
        )}
      </InfoDialog>
    </div>
    <p className="gov-muted gov-sources__licence">
      Ministers’ responsibilities for Acts: <External href={AMR_COLLECTION.url}>{AMR_COLLECTION.title}</External>,
      under the <External href={AMR_LICENCE.url}>{AMR_LICENCE.name}</External>. {AMR_ATTRIBUTION}
    </p>
  </section>
)
