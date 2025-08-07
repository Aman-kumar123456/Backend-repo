const http=require('http');
// const testsyntax=require('./syntax');
// const runtime=require('./Runtime');
const logical=require('./logical')
 const server=http.createServer((req,res)=>{
  console.log(req);
  // testsyntax();
  // runtime();
  logical();
 });
const port =3003;
server.listen(port,()=>{
console.log(`server running on Address:http://localhost:${port}`)
});
