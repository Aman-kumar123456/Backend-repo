// const http=require('http');


const fs=require('fs')
 const handler=(req,res)=>{
  console.log(req.url,req.method,req.headers);


  if(req.url==='/'){
    res.setHeader('Content-Type','text/html');
res.write(`
  <html>
  <head>
    <title>Complete coding</title>
  </head>
  <body>
    <div>
      <form action='/submit-details' method="POST">
        <label for='name'>Name</label>
        <input type='text' id='name' name='usernmae' placeholder='enter your name'/>
        <label for='male'>Male</label>
        <input type='radio' id='male' name='gender' value='male' />
        <label for='female'>Female</label>
        <input type='radio' id='female' name='gender' value='Female'/>
        <input type='submit'value='Submit'/>
      </form> 
    </div>
  </body>
</html>
  `);
  return res.end();
  }
  else if(req.url.toLowerCase()==='/submit-details' && req.method==='POST'){
const body=[];
req.on('data',chunk =>{
console.log(chunk);
body.push(chunk);
});
req.on('end',()=>{
 const bufferbody= Buffer.concat(body).toString();
 console.log(bufferbody);
const params=new URLSearchParams(bufferbody);
console.log(params);

const newObj=Object.fromEntries(params);
console.log(newObj);

fs.writeFile('user.txt',JSON.stringify(newObj) ,error=>{
console.log('User login successfully');
});
res.statusCode=302;
    res.setHeader('Location','/');
    return res.end();
})
  }else{
    res.setHeader('Content-Type','text/html');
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

  }
};

module.exports=handler;

// const port =3001;
// server.listen(port,()=>{
// console.log(`server running on Address: http://localhost:${port}`)
// })