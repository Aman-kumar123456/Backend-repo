const { ObjectId } = require("mongodb");
const { getDB } = require("../utils/databaseUtil");


module.exports=class Home{
constructor(HouseName,Photourl,Price, Location,Rating,description,_id){
  this.HouseName=HouseName;
  this.Photourl=Photourl;
  this.Price=Price;
  this.Location=Location;
  this.Rating=Rating;
  this.description=description;
  if(_id){
     this._id=_id;
  }
}
save(){
  const db=getDB();
  if(this._id){
    const updatefields={
      HouseName:this.HouseName,
      Photourl:this.Photourl,
      Price:this.Price,
      Location:this.Location,
      Rating:this.Rating,
      description:this.description,

    };
    return db.collection('homes').updateOne({_id:new ObjectId(String(this._id))},{$set:updatefields})

  }else{
  return db.collection('homes').insertOne(this);

  }
  
}

 static fetchAll() {
  const db=getDB();
  return db.collection('homes').find().toArray();
  }


static findByid(homeid){
   const db=getDB();
  return db.collection('homes').find({_id:new ObjectId(String(homeid))}).next();
}

static deleteByid(homeid){
     const db=getDB();
     return db.collection('homes').deleteOne({_id:new ObjectId(String(homeid))});
}

}  