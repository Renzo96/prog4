import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App  from './App.tsx';
import { ParticipantesProvider } from './context/ParticipantesContext.tsx';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <ParticipantesProvider>
      <App />
    </ParticipantesProvider>
  </StrictMode>
);
