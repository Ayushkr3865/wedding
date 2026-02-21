import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Wedding from "./wedding-invitation.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Wedding/>
  </StrictMode>,
)
