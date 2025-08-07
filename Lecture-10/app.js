const express=require('express');
const bodyparser=require('body-parser');
const app=express();


app.use((req,res,next)=>{
  console.log("First dummy maleware",req.url,req.method);
  next();
})

app.use((req,res,next)=>{
  console.log("Second dummy maleware",req.url,req.method);
  next();
})

// app.use((req,res,next)=>{
//   console.log("Third middleware:",req.url,req.method);
//   res.send(`<h1> Welcome to complete coding </h1>`)
// })

app.get('/',(req,res,next)=>{
  console.log("Welcome to slase");
  res.send("Welcome to salase");
})

app.get('/contact-us',(req,res,next)=>{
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

app.use(bodyparser.urlencoded());

app.post('/contact-us',(req,res,next)=>{
  console.log("POST request is Coming", req.url,req.method,req.body);
res.send(`<h1>body parsed succesfully</h1>`);
})

const port=3004;
app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`)
});