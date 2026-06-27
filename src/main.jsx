import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Yahan par BrowserRouter NESTED nahi hona chahiye */}
    <App />
  </React.StrictMode>,
)