import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/index.css';
import App from './App.tsx'
import { Provider } from 'react-redux';
import store from './store/store.ts';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/authcontext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
    <AuthProvider>
        <App />
    </AuthProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
