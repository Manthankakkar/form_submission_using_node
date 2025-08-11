const express = require("express");
const bodyParser = require("body-parser");
const { sequelize, User, Bus } = require("./models");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);

// Insert sample data
(async () => {
  await sequelize.sync({ force: true });
  await User.bulkCreate([
    { name: "John Doe", email: "john@example.com", phone: "1234567890" },
    { name: "Jane Smith", email: "jane@example.com", phone: "9876543210" },
    { name: "Mike Ross", email: "mike@example.com", phone: "5551234567" }
  ]);
  await Bus.bulkCreate([
    { busNumber: "BUS101", totalSeats: 40, availableSeats: 25 },
    { busNumber: "BUS202", totalSeats: 50, availableSeats: 8 }
  ]);
})();

app.listen(3000, () => console.log("Server running on port 3000"));
