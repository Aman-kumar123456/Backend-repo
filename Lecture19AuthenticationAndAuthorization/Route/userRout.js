const express=require('express');

const path=require('path');

// const rootDir=require('../utils/pathUtils');

const homeController=require('../controllers/store')
const userRout=express.Router();

userRout.get('/',homeController.getIndex);

userRout.get('/store/bookings',homeController.getbooking);

userRout.get('/favourite',homeController.getfavourite);

userRout.get('/store/index',homeController.getHome);


userRout.get('/homes/:homeid',homeController.getHomedetails);

userRout.post('/favourite',homeController.getHomefavourite);

userRout.post('/favourite/delete/:homeid',homeController.getremovefavourite);
  // res.sendFile(path.join(rootDir,'views','home.html'));
module.exports=userRout; 