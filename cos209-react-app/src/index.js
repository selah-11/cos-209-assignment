import React from 'react'
import react from 'react'
import ReactDom from 'react-dom/client'
import App from './App'

import './index.css'

const root = ReactDom.createRoot(document.getElementById('app'))
root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
)