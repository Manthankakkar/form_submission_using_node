function handleError(res, error, message) {
    console.error(`❌ ${message}:`, error.message);
    res.status(500).json({ error: message });
}

module.exports = { handleError };
