# FINDHAUL DRIVER APP — ENGINEERING & PRODUCT RULES

IMPORTANT:
This is NOT a food delivery app.
This is NOT Uber clone UI.
This is a logistics + hauling platform inspired by Bolt ride flow.

The driver experience must feel:
- modern
- premium
- clean
- fast
- trustworthy
- logistics focused

STYLE SYSTEM:
- White primary background
- Primary Blue: #002A98
- Soft grays
- Minimal shadows
- Rounded cards
- Professional spacing
- Mobile-first
- Sticky top navbar
- Sticky bottom navigation
- Framer Motion transitions
- NO dark theme
- NO gradient overload
- NO glassmorphism abuse
- NO cluttered dashboard

TECH STACK:
- React
- Tailwind CSS
- React Router
- Framer Motion
- Google Maps
- Local state only
- NO Redux

==================================================
DRIVER APP STRUCTURE
==================================================

src/
└── roles/
    └── driver/
        ├── auth/
        ├── dashboard/
        ├── delivery/
        ├── earnings/
        ├── profile/
        ├── vehicle/
        ├── tracking/
        ├── components/
        ├── hooks/
        ├── services/
        └── pages/

DO NOT mix driver files into user folders.

==================================================
DRIVER AUTH FLOW
==================================================

FLOW:

Splash
↓
Role Selection
↓
Driver Login / Signup
↓
OTP Verification
↓
Driver Registration Step 1
↓
Driver Registration Step 2
↓
Driver Registration Step 3
↓
Authentication Processing
↓
Driver Dashboard

==================================================
DRIVER SIGNUP PAGE
==================================================

This MUST be completely separate from user auth.

Page Title:
Welcome to Findhaul

Inputs:
- Full Name
- Email Address
- Phone Number
- Emergency Number
- Date of Birth
- Gender Selector
  - Male
  - Female

QUESTION SECTION:
Do you Own a Car?
- Yes
- No

Primary CTA:
Create account

Secondary:
or continue with Google

UI RULES:
- Large clean spacing
- Single-column layout
- Professional inputs
- Sticky bottom CTA on mobile
- Console.log all submits
- Validation ready for backend
- Auto scroll on keyboard open

==================================================
STEP 2 — VEHICLE INFORMATION
==================================================

Page Title:
Select Vehicle

Sections:

1. Select Categories
Dropdown selector.

Categories:
- Vans
- Pickup Trucks
- Box Trucks
- Dyna Trucks
- Flatbed Trucks
- Safe-loader Trucks

WHEN category selected:
show dynamic vehicle types.

==================================================
VEHICLE TYPES
==================================================

VANS
- Mini Van
- Standard Van
- Cargo Van
- Long Cargo Van

PICKUP
- Small Pickup
- Medium Pickup
- Large Pickup

BOX TRUCK
- Box Small
- Box Medium
- Box Large

DYNA
- Dyna Mini
- Dyna Standard
- Dyna Heavy

FLATBED
- Flatbed Short
- Flatbed Standard
- Flatbed Long

SAFE-LOADER
- Safe-loader Standard
- Safe-loader Medium
- Safe-loader Large

==================================================
STEP 2 CONTINUED
==================================================

Additional Inputs:
- Upload Driving License
- Vehicle Color
- Plate Number

Vehicle Color:
dropdown

Options:
- Black
- White
- Silver
- Gray
- Blue
- Red

Upload:
- Drag and drop area
- Preview image after upload
- File validation
- console.log uploaded file

Primary CTA:
Next

==================================================
STEP 3 — VERIFICATION
==================================================

Page Title:
License and Registration

SECTIONS:

1. Driver Image Upload

Rules:
- Minimum 300x300
- Prefer square image
- Drag & Drop upload
- Preview before submit

2. NIN INPUT

Format:
000-000-000-0

3. Vehicle Registration Upload

Required.

4. Insurance Upload

Optional but recommended.

==================================================
OTP FLOW
==================================================

OTP RULES:
- 6 digits
- Auto focus next input
- Backspace returns previous input
- Numeric only
- Verify button activates only when complete
- Smooth banking-app experience

NO OTP libraries.

==================================================
AUTH PROCESSING SCREEN
==================================================

Page:
Authenticating

UI:
- centered spinner
- white background
- clean animation

Texts:
Authenticating
Please wait while we verify your account.

Validating driver credentials...

After success:
navigate to driver dashboard.

==================================================
DRIVER DASHBOARD
==================================================

DESIGN GOAL:
Feels like Bolt Driver + Uber Driver.

==================================================
TOP NAVBAR
==================================================

Sticky fixed top navbar.

Contains:
- Driver avatar
- Greeting
- Notification icon

Must NEVER scroll away.

==================================================
MAP
==================================================

Google Maps fullscreen.

Driver can:
- move map
- zoom map
- see live location

Top navbar overlays map.

Bottom sheet overlays map.

==================================================
ONLINE / OFFLINE TOGGLE
==================================================

Main dashboard CTA.

Large pill toggle:
- ONLINE
- OFFLINE

When OFFLINE:
- no incoming orders

When ONLINE:
- show request cards

==================================================
INCOMING ORDER CARD
==================================================

Bottom sheet card.

Contains:
- Pickup location
- Dropoff location
- Vehicle type requested
- Distance
- Estimated earning
- Timer countdown

Buttons:
- Accept
- Decline

==================================================
AFTER ACCEPTING ORDER
==================================================

FLOW:
Accepted
↓
Navigate to pickup
↓
Arrived at pickup
↓
Start trip
↓
Parcel in transit
↓
Parcel delivered
↓
Complete delivery

==================================================
DRIVER TRACKING SCREEN
==================================================

Must contain:
- Fullscreen map
- Route path
- Pickup pin
- Dropoff pin

Bottom card:
- Customer info
- Vehicle info
- Call customer
- Chat
- Report issue

==================================================
EARNINGS PAGE
==================================================

Sections:
- Today
- This Week
- This Month

Cards:
- Total earnings
- Trips completed
- Online hours

Transaction history:
- Delivery payout
- Bonuses
- Incentives

==================================================
DRIVER PROFILE PAGE
==================================================

Contains:
- Driver image
- Driver name
- Vehicle info
- Rating
- Total deliveries

Links:
- Personal info
- Vehicle documents
- Login & security
- Earnings account
- Logout

==================================================
IMPORTANT UX RULES
==================================================

- Use bottom sheets heavily.
- Use draggable panels.
- Preserve map visibility.
- Keep animations subtle.
- Never clutter screen.
- Maintain Bolt-like simplicity.
- Everything should feel touch-friendly.
- Large CTAs.
- No tiny buttons.
- Inputs should feel premium.

==================================================
IMPORTANT ENGINEERING RULES
==================================================

DO NOT:
- use Redux
- use giant context providers
- use random folder structures
- use inline styles
- recreate existing layouts
- redesign user app styling

ALWAYS:
- reuse shared components
- use Tailwind only
- use Framer Motion
- console.log actions for backend prep
- create reusable cards/components
- separate pages properly

==================================================
EXPECTED EXPERIENCE
==================================================

The driver should feel:
- professional
- trusted
- fast
- efficient
- logistics-focused

This is NOT a casual app.
This is a real logistics hauling platform.

The entire driver flow must feel connected to:
- user flow
- payment flow
- delivery flow
- tracking flow
- vehicle selection flow

Everything must stay visually synchronized with the user app.