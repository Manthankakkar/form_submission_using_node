const express=require('express')
const homerouter=express.Router()

homerouter.get("/",(req,res)=>{
    res.send("Welcome to the Student & Course Portal AP")
})
module.exports=homerouter