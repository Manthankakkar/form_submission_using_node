const express = require("express");
const app = express();
const fs=require("fs");
const productrouter = require("./routes/products");
app.use((req,res,next)=>{
    fs.appendFile("log.txt",`${req.method}request is made to ${req.url}\n`,()=>{
        next();

    });
})

app.use("/products",productrouter)
app.post("/categories",(req,res)=>{
    res.send("category has been added to the llist")

})
app.get("/categories",(req,res)=>{
    res.send("here is the list of all categories")

})
// Start the server
app.listen(4000, () => {
  console.log("Server is running at port 4000");
});
