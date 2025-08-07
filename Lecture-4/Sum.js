const sumhandler=(req,res)=>{
console.log(req.url,req.method);

const body=[];
req.on('data',chunk=>{
  console.log(chunk);
body.push(chunk);
})
req.on('end',()=>{
  Buffer.concat(body).toString();
console.log(buffferbody);
const params=new URLSearchParams(buffferbody);
console.log(params);
const paramsdata=Object.fromEntries(params);
const result=paramsdata.first+paramsdata.second;
console.log(result);
})
}

module.exports=sumhandler;