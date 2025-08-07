const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/pathUtils')
let registerhome=[];

module.exports=class Home{
constructor(HouseName,Photourl,Price, Location,Rating,){
  this.HouseName=HouseName;
  this.Photourl=Photourl;
  this.Price=Price;
  this.Location=Location;
  this.Rating=Rating;
}
save(){
  Home.fetchAll((registerhome)=>{
     registerhome.push(this);
  const filepath=path.join(rootDir,'data','homes.json');
  fs.writeFile(filepath,JSON.stringify(registerhome),error=>{
    console.log("File writing concluded",error);
  });
  })
}


static fetchAll(callback){
   const filepath=path.join(rootDir,'data','homes.json');
   fs.readFile(filepath,(err,data)=>{
    console.log("File read",err,data);
    if(!err){
    callback(JSON.parse(data));
    }else{
    callback([]);
    }
   });
}
} 