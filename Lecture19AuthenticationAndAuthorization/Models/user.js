
const mongoose=require('mongoose');


const userSchema=mongoose.Schema({
firstname:{
  type:String,
  required:[true,'first name is required']
},
lastname:String,
email:{
  type:String,
  required:[true,'Email is required'],
  unique:true
},
password:{
  type:String,
  required:[true,'password is required']
},
userType:{
  type:String,
  enum:['guest','host'],
  default:'guest'
}
})

module.exports=mongoose.model('User',userSchema);
/**
 * 
 *   this.HouseName=HouseName;
  this.Photourl=Photourl;
  this.Price=Price;
  this.Location=Location;
  this.Rating=Rating;
  this.description=description;
       this._id=_id;

 * 
       save()
find()
       findById(homeid)
       findByIdAndDelete(homeid)
 */