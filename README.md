# RideNXT – Local Mobility Platform (Nanded, Maharashtra)

> **Your City. Your Ride.**  
> A modern, responsive ride-booking prototype tailored for Nanded, Maharashtra, inspired by the convenience of Rapido with original branding, high-contrast dark aesthetic, electric lime highlights, and trilingual support (English, मराठी, हिंदी).

---

## 🚨 Safety & Prototype Restrictions Notice
**DEMO ONLY – NOT FOR REAL BOOKINGS**
- This project is a software prototype for conceptual product evaluation.
- No actual rides will arrive; no real drivers are dispatched.
- All fares, wallets, distances, driver ratings, and earnings are strictly illustrative.
- No real payment gateways or identity documents are collected.
- Do not submit sensitive personal or payment credentials.

---

## 🎨 Brand Identity & Design System
- **Brand Name**: RideNXT
- **Tagline**: *Your City. Your Ride.*
- **Geographic Focus**: Nanded, Maharashtra, India (Landmarks: Hazur Sahib Sachkhand Gurudwara, Nanded Railway Station, SRTM University, Dr. SC Govt Medical College, Workshop Corner, Taroda Naka, CIDCO, etc.)
- **Color Palette**:
  - `Midnight Black`: `#0B0F19` & `#111827`
  - `Electric Lime`: `#B9F36B` (Accent glow & active states)
  - `White`: `#FFFFFF`
  - `Slate Grey`: `#64748B` / `#334155`
- **Typography**: Manrope, Inter & Noto Sans Devanagari (optimized for Marathi & Hindi scripts)
- **Currency**: Indian Rupee (₹)
- **Sound Feedback**: Integrated Web Audio API haptic synthesizers (Ride alerts, OTP verify, and trip complete fanfare) with sound mute toggle.

---

## 📱 Platform Structure (4 Seamless Interfaces)

The platform provides an intuitive top navigation bar allowing instant switching between all four core views:

### 1. Passenger Application
- **Splash Screen**: Animated neon logo, tagline, and Nanded location badge.
- **Login & OTP Verification**: Phone login with one-click autofill for demo OTP (`8421`).
- **Interactive Map Visual**: High-fidelity vector map of Nanded with Godavari river curve, major road arteries, and live radar pins.
- **Pickup & Destination Input**: Autocomplete and dropdown selection of landmark hubs.
- **Vehicle Selection & Fares**:
  - **RideNXT Bike**: Starting at ₹25 base + ₹9/km (~₹45-₹85). Free sanitized helmet included.
  - **RideNXT Auto**: Starting at ₹38 base + ₹14.5/km (~₹70-₹150). Up to 3 passengers, zero bargaining.
  - Promotional discount coupon `NANDEDNXT` (-₹15).
  - Payment mode selector (RideNXT Digital Wallet, Cash, UPI).
- **Simulated Booking Lifecycle**:
  - 3-second radar matching with nearby Captains.
  - Captain confirmation with photo, vehicle number (e.g. `MH 26 BD 4521`), and star rating.
  - Secure **4-Digit Start OTP** (`5920`) instruction.
  - Simulated live GPS tracking animation showing vehicle moving along the route to destination.
  - In-app demo Phone call & Chat modal.
  - **24/7 Emergency SOS**: Live GPS coordinates display, simulated 112 police and emergency contact alert.
  - **Trip Completion & Receipt**: Confetti celebration, itemized fare breakdown, driver tip buttons (+₹10, +₹20, +₹30), and 5-star rating with compliment badges.
- **Ride History**: Past trips list with mock PDF invoice download and instant Re-Book action.
- **Passenger Profile**: Wallet balance with "+ Add Demo ₹100" funds button, saved places (Home, College, Gym), emergency contacts.
- **Help & Support**: 24/7 toll-free demo hotline, ticket submission form, and expandable FAQs.

### 2. Driver Application (RideNXT Captain Partner)
- **Captain Onboarding & Login**: Choose between Bike Captain (*Sachin Shinde*) or Auto Partner (*Amol Gaikwad*).
- **Online / Offline Toggle**: Fullscreen availability switch with pulsing radar animation.
- **Incoming Ride Request Modal**: 15-second countdown timer, audio ring chime, pickup/destination, and net earnings display (₹58 or ₹110) with Accept / Decline controls.
- **Active Trip Console**:
  - Phase 1: Navigating to pickup with passenger call button.
  - Phase 2: Passenger OTP verification (`5920`).
  - Phase 3: Live in-transit speedometer and route trajectory.
  - Phase 4: Fare collection screen (Cash / QR code confirmation).
- **Earnings Dashboard**: Today's earnings (₹1,240), weekly earnings bar chart, and instant bank payout demo.
- **Trip Logs**: Historical logs of completed trips with net earnings.
- **Driver Profile**: Vehicle registration details (MH-26 Nanded RTO) and verified badge checklist (Commercial DL, RC, Police clearance).

### 3. Admin Command Dashboard
- **City Operations Telemetry**: Nanded Urban Cluster monitoring.
- **Core KPIs**: 1,842 Bookings Today, 86 Active Captains online, 314 Live passengers, ₹1,48,650 GMV, ₹22,297 Platform Revenue (15% take rate).
- **Hourly Booking Curve**: Morning peak (8-11 AM) and evening peak (5-9 PM) distribution.
- **Fleet Share**: Bike Taxi (63%) vs Auto Rickshaw (37%).
- **Top Demand Hotspots**: Nanded Railway Station (32%), SRTMU & Medical College (26%), Hazur Sahib Gurudwara (24%), Workshop Corner (18%).
- **Live Trips Feed**: Real-time table of ongoing and completed trips.
- **Captain Verification Desk**: Onboarding application review with Approve / Reject actions.
- **Support Inbox**: Escalated customer dispute resolution workflow.
- **Feedback & Sentiment**: Commuter ratings and reviews.

### 4. Responsive Public Website
- **Hero with Live Fare Estimator**: Commuters can select any two Nanded landmarks and see instant estimated Bike & Auto prices.
- **About RideNXT**: The story of homegrown Tier-2/Tier-3 city mobility.
- **Services Showcase**: Detailed breakdown of Bike Taxi, Auto Rickshaw, and upcoming Express Parcel.
- **4-Step How It Works**: Step-by-step visual guide.
- **Safety & Trust**: Police verification, mandatory sanitized helmets, 24/7 SOS.
- **Captain Recruitment ("Drive with RideNXT")**: Earnings potential (up to ₹25,000/month), zero joining fees, daily payouts.
- **Nanded City Coverage Grid**: Dedicated section on Nanded's primary hubs.
- **Contact & Feedback**: Functional form with confirmation states.

---

## 🌐 Languages Supported
- **English (EN)**
- **मराठी (MR)** – Authentic local phrasing (भाडे अंदाज, चालक शोधत आहे, बुकिंग निश्चित, इ.)
- **हिंदी (HI)** – Hindi interface options (किराया अनुमान, चालक की खोज, बुकिंग कन्फर्म, आदि)

---

## 🛠️ Tech Stack & Architecture
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom Midnight & Electric Lime theme extensions
- **Icons**: Lucide React
- **Animations & FX**: Canvas Confetti & custom SVG CSS glow effects
- **Audio**: Web Audio API Sound Synthesizer (Zero asset dependencies, instant response)
- **Map Engine**: Custom Vector GIS Canvas with Nanded landmark coordinates and GPS interpolation

---

## 🚀 Running the Project Locally

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Or build for production
npm run build
npm run preview
```
Visit `http://localhost:5173` in your browser.
