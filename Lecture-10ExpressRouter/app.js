const path=require('path');
const express=require('express');
// const bodyparser=require('body-parser');
const userRouter=require('./Routes/userRouter');

const hostRouter=require('./Routes/hostRouter');
const rootDir=require('./utils/pathUtils');
const app=express();


app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
})

app.use(express.urlencoded());
app.use(userRouter);
app.use(hostRouter);

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(rootDir,'views','4040.html'));
})

const port=3004;
app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`)
});