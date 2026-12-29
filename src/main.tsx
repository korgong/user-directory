import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { store } from './app/store'
import { DirectoryPage } from './pages/DirectoryPage'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/people" replace />} />
          <Route path="/people" element={<DirectoryPage />} />
          <Route path="/people/:userId" element={<DirectoryPage />} />
          <Route path="*" element={<Navigate to="/people" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
