// Test script for payment integration
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test payment endpoints
async function testPaymentIntegration() {
  console.log('🧪 Testing Payment Integration...\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data.message);

    // Test 2: Test payment endpoint without auth (should fail)
    console.log('\n2. Testing payment endpoint without authentication...');
    try {
      await axios.post(`${BASE_URL}/payment/create-order`, { amount: 100 });
      console.log('❌ Should have failed without authentication');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Authentication check passed');
      } else {
        console.log('❌ Unexpected error:', error.response?.data);
      }
    }

    // Test 3: Test payment service structure
    console.log('\n3. Testing payment service structure...');
    const fs = require('fs');
    const path = require('path');

    const paymentServicePath = path.join(__dirname, 'frontend/src/services/paymentService.js');
    if (fs.existsSync(paymentServicePath)) {
      const paymentService = fs.readFileSync(paymentServicePath, 'utf8');
      const requiredFunctions = ['createOrder', 'verifyPayment', 'generateInvoice', 'getPaymentStatus'];

      let functionsFound = 0;
      requiredFunctions.forEach(func => {
        if (paymentService.includes(`export const ${func}`) || paymentService.includes(`${func}:`)) {
          functionsFound++;
        }
      });

      if (functionsFound === requiredFunctions.length) {
        console.log('✅ Payment service has all required functions');
      } else {
        console.log(`❌ Payment service missing ${requiredFunctions.length - functionsFound} functions`);
      }
    } else {
      console.log('❌ Payment service file not found');
    }

    // Test 4: Check if Razorpay script is included in frontend
    console.log('\n4. Checking Razorpay integration in frontend...');
    const indexHtmlPath = path.join(__dirname, 'frontend/public/index.html');
    if (fs.existsSync(indexHtmlPath)) {
      const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
      if (indexHtml.includes('checkout.razorpay.com')) {
        console.log('✅ Razorpay script found in index.html');
      } else {
        console.log('⚠️  Razorpay script not found in index.html (may need manual addition)');
      }
    }

    // Test 5: Check backend payment controller
    console.log('\n5. Checking payment controller structure...');
    const paymentControllerPath = path.join(__dirname, 'backend/controllers/paymentController.js');
    if (fs.existsSync(paymentControllerPath)) {
      const paymentController = fs.readFileSync(paymentControllerPath, 'utf8');
      const requiredExports = ['createRazorpayOrder', 'verifyPayment', 'generateInvoice', 'getPaymentStatus'];

      let exportsFound = 0;
      requiredExports.forEach(exp => {
        if (paymentController.includes(`exports.${exp}`)) {
          exportsFound++;
        }
      });

      if (exportsFound === requiredExports.length) {
        console.log('✅ Payment controller has all required exports');
      } else {
        console.log(`❌ Payment controller missing ${requiredExports.length - exportsFound} exports`);
      }

      // Check for lazy loading
      if (paymentController.includes('getRazorpayInstance')) {
        console.log('✅ Razorpay lazy initialization implemented');
      } else {
        console.log('❌ Razorpay lazy initialization not found');
      }
    }

    console.log('\n🎉 Payment integration testing completed!');
    console.log('\n📋 Next steps:');
    console.log('1. Set up Razorpay credentials in .env file');
    console.log('2. Test actual payment flow with valid credentials');
    console.log('3. Test invoice generation');
    console.log('4. Test cart checkout integration');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testPaymentIntegration();
