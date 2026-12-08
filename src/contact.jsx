import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ContactPage } from './ContactPage';
import './index.css';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContactPage />
  </StrictMode>,
);
