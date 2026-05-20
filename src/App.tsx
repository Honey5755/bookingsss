import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import PixarSplash from './components/PixarSplash';

// Main App Pages (replace with your actual pages)
import Bookings from './pages/Bookings';
import Results from './pages/Results';
import PropertyDetail from './pages/PropertyDetail';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';

/**
 * App Component
 * Sets up routing with authentication context
 * All routes wrapped in AuthProvider for global auth state
 */
const App: React.FC = () => {
  const [showSplash, setShowSplash] = React.useState(true);

  return (
    <AuthProvider>
      {/* Show Splash Screen on first load */}
      {showSplash && (
        <PixarSplash
          onAnimationComplete={() => setShowSplash(false)}
          duration={3}
        />
      )}

      {!showSplash && (
        <BrowserRouter>
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Bookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <Results />
                </ProtectedRoute>
              }
            />
            <Route
              path="/property/:id"
              element={
                <ProtectedRoute>
                  <PropertyDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/confirmation"
              element={
                <ProtectedRoute>
                  <Confirmation />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      )}
    </AuthProvider>
  );
};

export default App;
