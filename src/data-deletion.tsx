import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/legal.css'
import { LegalDocPage } from './legal/LegalDocPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LegalDocPage doc="dataDeletion" basePath="/data-deletion" />
  </StrictMode>,
)
