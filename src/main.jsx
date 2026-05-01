import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CommitteeLogin from './committee-dashboard/CommitteeLogin.jsx'
import CommitteeDashboard from './committee-dashboard/CommitteeDashboard.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminPanel from './admin/AdminPanel.jsx'
import GlobalEffects from './components/GlobalEffects.jsx'

// In local mock mode, keep a single dev origin so admin/delegate share the same storage state.
if (import.meta.env.DEV && !import.meta.env.VITE_FIREBASE_API_KEY && window.location.hostname === 'localhost') {
  const unifiedUrl = new URL(window.location.href);
  unifiedUrl.hostname = '127.0.0.1';
  window.location.replace(unifiedUrl.toString());
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GlobalEffects />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/committee/:committeeId/login" element={<CommitteeLogin />} />
        <Route path="/committee/:committeeId/dashboard" element={<CommitteeDashboard />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
