function logOperation(message) {
    console.log(`📢 ${new Date().toISOString()} - ${message}`);
}

module.exports = { logOperation };
