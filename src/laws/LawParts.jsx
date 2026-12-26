import { formatDate } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { leanRepo, mapsRepo, lawAsset, notice } from './laws.js'
import { maps } from './links.js'

export function External({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}<svg className="law-external" viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden="true">
    <path d="M2 10l8-8M3 2h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg></a>
}

// CDN responses may already be decompressed. Offline archives use the
// same path and always serve decoded data.
export async function readAsset(response, url) {
  if (!response.ok) throw new Error('Unavailable')
  if (!url.endsWith('.gz')) return response.json()
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return JSON.parse(new TextDecoder().decode(bytes))
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).json()
}

export function loadAsset(url, signal) {
  return fetch(url, { signal }).then(response => readAsset(response, url))
}

export function useAsset(url) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState(null)
  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    loadAsset(url, controller.signal).then(data => {
      if (!controller.signal.aborted) setState({ url, data })
    }).catch(() => {
      if (!controller.signal.aborted) setState({ url, failed: true })
    })
    return () => controller.abort()
  }, [url, attempt])
  const retry = () => {
    setState(null)
    setAttempt(n => n + 1)
  }
  return state?.url === url ? { ...state, retry } : { retry }
}

export function JsonFile({ url, render, label }) {
  const { data, failed, retry } = useAsset(url)
  if (failed) return <p className="law-loading" role="alert">Couldn’t load {label}. <button type="button" onClick={retry}>Try again</button></p>
  if (!data) return <p className="law-loading" role="status">Loading {label}…</p>
  return render(data)
}

const shapes = {
  Link: 'M9 15l6-6m-7 2-3 3a4 4 0 105 6l4-4m2-3 3-3a4 4 0 10-5-6l-4 4'
}

export function Icon({ name, size = 19 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.65"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={shapes[name]} /></svg>
}

export function CopyLaw() {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (copied !== 'yes') return
    const timer = setTimeout(() => setCopied(''), 2200)
    return () => clearTimeout(timer)
  }, [copied])
  return <span className="law-copy">
    <button type="button" onClick={async () => {
      const href = globalThis.location.href
      try { await navigator.clipboard.writeText(href); setCopied('yes') } catch { setCopied(href) }
    }}><Icon name="Link" size={15} /> <span aria-live="polite">{copied === 'yes' ? 'Copied' : 'Copy link'}</span></button>
    {copied && copied !== 'yes' && <input aria-label="Link to copy" readOnly value={copied} onFocus={e => e.target.select()} />}
  </span>
}

export function Legal({ health, federal }) {
  return <footer className="law-notice">
    <p>Copyright © King’s Printer, Victoria, British Columbia, Canada.</p>
    <p>{notice}</p>
    <p>This information is licensed under the Queen's Printer License of British Columbia found: www.bclaws.ca/standards/2014/QP-License_1.0.html. Please review the license terms carefully.</p>
    {health && <p>Contains information licensed under the Open Government Licence – British Columbia.</p>}
    {federal && <p>Contains information licensed under the Open Government Licence – Canada.</p>}
  </footer>
}
