import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Currencyconv from './currency'
// import App from './app'
import Menu from './menu'
import ThemeToggle from './themetoggle'
import './app'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      {/* <h1>currency converter</h1>  */}
      {/* <ThemeToggle/> */}
      <Menu/>
    <Currencyconv/>
   
    </div>
    {/* <App/> */}
  </StrictMode>,
)
