import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import CustomerApp from './pages/CustomerApp';
import AdminApp from './pages/AdminApp';

function AppContent() {
  const { isLoggedIn, currentUser } = useAuth();

  if (!isLoggedIn || !currentUser) {
    return <LoginPage />;
  }

  if (currentUser.role === 'admin') {
    return <AdminApp />;
  }

  return <CustomerApp />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
