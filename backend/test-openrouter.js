const axios = require('axios');

async function testOpenRouter() {
    try {
        console.log('🚀 Testing OpenRouter endpoint...');
        const response = await axios.post('http://localhost:5000/api/chat/openrouter', {
            message: 'Hi, who are you?',
            history: []
        });

        console.log('✅ Response received:');
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ Test failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testOpenRouter();
