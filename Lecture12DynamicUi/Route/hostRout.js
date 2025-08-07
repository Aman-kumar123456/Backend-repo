const express=require('express');
// core module
const path=require('path');
const rootDir=require('../utils/pathUtils');
const hostrouter=express.Router();

hostrouter.get('/add-home',(req,res,next)=>{
  console.log("Welcome to register form");
  res.render('addHome',{Tittle:'Add home'});
})
// app.use(bodyparser.urlencoded());


const registerhome=[];

hostrouter.post('/add-home',(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  registerhome.push(req.body);
res.render('homeAdded',{Tittle:'Home Added Sucessfully'});
});

exports.hostrouter=hostrouter;
exports.registerhome=registerhome;



