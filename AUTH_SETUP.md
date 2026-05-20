# 🔐 Stayfinder Authentication Setup Guide

## ✅ What's Been Set Up

Your **Expo Router** app now has a complete authentication system with conditional routing:

### 1. **Authentication Context** (`src/context/AuthContext.tsx`)
- Manages login, signup, logout, and password reset
- Stores user in localStorage (browser) for persistence
- Provides `useAuth()` hook for components

### 2. **Auth Screens** (all in `app/(auth)/`)
- **`login.tsx`** — Login form with email, password, forgot password link
- **`signup.tsx`** — Registration with name, email, password confirmation
- **`forgot-password.tsx`** — 2-step password recovery flow

### 3. **Root Navigation** (`app/_layout.tsx`)
- Wraps entire app with `AuthProvider`
- Checks authentication state
- **Automatically redirects to login if not authenticated**
- **Automatically redirects to home if authenticated**
- Shows loading spinner while checking auth state

### 4. **Enhanced Home Screen** (`app/index.tsx`)
- User greeting with name (e.g., "Hey John! 👋")
- Logout button in header (red icon)
- Profile button with bookings badge

---

## 🚀 How to Test

### **Option 1: Test in Browser (Web)**
```bash
cd d:\bookings
npm install  # If not already done
npx expo start --web
```
Then press `w` to open in browser

### **Option 2: Test on Android Device/Emulator**
```bash
npx expo start
# Press 'a' for Android emulator or scan QR code on device
```

---

## 📋 Testing Flow

### **Test 1: Initial Login Flow**
1. App loads → **Login screen appears** (you're not authenticated)
2. Enter any email: `test@example.com`
3. Enter any password: `password123`
4. Click "Log In"
5. **Redirects to home screen** ✅
6. You should see: "Hey test! 👋" in header

### **Test 2: Logout and Re-login**
1. Click **logout button** (red icon in header)
2. Confirm logout
3. **Redirects back to login screen** ✅
4. You can now log in again with different credentials

### **Test 3: Sign Up Flow**
1. On login screen, click **"Sign up"** link at bottom
2. Enter: Name, Email, Password, Confirm Password
3. Click "Create Account"
4. **Redirects to home screen** ✅

### **Test 4: Forgot Password**
1. On login screen, click **"Forgot?"** link
2. Enter email: `test@example.com`
3. Click "Send Reset Link"
4. See success state with email confirmation ✅
5. Click "Back to Login"

### **Test 5: Persistence (Auto-login)**
1. Log in successfully
2. **Reload/refresh the app**
3. **You remain logged in** ✅ (user data in localStorage)
4. Logout to clear persistence

### **Test 6: Protected Routes**
1. Log out
2. Manually try to navigate to home (index) → **Redirects to login** ✅
3. Log in → Can access all app screens

---

## 📁 File Structure

```
app/
├── _layout.tsx                    # Root layout with auth logic
├── (auth)/
│   ├── _layout.tsx               # Auth group layout
│   ├── login.tsx                 # Login screen
│   ├── signup.tsx                # Signup screen
│   └── forgot-password.tsx       # Password reset screen
├── index.tsx                      # Home screen (protected)
├── results.tsx                    # Results screen
├── bookings.tsx                   # Bookings screen
├── checkout.tsx                   # Checkout screen
├── confirmation.tsx               # Confirmation screen
└── property/
    └── [id].tsx                  # Property detail

src/
└── context/
    └── AuthContext.tsx           # Auth provider & useAuth hook
```

---

## 🔑 Key Auth Methods

Use in any component:
```tsx
import { useAuth } from '../src/context/AuthContext';

export default function MyComponent() {
  const { user, isAuthenticated, isLoading, login, logout } = useAuth();
  
  // user = { id, email, name }
  // isAuthenticated = true/false
  // isLoading = true while auth is being checked
}
```

---

## 🎨 Design Features

✅ Stayfinder branding (#FF385C coral color)  
✅ Clean white background (#FFFFFF)  
✅ Soft rounded corners (12-16px)  
✅ Professional typography  
✅ Focus state colors on inputs  
✅ Password visibility toggle  
✅ Error handling with red borders  
✅ Loading states  
✅ Smooth animations  

---

## ⚙️ Next Steps

### Production Setup
1. **Replace simulated API calls** in `AuthContext.tsx`
   - `login()` method (currently 1.5s timeout)
   - `signup()` method
   - `resetPassword()` method
   - Connect to your backend

2. **Add Google OAuth** (optional)
   - Install: `expo-google-app-auth`
   - Update GoogleAuthButton component

3. **Secure token storage** (recommended)
   - Install: `expo-secure-store`
   - Replace localStorage for sensitive data

---

## ❓ Troubleshooting

**Q: Login page not showing?**  
A: Clear app data/localStorage in browser DevTools or uninstall app on device

**Q: Staying stuck on loading?**  
A: Check if `AuthContext` is properly wrapping the app in `_layout.tsx`

**Q: Import errors for AuthContext?**  
A: Verify path is `../../src/context/AuthContext` from `(auth)` screens

**Q: Navigation not working?**  
A: Ensure `expo-router` is installed: `npm install expo-router`

---

## 📚 Resources

- [Expo Router Docs](https://expo.dev/docs/router)
- [React Native Docs](https://reactnative.dev/)
- [AuthContext Pattern](https://docs.expo.dev/guides/authentication/)

---

**🎉 Your auth system is ready to go!**

