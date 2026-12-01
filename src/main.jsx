import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/react-helpers.css';
import './styles/landing.css';
import './styles/pages.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
