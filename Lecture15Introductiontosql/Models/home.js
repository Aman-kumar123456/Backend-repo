
const db=require("../utils/databaseUtil");

module.exports=class Home{
constructor(HouseName,Photourl,Price, Location,Rating,description,id){
  this.HouseName=HouseName;
  this.Photourl=Photourl;
  this.Price=Price;
  this.Location=Location;
  this.Rating=Rating;
  this.description=description;
  this.id=id;
}
save(){
  if(this.id){
 // Corrected:
return db.execute(
  "UPDATE homes SET HouseName=?,Photourl=?,Price=?, Location=?,Rating=?,description=? WHERE id=?",
  [this.HouseName, this.Photourl, this.Price, this.Location, this.Rating, this.description, this.id]
);

  }else{
     return db.execute("INSERT INTO homes (HouseName,Photourl,Price, Location,Rating,description) VALUES (?,?,?,?,?,?)",[this.HouseName,this.Photourl,this.Price,this.Location,this.Rating,this.description]);
  }
}

 static fetchAll() {
    // Ensure you return the result of db.execute(), which is a Promise
    return db.execute('SELECT * FROM homes'); // <--- ADD 'return' HERE
  }

// static fetchAll(){
//  return db.execute('SELECT * FROM homes');
// }

static findByid(homeid){
   return db.execute('SELECT * FROM homes WHERE id = ?', [homeid]); 
}

static deleteByid(homeid){
 return db.execute('DELETE FROM homes WHERE id=?',[homeid]);
}

}  