const express=require('express');
// core module
// const path=require('path');
// const rootDir=require('../utils/pathUtils');
const Gethome= require('../controllers/host');
const hostrouter=express.Router();

hostrouter.get('/add-home',Gethome.getaddHome)
// app.use(bodyparser.urlencoded());

hostrouter.post('/add-home',Gethome.postaddHome);


hostrouter.get('/host-home-list',Gethome.gethostHome);
exports.hostrouter=hostrouter;



