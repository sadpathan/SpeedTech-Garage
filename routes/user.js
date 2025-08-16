const express = require("express");
const route = express.Router();
const exe = require("./../conn");

route.get("/",async function(req,res){
    var about = await exe("SELECT * FROM about LIMIT 1")
    var service = await exe("SELECT * FROM service LIMIT 3");
    var obj = {"service":service,"about":about}
    res.render("user/home.ejs",obj)
})
route.get("/booking",function(req,res){
    res.render("user/booking.ejs")
})
route.get("/service",async  function(req,res){
     var service = await exe("SELECT * FROM service");
    var obj = {"service":service}
    res.render("user/service.ejs",obj)
   
})
route.get("/about",async function(req,res){
    var about = await exe("SELECT * FROM about LIMIT 1")
    res.render("user/about.ejs",{"about":about})
})

route.get("/gallery",async function(req,res){

    var gallery = await exe("SELECT * FROM gallery");
    var obj = {"gallery":gallery}
    res.render("user/gallery.ejs",obj)
})
route.get("/contact",function(req,res){
    res.render("user/contact.ejs")
})
route.get("/booking",(req,res)=>{

  res.render("user/booking.ejs")
});
route.post("/save_booking", async(req,res)=>{
  
  var d = req.body;

  var sql = `INSERT INTO booking (user_name,user_number,user_email,bike_brand,bike_model,bike_number,service_type,service_date,service_time,service_pickup,service_description)
  VALUES(?,?,?,?,?,?,?,?,?,?,?)`;

  var result = await exe(sql,[d.user_name,d.user_number,d.user_email,d.bike_brand,d.bike_model,d.bike_number,d.service_type,d.service_date,d.service_time,d.service_pickup,d.service_description])
res.redirect("/booking");
});


module.exports = route;