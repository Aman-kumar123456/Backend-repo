
const mongoose=require('mongoose');
const favourite = require('./favourite');


const homeSchema=mongoose.Schema({
HouseName:{
  type:String,
  required:true
},
Photourl:String,
Price:{
  type:Number,
  required:true
},
Location:{
  type:String,
  required:true
},
Rating:{
  type:Number,
  required:true
},
description:String,

})

homeSchema.pre('findOneAndDelete',async function(next){
const homeId=this.getQuery()["_id"];
await favourite.deleteMany({homeId:homeId});
next();
})

module.exports=mongoose.model('Home',homeSchema);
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