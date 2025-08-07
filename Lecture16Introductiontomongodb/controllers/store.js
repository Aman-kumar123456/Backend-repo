const favourite = require("../Models/favourite");
const Home = require("../Models/home");


// exports.registerhome=registerhome;


exports.getHome=(req,res,next)=>{
 Home.fetchAll().then(registerhome=>{
    res.render('store/home-list',{registerhome:registerhome , Tittle:'Home page'})
  });
}

  exports.getIndex=(req,res,next)=>{
  Home.fetchAll().then(registerhome=>{
 res.render('store/index',{registerhome:registerhome , Tittle:'airbnb Home'})
  }) 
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
  favourite.getFavourite().then(favouriteHome => {
    favouriteHome=favouriteHome.map(fav=>fav.homeId);
  Home.fetchAll().then(registerhome=>{
    console.log(favouriteHome,registerhome)
     const favouritieHOME= registerhome.filter(home=>favouriteHome.includes(home._id.toString())); 
    res.render('store/favourite-list',{favouritieHOME:favouritieHOME , Tittle:'favourite'})
  });
  })
}



exports.getHomedetails=(req,res,next)=>{
 const homeid=req.params.homeid ;
 console.log("homeid is:",homeid);
 Home.findByid(homeid).then(home=>{
   if(!home){
    console.log("home not found");
    res.redirect("/index")
  } else{

   console.log("home details found::",home);
  res.render('store/home-detail',{home:home,Tittle:'home detail'});
  }
 });
}

 exports.getHomefavourite=(req,res,next)=>{
  console.log(req.body.id);
  const homeId=req.body.id;
  const fav=new favourite(homeId);
fav.save().then(result=>{
  console.log('fav Added',result);
}).catch(err=>{
  console.log("error while marking favourite",err);
}).finally(()=>{
     res.redirect("/favourite");
})
}

exports.getremovefavourite=(req,res,next)=>{
 const homeid=req.params.homeid;
 console.log("home id is:",homeid);
 favourite.deleteByid(homeid).then(result=>{
  console.log('fav Deleted',result);
}).catch(err=>{
  console.log("error while Removing favourite",err);
}).finally(()=>{
     res.redirect("/favourite");
})
}

