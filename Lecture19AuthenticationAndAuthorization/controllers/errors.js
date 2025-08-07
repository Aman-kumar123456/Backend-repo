exports.pageNotfound=(req,res,next)=>{
  res.status(404).render('404',{Tittle:'404 Error',
    isLoggedIn:req.isLoggedIn,
    user:req.session.user
  });
}