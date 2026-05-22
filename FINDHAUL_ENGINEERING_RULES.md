# FINDHAUL FRONTEND ENGINEERING RULES

You are building FINDHAUL.

FINDHAUL is:
Bolt/Uber style logistics and haulage platform.

NOT:

* fintech app
* banking app
* dark premium dashboard
* glassmorphism UI
* admin template UI

The UI direction is:

* modern Bolt/Uber aesthetics
* white background
* clean spacing
* smooth interactions
* highly polished mobile-first experience
* draggable bottom sheets
* floating overlays
* production-level spacing
* soft shadows
* professional CTA hierarchy

==================================================
IMPORTANT DESIGN RULES
======================

ALWAYS USE:

* white backgrounds
* soft gray borders
* FINDHAUL blue (#002A98)
* subtle shadows
* spacious layouts
* rounded-2xl
* rounded-3xl
* large CTA buttons
* mobile-first spacing
* floating UI
* smooth Framer Motion transitions

NEVER USE:

* dark premium sections
* black backgrounds
* neon
* glassmorphism
* cramped layouts
* tiny centered cards
* dashboard template aesthetics

==================================================
OVERALL APP FEEL
================

The app should feel like:

Bolt + Uber + modern logistics platform.

NOT:
school project UI.

The UI should feel:

* premium
* smooth
* modern
* interactive
* highly polished
* alive
* realistic

==================================================
IMPORTANT ENGINEERING RULE
==========================

DO NOT hallucinate new structures.

Everything USER related MUST stay inside:

src/roles/user/

==================================================
CORRECT STRUCTURE
=================

src/
└── roles/
└── user/
├── pages/
├── components/
├── hooks/
├── utils/
├── services/

DO NOT:

* create random folders
* duplicate pages
* create nested home folders
* create unnecessary wrappers

==================================================
STATE MANAGEMENT RULES
======================

DO NOT USE:

* Redux
* Zustand
* Context API

USE ONLY:

* local state
* props
* localStorage

==================================================
CONSOLE LOGGING RULE
====================

EVERY submit button MUST have console.log().

Examples:

* login submit
* signup submit
* OTP submit
* route confirm
* vehicle confirm
* payment submit
* profile update
* delete account

The frontend should feel:
backend-ready.

==================================================
SPLASH SCREEN RULE
==================

Splash screen MUST:

* be perfectly centered vertically
* logo centered
* animation centered
* not pushed to bottom

Use:
flex
items-center
justify-center
min-h-screen

==================================================
OTP RULE
========

OTP inputs MUST auto-focus.

Behavior:

* typing one digit automatically moves to next input
* backspace moves to previous input
* once complete:
  auto-enable verify button

Use:
6 separate OTP inputs.

==================================================
DASHBOARDHOME RULE
==================

DashboardHome is the REAL HOME.

Google Map MUST:

* fill entire screen
* sit behind all overlays
* remain visible always

Navbar MUST:

* float above map
* stay sticky/fixed
* not scroll away

Navbar contains:

* FINDHAUL circular logo
* notification icon

==================================================
BOTTOM SHEET RULE
=================

WhereTo section is NOT a popup modal.

It is:
a draggable bottom sheet.

Like:
Bolt ride app.

==================================================
BOTTOM SHEET BEHAVIOR
=====================

The user should:

* drag it upward
* drag it downward
* partially collapse it
* expand it fully

When collapsed:
only a top handle line is visible.

Use:
Framer Motion drag constraints.

==================================================
LOCATION ACCESS RULE
====================

ONLY the location permission is a popup modal.

After location is allowed:

* modal closes
* draggable bottom sheet appears immediately

==================================================
PERSISTENT HOME RULE
====================

After location popup is completed:

Dashboard should NEVER feel empty.

The draggable "Where to" sheet becomes:
the permanent interaction layer.

==================================================
SEARCH EXPERIENCE RULE
======================

Typing in:
pickup/dropoff inputs

should:

* show suggestions instantly
* show recent locations
* feel smooth and responsive

Suggestions appear BELOW active input.

==================================================
ROUTE STORAGE RULE
==================

Persist:

* pickup
* dropoff
* recent locations

inside:
localStorage

DO NOT lose values after navigation.

==================================================
VEHICLE SELECTION RULE
======================

Vehicle cards MUST:

* stack vertically
* one card per row
* large touch targets
* rich spacing
* icon + text hierarchy
* polished CTA feel

DO NOT:

* render tiny plain cards
* use 2-column layouts

==================================================
VEHICLE OPTION SHEET
====================

Vehicle details should appear in:
draggable bottom sheet modal.

Must contain:

* close X button
* vehicle icon
* pricing
* fare
* description
* confirm CTA

==================================================
PAYMENT PAGE RULE
=================

Payment page should feel:
clean and professional.

NOT:
banking dashboard.

Use:
radio payment options.

Show ONLY selected payment section.

==================================================
MAP RULE
========

Google Maps integration MUST:

* support geolocation
* support pickup/dropoff logic
* be backend-ready
* support future route drawing

Use:
@react-google-maps/api

==================================================
ANIMATION RULE
==============

Use Framer Motion.

Animations should be:

* smooth
* fast
* modern
* subtle

NOT:
slow
bouncy
dramatic

==================================================
CTA RULE
========

Buttons MUST feel:

* highly clickable
* modern
* polished

Use:

* larger padding
* rounded-xl
* bold typography
* soft hover/tap states

==================================================
IMPORTANT FINAL RULE
====================

Every page must feel:
production-ready.

Every interaction must feel:
intentional.

Every layout must feel:
mobile-native.

Build FINDHAUL like a real logistics startup product.
