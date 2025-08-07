const express=require('express');

const path=require('path');

// const rootDir=require('../utils/pathUtils');

const homeController=require('../controllers/store')
const userRout=express.Router();

userRout.get('/',homeController.getIndex);

userRout.get('/bookings',homeController.getbooking);

userRout.get('/favourite',homeController.getfavourite);

userRout.get('/index',homeController.getHome);
  // res.sendFile(path.join(rootDir,'views','home.html'));
module.exports=userRout; 