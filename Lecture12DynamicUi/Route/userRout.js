const express=require('express');

const path=require('path');

// const rootDir=require('../utils/pathUtils');
const { registerhome } = require('./hostRout');

const userrouter=express.Router();

userrouter.get('/',(req,res,next)=>{
  console.log(registerhome);  
  console.log("Welcome to airbnb");
  res.render('home',{registerhome:registerhome , Tittle:'Home page'});
  // res.sendFile(path.join(rootDir,'views','home.html'));

})
module.exports=userrouter;