// Visual guides: brandkit's manual library, showing its BC pack, with this site's links.
//
// The place is in the address (`?view=guides&guide=sign&page=S05`) so a page can be linked to;
// the library keeps that format.

import { lazy, Suspense, useEffect, useState } from 'react'
import { ManualLibrary } from 'brandkit/manuals'
import { SiteLink } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText } from '../site/useAddressText.js'
import { GUIDE_BOOKS, GUIDE_FAMILIES, GUIDE_FOOTNOTE, pageUrl } from './guides.js'
import { guideBrandForBook, guideToolParams, readGuideTool } from './guideTools.js'
import './guides.css'
import parkSymbols from '../signs/parks/proposed-park-symbols.svg?url'

const BASE = import.meta.env.BASE_URL
const GuideTools = lazy(() => import('./GuideTools.jsx').then((module) => ({ default: module.GuideTools })))
// The site's own guide pages are drawings under src/, each imported here for its URL and used as
// both the page and its thumbnail (the library would otherwise look for brandkit's files).
const ART = { 'signs/parks/proposed-park-symbols.svg': parkSymbols }
const BOOKS = GUIDE_BOOKS.map((book) => book.pages.some((page) => page.art)
  ? { ...book, pages: book.pages.map((page) => page.art ? { ...page, src: ART[page.art], thumb: ART[page.art] } : page) }
  : book)
const urlOf = (book, page, ext) => pageUrl(BASE, book.id, page.id, ext)
const URL_STATE = { set: { view: 'guides' }, book: 'guide', page: 'page' }
const renderLink = (link) => <SiteLink to={link.to}>{link.label} <span aria-hidden="true">→</span></SiteLink>

const templateLink = (book, page) => guideBrandForBook(book.id) && (
  <SiteLink className="button button--quiet" to={guideToolParams({ bookId: book.id, pageId: page?.id, mode: 'manual' })}>
    {page ? 'Use this page as a template' : 'Use this manual as a template'}
  </SiteLink>
)

/** Tells the view which book or page the library has open, since the library keeps its own place. */
const Open = ({ names, onOpen }) => {
  const [page, book] = names
  useEffect(() => {
    onOpen([page, book])
    return () => onOpen([])
  }, [page, book, onOpen])
  return null
}

const readMissing = () => {
  const [guide, page] = ['guide', 'page'].map((key) => readAddressText(key))
  const book = BOOKS.find(({ id }) => id === guide)
  return guide && !book ? 'Guide' : page && !book?.pages.some(({ id }) => id === page) ? 'Page' : null
}

export const GuidesView = () => {
  const tool = readGuideTool()
  const [missing] = useState(() => tool ? null : readMissing())
  const [opened, setOpened] = useState([])
  // Once a guide is opened from the list, the bad address is behind the reader.
  const notFound = missing && !(missing === 'Guide' ? opened.length : opened[0]) ? missing : null
  usePageTitle(tool ? 'Create a guide' : notFound ? `${notFound} not found` : opened)
  if (tool) return <Suspense fallback={<p role="status">Opening the guide tools…</p>}><GuideTools options={tool} manualBase={`${BASE}visual-guides/`} /></Suspense>
  return <>
    {notFound && <RecordNotFound noun={notFound} />}
    <section className="guides-tools-entry" aria-label="Create a guide">
      <div className="guides-tools-entry__actions">
        <SiteLink className="button" to={guideToolParams()}>Create a guide</SiteLink>
        <SiteLink className="button button--quiet" to={guideToolParams({ tool: 'connected' })}>Inspect diagrams</SiteLink>
      </div>
    </section>
    <ManualLibrary
    books={BOOKS}
    families={GUIDE_FAMILIES}
    pageUrl={urlOf}
    urlState={URL_STATE}
    renderLink={renderLink}
    // The heading names the way back from a book; on the index the site's own header already says
    // Visual Guides, so the index opens straight on the families (guides.css).
    heading="Visual guides"
    footnote={GUIDE_FOOTNOTE}
    label="Visual guides"
    bookActions={(book) => <><Open names={[undefined, book.title]} onOpen={setOpened} />{templateLink(book)}</>}
    pageAside={(book, page) => <div className="guides-template-link"><Open names={[page.title, book.title]} onOpen={setOpened} />{templateLink(book, page)}</div>}
    />
  </>
}
