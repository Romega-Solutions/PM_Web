import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import DeleteAccount from './components/pages/DeleteAccount.tsx'
import Support from './components/pages/Support.tsx'
import Legal from './components/pages/Legal.tsx'

// The site has one landing page plus a few public pages (account deletion,
// support, terms, and privacy), so a path check is enough and no router is needed.
const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()

const page =
  path === '/delete-account' ? (
    <DeleteAccount />
  ) : path === '/support' ? (
    <Support />
  ) : path === '/terms' ? (
    <Legal type="terms" />
  ) : path === '/privacy' ? (
    <Legal type="privacy" />
  ) : (
    <App />
  )

createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>)
