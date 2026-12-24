# ☕ TeaPass – Smart Tea Subscription Platform

> **"Your Daily Tea. One Monthly Pass."**

TeaPass is a modern, production-oriented digital tea subscription platform connecting local tea stall owners (*chaiwalas*) with daily commuters and tea lovers. Customers subscribe to monthly passes, saving money and eliminating micro-UPI hassles, while tea stall owners secure predictable, upfront working capital.

---

## 📱 TeaPass Customer Mobile App

TeaPass now features a dedicated, high-fidelity **Customer Mobile Application** accessible via:
1. **Interactive Smartphone Simulator**: Click **"📱 Mobile App"** in the top navigation bar or the floating mobile action button on desktop to launch the full titanium iPhone/Android device simulator.
2. **Dedicated Mobile Route / PWA**: Navigate to [`http://localhost:5173/mobile`](http://localhost:5173/mobile) or on physical mobile devices via local Wi-Fi (e.g. `http://192.168.0.100:5173/mobile`). Installable directly as a native-feel PWA (*Add to Home Screen*).
3. **Native Android Project**: Pre-configured with Capacitor in [`frontend/android/`](file:///d:/tea/frontend/android) with full `AndroidManifest.xml` and Gradle files, ready to open in Android Studio.

### Mobile App Navigation & Capabilities
- ☕ **My Pass**:
  - Hero metallic TeaPass card with live cryptographic QR code.
  - One-touch **"Flash QR at Stall"** full-brightness scanning view.
  - Real-time remaining credits progress bar, daily quota tracker, and pass code copy action.
- 🔍 **Discover**:
  - Search nearby tea stalls by name or street.
  - Filter by city pills (*Mumbai, Bangalore, New Delhi, Hyderabad*).
  - Simulated live distance badges (e.g. *250m away*), cup prices (₹15/cup), operating hours, and rating.
  - Bottom sheet drawer to view stall details and select plans.
- ⚡ **Plans**:
  - Mobile-optimized pricing tiers (*Basic Daily Saver, Office Regular, Chai Lover*).
  - Savings tags (e.g. *Save ₹90 / 10% OFF*).
  - 1-tap checkout with Razorpay test mode / mock payment activation.
- 📜 **Activity**:
  - Chronological mobile log of every cup redeemed with before/after balance and timestamp.
- 👤 **Profile**:
  - Member information, PWA install guide, instant 1-click persona switcher, and secure logout.

---

## 🚀 Key Platform Features

- **Multi-Tenant Roles**:
  - **Customer Portal & Mobile App**: Browse nearby tea stalls, compare subscription tiers, purchase passes with test-mode Razorpay/Mock checkout, access metallic digital TeaPass cards with live cryptographic QR tokens, and monitor daily redemption quotas.
  - **Tea Stall Owner Portal**: Live POS dashboard, camera-based QR code scanner (`html5-qrcode`) + manual pass ID verification fallback, atomic redemption with pessimistic database locking (`@Lock(PESSIMISTIC_WRITE)`), custom plan builder, and customer management.
  - **Super Admin Portal**: Platform-wide metrics, tea stall approval/suspension workflow, user governance, transaction ledger, and interactive analytics trends using Recharts.
- **Enterprise Concurrency & Security**:
  - Pessimistic write locking on subscription balances to prevent race conditions and duplicate redemptions.
  - Strict enforcement of daily limits, expiry dates, and stall ownership on the backend.
  - Spring Security with stateless JWT authentication, BCrypt password hashing, and role-based access control.
  - Dynamic QR verification token (`TPQ-...`) generated cryptographically without leaking sensitive customer PII.
- **Razorpay Integration**:
  - Supports Razorpay test mode order creation and HMAC-SHA256 signature verification.
  - Built-in Mock Gateway mode for local development without active Razorpay API keys.

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Mobile & Web Frontend** | React 19, Vite 8, Tailwind CSS v4, Capacitor 7 (Android), React Router 7, Axios, Lucide React, Recharts, `react-qr-code`, `html5-qrcode`, `canvas-confetti` |
| **Backend** | Java 21/25, Spring Boot 3.3.5, Spring Security 6, Spring Data JPA, Hibernate ORM, JJWT 0.12.6, Maven 3.9.9 |
| **Database** | MySQL (XAMPP / Standalone MariaDB 10.4+) with UTF8mb4 and normalized 3NF entities |
| **Payments** | Razorpay Test Mode + Mock Signature Verifier |

---

## 🔑 Demo Personas & Pre-Loaded Credentials

The application includes an **Instant Demo Switcher** (accessible from both desktop and mobile app) with pre-seeded accounts:

| Role | Name | Email | Password | Details |
|---|---|---|---|---|
| **Customer** | Rahul Sharma | `rahul@gmail.com` | `Customer@123` | Active 2 cups/day Pass at *Sharma Chai Point* (46 credits left, Pass ID: `TP-MUMB-4892`) |
| **Customer** | Priya Patel | `priya@gmail.com` | `Customer@123` | Active 1 cup/day Pass at *Koramangala Tapri* (Pass ID: `TP-BLR-1277`) |
| **Customer** | Arjun Mehta | `arjun@gmail.com` | `Customer@123` | Fresh account ready to explore stalls & test checkout |
| **Stall Owner** | Ramesh Sharma | `sharma@teapass.com` | `Owner@123` | Owner of *Sharma Chai Point* (Bandra, Mumbai) with camera QR scanner & plan manager |
| **Stall Owner** | Suresh Gowda | `ramesh@teapass.com` | `Owner@123` | Owner of *Koramangala Tapri Express* (Bangalore) |
| **Super Admin** | Kavita Nair | `admin@teapass.com` | `Admin@123` | Platform-wide metrics, stall approvals, user toggling |

---

## ⚡ Setup & Execution Instructions

### 1. Database Setup (MySQL)
Make sure MySQL is running on port `3306`:
```sql
CREATE DATABASE IF NOT EXISTS teapass_db;
```
*(Default settings connect to `jdbc:mysql://localhost:3306/teapass_db` with username `root` and empty password).*

### 2. Run Backend
```powershell
cd d:\tea\backend
.\mvnw.cmd spring-boot:run
```
- Server starts on `http://localhost:8080`.
- The database schema is generated automatically (`ddl-auto: update`).
- Seed data runs automatically on initial startup.

To execute backend unit tests:
```powershell
cd d:\tea\backend
.\mvnw.cmd test
```

### 3. Run Frontend & Mobile App
```powershell
cd d:\tea\frontend
npm install
npm run dev
```
- **Desktop Web Portal**: [http://localhost:5173/](http://localhost:5173/)
- **Customer Mobile App View**: [http://localhost:5173/mobile](http://localhost:5173/mobile)
- **Physical Phone on Wi-Fi**: `http://<your-local-ip>:5173/mobile` (Installable PWA)

### 4. Native Android App & APK Build (Capacitor)

#### Option A: One-Click Build Script (Fastest)
Double-click [build-apk.bat](file:///d:/tea/build-apk.bat) or run from PowerShell:
```powershell
d:\tea\build-apk.bat
```
This automatically compiles the frontend with Vite, updates Capacitor assets, and runs Gradle `assembleDebug` using Android Studio's bundled JDK 21.

The compiled APK will be copied directly to:
👉 **[TeaPass-Customer.apk](file:///d:/tea/TeaPass-Customer.apk)** (`d:\tea\TeaPass-Customer.apk`)

#### Option B: Manual CLI Build
```powershell
cd d:\tea\frontend
npm run build
.\node_modules\.bin\cap.cmd copy android
cd android
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
.\gradlew.bat assembleDebug
```
Output APK location:
`d:\tea\frontend\android\app\build\outputs\apk\debug\app-debug.apk`

#### Option C: Android Studio GUI
1. Open the project in Android Studio:
   ```powershell
   cd d:\tea\frontend
   .\node_modules\.bin\cap.cmd open android
   ```
2. In Android Studio, go to menu: **Build** ➔ **Build Bundle(s) / APK(s)** ➔ **Build APK(s)**.
3. Once completed, click **locate** in the notification banner.

#### How to Install the APK on Your Phone
1. Transfer `TeaPass-Customer.apk` to your Android device (via USB cable, Google Drive, or WhatsApp).
2. Tap the file on your device and select **Install** (allow "Install from Unknown Sources" if prompted).
3. Alternatively, if your phone is plugged in via USB with USB Debugging enabled:
   ```powershell
   adb install d:\tea\TeaPass-Customer.apk
   ```
