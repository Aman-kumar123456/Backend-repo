const sumhandle=require('./Sum')
const Sumserver=(req,res)=>{
  console.log(req.url,req.method);
   if(req.url==='/'){
    res.setHeader('Content-Type','text/html');
    res.write(`<html>
      <body>
       <h1>Welcome</h1>
    <a href='/Calculator'>Go to calculator</a> 
    </body>
      </html>`)
    return res.end ();
  }else if(req.url==='/Calculator'){
    res.setHeader('Content-Type','text/html');
res.write(`<html>
  <body>
  <form action='/calculate-result' method='POST'>
   <input type='text' placeholder='Enter number' name='first'/>
  <input type='text' placeholder='Enter number' name='second'/>
  <input type='submit' value='submit'/>
  </form>
  </body>
  </html>`)
  return res.end();
  }else if(req.url==='/calculate-result' && req.method==='POST'){
 return sumhandle(req,res);
  }
  res.setHeader('Content-Type','text/html');
    res.write(`<html>
      <body>
       <h1> 404 error</h1>
    <a href='/'>Go to HomePage</a> 
    </body>
      </html>`)
    return res.end ();
  }

  module.exports=Sumserver;
// const PORT=3000;
// server.listen(PORT,()=>{
// console.log(`server running on Address: http://localhost:${PORT}`)
// });