import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui-kit/ui-kit.css';
import './styles/project.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
