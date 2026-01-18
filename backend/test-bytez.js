const axios = require('axios');

async function testBytez() {
    console.log('🚀 Testing Bytez AI Endpoint...');

    try {
        const response = await axios.post('http://localhost:5000/api/chat/bytez', {
            message: 'Hello, who are you?',
            history: []
        });

        console.log('✅ Response received:');
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ Test failed:');
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            console.error('Data:', error.response.data);
        } else {
            console.error(error.message);
        }

        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n💡 Tip: Make sure the backend server is running on port 5000.');
        }
    }
}

testBytez();
