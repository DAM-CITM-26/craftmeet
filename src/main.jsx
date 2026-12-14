import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { CraftmeetProvider } from './context/CraftmeetProvider.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter>
            <CraftmeetProvider>
                <App />
            </CraftmeetProvider>
        </HashRouter>
    </StrictMode>
);