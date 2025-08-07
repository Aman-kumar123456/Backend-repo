const http=require('http');
const Sumserver=require('./Calculator');

const server=http.createServer(Sumserver);

const port=3004;
server.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`)
});