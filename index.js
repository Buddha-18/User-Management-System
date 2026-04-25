const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const  express = require('express');
const path = require("path");
const methodOverride = require("method-override");

const app =express();

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'Budhyadeb@2005'
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
    ] 
  ;
}


// Home Route
app.get("/",(req,res)=>{
  let q  = `select count(*) from user`;
  try {
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let count = result[0]["count(*)"]
    console.log();
    res.render("home.ejs",{count});
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
  
});

// Show Route
app.get("/user",(req,res)=>{
  let q  = `select * from user`;
  try {
    connection.query(q,(err,users)=>{
    if(err) throw err;
    res.render("showusers.ejs",{users});
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
  
});

//Edit Route
app.get("/user/:id/edit",(req,res)=>{
  let {id} = req.params;
    let q  = `select * from user where id = '${id}'`;
    try {
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let user = result[0];
    res.render("edit.ejs",{user});
  
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
})

//Update (DB) Route
app.patch("/user/:id",(req,res)=>{
  let {id} = req.params;
  let {password: formPass,username:newUsername}=req.body;
    let q  = `select * from user where id = '${id}'`;
    try {
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let user = result[0];
    if(formPass!=user.password){
      res.send("Wrong Password");
    }else{
      let q2 = `update user set username='${newUsername}' where id='${id}'`;
      connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      })
    }
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
})

//Add new user
app.get("/user/new",(req,res)=>{
  res.render("add.ejs");
})
app.post("/user",(req,res)=>{
  let {id,username,email,password}=req.body;
  let q = `insert into user values('${id}','${username}','${email}','${password}')`
  connection.query(q,(err,result)=>{
    if(err) throw err;
    
    res.redirect("/user")
  })
})

//Delete User
app.post("/user/:id/delete",(req,res)=>{
  let {id} = req.params;
    let q  = `select * from user where id = '${id}'`;
    try {
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let user = result[0];
    console.log(user);
    res.render("delete.ejs",{user});
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
})

//Update (DB) after deleting
app.delete("/user/:id",(req,res)=>{
  let {id} = req.params;
  let {username:newUsername,password: formPass}=req.body;
    let q  = `select * from user where id = '${id}'`;
    try {
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let user = result[0];
    if(formPass!=user.password && newUsername!=user.password){
      res.send("Wrong Password");
    }else{
      let q2 = `delete from user where id='${id}'`;
      connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      })
    }
});
    
} catch (error) {
    console.log(error);
    res.send("Error in database");
}
})

app.listen("8080",()=>{
  console.log("server is listening to port 8080");
}
);
