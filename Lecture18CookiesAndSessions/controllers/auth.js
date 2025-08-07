


// exports.registerhome=registerhome;
exports.getauthlogin=(req,res,next)=>{
  res.render('auth/login',{
    Tittle:'Login page',
    isLoggedIn:false
  })
}

exports.postauthlogin=(req,res,next)=>{
  console.log(req.body);
  req.session.isLoggedIn=true; 
  res.redirect("/");
}
// exports.postauthlogin=(req,res,next)=>{
//   console.log(req.body);
//   res.cookie("isLoggedIn",true);
//   res.redirect("/"); 
// }

exports.postlogout=(req,res,next)=>{
  console.log(req.body);
  req.session.destroy(()=>{
      res.redirect("/login");
  })
} 