const { getDB } = require("../utils/databaseUtil")

module.exports=class favourite{
  constructor(homeId){
  this.homeId=homeId;
}


save(){
 const db= getDB();
 return db.collection('favourite').insertOne(this);
}


  static getFavourite(){
      const db=getDB();
  return db.collection('favourite').find().toArray();
  }


  static deleteByid(delhomeid){
     const db=getDB();
         return db.collection('favourite').deleteOne({homeId:delhomeid});
  } 
}  

