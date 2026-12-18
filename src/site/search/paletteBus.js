// Opening the site-wide search from anywhere: the masthead's button, a view's own breadcrumb, the
// keyboard. The palette is mounted once, in App.jsx, and listens for this.

export const OPEN_SEARCH_EVENT = 'pofbc:open-search'

export const openCommandPalette = () => globalThis.dispatchEvent?.(new CustomEvent(OPEN_SEARCH_EVENT))

export const IS_MAC = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform ?? globalThis.navigator?.userAgent ?? '')
export const SHORTCUT_LABEL = IS_MAC ? '⌘K' : 'Ctrl K'
