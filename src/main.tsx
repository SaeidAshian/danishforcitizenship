import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(async () => {
      const registration = await navigator.serviceWorker.ready
      const urls = performance.getEntriesByType('resource').map(entry => entry.name)
      registration.active?.postMessage({ type: 'CACHE_URLS', urls: [location.href, ...urls] })
    }).catch(() => undefined)
  })
}
