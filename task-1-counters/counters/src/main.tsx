import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

const root = document.getElementById('root')

if (!root) {
  alert('Root element not found!! Please create a div with id="root" in your index.html!')
} else {

  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
