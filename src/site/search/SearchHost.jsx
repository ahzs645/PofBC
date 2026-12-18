// Mounts the site-wide search once and opens it on Cmd-K (Ctrl-K elsewhere) or a SearchButton.
// The palette's own code and every catalogue it reads load when it first opens.

import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { isSearchShortcut } from './searchModel.js'
import { OPEN_SEARCH_EVENT } from './paletteBus.js'

const CommandPalette = lazy(() => import('./CommandPalette.jsx').then((module) => ({ default: module.CommandPalette })))

export const SearchHost = ({ navigate, onOpenInGenerator }) => {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  useEffect(() => {
    const onKey = (event) => {
      if (!isSearchShortcut(event)) return
      // The browser's own Ctrl-K (the address bar's search) gives way to the site's.
      event.preventDefault()
      setOpen((value) => !value)
    }
    const onOpen = () => setOpen(true)
    globalThis.addEventListener('keydown', onKey)
    globalThis.addEventListener(OPEN_SEARCH_EVENT, onOpen)
    return () => {
      globalThis.removeEventListener('keydown', onKey)
      globalThis.removeEventListener(OPEN_SEARCH_EVENT, onOpen)
    }
  }, [])
  if (!open) return null
  return (
    <Suspense fallback={null}>
      <CommandPalette navigate={navigate} onOpenInGenerator={onOpenInGenerator} onClose={close} />
    </Suspense>
  )
}
