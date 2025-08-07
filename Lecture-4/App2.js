const http=require('http');

 const server=http.createServer((req,res)=>{
  console.log(req.url,req.method,req.headers);


  if(req.url==='/'){
    res.setHeader('Content-Type','text/html');
res.write(`
  <html>

  <head>
    <title>Complete coding</title>
  </head>
  <body>
    <h1>Welcome to home</h1>
  </body>
</html>
`);
return res.end();
  } else if(req.url==='/product'){
res.setHeader('Content-Type','text/html');
res.write(`
  <html>

  <head>
    <title>Complete coding</title>
  </head>
  <body>
    <h1>Welcome to product</h1>
  </body>
</html>
`);
  return res.end();
}
else if(req.url==='/men'){
res.setHeader('Content-Type','text/html');
res.write(`
   <html>

  <head>
    <title>Complete coding</title>
  </head>
  <body>
    <h1>Welcome to men</h1>
  </body>
</html>
  `);
  return res.end();
  }
  res.setHeader('Content-Tye','text/html');
  res.write(`
      <html>
  <head>
    <title>Complete coding</title>
  </head>
  <body>
    <h1>Wrong page</h1>
  </body>
</html>
    `);
    return res.end();
});


const port =3001;
server.listen(port,()=>{
console.log(`server running on Address: http://localhost:${port}`)
});