import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from "@auth0/auth0-react";


createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,


 <Auth0Provider
      domain="dev-t0w2e0kanid233qb.us.auth0.com"
      clientId="Qe1XlquCS8uJlmHlirpLvQHm7qPUQXqC"
      authorizationParams={{ redirect_uri: window.location.origin }}
    >
      <App/>
     
    </Auth0Provider>

)
