const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/pathUtils')
let registerhome=[];

   const favouritedataPath=path.join(rootDir,'data','favourite.json');

module.exports=class favourite{


  static addToFavourite(homeid,callback){
  favourite.getFavourite((favourites)=>{
    if(favourites.includes (homeid)){
      callback("Home is already marked favourite");
    }else{
           favourites.push(homeid);
  fs.writeFile(favouritedataPath,JSON.stringify(favourites),callback);
    }
  // const filepath=path.join(rootDir,'data','homes.json');
  });
  }

  static getFavourite(callback){
     fs.readFile(favouritedataPath,(err,data)=>{
        console.log("File read",err,data);
        if(!err){
        callback(JSON.parse(data));
        }else{
        callback([]);
        }
       });
  }


  static deleteByid(delHomeId,callback){
    favourite.getFavourite(homeIds=>{
      homeIds= homeIds.filter(homeId => homeId !== delHomeId);
      fs.writeFile(favouritedataPath,JSON.stringify(homeIds),callback);
    })
  } 
}  

