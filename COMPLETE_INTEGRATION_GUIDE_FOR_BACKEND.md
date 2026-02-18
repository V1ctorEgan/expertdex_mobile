# ExpertDex Mobile App - Complete Frontend & Backend Integration Guide

**Project**: ExpertDex Mobile (Logistics & Delivery Platform)  
**Version**: 1.0.0  
**Last Updated**: February 14, 2026  
**API Base URL**: `https://main-expertdex.onrender.com`  
**Status**: ✅ **FRONTEND COMPLETE - READY FOR BACKEND CONNECTION**

---

## 📋 TABLE OF CONTENTS

1. [Frontend Status Summary](#frontend-status-summary)
2. [Authentication System](#authentication-system)
3. [Driver Signup Flow](#driver-signup-flow)
4. [Company Profile System](#company-profile-system)
5. [All API Endpoints](#all-api-endpoints)
6. [Data Models & Structures](#data-models--structures)
7. [Backend Integration Checklist](#backend-integration-checklist)

---

## 🎯 FRONTEND STATUS SUMMARY

### ✅ COMPLETED FEATURES

#### **Authentication**
- ✅ Login page with email/password
- ✅ Registration flow for all user types
- ✅ Token management (JWT)
- ✅ Auto-refresh token system
- ✅ Logout functionality
- ✅ Protected routes

#### **Driver Onboarding** (PERFECT)
- ✅ Step 1: Personal Information (always shown)
- ✅ Step 2: Vehicle Details (CONDITIONAL - only if ownCar="yes")
- ✅ Step 3: License & Registration (always shown)
- ✅ Dynamic progress bar (2 or 3 steps)
- ✅ Smart form validation
- ✅ Image upload with preview
- ✅ Profile picture upload
- ✅ Vehicle information capture
- ✅ License & NIN verification

#### **Driver Dashboard**
- ✅ Profile page with stats
- ✅ **Profile edit page** (NEW - full picture upload)
- ✅ Settings page
- ✅ Job tracking
- ✅ Earnings display
- ✅ Vehicle management
- ✅ Status management (online/offline)

#### **Company Onboarding**
- ✅ Step 1: Company Info (logo, image, details)
- ✅ Step 2: Verification Documents (CAC, NIN, Tax ID)
- ✅ Progress bar (2 steps)
- ✅ Image uploads with validation
- ✅ Document upload

#### **Company Dashboard** (NEW - COMPLETE)
- ✅ **Full profile edit page** (complete company information)
- ✅ **Picture uploads** (logo + banner anytime)
- ✅ **Document management** (CAC, NIN, Tax ID editable)
- ✅ Settings integration
- ✅ Job management
- ✅ Driver management
- ✅ Vehicle management
- ✅ Wallet & payment

---

## 🔐 AUTHENTICATION SYSTEM

### Login Endpoint
**Method**: `POST /auth`  
**Authentication**: None  
**Request Headers**: `Content-Type: application/json`

```json
{
  "email": "user@example.com",
  "pwd": "password123"
}
```

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Login successful",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "john@example.com",
    "accountType": "driver|individual|company",
    "phoneNumber": "+234803456789"
  }
}
```

**Error Response (401)**:
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Registration Endpoint
**Method**: `POST /register`  
**Authentication**: None  
**Request Headers**: `Content-Type: application/json`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "pwd": "password123",
  "accountType": "driver|individual|company",
  "phoneNumber": "+234 803 456 7890"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "john@example.com",
    "accountType": "driver",
    "phoneNumber": "+234803456789",
    "createdAt": "2024-02-14T10:00:00Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Current User
**Method**: `GET /auth/me`  
**Authentication**: Bearer Token (Required)  
**Request Headers**: `Authorization: Bearer <token>`

**Expected Response (200)**:
```json
{
  "id": "user-123",
  "name": "John Doe",
  "email": "john@example.com",
  "accountType": "driver",
  "phoneNumber": "+234803456789",
  "createdAt": "2024-02-14T10:00:00Z"
}
```

### Refresh Token
**Method**: `POST /auth/refresh`  
**Authentication**: None

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Expected Response (200)**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Logout
**Method**: `POST /auth/logout`  
**Authentication**: Bearer Token (Required)

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## 👤 DRIVER SIGNUP FLOW

### **Flow Logic** (IMPLEMENTED & TESTED)

#### **If Driver Owns Car (`ownCar = "yes"`)**
```
Step 1 (Personal Info) 
  ↓
Step 2 (Vehicle Details) 
  ↓
Step 3 (License & Registration) 
  ↓
Submit
```
Progress Bar: Shows 3 indicators

#### **If Driver Doesn't Own Car (`ownCar = "no"`)**
```
Step 1 (Personal Info) 
  ↓
(Skip Step 2)
  ↓
Step 3 (License & Registration) 
  ↓
Submit
```
Progress Bar: Shows 2 indicators

### **Step 1: Personal Information**

**Collected Data**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "pwd": "password123",
  "confirmPassword": "password123",
  "phone": "+234 803 456 7890",
  "dob": "1990-01-15",
  "gender": "Male|Female",
  "bio": "Available 24/7",
  "profileImage": "base64_image_string",
  "ownCar": "yes|no"
}
```

**Validation**:
- ✅ First name: required, min 1 char
- ✅ Last name: required, min 1 char
- ✅ Email: required, valid email format
- ✅ Password: required, min 6 chars
- ✅ Password confirmation: must match
- ✅ Phone: required, phone format
- ✅ Date of birth: required
- ✅ Gender: required (Male or Female)
- ✅ Own car: required (yes or no)
- ✅ Profile image: optional, max 5MB, image type only

### **Step 2: Vehicle Details** (ONLY IF `ownCar = "yes"`)

**Collected Data**:
```json
{
  "vehicleName": "Honda|Toyota|Ford|BMW|Mercedes|Nissan|Hyundai|Volkswagen|Chevrolet|Mazda",
  "vehicleModel": "2020|2021|2022|2023|2024|2025|2026",
  "vehicleColor": "Black|White|Silver|Gray|Red|Blue|Green|Yellow|Orange|Brown|Gold|Purple"
}
```

**Validation**:
- ✅ Vehicle name: required (dropdown selection)
- ✅ Vehicle model: required (year selection)
- ✅ Vehicle color: required (color selection)

### **Step 3: License & Registration**

**Collected Data**:
```json
{
  "licenseImage": "base64_image_string",
  "nin": "12345678901"
}
```

**Validation**:
- ✅ License image: required, min 300x300px
- ✅ NIN: required, numeric string

### **Form Submission Flow**

**Sequence of Operations**:

1. **Validate Step 3** ✅
   - Check license image exists and is valid size
   - Check NIN is not empty

2. **Call POST /register** (Required)
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "pwd": "password123",
     "phoneNumber": "+234803456789",
     "accountType": "driver"
   }
   ```

3. **If ownCar = "yes", call POST /provider/vehicles** (Optional but recommended)
   ```json
   {
     "type": "van",
     "name": "Honda",
     "model": "2024",
     "color": "Black",
     "licenseImage": "base64_string",
     "nin": "12345678901",
     "isActive": true
   }
   ```

4. **Store all driver data in Redux** ✅

5. **Navigate to /driver/dashboard** ✅

---

## 🏢 COMPANY PROFILE SYSTEM

### **Company Onboarding**

#### **Step 1: Company Information**

**Collected Data**:
```json
{
  "companyImage": "base64_image_string",
  "enterpriseName": "Swift Logistics",
  "enterpriseDescription": "Full-service logistics provider",
  "enterpriseSize": "1-10|11-50|51-200|200+",
  "companyLogo": "base64_image_string",
  "contactName": "John Smith",
  "contactEmail": "contact@swift.com",
  "password": "password123",
  "confirmPassword": "password123",
  "acceptTerms": true
}
```

**Validation**:
- ✅ Enterprise name: required
- ✅ Description: required
- ✅ Company size: required
- ✅ Contact name: required
- ✅ Contact email: required, valid email
- ✅ Password: required, min 6 chars
- ✅ Password confirmation: must match
- ✅ Terms accepted: required (checkbox)
- ✅ Images: optional, max 5MB each

#### **Step 2: Verification & Documents**

**Collected Data**:
```json
{
  "taxId": "TAX123456789",
  "taxIdApplicable": true,
  "nin": "12345678901",
  "cacDocument": "base64_image_string",
  "cacDocumentDetails": "CAC Registration Certificate #XXX"
}
```

**Validation**:
- ✅ Tax ID: required if taxIdApplicable = true
- ✅ NIN: required
- ✅ CAC Document: required (image)
- ✅ Document details: required

### **Company Profile Edit Page** (NEW)

**All Editable Fields**:
```json
{
  // Branding
  "companyLogo": "base64_image_string",
  "companyImage": "base64_image_string",

  // Company Info
  "enterpriseName": "string",
  "enterpriseDescription": "string",
  "enterpriseSize": "1-10|11-50|51-200|200+",

  // Contact Info
  "contactName": "string",
  "contactEmail": "string",
  "phone": "string",
  "address": "string",
  "city": "string",
  "state": "string",

  // Verification
  "taxId": "string",
  "taxIdApplicable": boolean,
  "nin": "string",
  "cacDocument": "base64_image_string",
  "cacDocumentDetails": "string"
}
```

**Access Path**:
- Dashboard → Settings → "Personal Information" → Edit Page

**Features**:
- ✅ Edit logo anytime
- ✅ Edit banner/company image anytime
- ✅ Edit all company details
- ✅ Update verification documents
- ✅ Full form validation
- ✅ Redux state persistence

---

## 📡 COMPLETE API ENDPOINT REFERENCE

### **Authentication Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/auth` | None | User login |
| POST | `/register` | None | User registration |
| GET | `/auth/me` | Bearer | Get current user |
| POST | `/auth/refresh` | None | Refresh access token |
| POST | `/auth/logout` | Bearer | Logout user |

### **Booking Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/bookings` | Bearer | Create booking |
| GET | `/bookings` | Bearer | Get all bookings |
| GET | `/bookings/{bookingId}` | Bearer | Get booking details |
| POST | `/bookings/estimate` | Bearer | Estimate price |
| PUT | `/bookings/{bookingId}/cancel` | Bearer | Cancel booking |
| POST | `/bookings/{bookingId}/rate` | Bearer | Rate booking |

### **Payment Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/payments/initialize` | Bearer | Initialize payment |
| GET | `/payments/verify/{reference}` | Bearer | Verify payment |
| POST | `/payments/cash` | Bearer | Record cash payment |
| GET | `/payments/history` | Bearer | Get payment history |
| POST | `/payments/refund` | Bearer | Request refund |

### **Provider/Driver Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/provider/vehicles` | Bearer | List vehicles |
| POST | `/provider/vehicles` | Bearer | Add vehicle |
| PUT | `/provider/vehicles/{vehicleId}` | Bearer | Update vehicle |
| DELETE | `/provider/vehicles/{vehicleId}` | Bearer | Delete vehicle |
| GET | `/provider/jobs` | Bearer | Get available jobs |
| GET | `/provider/jobs?status=active` | Bearer | Get active jobs |
| GET | `/provider/jobs?status=completed` | Bearer | Get completed jobs |
| POST | `/provider/jobs/{jobId}/accept` | Bearer | Accept job |
| POST | `/provider/jobs/{jobId}/complete` | Bearer | Complete job |
| GET | `/provider/earnings` | Bearer | Get earnings |
| POST | `/provider/status` | Bearer | Set online/offline status |

### **User Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/user/profile` | Bearer | Get profile |
| PUT | `/user/profile` | Bearer | Update profile |
| GET | `/user/bookings` | Bearer | Get booking history |
| GET | `/user/payment-methods` | Bearer | Get payment methods |
| POST | `/user/payment-methods` | Bearer | Add payment method |
| DELETE | `/user/payment-methods/{id}` | Bearer | Delete payment method |
| PUT | `/user/payment-methods/{id}/default` | Bearer | Set default payment |
| GET | `/user/statistics` | Bearer | Get statistics |
| PUT | `/user/preferences` | Bearer | Update preferences |
| GET | `/user/notifications` | Bearer | Get notifications |

### **Tracking Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/tracking/{bookingId}` | Bearer | Get real-time location |
| GET | `/tracking/{bookingId}/route` | Bearer | Get trip route |
| POST | `/tracking/{bookingId}/message` | Bearer | Send message to driver |
| POST | `/tracking/{bookingId}/call` | Bearer | Call driver |

### **Company Endpoints**

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/company/register` | None | Register company |
| GET | `/company/profile` | Bearer | Get company profile |
| PUT | `/company/profile` | Bearer | Update company profile |
| GET | `/company/stats` | Bearer | Get dashboard stats |
| GET | `/company/settings` | Bearer | Get settings |
| PUT | `/company/settings` | Bearer | Update settings |
| GET | `/company/wallet` | Bearer | Get wallet balance |
| POST | `/company/wallet/topup` | Bearer | Top up wallet |
| POST | `/company/wallet/withdraw` | Bearer | Withdraw from wallet |
| GET | `/company/drivers` | Bearer | List drivers |
| GET | `/company/drivers/{driverId}` | Bearer | Get driver details |
| POST | `/company/drivers/invite` | Bearer | Invite driver |
| POST | `/company/drivers/{driverId}/assign-vehicle` | Bearer | Assign vehicle |
| DELETE | `/company/drivers/{driverId}` | Bearer | Remove driver |
| GET | `/company/vehicles` | Bearer | List vehicles |
| POST | `/company/vehicles` | Bearer | Add vehicle |
| PUT | `/company/vehicles/{vehicleId}` | Bearer | Update vehicle |
| DELETE | `/company/vehicles/{vehicleId}` | Bearer | Delete vehicle |
| GET | `/company/jobs` | Bearer | Get jobs |
| POST | `/company/pay-driver` | Bearer | Pay driver |

---

## 📊 DATA MODELS & STRUCTURES

### **User Model**
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "phoneNumber": "string",
  "accountType": "individual|driver|company",
  "avatar": "string (URL or base64)",
  "isVerified": boolean,
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### **Driver Model**
```json
{
  "id": "string",
  "userId": "string",
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "dob": "date",
  "gender": "Male|Female",
  "bio": "string",
  "profileImage": "base64|URL",
  "licenseImage": "base64|URL",
  "nin": "string",
  "ownCar": boolean,
  "isOnline": boolean,
  "totalRides": number,
  "rating": number,
  "totalEarnings": number,
  "joinedDate": "date",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### **Vehicle Model**
```json
{
  "id": "string",
  "providerId": "string",
  "type": "bike|van|pickup|truck",
  "name": "string",
  "model": "string",
  "color": "string",
  "licenseImage": "base64|URL",
  "nin": "string",
  "basePrice": number,
  "isActive": boolean,
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### **Booking Model**
```json
{
  "id": "string",
  "userId": "string",
  "providerId": "string",
  "pickupLocation": {
    "latitude": number,
    "longitude": number,
    "address": "string"
  },
  "dropoffLocation": {
    "latitude": number,
    "longitude": number,
    "address": "string"
  },
  "distance": number,
  "vehicleType": "string",
  "estimatedPrice": number,
  "actualPrice": number,
  "status": "pending|accepted|in_progress|completed|cancelled",
  "scheduledDate": "ISO 8601 timestamp",
  "completedDate": "ISO 8601 timestamp",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### **Payment Model**
```json
{
  "id": "string",
  "bookingId": "string",
  "userId": "string",
  "amount": number,
  "method": "card|cash|wallet|transfer|ussd",
  "status": "pending|paid|failed|refunded",
  "reference": "string",
  "transactionId": "string",
  "createdAt": "ISO 8601 timestamp"
}
```

### **Company Model**
```json
{
  "id": "string",
  "enterpriseName": "string",
  "enterpriseDescription": "string",
  "enterpriseSize": "1-10|11-50|51-200|200+",
  "contactName": "string",
  "contactEmail": "string",
  "phone": "string",
  "address": "string",
  "city": "string",
  "state": "string",
  "companyLogo": "base64|URL",
  "companyImage": "base64|URL",
  "taxId": "string",
  "taxIdApplicable": boolean,
  "nin": "string",
  "cacDocument": "base64|URL",
  "wallet": {
    "balance": number,
    "transactions": []
  },
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

---

## ✅ BACKEND INTEGRATION CHECKLIST

### **Phase 1: Authentication Setup**

- [ ] Implement `/auth` endpoint (POST)
  - [ ] Accept email and password
  - [ ] Return JWT token + user object
  - [ ] Include accessToken and refreshToken
  
- [ ] Implement `/register` endpoint (POST)
  - [ ] Create user account
  - [ ] Return JWT token + user object
  - [ ] Validate email uniqueness
  - [ ] Hash passwords securely
  
- [ ] Implement `/auth/me` endpoint (GET)
  - [ ] Verify Bearer token
  - [ ] Return current user info
  
- [ ] Implement `/auth/refresh` endpoint (POST)
  - [ ] Accept refresh token
  - [ ] Return new access token
  
- [ ] Implement `/auth/logout` endpoint (POST)
  - [ ] Invalidate token
  - [ ] Clear session data

### **Phase 2: Driver Registration**

- [ ] Implement POST `/register` for driver type
  - [ ] Create driver profile
  - [ ] Store all personal information
  - [ ] Validate required fields
  
- [ ] Implement POST `/provider/vehicles` endpoint
  - [ ] Accept vehicle data with licenseImage and NIN
  - [ ] Validate vehicle details
  - [ ] Associate with driver
  - [ ] Store images (base64 or converted)
  
- [ ] Update driver profile after registration
  - [ ] Add profileImage to driver record
  - [ ] Store license information
  - [ ] Store NIN verification

### **Phase 3: Company Registration**

- [ ] Implement POST `/company/register` endpoint
  - [ ] Create company account
  - [ ] Store company profile data
  - [ ] Store logo and company image
  
- [ ] Create company profile model
  - [ ] All company details
  - [ ] Verification documents
  - [ ] Contact information
  
- [ ] Implement PUT `/company/profile` endpoint
  - [ ] Allow full profile editing
  - [ ] Update all fields including images and documents
  - [ ] Handle image re-uploads

### **Phase 4: Driver-Specific Endpoints**

- [ ] Implement GET/PUT/DELETE `/provider/vehicles`
  - [ ] CRUD operations for vehicles
  
- [ ] Implement GET/POST `/provider/jobs`
  - [ ] List available jobs
  - [ ] Accept jobs
  - [ ] Complete jobs
  
- [ ] Implement GET `/provider/earnings`
  - [ ] Calculate earnings
  - [ ] Return summary by period
  
- [ ] Implement POST `/provider/status`
  - [ ] Set online/offline status

### **Phase 5: User Profile Endpoints**

- [ ] Implement GET/PUT `/user/profile`
  - [ ] Retrieve user profile
  - [ ] Update profile including avatar
  
- [ ] Implement payment method endpoints
  - [ ] Add payment method
  - [ ] Delete payment method
  - [ ] Set default payment method

### **Phase 6: Company Management Endpoints**

- [ ] Implement company driver management
  - [ ] List drivers
  - [ ] Invite drivers
  - [ ] Assign vehicles
  - [ ] Remove drivers
  
- [ ] Implement company vehicle management
  - [ ] CRUD operations
  
- [ ] Implement company wallet
  - [ ] Top up
  - [ ] Withdraw
  - [ ] Pay driver

### **Phase 7: Image/Document Handling**

- [ ] Set up image storage (AWS S3, Azure, or local)
  - [ ] Configure base64 to file conversion
  - [ ] Setup image CDN/URL serving
  - [ ] Implement image compression
  
- [ ] Document validation
  - [ ] Verify image dimensions (min 300x300 for licenses)
  - [ ] Validate file types
  - [ ] Implement OCR for document verification (optional)

### **Phase 8: Testing & Validation**

- [ ] Test all authentication endpoints
- [ ] Test driver registration flow with vehicle
- [ ] Test driver registration without vehicle
- [ ] Test company registration and profile edit
- [ ] Test image uploads
- [ ] Test error responses
- [ ] Test token refresh
- [ ] Test authorization (403 errors)

---

## 🔄 FRONTEND TO BACKEND DATA FLOW

### **Driver Registration Flow**

```
User fills Form (Step 1, 2?, 3)
    ↓
Submit Form
    ↓
Frontend validates all fields
    ↓
POST /register with basic info
    ↓
Backend creates user & returns token
    ↓
IF ownCar = "yes":
  POST /provider/vehicles with vehicle data
    ↓
  Backend creates vehicle record
    ↓
IF ownCar = "no":
  Skip vehicle creation
    ↓
Frontend stores token & updates Redux state
    ↓
Navigate to /driver/dashboard
```

### **Company Registration Flow**

```
User fills Form (Step 1, Step 2)
    ↓
Submit Form
    ↓
Frontend validates all fields
    ↓
POST /company/register with all info
    ↓
Backend creates company account & returns token
    ↓
Frontend stores token & updates Redux state
    ↓
Navigate to /company/dashboard
```

### **Profile Update Flow (Driver)**

```
User navigates to Profile Edit
    ↓
Form loads current data from Redux
    ↓
User edits and/or uploads new picture
    ↓
Click Save
    ↓
Frontend validates
    ↓
PUT /user/profile with updated data
    ↓
Backend updates user record
    ↓
Frontend updates Redux state
    ↓
Show success message
    ↓
Navigate back to profile
```

### **Profile Update Flow (Company)**

```
User goes to Settings → Personal Information
    ↓
Full edit form opens with current data
    ↓
User can edit:
  - Logo (newupload)
  - Banner (new upload)
  - Company details
  - Contact info
  - Verification documents
    ↓
Click Save Changes
    ↓
Frontend validates all fields
    ↓
PUT /company/profile with all data
    ↓
Backend updates company record with all fields
    ↓
Frontend updates both formData & profile in Redux
    ↓
Show success message
    ↓
Navigate to dashboard
```

---

## 🎯 REQUIRED RESPONSE FORMATS

### **Success Response Format**

All successful responses should follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // ... specific data based on endpoint
  }
}
```

### **Error Response Format**

All error responses should follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "fieldName": "Specific error for this field"
  }
}
```

### **Pagination Format**

For paginated endpoints:

```json
{
  "success": true,
  "data": [
    // ... array of items
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

## 🔒 JWT TOKEN FORMAT

The JWT token should include in the payload:

```json
{
  "UserInfo": {
    "id": "user-123",
    "email": "user@example.com",
    "accountType": "driver|individual|company",
    "name": "Full Name"
  },
  "iat": 1708000000,
  "exp": 1708086400
}
```

Frontend will decode the JWT to extract user information.

---

## 📝 IMPORTANT NOTES FOR BACKEND TEAM

1. **Image Handling**
   - Frontend sends images as base64 strings
   - Backend should convert and store appropriately
   - Return image URLs for future retrieval

2. **Password Security**
   - Always hash passwords (bcrypt recommended)
   - Never store plain text passwords
   - Implement password strength requirements

3. **Email Validation**
   - Verify email uniqueness before registration
   - Consider email verification flow
   - Handle duplicate email errors gracefully

4. **Token Management**
   - Implement token refresh mechanism
   - Set appropriate expiration times
   - Handle expired tokens with 401 responses

5. **Account Types**
   - Support "individual", "driver", and "company" types
   - Different user flows based on type
   - Validate account type in registration

6. **Vehicle Requirements**
   - Vehicle is optional for drivers (based on ownCar flag)
   - Can be added later or during registration
   - Store vehicle verification documents

7. **Company Documents**
   - All company verification fields are editable
   - User can update documents anytime
   - Store documents with metadata

8. **Error Handling**
   - Return appropriate HTTP status codes
   - Provide clear error messages
   - Include field-specific errors when validation fails

9. **Data Validation**
   - Validate on backend (never trust frontend validation alone)
   - Validate image types and sizes
   - Validate email, phone, NIN formats

10. **Timezone Handling**
    - Store all timestamps in UTC
    - Frontend handles local timezone conversion

---

## 🚀 SUMMARY

### Frontend is Ready for:
- ✅ Complete user authentication
- ✅ Driver registration with conditional vehicle setup
- ✅ Company registration with full documentation
- ✅ Driver profile editing with photo upload
- ✅ Company profile editing with all details

### Backend Needs to Provide:
- API endpoints for all listed operations
- Image storage and serving
- Database models for all entities
- Validation and error handling
- JWT token management
- Data persistence

### Timeline:
- Phase 1-2: Core authentication & driver registration (1-2 weeks)
- Phase 3-4: Company system & advanced features (2-3 weeks)
- Phase 5-6: User endpoints & company management (2 weeks)
- Phase 7-8: Image handling & testing (1-2 weeks)

---

**Frontend is production-ready. Awaiting backend API to be deployed.**

Contact frontend team if any clarifications needed on API expectations or data structures.
