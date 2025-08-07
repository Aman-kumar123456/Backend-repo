const express=require('express');
// const bodyparser=require('body-parser');
const userrouter=require('./Route/userRout');
const hostrouter =require('./Route/hostRout');
const app=express();
app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
})
app.use(express.urlencoded());
app.use(userrouter);
app.use(hostrouter);
// app.get('/',(req,res,next)=>{
//   console.log("Welcome to slase");
//   res.send("Welcome to salase");
// })
// app.get('/contact-us',(req,res,next)=>{
//   console.log("Welcome to contact us");
//   res.send(`<html>
//   <head>
//     <title>
//       contact-us
//     </title>
//   </head>
//   <body>
//     <form action='/contact-us' method="POST">
//       <input type='text' placeholder='Enter your Name' name='Name'/>
//       <input type='text' placeholder='Enter your Email' name='gmail'/>
//       <input type='submit' value='submit'/>
//     </form>
//   </body>
// </html>`);
// })
// // app.use(bodyparser.urlencoded());

// app.post('/contact-us',(req,res,next)=>{
//   console.log("POST request is Coming",req.body);
// res.send(`<h1>We will contact you earlier</h1>`);
// })

const port=3004;
app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`)
});