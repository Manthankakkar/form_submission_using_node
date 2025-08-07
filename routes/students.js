const express=require('express')
const studentrouter=express.Router()


studentrouter.get("/",(req,res)=>{
    res.send("Welcome to the Student & Course Portal AP")
})
module.exports=homerouter