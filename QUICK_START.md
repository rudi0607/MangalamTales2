# ShaadiAI Backend - Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## Installation Steps

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB service
mongod

# Or on Windows
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in `.env`

### 3. Configure Environment Variables

The `.env` file is already created. Update these values if needed:

```env
# Database - Update if using MongoDB Atlas
MONGO_URI=mongodb://localhost:27017/shaadiai

# JWT Secret - Change in production
JWT_SECRET=shaadiai_super_secret_jwt_key_change_in_production_2024

# Optional: Add these for full functionality
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### 4. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

You should see:
```
🚀 ShaadiAI Backend running on port 5000 in development mode
MongoDB Connected: localhost
```

## Testing the API

### 1. Health Check

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "ShaadiAI API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210"
  }'
```

Expected response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 4. Get User Profile (Protected Route)

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Register as Vendor

```bash
curl -X POST http://localhost:5000/api/vendors/register \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "businessName": "Dream Decorators",
    "serviceType": "Decoration",
    "description": "Professional wedding decoration services",
    "city": "Mumbai",
    "state": "Maharashtra",
    "phone": "9876543210",
    "email": "contact@dreamdecorators.com",
    "pricing": {
      "minPrice": 50000,
      "maxPrice": 500000
    },
    "culturalSpecialization": ["Punjabi", "Marathi", "All Cultures"],
    "yearsOfExperience": 5
  }'
```

### 6. Get All Vendors

```bash
# Get all approved vendors
curl http://localhost:5000/api/vendors

# Filter by city
curl "http://localhost:5000/api/vendors?city=Mumbai"

# Filter by service type
curl "http://localhost:5000/api/vendors?serviceType=Decoration"

# Filter by rating
curl "http://localhost:5000/api/vendors?rating=4"

# Pagination
curl "http://localhost:5000/api/vendors?page=1&limit=10"
```

### 7. Create Budget

```bash
curl -X POST http://localhost:5000/api/budgets \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "totalBudget": 1000000,
    "weddingDate": "2024-12-31",
    "allocations": {
      "venue": { "allocated": 250000 },
      "catering": { "allocated": 300000 },
      "photography": { "allocated": 100000 },
      "decoration": { "allocated": 100000 }
    }
  }'
```

### 8. Get AI Budget Recommendations

```bash
curl "http://localhost:5000/api/budgets/recommendations?totalBudget=1000000&guestCount=500&culture=Punjabi" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 9. Create Booking

```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "vendorId": "VENDOR_ID_HERE",
    "serviceType": "Decoration",
    "serviceDate": "2024-12-31",
    "serviceTime": "10:00 AM",
    "venue": {
      "name": "Grand Palace",
      "city": "Mumbai"
    },
    "guestCount": 500,
    "requirements": "Traditional Punjabi wedding decoration",
    "pricing": {
      "basePrice": 150000,
      "taxes": 27000,
      "totalAmount": 177000
    }
  }'
```

## Using Postman

1. Import the API endpoints into Postman
2. Create an environment with:
   - `base_url`: http://localhost:5000
   - `token`: (will be set after login)

3. For protected routes, add header:
   - Key: `Authorization`
   - Value: `Bearer {{token}}`

## Common Issues & Solutions

### Issue: MongoDB Connection Error
**Solution**: 
- Ensure MongoDB is running
- Check `MONGO_URI` in `.env`
- For Atlas, check network access and credentials

### Issue: Port Already in Use
**Solution**:
```bash
# Find process using port 5000
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # Mac/Linux

# Kill the process or change PORT in .env
```

### Issue: JWT Token Invalid
**Solution**:
- Token might be expired (default: 7 days)
- Login again to get new token
- Check `JWT_SECRET` matches in `.env`

### Issue: Validation Errors
**Solution**:
- Check required fields in request body
- Ensure data types match (numbers, strings, dates)
- Check email format and phone number (10 digits)

## API Documentation

For complete API documentation, see:
- `backend/README.md` - Full API reference
- `PROGRESS_SUMMARY.md` - Feature overview

## Next Steps

1. ✅ Backend is running
2. Test all endpoints with Postman/curl
3. Create admin user for vendor approval
4. Set up frontend to connect to API
5. Integrate payment gateway (Razorpay)
6. Set up AI chatbot (Dialogflow)

## Support

For issues or questions:
1. Check `backend/README.md`
2. Review error messages in console
3. Check MongoDB logs
4. Verify environment variables

## Production Deployment

Before deploying to production:
1. Change `JWT_SECRET` to a strong random string
2. Use MongoDB Atlas or production database
3. Set `NODE_ENV=production`
4. Configure proper CORS origins
5. Set up SSL/HTTPS
6. Add rate limiting
7. Set up monitoring and logging

---

**Happy Coding! 🚀**
