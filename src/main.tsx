import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { FriendsProvider } from './context/FriendsContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FriendsProvider>
      <App />
    </FriendsProvider>
  </StrictMode>,
)
