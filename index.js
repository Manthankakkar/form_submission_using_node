const express = require("express");
const app = express();

// Import routers
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

// Mount routers
app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);


// Start server
app.listen(4000, () => {
  console.log("Server is running at port 4000");
});
