const express = require("express");
const mysql = require("mysql2");

const app = express();
const port = 3000;

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    port:3306,
    user: "root",       // your MySQL username
    password: "Manthan123",       // your MySQL password
    database: "bus_booking_db", // will create later
     multipleStatements: true
});

db.connect((err) => {
    if (err) throw err;
    console.log("✅ MySQL Connected...");
});

// Create database if not exists
db.query("CREATE DATABASE IF NOT EXISTS bus_booking_db", (err) => {
    if (err) throw err;
    console.log("📦 Database ready");
});

// Use the database
db.changeUser({ database: "bus_booking_db" });

// Create tables
const createTables = `
CREATE TABLE IF NOT EXISTS Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS Buses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(50) NOT NULL,
    totalSeats INT NOT NULL,
    availableSeats INT NOT NULL
);

CREATE TABLE IF NOT EXISTS Bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT NOT NULL
);

CREATE TABLE IF NOT EXISTS Payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid DECIMAL(10, 2) NOT NULL,
    paymentStatus VARCHAR(50) NOT NULL
);
`

// Execute the queries
db.query(createTables, (err) => {
    if (err) throw err;
    console.log("📂 Tables created successfully");
});

app.get("/", (req, res) => {
    res.send("Bus Booking System API is running...");
});

app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
