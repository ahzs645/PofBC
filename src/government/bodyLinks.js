// Relationships between bodies that are not lines of accountability: who holds the vote in a
// company, who holds its other shares, who regulates it, who contracts with it, whose assets it runs.
//
// The diagram's own lines say how a body answers upwards to the people (part of, answers for,
// appoints, confidence, elects) or who owns a subsidiary. A body can also be controlled, regulated
// or bound by contract without answering to anyone for it: BC Ferries after 2003, whose vote is
// held by the B.C. Ferry Authority while the Province holds its preferred shares, contracts for its
// routes and appoints its regulator. Those relationships are recorded here, each with its evidence
// and its dates, in research/history/links-*.json, and compiled into BODY_LINKS by
// scripts/build-government-history.mjs.
//
// A type with an `edge` is drawn as a line of that kind when both ends are on the diagram in the
// year shown, and only while the body is selected; board appointments and funding are drawn too, as
// WANTED.md G1 asks, on lines of their own. A type without one (a stated separation) is listed in the
// panel and never drawn. None of them is a step on the path to the people.

/** What each kind of relationship is called, read from `from` to `to` and back. */
export const LINK_TYPES = {
  holds_voting_control: {
    edge: 'controls',
    forward: 'Holds the voting control of',
    reverse: 'Voting control held by'
  },
  holds_non_voting_shares: {
    edge: 'stake',
    forward: 'Holds non-voting shares in',
    reverse: 'Non-voting shares held by'
  },
  // Voting shares that are not a controlling block: PHSA's 15% of the Abbotsford hospital company
  // beside Fraser Health's 85% (2008).
  holds_minority_shares: {
    edge: 'stake',
    forward: 'Holds a minority of the shares of',
    reverse: 'Minority shareholder'
  },
  regulates: {
    edge: 'regulates',
    forward: 'Regulates',
    reverse: 'Regulated by'
  },
  contracts_with: {
    edge: 'contract',
    forward: 'Contracts with',
    reverse: 'Under contract to'
  },
  leases_property_to: {
    edge: 'contract',
    forward: 'Leases property to',
    reverse: 'Leases property from'
  },
  shared_services_mandate: {
    edge: 'contract',
    forward: 'Mandated to provide shared services to',
    reverse: 'Shared services provider'
  },
  buys_service_from: {
    edge: 'contract',
    forward: 'Buys service from',
    reverse: 'Provides service to'
  },
  operates_assets_of: {
    edge: 'operates',
    forward: 'Operates the assets of',
    reverse: 'Its assets operated by'
  },
  appoints_directors: {
    edge: 'board',
    forward: 'Appoints directors of',
    reverse: 'Directors appointed by'
  },
  nominates_directors: {
    edge: 'board',
    forward: 'Nominates directors of',
    reverse: 'Directors nominated by'
  },
  funds_expenses: {
    edge: 'funds',
    forward: 'Pays the expenses of',
    reverse: 'Expenses paid by'
  },
  // Membership of a body the Province does not own, with others: the Western Canada Lottery
  // Foundation, 1974-1985.
  member_of: {
    edge: 'member',
    forward: 'Member of',
    reverse: 'Members include'
  },
  separate_from: {
    edge: null,
    forward: 'Separate from',
    reverse: 'Separate from'
  }
}

/** The Province as a party: the Crown in right of British Columbia, drawn at the Lieutenant Governor. */
export const PROVINCE = 'province'
export const PROVINCE_NODE = 'lieutenant-governor'
export const PROVINCE_NAME = 'the Province'

/** What a piece of evidence is. A proposal shows intent, never the arrangement in force. */
export const EVIDENCE_KINDS = {
  statute: 'Statute',
  regulation: 'Regulation',
  agreement: 'Agreement',
  financial_statement: 'Financial statements',
  service_plan: 'Service plan',
  report: 'Report',
  web_page: 'Web page',
  proposal: 'Proposal'
}

/** The first day a date as precise as its source could mean. */
const startOf = (value) => {
  if (!value) return null
  const text = String(value)
  if (text.length === 4) return `${text}-01-01`
  if (text.length === 7) return `${text}-01`
  return text
}

/**
 * Whether a link stands in `year`, read at `day`. A period stands from its start until its end,
 * which is exclusive. A link known only from sightings stands in the years it was seen, as a
 * name or parent seen once does: an observation is not a period (research rule 6).
 */
export const linkStands = (link, year, day) => {
  if (link.start) {
    if (startOf(link.start) > day) return false
    if (link.end) return startOf(link.end) > day
    // A period no source closes stands as far as a source shows it, not on to today.
    return !link.lastSeen || year <= Number(String(link.lastSeen).slice(0, 4))
  }
  return (link.observed ?? []).some((date) => Number(String(date).slice(0, 4)) === year)
}

/** The years a link covers, for a list: "2003–2019", "2003–", "1997–2004 (last seen)", "seen 2004, 2005". */
export const linkYears = (link) => {
  const y = (value) => String(value).slice(0, 4)
  if (link.start) {
    if (link.end) return `${y(link.start)}–${y(link.end)}`
    return link.lastSeen ? `${y(link.start)}–${y(link.lastSeen)}, last seen` : `${y(link.start)}–`
  }
  return `seen ${(link.observed ?? []).map(y).join(', ')}`
}
