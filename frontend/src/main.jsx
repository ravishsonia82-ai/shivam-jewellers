import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { SiteDataProvider } from './context/SiteDataContext'
import { UIProvider } from './context/UIContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SiteDataProvider>
        <UIProvider>
          <App />
        </UIProvider>
      </SiteDataProvider>
    </BrowserRouter>
  </React.StrictMode>
)
