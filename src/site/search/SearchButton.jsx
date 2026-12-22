// The button that opens the site-wide search, for a masthead or a view's own breadcrumb.

import { SearchIcon } from '../icons.jsx'
import { SHORTCUT_LABEL, openCommandPalette } from './paletteBus.js'

/**
 * `labelled` adds the word and the shortcut (the masthead). `shortcut` says what it
 * searches in place of the icon, where there is room: the government view has a magnifier of its own,
 * for its own search.
 */
export const SearchButton = ({ className = 'icon-button', labelled = false, shortcut = false }) => (
  <button
    type="button"
    className={className}
    data-search-trigger=""
    onClick={openCommandPalette}
    aria-label={`Search the whole site (${SHORTCUT_LABEL})`}
    aria-keyshortcuts="Meta+K Control+K"
    title={`Search the whole site (${SHORTCUT_LABEL})`}
  >
    {shortcut ? <><span className="search-trigger__shortcut">Search site <kbd className="search-trigger__key" aria-hidden="true">{SHORTCUT_LABEL}</kbd></span><span className="search-trigger__icon"><SearchIcon /></span></> : <SearchIcon />}
    {labelled && <><span className="search-trigger__label">Search</span><kbd className="search-trigger__key" aria-hidden="true">{SHORTCUT_LABEL}</kbd></>}
  </button>
)
