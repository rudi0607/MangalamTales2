// Enhanced payment testing with authentication
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test user credentials (using sample data from seed.js)
const testUser = {
  email: 'user@sample.com',
  password: 'user123'
};

let authToken = '';
let testOrderId = '';

async function testAuthenticatedPayment() {
  console.log('🔐 Testing Authenticated Payment Endpoints...\n');

  try {
    // Step 1: Login to get authentication token
    console.log('1. Logging in test user...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, testUser);
    authToken = loginResponse.data.token;
    console.log('✅ Login successful, token received');

    // Set authorization header for subsequent requests
    const config = {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    };

    // Step 2: Test payment order creation
    console.log('\n2. Testing payment order creation...');
    try {
      const orderResponse = await axios.post(`${BASE_URL}/payment/create-order`, {
        amount: 1000, // ₹10.00
        currency: 'INR'
      }, config);

      console.log('✅ Payment order created successfully');
      console.log('   Order ID:', orderResponse.data.order.id);
      console.log('   Amount:', orderResponse.data.order.amount);
      console.log('   Currency:', orderResponse.data.order.currency);

      // Step 3: Test payment status endpoint
      console.log('\n3. Testing payment status endpoint...');
      // First create a test order to get an orderId
      const testOrderResponse = await axios.post(`${BASE_URL}/cart/checkout`, {
        deliveryAddress: {
          street: 'Test Street',
          city: 'Test City',
          state: 'Test State',
          pincode: '123456',
          country: 'India'
        },
        specialInstructions: 'Test order for payment testing'
      }, config);

      if (testOrderResponse.data.order) {
        testOrderId = testOrderResponse.data.order._id;
        console.log('✅ Test order created for status testing');

        const statusResponse = await axios.get(`${BASE_URL}/payment/status/${testOrderId}`, config);
        console.log('✅ Payment status retrieved:', statusResponse.data.paymentStatus);
      }

    } catch (error) {
      console.log('❌ Payment order creation failed:', error.response?.data?.message || error.message);
      console.log('   This might be due to missing Razorpay credentials in .env file');
    }

    // Step 4: Test invoice generation (if order exists)
    if (testOrderId) {
      console.log('\n4. Testing invoice generation...');
      try {
        const invoiceResponse = await axios.get(`${BASE_URL}/payment/invoice/${testOrderId}`, {
          ...config,
          responseType: 'blob'
        });
        console.log('✅ Invoice generated successfully');
      } catch (error) {
        console.log('❌ Invoice generation failed:', error.response?.data?.message || error.message);
      }
    }

    // Step 5: Test payment verification (mock data)
    console.log('\n5. Testing payment verification endpoint...');
    try {
      // This will fail with invalid signature, but tests the endpoint
      await axios.post(`${BASE_URL}/payment/verify`, {
        razorpay_order_id: 'order_test123',
        razorpay_payment_id: 'pay_test123',
        razorpay_signature: 'invalid_signature',
        orderId: testOrderId || 'test_order_id'
      }, config);
      console.log('❌ Verification should have failed with invalid signature');
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Payment verification correctly rejected invalid signature');
      } else {
        console.log('❌ Unexpected verification error:', error.response?.data?.message || error.message);
      }
    }

    console.log('\n🎉 Authenticated payment testing completed!');

  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 404) {
      console.log('❌ Authentication failed. You may need to register the test user first.');
      console.log('   Try registering at http://localhost:3000/register with:');
      console.log('   Email:', testUser.email);
      console.log('   Password:', testUser.password);
    } else {
      console.error('❌ Test failed:', error.message);
    }
  }
}

// Run the authenticated test
testAuthenticatedPayment();
