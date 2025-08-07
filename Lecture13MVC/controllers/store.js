const Home = require("../Models/home");


// exports.registerhome=registerhome;


exports.getHome=(req,res,next)=>{
  Home.fetchAll((registerhome)=>{
    res.render('store/home-list',{registerhome:registerhome , Tittle:'Home page'})
  });
}

  exports.getIndex=(req,res,next)=>{
  Home.fetchAll((registerhome)=>{
    res.render('store/index',{registerhome:registerhome , Tittle:'airbnb Home'})
  });
  // console.log(registerhome );  
  // console.log("Welcome to airbnb");
  // res.render('home',{registerhome:registerhome , Tittle:'Home page'})}
 

//  exports.ErrorController= (req,res,next)=>{
//   res.status(404).render('404',{Tittle:'404 Error'});
}


exports.getbooking=(req,res,next)=>{
   res.render('store/booking',{Tittle:'Show booking'});
}

exports.getfavourite=(req,res,next)=>{
Home.fetchAll((registerhome)=>{
    res.render('store/favourite-list',{registerhome:registerhome , Tittle:'favourite'})
  });
}