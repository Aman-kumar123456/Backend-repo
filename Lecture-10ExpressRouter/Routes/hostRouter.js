const path=require('path');
const express=require('express');

const rootDir=require('./utils/pathUtils');
const hostRouter=express.Router();

hostRouter.get('/host/add-home',(req,res,next)=>{

  res.sendFile(path.join(rootDir,'views','addhome.html'));
})

// app.use(bodyparser.urlencoded());

hostRouter.post('/host/add-home',(req,res,next)=>{
  console.log(req.url,req.method,req.body);
  res.sendFile(path.join(rootDir,'views','homeadded.html'))
})

module.exports=hostRouter;