const express = require("express");
const app = express();
const fs=require("fs")
app.use((req,res,next)=>{
    fs.appendFile("log.txt",`${req.method}request is made to ${req.url}\n`,()=>{
        next();

    });
})

app.get("/products",(req,res)=>{
    res.send("here is the list of all prodcuts")

})
app.post("/products",(req,res)=>{
    res.send("product is added to the list")

})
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
