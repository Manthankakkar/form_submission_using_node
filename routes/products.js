const express=require("express")
const libraryrouter=express.Router()
libraryrouter.get("/",(req,res)=>{
    res.send("here is the list of all books")

})
libraryrouter.post("/",(req,res)=>{
    res.send("book has been added")

})

module.exports=libraryrouter