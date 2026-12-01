import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import '../fonts.css'
import './site.css'

// Browsers can mark a programmatically restored control as focus-visible after a click.
const root = document.documentElement
document.addEventListener('pointerdown', () => root.setAttribute('data-pointer-focus', ''), true)
document.addEventListener('keydown', (event) => {
  if (!event.metaKey && !event.ctrlKey && !event.altKey) root.removeAttribute('data-pointer-focus')
}, true)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
