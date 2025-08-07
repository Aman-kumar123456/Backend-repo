const express=require('express');
// core module
// const path=require('path');
// const rootDir=require('../utils/pathUtils');
const Gethome= require('../controllers/host');
const hostrouter=express.Router();

hostrouter.get('/add-home',Gethome.getaddHome)
// app.use(bodyparser.urlencoded());

hostrouter.post('/host/add-home',Gethome.postaddHome);


hostrouter.get('/host/host-home-list',Gethome.gethostHome);

hostrouter.get('/host/edit-home/:homeid',Gethome.geteditHome);

hostrouter.post('/host/edit-home',Gethome.posteditHome);

hostrouter.post('/host/delete-home/:homeid',Gethome.postdeletehome);

exports.hostrouter=hostrouter;



