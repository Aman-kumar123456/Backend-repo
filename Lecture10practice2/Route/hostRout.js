const express=require('express');

const hostrouter=express.Router();

hostrouter.get('/',(req,res,next)=>{
  hostrouter.get('/contact-us',(req,res,next)=>{
    console.log("Welcome to contact us");
    res.send(`<html>
    <head>
      <title>
        contact-us
      </title>
    </head>
    <body>
      <form action='/contact-us' method="POST">
        <input type='text' placeholder='Enter your Name' name='Name'/>
        <input type='text' placeholder='Enter your Email' name='gmail'/>
        <input type='submit' value='submit'/>
      </form>
    </body>
  </html>`);
  })
  // app.use(bodyparser.urlencoded());
  
  hostrouter.post('/contact-us',(req,res,next)=>{
    console.log("POST request is Coming",req.body);
  res.send(`<h1>We will contact you earlier</h1>`);
  })
})

module.exports=hostrouter;


