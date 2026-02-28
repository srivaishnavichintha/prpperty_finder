const fs = require('fs');
const path = require('path');

const reportPath = path.join(__dirname, '../test-results/integration-report.json');
const summaryPath = path.join(__dirname, '../test-results/geospatial-test-summary.json');

if (fs.existsSync(reportPath)) {
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const summary = {
        totalTests: report.numTotalTests,
        passed: report.numPassedTests,
        failed: report.numFailedTests,
        timestamp: new Date().toISOString(),
        geospatialStatus: report.numFailedTests === 0 ? "PASSED" : "FAILED"
    };
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
    console.log("Geospatial summary generated successfully.");
}