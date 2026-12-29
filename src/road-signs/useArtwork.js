import { useEffect, useState } from 'react'

export function useArtwork(record, near = true) {
  const [ready, setReady] = useState(null)
  const [failed, setFailed] = useState(null)
  useEffect(() => {
    if (!near || !record.load) return
    let active = true
    record.load().then(() => { if (active) setReady(record) }, () => { if (active) setFailed(record) })
    return () => { active = false }
  }, [near, record])
  return { ready: near && (!record.load || record === ready), failed: failed === record }
}
