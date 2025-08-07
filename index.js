const express = require("express");
const app = express();
const fs=require("fs");
const libraryrouter = require("./routes/products");


app.use("/library",libraryrouter)

// Start the server
app.listen(4000, () => {
  console.log("Server is running at port 4000");
});
