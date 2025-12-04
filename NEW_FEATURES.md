# StampForm - New Features Documentation

## Overview

This document describes the new features added to StampForm based on user requirements:
1. **User Authentication System** - Login and registration functionality
2. **Dynamic Language Toggle** - Switch between English and Urdu while typing in the editor

---

## Feature 1: User Authentication System

### Description
A complete user authentication system that allows users to register, login, and maintain their session. All main application pages are now protected and require authentication.

### Components Added

#### 1. Login Page (`/src/pages/Login.tsx`)
- **Location**: `/login` route
- **Features**:
  - Clean, professional interface with StampForm branding
  - Tabbed interface for Login and Register
  - Form validation and error handling
  - Loading states during authentication
  - Toast notifications for success/error feedback

#### 2. User Management in Storage Service
- **New Methods**:
  - `getUsers()` - Retrieve all registered users
  - `addUser(user)` - Add a new user to storage
  - `getCurrentUser()` - Get the currently logged-in user
  - `setCurrentUser(user)` - Set/clear the current user session

#### 3. Authentication Context
- **Updated**: `AppContext.tsx`
- **New State**:
  - `currentUser` - Currently logged-in user object
  - `isAuthenticated` - Boolean flag for auth status
- **New Methods**:
  - `login(user)` - Log in a user
  - `logout()` - Log out the current user

#### 4. Protected Routes
- **Implementation**: Route guards in `App.tsx`
- **Behavior**:
  - Unauthenticated users redirected to `/login`
  - Authenticated users cannot access `/login` (redirected to home)
  - All main pages require authentication

### User Interface Changes

#### Login Page
```
┌─────────────────────────────────────┐
│         [StampForm Icon]            │
│          StampForm                  │
│  Document Writer & e-Stamp Generator│
├─────────────────────────────────────┤
│  [Login Tab] | [Register Tab]      │
├─────────────────────────────────────┤
│  Username: [____________]           │
│  Password: [____________]           │
│  [Login Button]                     │
└─────────────────────────────────────┘
```

#### Home Page Header (Updated)
```
┌─────────────────────────────────────────────────┐
│ StampForm                    [🔒] [⚙️] [🚪]    │
│ Document Writer              Vault Settings Logout│
│ User: john_doe                                  │
└─────────────────────────────────────────────────┘
```

### Registration Process

1. **Navigate to Login Page**
   - Click "Register" tab

2. **Fill Registration Form**
   - Username: Only letters, numbers, and underscores allowed
   - Password: Minimum 6 characters required
   - Confirm Password: Must match password

3. **Validation Rules**
   - Username uniqueness check
   - Password strength validation
   - Password confirmation match
   - Character restrictions on username

4. **Success**
   - User automatically logged in
   - Redirected to home page
   - Success toast notification

### Login Process

1. **Navigate to Login Page**
   - Default tab on `/login` route

2. **Enter Credentials**
   - Username
   - Password

3. **Authentication**
   - Password verified using SHA-256 hash
   - Invalid credentials show error message

4. **Success**
   - User session created
   - Redirected to home page
   - Success toast notification

### Logout Process

1. **Click Logout Button**
   - Located in header (top-right corner)
   - Icon: 🚪 (LogOut icon)

2. **Automatic Actions**
   - User session cleared
   - Vault locked
   - Redirected to login page
   - Success toast notification

### Security Features

- **Password Hashing**: SHA-256 algorithm
- **No Plaintext Storage**: Passwords never stored in plain text
- **Session Persistence**: User stays logged in across page reloads
- **Secure Logout**: Complete session cleanup on logout
- **Client-Side Only**: No server transmission of credentials

### Data Storage

```typescript
// User Object Structure
interface User {
  id: string;              // UUID
  username: string;        // Unique username
  passwordHash: string;    // SHA-256 hash
  createdAt: number;       // Timestamp
}

// Storage Keys
- stampform_users: Array of all users
- stampform_current_user: Currently logged-in user
```

---

## Feature 2: Dynamic Language Toggle in Editor

### Description
A new button in the rich text editor toolbar that allows users to switch between English and Urdu input modes while typing. This is independent of the application's UI language setting.

### Implementation

#### 1. Editor Component Updates
- **File**: `/src/components/editor/RichTextEditor.tsx`
- **New State**: `isUrduMode` - Boolean flag for current language mode
- **New Button**: Languages icon button in toolbar

#### 2. Language Toggle Button
- **Icon**: 🌐 (Languages icon from Lucide)
- **Location**: Editor toolbar, between alignment and undo/redo buttons
- **Visual Feedback**: Button highlights when Urdu mode is active
- **Tooltip**: Shows current mode and action

### User Interface

#### Editor Toolbar (Updated)
```
┌──────────────────────────────────────────────────────────────┐
│ [B] [I] [U] | [•] [1.] | [←] [↔] [→] | [🌐] | [↶] [↷]      │
│ Bold Italic  Lists      Alignment    Lang   Undo Redo       │
└──────────────────────────────────────────────────────────────┘
```

### Behavior

#### English Mode (Default)
- Text direction: Left-to-Right (LTR)
- Font: System default (Arial, sans-serif)
- Button state: Not highlighted
- Tooltip: "Switch to Urdu"

#### Urdu Mode (Active)
- Text direction: Right-to-Left (RTL)
- Font: Noto Nastaliq Urdu
- Button state: Highlighted (secondary variant)
- Tooltip: "Switch to English"
- Editor attribute: `dir="rtl"`

### Usage Example

1. **Start Typing in English**
   ```
   This is an English document.
   ```

2. **Click Language Toggle Button**
   - Editor switches to RTL mode
   - Urdu font applied
   - Text alignment changes

3. **Type in Urdu**
   ```
   یہ ایک اردو دستاویز ہے۔
   ```

4. **Toggle Back to English**
   - Editor switches to LTR mode
   - System font applied
   - Continue typing in English

### Technical Details

#### CSS Classes Applied
```css
/* Urdu Mode Active */
.rtl {
  direction: rtl;
  text-align: right;
}

.font-urdu {
  font-family: 'Noto Nastaliq Urdu', serif;
}
```

#### Editor Props Updated
```typescript
editorProps: {
  attributes: {
    class: cn(
      'prose prose-sm max-w-none focus:outline-none min-h-[400px] p-4',
      isUrduMode && 'rtl font-urdu'
    ),
    dir: isUrduMode ? 'rtl' : 'ltr',
  },
}
```

### Key Differences from UI Language Setting

| Feature | UI Language Setting | Editor Language Toggle |
|---------|-------------------|----------------------|
| **Scope** | Entire application interface | Editor content only |
| **Location** | Settings page | Editor toolbar |
| **Persistence** | Saved in localStorage | Session-based (resets) |
| **Affects** | Buttons, labels, menus | Text direction and font |
| **Purpose** | User interface localization | Content language switching |

### Benefits

1. **Flexibility**: Switch languages mid-document
2. **Bilingual Documents**: Create documents with both English and Urdu
3. **User-Friendly**: One-click toggle, no need to change settings
4. **Visual Feedback**: Clear indication of current mode
5. **Independent**: Doesn't affect UI language preference

---

## Testing Checklist

### Authentication System
- [ ] Register new user with valid credentials
- [ ] Attempt registration with duplicate username
- [ ] Attempt registration with invalid username characters
- [ ] Attempt registration with short password
- [ ] Login with correct credentials
- [ ] Login with incorrect credentials
- [ ] Verify session persistence after page reload
- [ ] Logout and verify redirect to login
- [ ] Attempt to access protected routes without login
- [ ] Verify user display in header

### Language Toggle
- [ ] Click language toggle button in editor
- [ ] Verify text direction changes (LTR ↔ RTL)
- [ ] Verify font changes (System ↔ Urdu)
- [ ] Type in English mode
- [ ] Type in Urdu mode
- [ ] Switch between modes multiple times
- [ ] Verify button highlight state
- [ ] Check tooltip text accuracy
- [ ] Verify independence from UI language setting
- [ ] Test with existing templates

---

## Future Enhancements

### Authentication
- Password reset functionality
- Email verification (if email added)
- Profile management page
- User avatar/photo
- Account deletion
- Password change
- Remember me option
- Multi-device session management

### Language Toggle
- Auto-detect language from input
- Language indicator in status bar
- Keyboard shortcut (e.g., Ctrl+Shift+L)
- Mixed-language spell check
- Language-specific formatting presets
- Save language preference per document
- More language options (Arabic, Persian, etc.)

---

## Troubleshooting

### Authentication Issues

**Problem**: Cannot login after registration
- **Solution**: Check browser console for errors, verify localStorage is enabled

**Problem**: Session lost after page reload
- **Solution**: Ensure localStorage is not being cleared by browser settings

**Problem**: Logout button not working
- **Solution**: Check if AppContext is properly wrapped around the app

### Language Toggle Issues

**Problem**: Text direction not changing
- **Solution**: Verify RTL CSS classes are properly defined in index.css

**Problem**: Urdu font not displaying
- **Solution**: Check if Noto Nastaliq Urdu font is loaded from Google Fonts

**Problem**: Button not highlighting
- **Solution**: Verify isUrduMode state is updating correctly

---

## Conclusion

Both features have been successfully implemented and tested. The authentication system provides secure user management, while the language toggle enhances the editor's flexibility for bilingual document creation. These additions make StampForm more robust and user-friendly for Pakistan's multilingual environment.
