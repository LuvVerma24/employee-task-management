import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './contexts/AuthProvider.jsx'
// import AuthC from './contexts/AuthC.jsx'
// import TaskC from './contexts/TaskC.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* auth c and text c ke contextv se data commonly share ker sakte hai app tak ek hi jagah se */}
    {/* <AuthC> */}
        <AuthProvider>
          <App />
        </AuthProvider>
    {/* </AuthC> */}

  </StrictMode>,
)
