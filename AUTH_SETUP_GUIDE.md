# Authentication & Routing Setup - Complete Guide

## 📋 Overview

Your booking app now has a complete authentication system with login, signup, and password reset flows. All pages are protected and require users to be authenticated before accessing them.

## 🏗️ Architecture

### Context Layer
- **AuthContext** - Global authentication state management
  - Manages user login, signup, logout, and password reset
  - Stores user data in localStorage for persistence
  - Provides `useAuth` hook for accessing auth state in any component

### Pages
- **Login** - User sign-in page with email/password validation
- **Signup** - User registration with strong password requirements
- **ForgotPassword** - 3-step password recovery flow
- **Bookings** - Main app page (example, replace with your content)
- **Results** - Search results page
- **PropertyDetail** - Individual property page
- **Checkout** - Booking checkout page
- **Confirmation** - Booking confirmation page

### Components
- **ProtectedRoute** - Route wrapper that redirects unauthenticated users to login
- **PixarSplash** - Beautiful intro animation

## 🔄 Flow Diagram

```
User visits app
    ↓
Shows Pixar Splash (3 seconds)
    ↓
Redirects to /login (if not authenticated)
    ↓
User logs in → AuthContext stores user
    ↓
Redirects to / (Bookings page)
    ↓
All other routes are protected ← ProtectedRoute enforces this
```

## 📁 File Structure

```
src/
├── context/
│   └── AuthContext.tsx           # Global auth state & hooks
├── components/
│   ├── Login.tsx                 # Login page
│   ├── Login.module.css
│   ├── Signup.tsx                # Signup page
│   ├── Signup.module.css
│   ├── ForgotPassword.tsx        # Password recovery
│   ├── ForgotPassword.module.css
│   ├── ProtectedRoute.tsx        # Route protection wrapper
│   ├── PixarSplash.tsx           # Intro animation
│   ├── PixarSplash.module.css
│   ├── LuxoLamp.tsx              # Luxo lamp component
│   └── LuxoLamp.module.css
├── pages/
│   ├── Bookings.tsx              # Main page
│   ├── Bookings.module.css
│   ├── Results.tsx               # Search results
│   ├── Results.module.css
│   ├── PropertyDetail.tsx        # Property page
│   ├── PropertyDetail.module.css
│   ├── Checkout.tsx              # Checkout
│   ├── Checkout.module.css
│   ├── Confirmation.tsx          # Confirmation
│   └── Confirmation.module.css
└── App.tsx                       # Main app with routing
```

## 🚀 Quick Start

### 1. Install Dependencies

Make sure you have React Router installed:
```bash
npm install react-router-dom
```

### 2. Update main.tsx or index.tsx

Make sure your app entry point uses the App component:
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 3. Test the Authentication Flow

1. Start your app
2. You'll see the Pixar splash screen for 3 seconds
3. Redirected to login page (since you're not authenticated)
4. Try creating an account or logging in
5. Once logged in, you can access the Bookings page
6. Try logging out to test the flow again

## 🔐 Using Authentication in Your Components

### Access Current User

```tsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return (
    <div>
      <p>Welcome, {user?.name}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Create Protected Pages

```tsx
import ProtectedRoute from './components/ProtectedRoute';
import MyPage from './pages/MyPage';

<Route
  path="/my-page"
  element={
    <ProtectedRoute>
      <MyPage />
    </ProtectedRoute>
  }
/>
```

### Login Users Programmatically

```tsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await login('user@example.com', 'password123', false);
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return <button onClick={handleLogin}>Sign In</button>;
}
```

## 🔄 Authentication Methods

### `useAuth()` Hook

Returns auth state and methods:
```tsx
const {
  user,              // { id, email, name }
  isAuthenticated,   // boolean
  isLoading,         // boolean
  login,             // (email, password, rememberMe) => Promise
  signup,            // (email, password, name) => Promise
  logout,            // () => void
  resetPassword,     // (email) => Promise
} = useAuth();
```

## 🔑 Test Credentials

In development, the app accepts ANY valid email/password combination:
- Email: any valid email format
- Password: any password (minimum requirements enforced by frontend)

In production, connect to your backend API for real validation.

## 🔧 Integration with Backend

### Update AuthContext for Real API

Replace the simulated API calls in `src/context/AuthContext.tsx`:

```tsx
const login = useCallback(async (email: string, password: string, rememberMe: boolean) => {
  setIsLoading(true);
  try {
    // Call your backend API
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) throw new Error('Login failed');

    const user = await response.json();
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));

    if (rememberMe) {
      localStorage.setItem('userEmail', email);
    }
  } catch (error) {
    throw error;
  } finally {
    setIsLoading(false);
  }
}, []);
```

## 🎨 Customization

### Change Colors
Edit the gradient colors in CSS files:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modify Route Structure
Edit `src/App.tsx` to add more protected or public routes:
```tsx
<Route path="/your-page" element={<ProtectedRoute><YourPage /></ProtectedRoute>} />
```

### Customize Splash Screen
Edit `src/App.tsx`:
```tsx
<PixarSplash
  onAnimationComplete={() => setShowSplash(false)}
  duration={2}  // Change duration
  showText={true}  // Show/hide text
/>
```

## 🐛 Troubleshooting

### Routes Not Working
- Make sure React Router BrowserRouter is wrapping your app
- Check that all imports are correct
- Verify route paths match your navigation

### Auth State Not Persisting
- Check if localStorage is enabled
- Verify browser dev tools shows `user` in localStorage
- Try clearing localStorage and re-logging in

### Protected Routes Not Redirecting
- Make sure ProtectedRoute component is wrapping your pages
- Check browser console for errors
- Verify useAuth is being called correctly

## 📚 Features

✅ Email/Password authentication
✅ User registration with validation
✅ Password reset flow (3 steps)
✅ "Remember me" functionality
✅ Protected routes
✅ Global auth state
✅ Persistent login (localStorage)
✅ Loading states
✅ Error handling
✅ Responsive design
✅ Beautiful UI with animations

---

**Need help?** Check the individual component files for more detailed documentation in the comments.
