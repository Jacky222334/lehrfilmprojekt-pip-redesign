import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { applyAppReset } from '@/lib/reset';
import { PipThemeProvider } from '@/design/PipThemeProvider';
import './index.css';

applyAppReset();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PipThemeProvider>
      <App />
    </PipThemeProvider>
  </StrictMode>
);
