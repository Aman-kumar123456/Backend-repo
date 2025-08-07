const express=require('express');

const userrouter=express.Router();

userrouter.get('/',(req,res,next)=>{
  console.log("Welcome to airbnb");
  res.send("Welcome to airbnb");
})
module.exports=userrouter;