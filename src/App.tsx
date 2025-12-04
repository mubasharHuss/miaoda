import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { AppProvider, useApp } from '@/contexts/AppContext';
import routes from './routes';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();

  const ProtectedRoute: React.FC<{ children: React.ReactNode; requiresAuth?: boolean }> = ({ 
    children, 
    requiresAuth = true 
  }) => {
    if (requiresAuth && !isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    if (!requiresAuth && isAuthenticated) {
      return <Navigate to="/" replace />;
    }

    return <>{children}</>;
  };

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <Routes>
            {routes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  <ProtectedRoute requiresAuth={route.requiresAuth}>
                    {route.element}
                  </ProtectedRoute>
                }
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <Toaster position="top-center" richColors />
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Router>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </Router>
    </ThemeProvider>
  );
};

export default App;
