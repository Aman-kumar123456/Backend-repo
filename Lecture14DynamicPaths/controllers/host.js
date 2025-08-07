const Home = require("../Models/home");


exports.getaddHome=(req,res,next)=>{
  console.log("Welcome to register form");
  res.render('host/edit-home',{Tittle:'Add home',
     editing:false,
  });
}


exports.geteditHome=(req,res,next)=>{
  const homeid=req.params.homeId;
  const editing=req.query.editing ==='true';
  Home.findByid(homeid,home=>{
    if(!home){
      console.log("home is not found");
      return res.redirect('/host/host-home-list');
    }
    console.log(homeid,editing,home);
  res.render('host/edit-home',{home:home,Tittle:'Edit-home', editing:editing,
  });
  })
}


exports.postaddHome=(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  const{HouseName,Photuul,Price,Location,Rating}=req.body;
  const home=new Home(HouseName,Photuul,Price,Location,Rating);
  home.save();


res.redirect('/host/host-home-list');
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

exports.posteditHome=(req,res,next)=>{
  console.log("POST request is Coming",req.body);
  const{id,HouseName,Photuul,Price,Location,Rating}=req.body;
  const home=new Home(HouseName,Photuul,Price,Location,Rating);
  home.id=id;
  home.save();

res.redirect('/host/host-home-list');
}

exports.postdeletehome=(req,res,next)=>{
  const homeid=req.params.homeId;
  console.log("homeid is:",homeid);
  Home.deleteByid(homeid,error=>{
    if(error){
      console.log("home is deleted:")
    }
    res.redirect('/host/host-home-list');
  })
}