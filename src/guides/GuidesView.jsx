// Visual guides: brandkit's manual library, showing its BC pack, with this site's links.
//
// The place is in the address (`?view=guides&guide=sign&page=S05`) so a page can be linked to;
// the library keeps that format.

import { lazy, Suspense } from 'react'
import { ManualLibrary } from 'brandkit/manuals'
import { SiteLink } from '../site/navigation.jsx'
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

export const GuidesView = () => {
  const tool = readGuideTool()
  if (tool) return <Suspense fallback={<p role="status">Opening the guide tools…</p>}><GuideTools options={tool} manualBase={`${BASE}visual-guides/`} /></Suspense>
  return <>
    <section className="guides-tools-entry" aria-label="Create a guide">
      <div><h2>Make a guide from a template</h2><p>Use the brand’s guide, preserve a manual page’s layout, or inspect the measurements connected to its artwork.</p></div>
      <div className="guides-tools-entry__actions">
        <SiteLink className="button" to={guideToolParams()}>Create a guide</SiteLink>
        <SiteLink className="button button--quiet" to={guideToolParams({ tool: 'connected' })}>Inspect connected diagrams</SiteLink>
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
    bookActions={(book) => templateLink(book)}
    pageAside={(book, page) => <div className="guides-template-link">{templateLink(book, page)}</div>}
    />
  </>
}
