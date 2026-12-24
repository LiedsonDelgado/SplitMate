import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { SplitmateProvider } from './context/FriendsContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SplitmateProvider>
      <App />
    </SplitmateProvider>
  </StrictMode>,
)
