const express=require('express');
// const bodyparser=require('body-parser');
const path=require('path');
const session=require('express-session');
const mongodbstore=require('connect-mongodb-session')(session);

// const Errorcontroller=require('./controllers/homes')

const rootDir=require('./utils/pathUtils');
const userrouter=require('./Route/userRout');
const {hostrouter} =require('./Route/hostRout');
const { default: mongoose } = require('mongoose');
const { authrouter } = require('./Route/authRout');

const DB_PATH="mongodb+srv://2201020929:root@completecoding.njorx1u.mongodb.net/airbnb?retryWrites=true&w=majority&appName=completecoding"

const app=express();
app.set('view engine','ejs');
app.set('views','views');

app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
})

const store=new mongodbstore({
uri:DB_PATH,
collection:'sessions'
})
app.use(express.urlencoded());

app.use(session({
secret:'Knowledge AI with complete coding',
resave:'false',
saveUninitialized:true,
store
}));

app.use((req,res,next)=>{
  console.log("cookie check middleware",req.get('Cookie'));
  req.isLoggedIn=req.session.isLoggedIn;
  next();
})
app.use(authrouter);
app.use("/store",(req,res,next)=>{
  if(req.isLoggedIn){
    next();
  }else{
    res.redirect("/login");
  }
})
app.use(userrouter);
app.use("/host",(req,res,next)=>{
  if(req.isLoggedIn){
    next();
  }else{
    res.redirect("/login");
  }
})
app.use(hostrouter);

app.use((req,res,next)=>{
  res.status(404).render('404',{Tittle:'404 Error',
    isLoggedIn:req.isLoggedIn});
});

const port=3004;
mongoose.connect(DB_PATH).then(()=>{
  console.log('Connected to Mongo');
  app.listen(port,()=>{
  console.log(`server running on Address: http://localhost:${port}`);
});
}).catch(err=>{
  console.log('Error while connecting to Mongo:',err);
})