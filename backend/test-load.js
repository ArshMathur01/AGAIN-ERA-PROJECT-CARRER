const axios = require('axios');

const URL = 'http://localhost:5000/api/auth/login';
const NUM_REQUESTS = 100;
const CONCURRENCY = 10;

async function sendRequest(i) {
    try {
        const start = Date.now();
        const response = await axios.post(URL, {
            email: 'test@example.com',
            password: 'password123'
        });
        const end = Date.now();
        console.log(`Request ${i}: Status ${response.status}, Time ${end - start}ms`);
    } catch (error) {
        console.log(`Request ${i}: Status ${error.response ? error.response.status : 'Error'}, Message ${error.response ? error.response.data.message : error.message}`);
    }
}

async function runTest() {
    console.log(`Starting load test with ${NUM_REQUESTS} requests...`);
    const promises = [];
    for (let i = 0; i < NUM_REQUESTS; i++) {
        promises.push(sendRequest(i));
        if (promises.length >= CONCURRENCY) {
            await Promise.all(promises);
            promises.length = 0;
        }
    }
    await Promise.all(promises);
    console.log('Load test completed.');
}

runTest();
