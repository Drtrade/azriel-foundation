/**
 * main.jsx
 *
 * Application entry point.
 * Mounts the React application to the DOM root element.
 * Wraps App in React.StrictMode for development-time checks.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
