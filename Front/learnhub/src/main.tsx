import React from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider, localStorageColorSchemeManager } from '@mantine/core';

// Importe os estilos CSS globais do Mantine
import '@mantine/core/styles.css';
import App from './App';
import './index.css';

// 1. Crie o gerenciador de esquema de cores
const colorSchemeManager = localStorageColorSchemeManager({
  key: 'mantine-color-scheme',
});

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 2. Passe o gerenciador para o MantineProvider */}
    <MantineProvider colorSchemeManager={colorSchemeManager}>
      <App />
    </MantineProvider>
  </React.StrictMode>
);