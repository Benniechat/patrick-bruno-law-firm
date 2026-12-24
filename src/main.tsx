import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function removeInjectedNetlifyOverlays() {
  const selectors = [
    'body > a[href*="netlify.com"]',
    'body > div[id*="netlify"]',
    'body > div[class*="netlify"]',
    'netlify-drawer',
    '[data-netlify-badge]',
    '#netlify-badge',
    '.netlify-badge',
    'iframe[src*="netlify"]',
  ]
  for (const selector of selectors) {
    document.querySelectorAll(selector).forEach((el) => el.remove())
  }
}

removeInjectedNetlifyOverlays()
const overlayObserver = new MutationObserver(() => removeInjectedNetlifyOverlays())
overlayObserver.observe(document.documentElement, { childList: true, subtree: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
