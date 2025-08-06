const express=require("express")
const app=express()
const server=app.listen(3000,()=>{
    console.log("server is running and ready to listen on port 3000!")
})