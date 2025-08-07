const Home = require("../Models/home");


exports.getaddHome=(req,res,next)=>{
  console.log("Welcome to register form");
  res.render('host/addHome',{Tittle:'Add home'});
}

exports.postaddHome=(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  const home=new Home(req.body.HouseName,req.body.Photuul,req.body.Price,req.body.Lo,req.body.Location);
  home.save();


res.render('host/home-Added',{Tittle:'Home Added Sucessfully'});
}
// exports.registerhome=registerhome;



exports.getbooking=(req,res,next)=>{
   res.render('store/booking',{Tittle:'Show booking'});
}

exports.gethostHome=(req,res,next)=>{
  Home.fetchAll((registerhome)=>{
    res.render('host/host-home-list',{registerhome:registerhome , Tittle:'host Home page'})
  });
}