const express=require('express');
// core module
// const path=require('path');
// const rootDir=require('../utils/pathUtils');
const Gethome= require('../controllers/auth');
const authrouter=express.Router();

authrouter.get('/login',Gethome.getauthlogin)
authrouter.post('/login',Gethome.postauthlogin)
authrouter.post('/logout',Gethome.postlogout)
authrouter.get('/signup',Gethome.getsignup)
authrouter.post('/signup',Gethome.postauthsignup)


exports.authrouter=authrouter;




