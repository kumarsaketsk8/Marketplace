import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import './styles/index.css'

const Agentation = import.meta.env.DEV
  ? (await import('agentation')).Agentation
  : null

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {Agentation && <Agentation />}
  </StrictMode>,
)
