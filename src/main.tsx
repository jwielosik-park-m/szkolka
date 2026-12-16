import '@fontsource-variable/source-sans-3/wght.css'
import '@fontsource-variable/source-sans-3/wght-italic.css'
import '@fontsource-variable/sofia-sans-semi-condensed/wght.css'
import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'

const container = document.getElementById('root')
if (!container) {
  throw new Error('Brak elementu #root w index.html')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
