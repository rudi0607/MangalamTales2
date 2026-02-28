const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function createTestUser() {
  try {
    console.log('Creating test user...');

    const response = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Test User',
      email: 'test@example.com',
      password: 'testpassword123',
      phone: '9876543210'
    });

    console.log('✅ Test user created successfully:', response.data);
  } catch (error) {
    if (error.response?.data?.error?.includes('already exists')) {
      console.log('✅ Test user already exists');
    } else {
      console.error('❌ Failed to create test user:', error.response?.data || error.message);
    }
  }
}

createTestUser();
