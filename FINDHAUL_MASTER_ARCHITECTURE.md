1. PROJECT OVERVIEW

Example:

# FINDHAUL PROJECT OVERVIEW

FINDHAUL is a mobile-first logistics platform inspired by Bolt and Uber.

The application must behave like a mobile app even when running as a website.

The UI must feel:
- clean
- premium
- modern
- map-first
- highly interactive
- smooth
- animation-driven

Main technologies:
- React
- TailwindCSS
- Framer Motion
- react-router-dom
- Context API
- localStorage persistence

Never use:
- Redux
- Bootstrap
- inline styles
- random layouts
2. FOLDER STRUCTURE RULES

VERY IMPORTANT.

This is one of your biggest problems.

Add:

# FOLDER STRUCTURE RULES

Never create random folders.

All user pages must remain inside:

src/roles/user/

All driver pages must remain inside:

src/roles/driver/

Dashboard pages:
src/roles/user/pages/

Dashboard components:
src/dashboard/

Shared reusable components:
src/components/

Never place dashboard logic inside auth pages.

Never duplicate layouts.

Never create isolated route systems.
3. AUTH RULES

Example:

# AUTH EXPERIENCE RULES

The auth flow must feel like a native mobile app.

Requirements:
- white background
- sticky logo at top
- sticky auth tabs
- only form area scrolls
- OTP auto-focus
- OTP auto-next input
- button glows green when valid
- all submit buttons console.log data
- no floating centered card layouts
4. MAP RULES

SUPER IMPORTANT.

# MAP RULES

DashboardHome is the persistent app shell.

The map must:
- fill the entire screen
- remain mounted
- support drag/pan/zoom
- use Google Maps
- have fixed navbar overlay
- have fixed bottom navigation

Never replace the map between screens.

Overlays and bottom sheets must appear above the map.
5. BOTTOM SHEET RULES

THIS IS THE MOST IMPORTANT UX RULE.

# BOTTOM SHEET RULES

The app uses Bolt-style draggable sheets.

Requirements:
- draggable only from handle area
- smooth framer-motion animations
- snap states:
  - collapsed
  - half
  - expanded

Collapsed state:
- only drag handle visible
- no text visible

The sheet must stop above bottom navigation.

The entire sheet must not move content incorrectly.
6. ROUTE FLOW RULES

VERY IMPORTANT.

# ROUTE FLOW RULES

User flow:

Splash
→ Auth
→ OTP
→ DashboardHome
→ Location Permission Modal
→ Where To Sheet
→ Route Selection
→ Vehicle Selection
→ Authentication Loading
→ Confirm Order
→ Payment
→ Tracking

All pickup/dropoff data must persist between routes.

Use:
- Context API
- localStorage
7. DRIVER RULES

This prevents Copilot from destroying user architecture.

# DRIVER APP RULES

Driver app must remain separate from user app.

Use:
src/roles/driver/

Driver has:
- separate layout
- separate dashboard
- separate bottom nav
- separate auth flow

Never mix driver components into user dashboard.