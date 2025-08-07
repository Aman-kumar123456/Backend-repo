
const handler=require('./user');
const express=require('express');


const app=express();

app.use("/",(req,res,next)=>{
console.log("Came in first middleware",req.url,req.method);
next();
}) 

app.use("/submit-details",(req,res,next)=>{
  console.log("Came in Second middleware",req.url,req.method);
  res.send("<p>Welcome to Complete coding</p>")
  })


const port=3004;
app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`)
});