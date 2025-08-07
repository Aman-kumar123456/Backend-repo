const express=require('express');
// const bodyparser=require('body-parser');
const path=require('path');

// const Errorcontroller=require('./controllers/homes')

const rootDir=require('./utils/pathUtils');
const userrouter=require('./Route/userRout');
const {hostrouter} =require('./Route/hostRout');
const {mongoConnect} = require('./utils/databaseUtil');

const app=express();
app.set('view engine','ejs');
app.set('views','views');

app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
})
app.use(express.urlencoded());

app.use(userrouter);
app.use(hostrouter);

app.use((req,res,next)=>{
  res.status(404).render('404',{Tittle:'404 Error'});
});

const port=3004;
mongoConnect(()=>{
app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`);
});
})