# ExpertDex Mobile App - Complete Backend API Endpoints Documentation

**Project**: ExpertDex Mobile (Logistics & Delivery Platform)  
**Version**: 1.0.0  
**Last Updated**: February 14, 2026  
**API Base URL**: `https://your-api-domain.com`

---

## Table of Contents

1. [Authentication Endpoints](#authentication-endpoints)
2. [Booking Endpoints](#booking-endpoints)
3. [Payment Endpoints](#payment-endpoints)
4. [Provider/Driver Endpoints](#providercdriver-endpoints)
5. [User Endpoints](#user-endpoints)
6. [Tracking Endpoints](#tracking-endpoints)
7. [Company Management Endpoints](#company-management-endpoints)
8. [Admin/Driver Management Endpoints](#admincdriver-management-endpoints)
9. [Data Models & Structures](#data-models--structures)

---

## Authentication Endpoints

### 1. User Registration
**Endpoint**: `POST /register`  
**Description**: Register a new user (customer, provider, or company)  
**Authentication**: None  
**Request Headers**: `Content-Type: application/json`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "pwd": "password123",
  "accountType": "individual|company|provider",
  "phoneNumber": "+234 803 456 7890"
}
```

**Response** (201):
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "user-1",
    "name": "John Doe",
    "email": "john@example.com",
    "accountType": "individual",
    "phoneNumber": "+234 803 456 7890",
    "userType": "user",
    "avatar": "https://...",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### 2. User Login
**Endpoint**: `POST /auth`  
**Description**: Authenticate user and return access token  
**Authentication**: None  
**Request Headers**: `Content-Type: application/json`

**Request Body**:
```json
{
  "email": "john@example.com",
  "pwd": "password123"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-1",
    "email": "john@example.com",
    "accountType": "individual",
    "userType": "user",
    "name": "John Doe"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Get Current User
**Endpoint**: `GET /auth/me`  
**Description**: Get authenticated user information  
**Authentication**: Bearer Token (Required)  
**Request Headers**: 
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Response** (200):
```json
{
  "id": "user-1",
  "email": "john@example.com",
  "name": "John Doe",
  "phoneNumber": "+234 803 456 7890",
  "userType": "user",
  "accountType": "individual",
  "avatar": "https://...",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

---

### 4. Refresh Token
**Endpoint**: `POST /auth/refresh`  
**Description**: Refresh expired access token  
**Authentication**: None (uses refresh token from request)  
**Request Headers**: `Content-Type: application/json`

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response** (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### 5. User Logout
**Endpoint**: `POST /auth/logout`  
**Description**: Logout user and invalidate token  
**Authentication**: Bearer Token (Required)  
**Request Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Booking Endpoints

### 1. Create Booking
**Endpoint**: `POST /bookings`  
**Description**: Create a new delivery booking  
**Authentication**: Bearer Token (Required)  
**Request Headers**: `Authorization: Bearer <token>` `Content-Type: application/json`

**Request Body**:
```json
{
  "pickupLocation": {
    "address": "15 Marina Road, Lagos Island",
    "coordinates": {
      "lat": 6.4281,
      "lng": 3.4219
    }
  },
  "dropoffLocation": {
    "address": "45 Admiralty Way, Lekki Phase 1",
    "coordinates": {
      "lat": 6.4474,
      "lng": 3.47
    }
  },
  "vehicleType": "van",
  "distance": 12.5,
  "estimatedPrice": 3875,
  "paymentMethod": "card",
  "itemDescription": "Office supplies and documents",
  "recipientName": "Sarah Johnson",
  "recipientPhone": "+234 803 456 7892",
  "scheduledDate": "2024-12-20T14:30:00Z"
}
```

**Response** (201):
```json
{
  "id": "booking-1",
  "userId": "user-1",
  "providerId": null,
  "vehicleId": null,
  "pickupLocation": {...},
  "dropoffLocation": {...},
  "distance": 12.5,
  "estimatedPrice": 3875,
  "actualPrice": null,
  "status": "pending",
  "paymentStatus": "pending",
  "paymentMethod": "card",
  "itemDescription": "Office supplies and documents",
  "recipientName": "Sarah Johnson",
  "recipientPhone": "+234 803 456 7892",
  "scheduledDate": "2024-12-20T14:30:00Z",
  "completedDate": null,
  "rating": null,
  "review": null,
  "createdAt": "2024-12-20T12:00:00Z"
}
```

---

### 2. Get All Bookings
**Endpoint**: `GET /bookings`  
**Description**: Get list of bookings for authenticated user  
**Authentication**: Bearer Token (Required)  
**Query Parameters**: 
- `status` (optional): Filter by status (pending, accepted, in_progress, completed, cancelled)
- `page` (optional): Pagination page number
- `limit` (optional): Items per page

**Response** (200):
```json
{
  "data": [
    {
      "id": "booking-1",
      "userId": "user-1",
      "status": "completed",
      "paymentStatus": "paid",
      "estimatedPrice": 3875,
      "actualPrice": 3875,
      "distance": 12.5,
      "pickupLocation": {...},
      "dropoffLocation": {...},
      "createdAt": "2024-12-20T12:00:00Z",
      "completedDate": "2024-12-20T15:45:00Z"
    }
  ],
  "total": 45,
  "page": 1,
  "limit": 10
}
```

---

### 3. Get Booking by ID
**Endpoint**: `GET /bookings/{bookingId}`  
**Description**: Get detailed information about a specific booking  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: 
- `bookingId` (string, required): The booking ID

**Response** (200):
```json
{
  "id": "booking-1",
  "userId": "user-1",
  "providerId": "provider-1",
  "vehicleId": "vehicle-2",
  "pickupLocation": {
    "address": "15 Marina Road, Lagos Island",
    "coordinates": {"lat": 6.4281, "lng": 3.4219}
  },
  "dropoffLocation": {
    "address": "45 Admiralty Way, Lekki Phase 1",
    "coordinates": {"lat": 6.4474, "lng": 3.47}
  },
  "distance": 12.5,
  "estimatedPrice": 3875,
  "actualPrice": 3875,
  "status": "completed",
  "paymentStatus": "paid",
  "paymentMethod": "card",
  "itemDescription": "Office supplies and documents",
  "recipientName": "Sarah Johnson",
  "recipientPhone": "+234 803 456 7892",
  "scheduledDate": "2024-12-20T14:30:00Z",
  "completedDate": "2024-12-20T15:45:00Z",
  "rating": 5,
  "review": "Excellent service! Very professional.",
  "createdAt": "2024-12-20T12:00:00Z"
}
```

---

### 4. Estimate Booking Price
**Endpoint**: `POST /bookings/estimate`  
**Description**: Calculate estimated price for a delivery  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "distance": 12.5,
  "vehicleType": "van"
}
```

**Response** (200):
```json
{
  "estimatedPrice": 3875,
  "basePrice": 2000,
  "distancePrice": 1875,
  "distance": 12.5,
  "vehicleType": "Van",
  "estimatedTime": "25 mins",
  "breakdown": {
    "basePrice": "₦2,000",
    "distanceCharge": "₦1,875",
    "total": "₦3,875"
  }
}
```

---

### 5. Cancel Booking
**Endpoint**: `PUT /bookings/{bookingId}/cancel`  
**Description**: Cancel an existing booking  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Request Body** (optional):
```json
{
  "cancellationReason": "Changed my mind"
}
```

**Response** (200):
```json
{
  "id": "booking-1",
  "status": "cancelled",
  "cancelledAt": "2024-12-20T13:00:00Z",
  "message": "Booking cancelled successfully"
}
```

---

### 6. Rate Booking
**Endpoint**: `POST /bookings/{bookingId}/rate`  
**Description**: Submit rating and review for a completed booking  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Request Body**:
```json
{
  "rating": 5,
  "review": "Excellent service! Driver was professional and delivery was on time."
}
```

**Response** (200):
```json
{
  "id": "booking-1",
  "rating": 5,
  "review": "Excellent service! Driver was professional and delivery was on time.",
  "ratedAt": "2024-12-20T16:00:00Z",
  "message": "Rating submitted successfully"
}
```

---

## Payment Endpoints

### 1. Initialize Payment
**Endpoint**: `POST /payments/initialize`  
**Description**: Initialize a payment process  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "bookingId": "booking-1",
  "amount": 3875,
  "currency": "NGN",
  "paymentMethod": "card",
  "email": "john@example.com"
}
```

**Response** (200):
```json
{
  "paymentId": "pay-1",
  "reference": "REF-1703088945000",
  "authorizationUrl": "https://checkout.paystack.com/...",
  "accessCode": "ACC-1703088945000",
  "amount": 3875,
  "currency": "NGN",
  "status": "pending"
}
```

---

### 2. Verify Payment
**Endpoint**: `GET /payments/verify/{reference}`  
**Description**: Verify payment status  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `reference` (string, required)

**Response** (200):
```json
{
  "reference": "REF-1703088945000",
  "status": "success",
  "amount": 3875,
  "currency": "NGN",
  "paidAt": "2024-12-20T15:45:00Z",
  "channel": "card",
  "message": "Payment verified successfully"
}
```

---

### 3. Process Cash Payment
**Endpoint**: `POST /payments/cash`  
**Description**: Record cash payment for a booking  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "bookingId": "booking-1"
}
```

**Response** (200):
```json
{
  "bookingId": "booking-1",
  "paymentMethod": "cash",
  "status": "completed",
  "processedAt": "2024-12-20T15:45:00Z",
  "message": "Cash payment recorded"
}
```

---

### 4. Get Payment History
**Endpoint**: `GET /payments/history`  
**Description**: Get user's payment history  
**Authentication**: Bearer Token (Required)  
**Query Parameters**: 
- `page` (optional): Pagination page
- `limit` (optional): Items per page

**Response** (200):
```json
{
  "data": [
    {
      "id": "pay-1",
      "bookingId": "booking-1",
      "amount": 3875,
      "currency": "NGN",
      "status": "success",
      "method": "card",
      "reference": "REF-1703088945000",
      "paidAt": "2024-12-20T15:45:00Z"
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10
}
```

---

### 5. Request Refund
**Endpoint**: `POST /payments/refund`  
**Description**: Request refund for a payment  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "paymentId": "pay-1",
  "reason": "Service not delivered as promised"
}
```

**Response** (200):
```json
{
  "refundId": "refund-1",
  "paymentId": "pay-1",
  "status": "processing",
  "reason": "Service not delivered as promised",
  "requestedAt": "2024-12-20T16:00:00Z",
  "estimatedCompletionDate": "2024-12-27T16:00:00Z"
}
```

---

## Provider/Driver Endpoints

### 1. Get Provider Vehicles
**Endpoint**: `GET /provider/vehicles`  
**Description**: Get list of vehicles for the provider/driver  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "data": [
    {
      "id": "vehicle-1",
      "type": "van",
      "name": "Delivery Van",
      "plateNumber": "ABC-123-XY",
      "capacity": "500kg",
      "image": "https://...",
      "pricePerKm": 150,
      "basePrice": 2000,
      "isActive": true,
      "providerId": "provider-1",
      "createdAt": "2024-01-10T10:00:00Z"
    }
  ]
}
```

---

### 2. Add Vehicle
**Endpoint**: `POST /provider/vehicles`  
**Description**: Add a new vehicle to provider's fleet  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "type": "van",
  "name": "Delivery Van",
  "plateNumber": "ABC-123-XY",
  "capacity": "500kg",
  "image": "base64_or_url",
  "pricePerKm": 150,
  "basePrice": 2000
}
```

**Response** (201):
```json
{
  "id": "vehicle-1",
  "type": "van",
  "name": "Delivery Van",
  "plateNumber": "ABC-123-XY",
  "capacity": "500kg",
  "image": "https://...",
  "pricePerKm": 150,
  "basePrice": 2000,
  "isActive": true,
  "providerId": "provider-1",
  "createdAt": "2024-01-10T10:00:00Z"
}
```

---

### 3. Update Vehicle
**Endpoint**: `PUT /provider/vehicles/{vehicleId}`  
**Description**: Update vehicle information  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `vehicleId` (string, required)

**Request Body**:
```json
{
  "name": "Updated Van Name",
  "capacity": "600kg",
  "pricePerKm": 160,
  "basePrice": 2100,
  "isActive": true
}
```

**Response** (200):
```json
{
  "id": "vehicle-1",
  "type": "van",
  "name": "Updated Van Name",
  "capacity": "600kg",
  "pricePerKm": 160,
  "basePrice": 2100,
  "isActive": true,
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

---

### 4. Delete Vehicle
**Endpoint**: `DELETE /provider/vehicles/{vehicleId}`  
**Description**: Remove a vehicle from provider's fleet  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `vehicleId` (string, required)

**Response** (200):
```json
{
  "message": "Vehicle deleted successfully",
  "deletedVehicleId": "vehicle-1"
}
```

---

### 5. Get Available Jobs
**Endpoint**: `GET /provider/jobs`  
**Description**: Get list of available delivery jobs  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `status` (optional): Filter by status (available, active, completed)
- `vehicleType` (optional): Filter by vehicle type

**Response** (200):
```json
{
  "data": [
    {
      "id": "booking-3",
      "customerId": "user-1",
      "customerName": "John Doe",
      "customerPhone": "+234 803 456 7890",
      "pickupLocation": {
        "address": "10 Ajose Adeogun Street, Victoria Island",
        "coordinates": {"lat": 6.4281, "lng": 3.4219}
      },
      "dropoffLocation": {
        "address": "5 Adeola Odeku Street, Victoria Island",
        "coordinates": {"lat": 6.4304, "lng": 3.4206}
      },
      "distance": 1.8,
      "price": 1090,
      "vehicleType": "van",
      "itemDescription": "Electronics - Laptop",
      "scheduledDate": "2024-12-26T16:00:00Z",
      "status": "available",
      "createdAt": "2024-12-26T09:15:00Z"
    }
  ]
}
```

---

### 6. Accept Job
**Endpoint**: `POST /provider/jobs/{jobId}/accept`  
**Description**: Accept an available job  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `jobId` (string, required)

**Request Body** (optional):
```json
{
  "vehicleId": "vehicle-1"
}
```

**Response** (200):
```json
{
  "id": "booking-3",
  "status": "accepted",
  "providerId": "provider-1",
  "vehicleId": "vehicle-1",
  "acceptedAt": "2024-12-26T09:20:00Z",
  "estimatedArrival": "15 mins",
  "message": "Job accepted successfully"
}
```

---

### 7. Complete Job
**Endpoint**: `POST /provider/jobs/{jobId}/complete`  
**Description**: Mark job as completed  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `jobId` (string, required)

**Request Body**:
```json
{
  "proofOfDelivery": "base64_image_or_url",
  "notes": "Delivered successfully"
}
```

**Response** (200):
```json
{
  "id": "booking-3",
  "status": "completed",
  "completedAt": "2024-12-26T09:45:00Z",
  "actualPrice": 1090,
  "message": "Job completed successfully"
}
```

---

### 8. Get Provider Earnings
**Endpoint**: `GET /provider/earnings`  
**Description**: Get earnings summary for provider  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `period` (optional): daily, weekly, monthly, yearly

**Response** (200):
```json
{
  "today": 3875,
  "week": 15400,
  "month": 58200,
  "total": 245600,
  "transactions": [
    {
      "id": "trans-1",
      "bookingId": "booking-1",
      "amount": 3875,
      "date": "2024-12-20T15:45:00Z",
      "status": "completed"
    }
  ]
}
```

---

### 9. Set Online Status
**Endpoint**: `POST /provider/status`  
**Description**: Set provider online/offline status  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "isOnline": true
}
```

**Response** (200):
```json
{
  "isOnline": true,
  "updatedAt": "2024-12-26T09:15:00Z",
  "message": "Status updated"
}
```

---

### 10. Get Active Jobs
**Endpoint**: `GET /provider/jobs?status=active`  
**Description**: Get provider's currently active jobs  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "data": [
    {
      "id": "job-1",
      "status": "in_progress",
      "customerId": "user-2",
      "distance": 4.5,
      "price": 2675,
      "pickupLocation": {...},
      "dropoffLocation": {...}
    }
  ]
}
```

---

### 11. Get Completed Jobs
**Endpoint**: `GET /provider/jobs?status=completed`  
**Description**: Get provider's completed jobs  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "data": [
    {
      "id": "job-5",
      "status": "completed",
      "customerId": "user-3",
      "income": 2000,
      "completedAt": "2024-12-25T15:00:00Z"
    }
  ]
}
```

---

## User Endpoints

### 1. Get User Profile
**Endpoint**: `GET /user/profile`  
**Description**: Get authenticated user's profile information  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "id": "user-1",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+234 803 456 7890",
  "avatar": "https://...",
  "userType": "customer",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

---

### 2. Update User Profile
**Endpoint**: `PUT /user/profile`  
**Description**: Update user profile information  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+234 803 456 7891",
  "avatar": "base64_image_or_url"
}
```

**Response** (200):
```json
{
  "id": "user-1",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+234 803 456 7891",
  "avatar": "https://...",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

---

### 3. Get Booking History
**Endpoint**: `GET /user/bookings`  
**Description**: Get user's booking history  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `page` (optional): Pagination page
- `limit` (optional): Items per page
- `status` (optional): Filter by status

**Response** (200):
```json
{
  "data": [
    {
      "id": "booking-1",
      "status": "completed",
      "distance": 12.5,
      "price": 3875,
      "createdAt": "2024-12-20T12:00:00Z"
    }
  ],
  "total": 45,
  "page": 1
}
```

---

### 4. Get Payment Methods
**Endpoint**: `GET /user/payment-methods`  
**Description**: Get user's saved payment methods  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "data": [
    {
      "id": "pm-1",
      "type": "card",
      "lastFour": "4242",
      "brand": "Visa",
      "expiryMonth": 12,
      "expiryYear": 2025,
      "isDefault": true,
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

---

### 5. Add Payment Method
**Endpoint**: `POST /user/payment-methods`  
**Description**: Add a new payment method  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "type": "card",
  "cardNumber": "4242424242424242",
  "expiryMonth": 12,
  "expiryYear": 2025,
  "cvv": "123",
  "cardholderName": "John Doe",
  "isDefault": true
}
```

**Response** (201):
```json
{
  "id": "pm-1",
  "type": "card",
  "lastFour": "4242",
  "brand": "Visa",
  "expiryMonth": 12,
  "expiryYear": 2025,
  "isDefault": true
}
```

---

### 6. Delete Payment Method
**Endpoint**: `DELETE /user/payment-methods/{paymentMethodId}`  
**Description**: Remove a payment method  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `paymentMethodId` (string, required)

**Response** (200):
```json
{
  "message": "Payment method deleted successfully"
}
```

---

### 7. Set Default Payment Method
**Endpoint**: `PUT /user/payment-methods/{paymentMethodId}/default`  
**Description**: Set a payment method as default  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `paymentMethodId` (string, required)

**Response** (200):
```json
{
  "message": "Default payment method updated"
}
```

---

### 8. Get User Statistics
**Endpoint**: `GET /user/statistics`  
**Description**: Get user's account statistics  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "totalBookings": 45,
  "completedBookings": 42,
  "cancelledBookings": 2,
  "inProgressBookings": 1,
  "totalSpent": 125400,
  "averageRating": 4.8,
  "savedAddresses": 3
}
```

---

### 9. Update Preferences
**Endpoint**: `PUT /user/preferences`  
**Description**: Update user preferences (notifications, language, etc.)  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "emailNotifications": true,
  "pushNotifications": true,
  "smsNotifications": false,
  "language": "en",
  "currency": "NGN"
}
```

**Response** (200):
```json
{
  "emailNotifications": true,
  "pushNotifications": true,
  "smsNotifications": false,
  "language": "en",
  "currency": "NGN",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

---

### 10. Get Notifications
**Endpoint**: `GET /user/notifications`  
**Description**: Get user's notifications  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `page` (optional): Pagination page
- `limit` (optional): Items per page
- `read` (optional): Filter by read status

**Response** (200):
```json
{
  "data": [
    {
      "id": "notif-1",
      "type": "booking_completed",
      "title": "Booking Completed",
      "message": "Your delivery has been completed",
      "read": false,
      "createdAt": "2024-12-20T16:00:00Z"
    }
  ],
  "total": 10,
  "unreadCount": 3
}
```

---

## Tracking Endpoints

### 1. Get Real-time Location
**Endpoint**: `GET /tracking/{bookingId}`  
**Description**: Get real-time driver location for a booking  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Response** (200):
```json
{
  "bookingId": "booking-1",
  "driverLocation": {
    "lat": 6.4331,
    "lng": 3.4289
  },
  "driverName": "Emmanuel Okafor",
  "driverPhone": "+234 803 456 7896",
  "driverRating": 4.9,
  "vehicleNumber": "DEF-456-XY",
  "vehicleType": "van",
  "estimatedArrival": "15 mins",
  "status": "on_the_way",
  "lastUpdated": "2024-12-20T15:30:00Z"
}
```

---

### 2. Get Trip Route
**Endpoint**: `GET /tracking/{bookingId}/route`  
**Description**: Get the planned route for a delivery  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Response** (200):
```json
{
  "bookingId": "booking-1",
  "route": [
    {"lat": 6.4281, "lng": 3.4219},
    {"lat": 6.435, "lng": 3.43},
    {"lat": 6.44, "lng": 3.445},
    {"lat": 6.4474, "lng": 3.47}
  ],
  "distance": 12.5,
  "duration": 25,
  "eta": "2024-12-20T15:45:00Z"
}
```

---

### 3. Send Message to Driver
**Endpoint**: `POST /tracking/{bookingId}/message`  
**Description**: Send a message to the driver  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Request Body**:
```json
{
  "message": "Please ring the bell when you arrive"
}
```

**Response** (200):
```json
{
  "bookingId": "booking-1",
  "message": "Please ring the bell when you arrive",
  "sentAt": "2024-12-20T15:35:00Z",
  "status": "delivered"
}
```

---

### 4. Call Driver
**Endpoint**: `POST /tracking/{bookingId}/call`  
**Description**: Initiate a call with the driver  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `bookingId` (string, required)

**Response** (200):
```json
{
  "bookingId": "booking-1",
  "driverPhone": "+234 803 456 7896",
  "callInitiated": true,
  "timestamp": "2024-12-20T15:36:00Z"
}
```

---

## Company Management Endpoints

### 1. Register Company
**Endpoint**: `POST /company/register`  
**Description**: Register a new company account  
**Authentication**: None

**Request Body**:
```json
{
  "enterpriseName": "Swift Logistics",
  "enterpriseDescription": "Leading logistics company",
  "enterpriseSize": "50-100",
  "contactName": "Admin User",
  "contactEmail": "admin@swiftlogistics.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phoneNumber": "+234 803 456 7900",
  "taxId": "TAX123456",
  "nin": "12345678901",
  "companyImage": "base64_or_url",
  "companyLogo": "base64_or_url",
  "cacDocument": "base64_or_url"
}
```

**Response** (201):
```json
{
  "id": "company-1",
  "enterpriseName": "Swift Logistics",
  "contactEmail": "admin@swiftlogistics.com",
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "message": "Company registered successfully"
}
```

---

### 2. Get Company Profile
**Endpoint**: `GET /company/profile`  
**Description**: Get company information  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "id": "company-1",
  "enterpriseName": "Swift Logistics",
  "enterpriseDescription": "Leading logistics company",
  "enterpriseSize": "50-100",
  "contactName": "Admin User",
  "contactEmail": "admin@swiftlogistics.com",
  "phoneNumber": "+234 803 456 7900",
  "companyImage": "https://...",
  "companyLogo": "https://...",
  "taxId": "TAX123456",
  "createdAt": "2024-01-10T10:00:00Z"
}
```

---

### 3. Update Company Profile
**Endpoint**: `PUT /company/profile`  
**Description**: Update company information  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "enterpriseDescription": "Updated description",
  "enterpriseSize": "100-200",
  "contactName": "New Admin",
  "companyImage": "base64_or_url",
  "companyLogo": "base64_or_url"
}
```

**Response** (200):
```json
{
  "id": "company-1",
  "enterpriseName": "Swift Logistics",
  "enterpriseDescription": "Updated description",
  "enterpriseSize": "100-200",
  "updatedAt": "2024-01-20T10:00:00Z"
}
```

---

### 4. Get Company Dashboard Stats
**Endpoint**: `GET /company/stats`  
**Description**: Get company dashboard statistics  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "activeJobs": 20,
  "onTrack": 80,
  "delayed": 23,
  "critical": 12,
  "totalVehicles": 6,
  "totalDrivers": 6,
  "totalEarnings": 125400,
  "monthlyEarnings": 58200,
  "weeklyEarnings": 15400
}
```

---

## Admin/Driver Management Endpoints

### 1. Get All Drivers (Company)
**Endpoint**: `GET /company/drivers`  
**Description**: Get list of drivers for a company  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `status` (optional): Filter by status (active, pending, inactive)
- `page` (optional): Pagination page
- `limit` (optional): Items per page

**Response** (200):
```json
{
  "data": [
    {
      "id": "driver-1",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "08012345678",
      "status": "active",
      "assignedVehicle": "vehicle-1",
      "rating": 4.9,
      "totalTrips": 120,
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "total": 6,
  "page": 1
}
```

---

### 2. Get Driver by ID
**Endpoint**: `GET /company/drivers/{driverId}`  
**Description**: Get detailed driver information  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `driverId` (string, required)

**Response** (200):
```json
{
  "id": "driver-1",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "08012345678",
  "nin": "12345678901",
  "licenseNumber": "DL123456",
  "licenseExpiry": "2025-12-31",
  "status": "active",
  "assignedVehicle": "vehicle-1",
  "rating": 4.9,
  "totalTrips": 120,
  "averageEarning": 3500,
  "lastTrip": "2024-12-20T15:45:00Z",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

---

### 3. Invite Driver
**Endpoint**: `POST /company/drivers/invite`  
**Description**: Send invitation to a driver  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "email": "newdriver@example.com",
  "name": "New Driver",
  "invitationMessage": "Join our fleet"
}
```

**Response** (201):
```json
{
  "id": "invite-1",
  "email": "newdriver@example.com",
  "status": "pending",
  "invitationLink": "https://app.domain.com/join/invite-1",
  "createdAt": "2024-12-20T10:00:00Z",
  "expiresAt": "2024-12-27T10:00:00Z"
}
```

---

### 4. Assign Vehicle to Driver
**Endpoint**: `POST /company/drivers/{driverId}/assign-vehicle`  
**Description**: Assign a vehicle to a driver  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `driverId` (string, required)

**Request Body**:
```json
{
  "vehicleId": "vehicle-1"
}
```

**Response** (200):
```json
{
  "driverId": "driver-1",
  "vehicleId": "vehicle-1",
  "assignedAt": "2024-12-20T10:00:00Z",
  "message": "Vehicle assigned successfully"
}
```

---

### 5. Remove Driver
**Endpoint**: `DELETE /company/drivers/{driverId}`  
**Description**: Remove a driver from the company  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `driverId` (string, required)

**Response** (200):
```json
{
  "message": "Driver removed successfully",
  "driverId": "driver-1"
}
```

---

### 6. Get All Company Vehicles
**Endpoint**: `GET /company/vehicles`  
**Description**: Get list of all company vehicles  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `status` (optional): Filter by status (available, in_transit, maintenance)
- `page` (optional): Pagination page

**Response** (200):
```json
{
  "data": [
    {
      "id": "vehicle-1",
      "type": "van",
      "name": "Van 001",
      "plateNumber": "ABC-123",
      "status": "in_transit",
      "assignedDriver": "driver-1",
      "capacity": "500kg",
      "createdAt": "2024-01-10T10:00:00Z"
    }
  ],
  "total": 6
}
```

---

### 7. Add Vehicle (Company)
**Endpoint**: `POST /company/vehicles`  
**Description**: Add a new vehicle to company fleet  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "type": "van",
  "name": "Van 001",
  "plateNumber": "ABC-123",
  "capacity": "500kg",
  "image": "base64_or_url",
  "pricePerKm": 150,
  "basePrice": 2000
}
```

**Response** (201):
```json
{
  "id": "vehicle-1",
  "type": "van",
  "name": "Van 001",
  "plateNumber": "ABC-123",
  "capacity": "500kg",
  "status": "available",
  "createdAt": "2024-12-20T10:00:00Z"
}
```

---

### 8. Update Vehicle (Company)
**Endpoint**: `PUT /company/vehicles/{vehicleId}`  
**Description**: Update vehicle information  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `vehicleId` (string, required)

**Request Body**:
```json
{
  "name": "Updated Van Name",
  "status": "maintenance",
  "capacity": "600kg"
}
```

**Response** (200):
```json
{
  "id": "vehicle-1",
  "name": "Updated Van Name",
  "status": "maintenance",
  "updatedAt": "2024-12-20T10:00:00Z"
}
```

---

### 9. Delete Vehicle (Company)
**Endpoint**: `DELETE /company/vehicles/{vehicleId}`  
**Description**: Remove a vehicle from company  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `vehicleId` (string, required)

**Response** (200):
```json
{
  "message": "Vehicle deleted successfully",
  "vehicleId": "vehicle-1"
}
```

---

### 10. Get Company Jobs
**Endpoint**: `GET /company/jobs`  
**Description**: Get all company jobs  
**Authentication**: Bearer Token (Required)  
**Query Parameters**:
- `status` (optional): Filter by status
- `page` (optional): Pagination

**Response** (200):
```json
{
  "data": [
    {
      "id": "job-1",
      "title": "Delivery to Marina",
      "status": "in_progress",
      "driver": "driver-1",
      "vehicle": "vehicle-1",
      "scheduledTime": "2:30 PM",
      "createdAt": "2024-12-20T14:00:00Z"
    }
  ],
  "total": 20
}
```

---

### 11. Get Company Wallet/Balance
**Endpoint**: `GET /company/wallet`  
**Description**: Get company wallet balance and transactions  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "balance": 125500.50,
  "totalEarnings": 245600,
  "totalPayouts": 120100,
  "transactions": [
    {
      "id": "trans-1",
      "type": "credit",
      "description": "Job Payment - Marina Delivery",
      "amount": 15000,
      "timestamp": "2024-12-20T14:30:00Z"
    }
  ]
}
```

---

### 12. Pay Driver (Company)
**Endpoint**: `POST /company/pay-driver`  
**Description**: Process payment to driver  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "driverId": "driver-1",
  "amount": 50000,
  "paymentMethod": "bank_transfer",
  "description": "Weekly salary"
}
```

**Response** (200):
```json
{
  "transactionId": "trans-1",
  "driverId": "driver-1",
  "amount": 50000,
  "status": "completed",
  "processedAt": "2024-12-20T10:00:00Z"
}
```

---

### 13. Top Up Company Wallet
**Endpoint**: `POST /company/wallet/topup`  
**Description**: Add funds to company wallet  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "amount": 100000,
  "paymentMethod": "card",
  "reference": "REF-1703088945000"
}
```

**Response** (200):
```json
{
  "transactionId": "trans-2",
  "amount": 100000,
  "newBalance": 225500.50,
  "status": "completed",
  "processedAt": "2024-12-20T10:00:00Z"
}
```

---

### 14. Withdraw from Company Wallet
**Endpoint**: `POST /company/wallet/withdraw`  
**Description**: Withdraw funds from company wallet  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "amount": 50000,
  "accountNumber": "1234567890",
  "bankCode": "033",
  "accountName": "Swift Logistics"
}
```

**Response** (200):
```json
{
  "transactionId": "trans-3",
  "amount": 50000,
  "newBalance": 175500.50,
  "status": "processing",
  "estimatedCompletion": "2024-12-22T10:00:00Z"
}
```

---

### 15. Get Company Settings
**Endpoint**: `GET /company/settings`  
**Description**: Get company settings and preferences  
**Authentication**: Bearer Token (Required)

**Response** (200):
```json
{
  "companyId": "company-1",
  "emailNotifications": true,
  "smsNotifications": true,
  "autoAssignDrivers": true,
  "defaultVehicleType": "van",
  "currency": "NGN",
  "timezone": "Africa/Lagos"
}
```

---

### 16. Update Company Settings
**Endpoint**: `PUT /company/settings`  
**Description**: Update company settings  
**Authentication**: Bearer Token (Required)

**Request Body**:
```json
{
  "emailNotifications": true,
  "smsNotifications": false,
  "autoAssignDrivers": false,
  "defaultVehicleType": "van"
}
```

**Response** (200):
```json
{
  "message": "Settings updated successfully",
  "updatedAt": "2024-12-20T10:00:00Z"
}
```

---

### 17. Get Driver Profile (As Company Admin)
**Endpoint**: `GET /company/drivers/{driverId}/profile`  
**Description**: Get detailed driver profile for admin  
**Authentication**: Bearer Token (Required)  
**Path Parameters**: `driverId` (string, required)

**Response** (200):
```json
{
  "id": "driver-1",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "08012345678",
  "status": "active",
  "totalTrips": 120,
  "completedTrips": 118,
  "cancelledTrips": 2,
  "rating": 4.9,
  "totalEarnings": 420000,
  "averageEarningPerTrip": 3500,
  "joinDate": "2024-01-15T10:00:00Z"
}
```

---

## Data Models & Structures

### User Model
```json
{
  "id": "string (unique user ID)",
  "email": "string (unique email)",
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "avatar": "string (URL or base64)",
  "userType": "user|provider|company_admin",
  "accountType": "individual|company|provider",
  "status": "active|inactive|suspended",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Booking Model
```json
{
  "id": "string (unique booking ID)",
  "userId": "string (customer user ID)",
  "providerId": "string (assigned provider ID) or null",
  "vehicleId": "string (assigned vehicle ID) or null",
  "pickupLocation": {
    "address": "string",
    "coordinates": {
      "lat": "number",
      "lng": "number"
    }
  },
  "dropoffLocation": {
    "address": "string",
    "coordinates": {
      "lat": "number",
      "lng": "number"
    }
  },
  "distance": "number (in kilometers)",
  "estimatedPrice": "number",
  "actualPrice": "number or null",
  "status": "pending|accepted|in_progress|completed|cancelled",
  "paymentStatus": "pending|paid|failed|refunded",
  "paymentMethod": "card|cash|wallet|transfer",
  "itemDescription": "string",
  "recipientName": "string",
  "recipientPhone": "string",
  "scheduledDate": "ISO 8601 timestamp",
  "completedDate": "ISO 8601 timestamp or null",
  "rating": "number (1-5) or null",
  "review": "string or null",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Vehicle Model
```json
{
  "id": "string (unique vehicle ID)",
  "type": "bike|van|pickup|truck",
  "name": "string",
  "plateNumber": "string (unique)",
  "capacity": "string (e.g., '500kg')",
  "image": "string (URL or base64)",
  "pricePerKm": "number",
  "basePrice": "number",
  "isActive": "boolean",
  "providerId": "string (owner provider ID)",
  "companyId": "string (company ID) or null",
  "assignedDriver": "string (driver ID) or null",
  "status": "available|in_transit|maintenance|inactive",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Driver/Provider Model
```json
{
  "id": "string (unique driver ID)",
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "nin": "string (National ID)",
  "licenseNumber": "string",
  "licenseExpiry": "ISO 8601 timestamp",
  "avatar": "string (URL or base64)",
  "status": "active|inactive|suspended|pending",
  "companyId": "string (company ID) or null",
  "assignedVehicles": ["string (vehicle IDs)"],
  "rating": "number (1-5)",
  "totalTrips": "number",
  "totalEarnings": "number",
  "averageRating": "number",
  "isOnline": "boolean",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Company Model
```json
{
  "id": "string (unique company ID)",
  "enterpriseName": "string",
  "enterpriseDescription": "string",
  "enterpriseSize": "string",
  "contactName": "string",
  "contactEmail": "string",
  "phoneNumber": "string",
  "taxId": "string",
  "nin": "string",
  "companyImage": "string (URL or base64)",
  "companyLogo": "string (URL or base64)",
  "cacDocument": "string (URL or base64)",
  "status": "active|inactive|suspended|pending_verification",
  "totalDrivers": "number",
  "totalVehicles": "number",
  "walletBalance": "number",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Payment Model
```json
{
  "id": "string (unique payment ID)",
  "userId": "string (payer user ID)",
  "bookingId": "string (associated booking ID)",
  "amount": "number",
  "currency": "string (e.g., 'NGN')",
  "status": "pending|success|failed|refunded",
  "method": "card|cash|wallet|transfer|ussd",
  "reference": "string (payment reference)",
  "description": "string",
  "metadata": "object",
  "paidAt": "ISO 8601 timestamp or null",
  "createdAt": "ISO 8601 timestamp"
}
```

### Job/Delivery Model
```json
{
  "id": "string (unique job ID)",
  "bookingId": "string (reference to booking)",
  "customerId": "string (customer ID)",
  "customerName": "string",
  "customerPhone": "string",
  "providerId": "string (assigned provider) or null",
  "vehicleId": "string (assigned vehicle) or null",
  "pickupLocation": {
    "address": "string",
    "coordinates": {"lat": "number", "lng": "number"}
  },
  "dropoffLocation": {
    "address": "string",
    "coordinates": {"lat": "number", "lng": "number"}
  },
  "distance": "number",
  "price": "number",
  "vehicleType": "string",
  "itemDescription": "string",
  "status": "available|accepted|in_progress|completed|cancelled",
  "scheduledDate": "ISO 8601 timestamp",
  "acceptedAt": "ISO 8601 timestamp or null",
  "completedAt": "ISO 8601 timestamp or null",
  "proofOfDelivery": "string (URL or base64) or null",
  "createdAt": "ISO 8601 timestamp"
}
```

---

## Vehicle Types Configuration

The app supports the following vehicle types with predefined pricing:

| Type | Name | Capacity | Base Price (₦) | Price/KM (₦) | Use Case |
|------|------|----------|-----------------|--------------|----------|
| bike | Motorcycle | 50kg | 500 | 50 | Quick small deliveries |
| van | Van | 500kg | 2,000 | 150 | Medium-sized deliveries |
| pickup | Pickup Truck | 1,000kg | 3,000 | 200 | Large items |
| truck | Large Truck | 5,000kg | 8,000 | 400 | Bulk deliveries |

---

## Booking Statuses

- **pending**: Waiting for provider to accept
- **accepted**: Provider has accepted the booking
- **in_progress**: Delivery is underway
- **completed**: Delivery has been completed
- **cancelled**: Booking was cancelled

---

## Payment Statuses

- **pending**: Payment initiated, waiting for confirmation
- **paid**: Payment successful
- **failed**: Payment failed
- **refunded**: Payment refunded to customer

---

## Payment Methods

- **card**: Credit/Debit card (Visa, Mastercard)
- **cash**: Cash payment on delivery
- **wallet**: Using app wallet balance
- **transfer**: Bank transfer
- **ussd**: USSD/Bank transfer

---

## Notification Types

- **booking_created**: New booking created
- **booking_accepted**: Provider accepted booking
- **booking_in_progress**: Delivery started
- **booking_completed**: Delivery completed
- **booking_cancelled**: Booking cancelled
- **payment_received**: Payment received
- **driver_arrived**: Driver has arrived
- **promotion**: Promotional message
- **system**: System notification

---

## Error Handling

All endpoints should return appropriate HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid/missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

**Error Response Format**:
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "fieldName": ["Error message for this field"]
  }
}
```

---

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <access_token>
```

Tokens should be JWT format and include user information in the payload:

```json
{
  "UserInfo": {
    "id": "user-1",
    "email": "john@example.com",
    "accountType": "individual"
  },
  "iat": 1703088945,
  "exp": 1703092545
}
```

---

## Summary Statistics

### Total Endpoints: 53+

### By Category:
- **Authentication**: 5 endpoints
- **Bookings**: 6 endpoints
- **Payments**: 5 endpoints
- **Provider/Driver**: 11 endpoints
- **User**: 10 endpoints
- **Tracking**: 4 endpoints
- **Company Management**: 12+ endpoints

### Key Resources:
- **Users**: Customers, Drivers, Company Admins
- **Bookings**: Orders/Deliveries
- **Vehicles**: Fleet management
- **Drivers**: Provider/Driver management
- **Payments**: Transaction handling
- **Companies**: B2B company accounts
- **Tracking**: Real-time delivery tracking
- **Jobs**: Available delivery jobs
- **Wallet**: Balance and transactions

---

## Important Notes for Backend Developer

1. **Authentication**: Implement JWT-based authentication with refresh token mechanism
2. **Rate Limiting**: Implement rate limiting on all endpoints to prevent abuse
3. **Data Validation**: Validate all input data server-side
4. **Pagination**: Implement pagination for list endpoints (default 10 items per page)
5. **Timestamps**: All timestamps should be in ISO 8601 format
6. **Location Services**: Integrate with Google Maps or similar service for distance calculation and route planning
7. **Real-time Updates**: Implement WebSocket support for real-time tracking updates
8. **File Uploads**: Support base64 and direct file uploads for images
9. **CORS**: Configure CORS properly for mobile app domain
10. **Database**: Consider the relationships between users, bookings, vehicles, drivers, and payments
11. **Notifications**: Implement push notification system for alerts
12. **Payment Integration**: Integrate with Paystack, Flutterwave, or similar for payment processing
13. **Wallet System**: Implement wallet balance management for companies and drivers
14. **Search**: Implement efficient search for locations, bookings, drivers
15. **Audit Logs**: Log all critical operations for audit purposes

---

## Notes

- All monetary values are in **Nigerian Naira (₦)** by default
- Distance measurements are in **kilometers**
- All timestamps use **ISO 8601** format
- Phone numbers use **E.164** format with country code
- Coordinates use **decimal degrees** (latitude, longitude)

---

**End of Documentation**

Generated: February 14, 2026
