# Invex Authentication System

## Overview

The Invex platform includes a complete authentication system with modal-based Sign Up and Log In flows. The system uses Better Auth for production backend authentication and localStorage for demo/development purposes.

## Authentication Features

### 1. **Sign Up Modal**
- Accessible via the "Sign Up" button in the top-right navbar
- Fields:
  - Full Name (required)
  - Business Name (required)
  - Email (required)
  - Password (required)
  - Confirm Password (required)
- Role Selection:
  - "I'm an SME" (default, for invoice sellers)
  - "I'm an Investor" (for investors buying invoice tokens)
- Form validation (HTML5)
- Success handling: User is logged in and redirected to dashboard

### 2. **Login Modal**
- Accessible via the "Log In" button in the top-right navbar
- Fields:
  - Email (required)
  - Password (required)
- Additional options:
  - "Forgot password?" link (placeholder for future implementation)
- Success handling: User is logged in and redirected to dashboard

### 3. **Mode Switching**
- Users can easily switch between Sign Up and Log In modals
- Links at the bottom of each modal allow switching without closing

### 4. **Toast Notifications**
- Success toast appears after successful authentication
- Format: "Welcome to Invex, [User Name]!"
- Duration: 3 seconds (auto-dismisses)
- User can close manually with × button

### 5. **User State Management**
- NavBar displays different content based on authentication state:
  - **Logged Out**: Shows "Log In" and "Sign Up" buttons
  - **Logged In**: Shows user avatar (with initials), name, role, notification bell, and logout button
- Avatar background color: Gradient emerald (based on initials)

### 6. **Logout**
- "Log Out" button appears in navbar for authenticated users
- Clicking logout clears user data and returns to landing page
- Toast confirmation: "Logged out successfully"

## Technical Implementation

### Components

#### `components/auth-modals.tsx`
- Core modal component for Sign Up and Login
- Manages form state, validation, and submission
- Handles mode switching (signup ↔ login)

#### `components/toast.tsx`
- Toast notification display
- Auto-dismiss with manual close option
- Success and error variants

#### `components/nav-bar.tsx` (Updated)
- Integrates auth modals
- Displays appropriate UI based on auth state
- Responsive for mobile and desktop

### State Management

#### `app/page.tsx`
- Manages global authentication state:
  - `isLoggedIn`: Boolean flag
  - `user`: Object with name, email, role
  - `currentTab`: Currently selected dashboard tab
  - `isLoading`: Loading state on app mount

#### Storage
- **Demo Mode (Development)**: Uses `localStorage` with key `invex_user`
- **Production**: Uses Better Auth sessions (built-in)

### Authentication Flow

#### Sign Up Flow
```
User clicks "Sign Up" 
  → Modal opens (signup mode)
  → User fills form (name, business, email, password, role)
  → User clicks "Create Account"
  → Form validation runs
  → On success:
    - User data saved to localStorage
    - Toast shows welcome message
    - Modal closes
    - NavBar updates to show logged-in state
    - Dashboard loads
```

#### Login Flow
```
User clicks "Log In"
  → Modal opens (login mode)
  → User enters email and password
  → User clicks "Log In"
  → On success:
    - User data saved to localStorage
    - Toast shows welcome message
    - Modal closes
    - NavBar updates
    - Dashboard loads
```

#### Logout Flow
```
Logged-in user clicks logout icon in NavBar
  → localStorage cleared
  → isLoggedIn set to false
  → Returns to landing page
  → NavBar shows "Log In" and "Sign Up" buttons
```

## User Experience

### Navbar States

**Unauthenticated (Desktop)**
```
[Logo] Invex        [Log In] [Sign Up]
```

**Authenticated (Desktop)**
```
[Logo] Invex        [Dashboard] [My Invoices] [Marketplace] [Wallet] [Settings]        [🔔] [Avatar + Name + Role] [Logout]
```

### Modal Design
- Dark theme matching Invex brand (#111827 surface)
- Centered on screen with semi-transparent backdrop
- Teal (#00c896) accent for buttons and focus states
- Smooth animations
- Close button (×) in top-right
- Role toggle with pill buttons (SME / Investor)

### Toast Notifications
- Top-right corner positioning
- Emerald green for success messages
- Red for error messages
- Icon + message + close button
- Auto-dismisses after 3 seconds

## Production Setup

### For Real Authentication with Better Auth

1. Environment variables already configured:
   - `DATABASE_URL` (Neon PostgreSQL)
   - `BETTER_AUTH_SECRET` (session signing)

2. API Route mounted:
   - `/api/auth/[...all]` handles all auth endpoints

3. Replace mock auth handlers in `nav-bar.tsx`:
   ```typescript
   // Instead of localStorage mock, use:
   const { signUp } = authClient
   await signUp.email({ email, password, name })
   ```

4. Use Better Auth's `useSession` hook for real session data:
   ```typescript
   const { data: session } = useSession()
   ```

## Testing the Auth System

### Quick Test Steps

1. **Landing Page**
   - Visit http://localhost:3000
   - Verify "Log In" and "Sign Up" buttons in navbar

2. **Sign Up Modal**
   - Click "Sign Up"
   - Verify all fields render
   - Verify role toggle works (click "I'm an Investor")
   - Try form validation (submit without filling fields)

3. **Switch to Login**
   - In Sign Up modal, click "Log in" link
   - Verify modal switches to login mode
   - Verify different fields (no name/business/role)

4. **Close Modal**
   - Click × button or backdrop
   - Verify modal closes and landing page is visible

## Future Enhancements

- [ ] "Forgot Password" implementation
- [ ] Email verification flow
- [ ] OAuth provider support (Google, GitHub)
- [ ] Multi-factor authentication
- [ ] Session management and timeout
- [ ] User profile editing
- [ ] Role-based access control (RBAC) for restricted features
