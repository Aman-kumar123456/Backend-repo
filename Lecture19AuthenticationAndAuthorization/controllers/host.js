const Home = require("../Models/home");


exports.getaddHome=(req,res,next)=>{
  console.log("Welcome to register form");
  res.render('host/edit-home',{Tittle:'Add home',
     editing:false,
     
    isLoggedIn:req.isLoggedIn,
      user:req.session.user
  });
}


exports.geteditHome=(req,res,next)=>{
  const homeid=req.params.homeid;
  const editing=req.query.editing ==='true';
  Home.findById(homeid).then(home=>{
    if(!home){
      console.log("home is not found");
      return res.redirect('/host/host-home-list');
    }
    console.log(homeid,editing,home);
  res.render('host/edit-home',{home:home,Tittle:'Edit-home', editing:editing,
    
    isLoggedIn:req.isLoggedIn,
          user:req.session.user

  }); 
  })
}


exports.postaddHome=(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  const {HouseName,Photourl,Price, Location,Rating,description}=req.body;
  const home = new Home({HouseName, Photourl, Price, Location, Rating, description });
  home.save().then(()=>{
console.log('Home Saved Successfully');
  });
res.redirect('/host/host-home-list');
}
// exports.registerhome=registerhome;

exports.getbooking=(req,res,next)=>{
   res.render('store/booking',{Tittle:'Show booking',
    isLoggedIn:req.isLoggedIn,      user:req.session.user
});
}

exports.gethostHome=(req,res,next)=>{
  Home.find().then(registerhome=>{
    res.render('host/host-home-list',{registerhome:registerhome , Tittle:'host Home page',
    isLoggedIn:req.isLoggedIn     , user:req.session.user
})
  });
}

exports.posteditHome=(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  const{id,HouseName,Photourl,Price, Location,Rating,description}=req.body;
  Home.findById(id).then((home)=>{
    home.HouseName=HouseName;
    home.Photourl=Photourl;
    home.Price=Price;
    home.Location=Location;
    home.Rating=Rating;
home.save().then((result)=>{
  console.log('Home Updated',result);
}).catch(err=>{
  console.log("Error while Updating",err);
})
res.redirect('/host/host-home-list');

  }).catch(err=>{
    console.log("Error While Finding Home",err);
  });
};

exports.postdeletehome=(req,res,next)=>{
  const homeid=req.params.homeid;
  console.log("homeid is:",homeid);
  Home.findByIdAndDelete(homeid).then(()=>{
        res.redirect('/host/host-home-list');
  }).catch(error=>{
      console.log("home is deleted:")
  })
};