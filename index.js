const express = require("express");
const app = express();



app.get("/welcome/:username",(req,res)=>{
    const username=req.params.username
    const age=req.query.age
    const height=req.query.height
    res.send(`Hi ${username},welcome to the page
        i know your age is ${age} and your height is ${height}`)
})
// Start the server
app.listen(4000, () => {
  console.log("Server is running at port 4000");
});
