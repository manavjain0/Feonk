import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Disable copying, cutting, right-click menu, text selection and dragging site-wide.
// Form fields (input / textarea) are left alone so people can still type and paste.
const isEditable = (t: EventTarget | null) =>
  t instanceof HTMLElement && !!t.closest('input, textarea, [contenteditable="true"]')

;(['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'] as const).forEach((type) => {
  document.addEventListener(type, (e) => {
    if (!isEditable(e.target)) e.preventDefault()
  })
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
