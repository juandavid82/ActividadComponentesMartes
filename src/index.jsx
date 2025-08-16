import React from 'react'
import ReactDOM from 'react-dom/client'
import ComponenteUno from './ComponenteUno'
import ComponenteDos from './ComponenteDos'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="app">
      <ComponenteUno />
      <ComponenteDos />
    </div>
  </React.StrictMode>
)
