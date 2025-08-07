const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/pathUtils')
let registerhome=[];

   const filepath=path.join(rootDir,'data','homes.json');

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
    if(this.id){
     registerhome= registerhome.map(home=>
        home.id===this.id?this:home);
    }else{
  this.id=Math.random().toString();
     registerhome.push(this);
    }
  fs.writeFile(filepath,JSON.stringify(registerhome),error=>{
    console.log("File writing concluded",error);
  });
  });
}

static fetchAll(callback){
  //  const filepath=path.join(rootDir,'data','homes.json');
   fs.readFile(filepath,(err,data)=>{
    console.log("File read",err,data);
    if(!err){
    callback(JSON.parse(data));
    }else{
    callback([]);
    }
   });
}

static findByid(homeid,callback){
  this.fetchAll(homes=>{
   const findedhome= homes.find(home => home.id === homeid);
callback(findedhome);
  })
}


static deleteByid(homeid,callback){
  this.fetchAll(homes=>{
   const home= homes.filter(home => home.id !== homeid);
    fs.writeFile(filepath,JSON.stringify(home),callback);
  })
}
}  