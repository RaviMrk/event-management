# EventManager

A React Native (Expo) event management mobile app built with TypeScript.

Users can register, log in, browse events, register for events, and view their registrations. All backend services are mocked in-memory, designed for easy replacement with real APIs later.

---

## Quick Start (Step by Step)

### Step 1: Install Node.js

Make sure you have Node.js version 18 or higher installed:

```bash
node -v
# Should print v18.x.x or higher
```

If not installed, download from https://nodejs.org/

### Step 2: Install Expo Go on your phone

- **Android**: Open Play Store, search "Expo Go", install it
- **iOS**: Open App Store, search "Expo Go", install it
- Make sure the app version is **54** (matches our SDK)

### Step 3: Clone / navigate to the project

```bash
cd /Users/raviparmar/project/event/EventManager
```

### Step 4: Install dependencies

```bash
npm install --legacy-peer-deps
```

Wait for it to finish (may take 1-2 minutes).

### Step 5: Start the app

**Option A — Run on physical device (recommended):**

Use tunnel mode. This works even if your phone and computer are on different networks:

```bash
npx expo start --tunnel
```

Wait until you see "Tunnel ready" and a QR code appears in the terminal.

- **Android**: Open Expo Go app and scan the QR code
- **iOS**: Open the Camera app, point at the QR code, tap the notification

**Option B — Run on physical device (same Wi-Fi):**

```bash
npx expo start --lan
```

Your phone and computer must be on the same Wi-Fi network.

- **Android**: Open Expo Go app and scan the QR code
- **iOS**: Open the Camera app, point at the QR code, tap the notification

**Option C — Run on iOS Simulator (macOS only):**

Requires Xcode to be installed.

```bash
npx expo start --ios
```

**Option D — Run on Android Emulator:**

Requires Android Studio with an AVD (virtual device) configured and running.

```bash
npx expo start --android
```

### Step 6: Use the app

1. You will see the **Sign In** screen
2. Tap **"Sign Up"** to create a new account (enter name, email, password)
3. After registering, you are logged in automatically
4. Browse the **Events** tab to see available events
5. Tap an event to see details, then tap **"Register for this Event"**
6. Switch to **My Events** tab to see your registered events
7. Tap **Logout** (top right on My Events) to sign out

---

## Run Tests

```bash
npm test
```

All 23 tests across 4 test suites should pass:

| Test File | Tests | What it covers |
|-----------|-------|----------------|
| `authService.test.ts` | 8 | Register, login, duplicate rejection, email normalization |
| `LoginScreen.test.tsx` | 7 | Rendering, validation errors, submission, error handling, navigation |
| `EventsListScreen.test.tsx` | 4 | Renders events, categories, venue/date details |
| `EventDetailsScreen.test.tsx` | 4 | Event details, register button, registered state |

---

## Troubleshooting

### "Something went wrong" on Expo Go

1. Make sure Expo Go app version is **54** (check in app settings)
2. Shake your phone to open the Expo developer menu, tap "Reload"
3. Try tunnel mode: `npx expo start --tunnel`
4. Clear Metro cache: `npx expo start --clear`

### Port already in use

If you see "Port 8081 is running this app in another window":

```bash
# Kill the process using port 8081
lsof -ti :8081 | xargs kill -9

# Then start again
npx expo start --tunnel
```

### Dependency install errors

If `npm install` fails, use the legacy peer deps flag:

```bash
npm install --legacy-peer-deps
```

### QR code not showing in Cursor terminal

Cursor's integrated terminal does not render QR codes properly. Open your Mac's **Terminal** app instead:

```bash
cd /Users/raviparmar/project/event/EventManager
npx expo start --tunnel
```

The QR code will display correctly in a regular terminal.

---

## Project Structure

```
EventManager/
├── App.tsx                        # Root component with providers
├── src/
│   ├── navigation/
│   │   ├── AppNavigator.tsx       # Auth guard: auth stack or main tabs
│   │   ├── AuthStack.tsx          # Login + Register screens
│   │   ├── EventsStack.tsx        # Events list → Event details
│   │   ├── MainTabs.tsx           # Bottom tabs: Events, My Events
│   │   └── types.ts               # Navigation param types
│   ├── screens/
│   │   ├── LoginScreen.tsx        # Email/password login with validation
│   │   ├── RegisterScreen.tsx     # Name/email/password registration
│   │   ├── EventsListScreen.tsx   # FlatList of events, pull-to-refresh
│   │   ├── EventDetailsScreen.tsx # Full details + register button
│   │   └── MyRegistrationsScreen.tsx # User's registered events
│   ├── components/
│   │   ├── EventCard.tsx          # Reusable event list card
│   │   ├── LoadingOverlay.tsx     # Full-screen loading spinner
│   │   └── ErrorMessage.tsx       # Inline error display
│   ├── services/
│   │   ├── authService.ts         # Mock auth (in-memory users)
│   │   ├── eventService.ts        # Mock events (seeded data)
│   │   └── storageService.ts      # AsyncStorage wrapper
│   ├── store/
│   │   ├── AuthContext.tsx         # Auth state + login/register/logout
│   │   └── EventContext.tsx        # Event state + fetch/register
│   ├── models/
│   │   ├── User.ts                # User types + zod form schemas
│   │   ├── Event.ts               # EventItem interface
│   │   └── Registration.ts        # Registration interface
│   ├── utils/
│   │   ├── delay.ts               # Simulated network latency
│   │   ├── mockData.ts            # 8 seed events
│   │   └── test-utils.tsx         # Test helpers
│   └── __tests__/
│       ├── authService.test.ts
│       ├── LoginScreen.test.tsx
│       ├── EventsListScreen.test.tsx
│       └── EventDetailsScreen.test.tsx
├── jest.config.js
├── babel.config.js
├── tsconfig.json
├── .eslintrc.js
└── .prettierrc
```

---

## Architecture

### State Management

- **AuthContext** — user session (login/register/logout). Restores session from AsyncStorage on app launch.
- **EventContext** — event list and registrations. Persists registrations to AsyncStorage.

### Mock Services

All services simulate 300-400ms network latency. They use clean interfaces so you can swap in real API calls later by only changing the service files:

- `authService.login(email, password)` returns `Promise<AuthResponse>`
- `authService.register(name, email, password)` returns `Promise<AuthResponse>`
- `eventService.getEvents()` returns `Promise<EventItem[]>`
- `eventService.registerForEvent(userId, eventId)` returns `Promise<Registration>`

### Navigation Flow

- **Not logged in** → Auth stack (Login screen, Register screen)
- **Logged in** → Bottom tabs:
  - Events tab → Events list → Event details (stack navigator)
  - My Events tab → Registered events list
  - Logout button in header

### Form Validation

Uses `react-hook-form` + `zod` for type-safe validation:

- **Login**: email (valid format) + password (min 6 characters)
- **Register**: name (min 2 chars) + email + password + confirm password (must match)

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React Native (Expo SDK 54) |
| Language | TypeScript |
| Navigation | React Navigation 7 (native stack + bottom tabs) |
| State | React Context + hooks |
| Forms | react-hook-form + zod |
| Storage | @react-native-async-storage/async-storage |
| Testing | Jest 29 + @testing-library/react-native |
| Lint/Format | ESLint 9 + Prettier |

## Environment Notes

- Built and tested with Node.js v24.5.0, npm 11.5.1
- Uses `--legacy-peer-deps` flag for npm install due to peer dependency conflicts between testing libraries and React 19
- Jest 29 is required (not v30) for compatibility with jest-expo
- Expo SDK 54 requires Expo Go app version 54
