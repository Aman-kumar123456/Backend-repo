
const { check, validationResult } = require('express-validator');
const User = require('../Models/user');
const bcrypt=require('bcryptjs')

// exports.registerhome=registerhome;
exports.getauthlogin=(req,res,next)=>{
  res.render('auth/login',{
    Tittle:'Login page',
    isLoggedIn:false,
     errors:[],
        oldInput:{email:""},user:{},

  })
}

exports.postauthlogin=async(req,res,next)=>{
  console.log(req.body);
const {email,password}=req.body;

const user=await User.findOne({email})
if(!user){
    return res.status(422).render("auth/login",{
        Tittle:'SignUp page',
        isLoggedin:false,
        errors:['user not found'],
        oldInput:{email},  user:{}
      });
}
const isMatch=await bcrypt.compare(password,user.password);
if(!isMatch){
    return res.status(422).render("auth/login",{
        Tittle:'SignUp page',
        isLoggedin:false,
        errors:['invalid password'],
        oldInput:{email}  ,user:{}
      });
}
  req.session.isLoggedIn=true; 
  req.session.user=user;
  await req.session.save();
  res.redirect("/");
}


exports.postauthsignup=[
  // First Name validation
  check('firstname')
    .notEmpty()
    .withMessage('First name is required')
    .trim()
    .isLength({ min: 2 })
    .withMessage('First name must be at least 2 characters long')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('First name can only contain letters'),

     // Last Name validation
  check('lastname')
    .matches(/^[a-zA-Z\s]*$/)
    .withMessage('Last name can only contain letters'),

    check('email')
    .isEmail()
    .withMessage("please enter a valid email")
    .normalizeEmail(),
  
   check('password')
    .isLength({min:8})
    .withMessage("password should be 5 character long")
    .matches(/[A-Z]/)
    .withMessage("atleast one upper case")
    .matches(/[a-z]/)
    .withMessage("atleast one lower case")
    .matches(/[0-9]/)
    .withMessage("atleast one number")
      .matches(/[!@&]/)
    .withMessage("atleast one special character")
    .trim(),

   check('conformpassword')
   .trim()
   .custom((value,{req})=>{
    if(value!==req.body.password){
      throw new error("Password do not match");
    }
    return true;
   }),

   check('userType')
   .notEmpty()
   .withMessage("please select a user type")
   .isIn(['host','guest'])
   .withMessage("Invalid usertype"),

   check('terms')
.notEmpty()
.withMessage("Please accept the terms and condition")
.custom((value,{req})=>{
  if(value!=="on"){
    throw new Error("Please accept the terms and condition");
  }
  return true;
}),

  (req,res,next)=>{
    const{firstname,lastname,email,password,userType}=req.body;
    const errors=validationResult(req);
    if(!errors.isEmpty()){
      return res.status(422).render("auth/signup",{
        Tittle:'SignUp page',
        isLoggedin:false,
        errors:errors.array().map(error=>error.msg),
        oldInput:{firstname,lastname,email,password,userType},
        user:{},
      });
    }

    bcrypt.hash(password,12).then(hashedPassword=>{
       const user=new User({firstname,lastname,email,password:hashedPassword,userType});
    user.save().then(()=>{
            res.redirect("/login");

    }).catch(err=>{
       return res.status(422).render("auth/signup",{
        Tittle:'SignUp page',
        isLoggedin:false,
        errors:[err.message],
        oldInput:{firstname,lastname,email,password,userType}  ,user:{},
      });
    })

  // req.session.isLoggedIn=true; 
    })
  }
]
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

exports.getsignup=(req,res,next)=>{
  res.render('auth/signup',{
    Tittle:'SignUp page',
    isLoggedIn:false,
    errors:[],
    oldInput:{firstname:"",lastname:"",email:"",password:"",userType:""}  ,user:{}
  }) 
}