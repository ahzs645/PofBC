import { useEffect, useMemo, useRef, useState } from 'react'
import { useArtwork } from './useArtwork.js'
import { showFonts } from './signFonts.js'

/** A thumbnail, drawn once it nears the screen: a section can hold two hundred and more. */
export const Thumbnail = ({ record, example }) => {
  const box = useRef(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (near) { showFonts(record.fonts(example)); return undefined }
    const watch = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) setNear(true) }, { rootMargin: '600px 0px' })
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [near, record, example])
  const { ready } = useArtwork(record, near)
  const svg = useMemo(() => (ready ? record.draw(example) : ''), [ready, record, example])
  return <span ref={box} className="plates__thumb" aria-hidden="true">{near && <span className="plates__art" dangerouslySetInnerHTML={{ __html: svg }} />}</span>
}
