import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ContextProvider } from './context/CartContext.jsx'
import { BrowserRouter as Router } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  
  // <StrictMode>
    

    <ContextProvider >
       <ToastContainer />  
      <Router >
          <App />
      </Router>
    </ContextProvider> 
        
  
    // </StrictMode>
)
