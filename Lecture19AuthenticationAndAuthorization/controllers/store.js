const favourite = require("../Models/favourite");
const Home = require("../Models/home");


// exports.registerhome=registerhome;


exports.getHome=(req,res,next)=>{
 Home.find().then(registerhome=>{
    res.render('store/home-list',{registerhome:registerhome , Tittle:'Home page',
    isLoggedIn:req.isLoggedIn,
        user:req.session.user
})
  });
}

  exports.getIndex=(req,res,next)=>{
    console.log("session",req.session);
  Home.find().then(registerhome=>{
 res.render('store/index',{registerhome:registerhome , Tittle:'airbnb Home',
    isLoggedIn:req.isLoggedIn,      user:req.session.user
})
  }) 
  // console.log(registerhome );   
  // console.log("Welcome to airbnb");
  // res.render('home',{registerhome:registerhome , Tittle:'Home page'})}
 

//  exports.ErrorController= (req,res,next)=>{
//   res.status(404).render('404',{Tittle:'404 Error'});
}


exports.getbooking=(req,res,next)=>{
   res.render('store/booking',{Tittle:'Show booking',
    isLoggedIn:req.isLoggedIn,      user:req.session.user
});
}

exports.getfavourite=(req,res,next)=>{
  favourite.find().then(favouriteHome => {
    favouriteHome=favouriteHome.map(fav=>fav.homeId.toString());
  Home.find().then(registerhome=>{
    console.log(favouriteHome,registerhome)
     const favouritieHOME= registerhome.filter(home=>favouriteHome.includes(home._id.toString())); 
    res.render('store/favourite-list',{favouritieHOME:favouritieHOME , Tittle:'favourite',
    isLoggedIn:req.isLoggedIn,      user:req.session.user
})
  });
  })
}



exports.getHomedetails=(req,res,next)=>{
 const homeid=req.params.homeid ;
 console.log("homeid is:",homeid);
 Home.findById(homeid).then(home=>{
   if(!home){
    console.log("home not found");
    res.redirect("/index")
  } else{

   console.log("home details found::",home);
  res.render('store/home-detail',{home:home,Tittle:'home detail',
    isLoggedIn:req.isLoggedIn     , user:req.session.user
});
  }
 });
}

 exports.getHomefavourite=(req,res,next)=>{
  console.log(req.body.id);
  const homeId=req.body.id;
  favourite.findById(homeId).then((fav)=>{
    if(fav){
        console.log("Alreay Marked as Favourite")
    }else{
      fav=new favourite({homeId});
      fav.save().then(result=>{
  console.log('fav Added',result);
})
    }
    res.redirect("/favourite");  
  }).catch(err=>{
    console.log("Error while addd fafourite",err);
  })
}

exports.getremovefavourite=(req,res,next)=>{
 const homeid=req.params.homeid;
 console.log("home id is:",homeid);
 favourite.findOneAndDelete(homeid).then(result=>{
  console.log('fav Deleted',result);
}).catch(err=>{
  console.log("error while Removing favourite",err);
}).finally(()=>{
     res.redirect("/favourite");
})
}

