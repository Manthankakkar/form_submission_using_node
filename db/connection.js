const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "Manthan123",
    database: "bus_booking_db"
});

connection.connect((err) => {
    if (err) {
        console.error("❌ DB connection failed:", err.message);
    } else {
        console.log("✅ Connected to MySQL Database");
    }
});

module.exports = connection;
