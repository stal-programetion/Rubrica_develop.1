import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import { store } from './store/redux/store'
import { ThemeManagerProvider } from './context/ThemeManagerContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeManagerProvider>
        <App />
      </ThemeManagerProvider>
    </Provider>
  </StrictMode>,
)
