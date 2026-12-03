import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GithubUser } from './GithubUser.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <GithubUser username="Octocat"/>
  </StrictMode>,
)
