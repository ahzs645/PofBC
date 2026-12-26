import { SiteLink } from '../site/navigation.jsx'
import { formsAt, lienPenalty, lienWarning, signLinks } from './formLinks.js'
import { Supplement } from './Publisher.jsx'

function Group({ title, count, children }) {
  return count > 4
    ? <Supplement label={title + ' (' + count + ')'}>{children}</Supplement>
    : <section className="law-block">
        <h3>{title}</h3>
        {children}
      </section>
}

function labelKey(form) {
  return [form.key, form.site, form.line].join('/')
}

function Scope({ form }) {
  if (form.agreement) return <span className="law-note">This document is part of the agreement.</span>
  if (form.key === '124_2005') return <span className="law-note">
    Only for use under the agreement between BC and Canada under the federal Contraventions Act.
  </span>
  if (form.key === '131_2026') return <span className="law-note">
    For bylaw enforcement on the University Endowment Lands.
  </span>
  return null
}

function Form({ form, law }) {
  return <>
    <SiteLink to={form.to}>{form.heading}</SiteLink>
    {form.key !== law.key && <span className="law-note">{form.label}</span>}
    {form.code === '119' && form.key === '168_2009' && law.key === '261_93' &&
      <span className="law-note">Small Claims Rule 22(2)(a) substitutes Form 28 for Civil Form 119.</span>}
  </>
}

function SignLinks({ law, site, line }) {
  const signs = signLinks(law.key, site, line)
  if (!signs.length) return null
  const rules = law.key === '26_58'
  return <Group title={rules ? 'Speed limits' : 'Road signs'} count={signs.length}>
    {((rules && line !== '3.6.1') || site === 'body:147') && <p className="law-note">
      A school or playground warning sign alone doesn’t set a 30 km/h limit. Look for the speed posted with it.
    </p>}
    <div className="law-row">
      {signs.map(({ label, to }) => <SiteLink key={label} to={to}>{label} →</SiteLink>)}
    </div>
  </Group>
}

export function RelatedForms({ law, site, line }) {
  const { selected, references, companions, related, forms } = formsAt(law.key, site, line)
  const warning = selected?.key === '1_98' && selected.code === '5'
  const penalty = law.key === lienPenalty.law && site === lienPenalty.section
  return <>
    <SignLinks law={law} site={site} line={line} />
    {(warning || penalty) && <section className="law-block">
      <h3>One word differs</h3>
      <p>The warning printed on Form 5 says “$2 000 or the amount”. Section 45(2) of the Builders Lien Act says “$2 000 and the amount”.</p>
      <div className="law-row">
        {!(warning && line === lienWarning.lawLine) && <SiteLink to={lienWarning}>Read the warning on Form 5 →</SiteLink>}
        {!(penalty && line === lienPenalty.lawLine) && <SiteLink to={lienPenalty}>Read section 45(2) →</SiteLink>}
      </div>
    </section>}
    {selected && (references.length > 0 || companions.length > 0) &&
      <Group title={'Related to Form ' + selected.code} count={references.length + companions.length}>
        <Scope form={selected} />
        <ul className="law-list">
          {companions.map(form => <li key={labelKey(form)}><SiteLink to={form.to}>{form.heading}</SiteLink></li>)}
          {references.map(({ law: target, label, to }) => <li key={[to.law, to.section, to.lawLine].join('/')}>
            <SiteLink to={to}>{target.key !== law.key && target.title + ' · '}{label}</SiteLink>
            {target.key === '261_93' && selected.key === '168_2009' && selected.code === '119' &&
              <span className="law-note">The Small Claims Rules substitute Form 28 here.</span>}
          </li>)}
        </ul>
      </Group>}
    {forms.length > 0 && <Supplement label={'Find a form here (' + forms.length + ')'}>
      <Scope form={forms[0]} />
      <ul className="law-list">
        {forms.map(form => <li key={labelKey(form)}><Form form={form} law={law} /></li>)}
      </ul>
    </Supplement>}
    {related.length > 0 && <Group title="Related forms" count={related.length}>
      {[...new Map(related.map(({ form }) => [form.key, form])).values()].map(form =>
        <Scope key={form.key} form={form} />)}
      <ul className="law-list">
        {related.map(({ form, references }) =>
          <li key={labelKey(form)}>
            <Form form={form} law={law} />
            {references.some(({ to }) => to.lawLine && to.lawLine !== line) && <div className="law-row">
              {references.filter(({ to }) => to.lawLine && to.lawLine !== line).map(({ label, to }) =>
                <SiteLink key={to.lawLine} to={to}>See {label}</SiteLink>)}
            </div>}
          </li>
        )}
      </ul>
    </Group>}
  </>
}
