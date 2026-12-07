import React from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import IndexPage from './components/IndexPage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <IndexPage />
  </React.StrictMode>,
)
