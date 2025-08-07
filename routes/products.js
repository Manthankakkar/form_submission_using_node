const express=require("express")
const productrouter=express.Router()
productrouter.get("/",(req,res)=>{
    res.send("here is the list of all prodcuts")

})
productrouter.post("/",(req,res)=>{
    res.send("here is the list of all prodcuts")

})

module.exports=productrouter