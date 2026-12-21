import { createContext, useContext, useEffect } from 'react'
import { documentTitle, setDocumentMeta } from './documentMeta.js'

/** The menu entry of the view on screen: { id, label, description }. */
export const ViewContext = createContext(null)

/**
 * Names the record on screen in the tab, ahead of its view: "BC Transit · Logos · Province of BC".
 * With no record the tab names the view alone. `record` is a name, or several from the narrowest out;
 * null leaves the title to a page inside this one that names its own.
 */
export const usePageTitle = (record, description) => {
  const view = useContext(ViewContext)
  const leave = record === null
  const names = [record].flat().filter(Boolean).join(' · ')
  useEffect(() => {
    if (!view || leave) return
    setDocumentMeta({
      title: documentTitle(names, view.label),
      description: description || `${view.description}.`
    })
  }, [view, leave, names, description])
}
