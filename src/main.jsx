import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/css-reset.css'
import './assets/css/fonts.css'
import { GlobalStyle } from './assets/styles/global_styles.jsx'
import GeneratorPage from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyle />
    <GeneratorPage />
  </StrictMode>,
)
