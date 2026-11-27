import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPages from './pages/CatalogPages.jsx';
import { SiteLayout } from './components/SiteLayout.jsx';

function ProtectedRoute({ user, children }) {
  const location = useLocation();
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      localStorage.removeItem('shopease-user');
      return JSON.parse(sessionStorage.getItem('shopease-user'));
    } catch { return null; }
  });

  const onLogin = (account) => {
    sessionStorage.setItem('shopease-user', JSON.stringify(account));
    setUser(account);
  };
  const onLogout = () => {
    sessionStorage.removeItem('shopease-user');
    setUser(null);
  };

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <AuthPage onLogin={onLogin} />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <AuthPage onLogin={onLogin} />} />
      <Route path="/forgot-password" element={user ? <Navigate to="/" replace /> : <AuthPage onLogin={onLogin} />} />
      <Route path="*" element={
        <ProtectedRoute user={user}>
          <SiteLayout user={user} onLogout={onLogout}>
            <CatalogPages user={user} onLogin={onLogin} />
          </SiteLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}
