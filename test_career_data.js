const careerData = require('./js/career-data.js');
console.log(`Total Careers: ${careerData.length}`);
if (careerData.length > 550) {
    console.log("SUCCESS: Career count is sufficient.");
} else {
    console.log("FAILURE: Career count is too low.");
}
