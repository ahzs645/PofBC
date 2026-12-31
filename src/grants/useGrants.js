import { useEffect, useMemo, useState } from 'react'
import { downloadBlob } from '../export/download.js'
import { useShowMore } from '../site/ui/Directory.jsx'
import { SOURCE } from './grants.js'

// The site remounts a view for every link, including Back. Reuse the parsed index for those
// transitions, then release it after leaving the directory.
let worker
let release
let nextId = 0

const stop = () => {
  worker?.terminate()
  worker = null
}

function run(request, receive) {
  const id = ++nextId
  try {
    worker ??= new Worker(new URL('./grantsWorker.js', import.meta.url), { type: 'module' })
  } catch {
    receive({ error: true })
    return
  }
  const client = worker
  const message = event => {
    if (event.data.id !== id) return
    detach()
    receive(event.data)
  }
  const error = () => {
    detach()
    stop()
    receive({ error: true })
  }
  const detach = () => {
    client.removeEventListener('message', message)
    client.removeEventListener('error', error)
  }
  client.addEventListener('message', message)
  client.addEventListener('error', error)
  client.postMessage({ id, request })
  return detach
}

export function useGrants(grant, filters, query) {
  const [answer, setAnswer] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [exporting, setExporting] = useState('')
  const page = useShowMore(answer?.result?.rows ?? [], answer?.result?.total ?? 0)
  const request = useMemo(() => ({ grant, filters, query, limit: page.limit }), [grant, filters, query, page.limit])
  useEffect(() => {
    clearTimeout(release)
    return () => { release = setTimeout(stop, 1000) }
  }, [])
  useEffect(() => {
    const send = () => run(request, response => setAnswer({ ...response, request }))
    if (request.grant || !request.query) return send()
    // Let a burst of typing settle before searching all 100,000+ rows.
    let detach
    const timer = setTimeout(() => { detach = send() }, 120)
    return () => { clearTimeout(timer); detach?.() }
  }, [request, attempt])

  const download = () => {
    setExporting('pending')
    run({ ...request, download: true }, ({ result }) => {
      if (result?.file) downloadBlob(result.file, 'bc-federal-grants-' + SOURCE.captured + '.csv')
      setExporting(result?.file ? '' : 'failed')
    })
  }
  const retry = () => {
    stop()
    setAnswer(null)
    setAttempt(n => n + 1)
  }
  return {
    result: answer?.result, busy: answer?.request !== request, failed: answer?.error,
    retry, page, download, exporting
  }
}
