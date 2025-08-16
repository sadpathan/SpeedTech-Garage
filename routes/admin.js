const express = require("express");
const route = express.Router();
const exe = require("./../conn");

route.get("/",function(req,res){
    res.render("admin/login.ejs")
})
route.post("/login",async function(req,res){

  
    let d = req.body;
    let sql = `SELECT * FROM login WHERE emailPhone='${d.emailPhone}' AND   password ='${d.password}' `;
    let result = await exe(sql);



    if (result.length > 0) {
        // let logindata = result[0];
        req.session.login_id = result[0].login_id;
        console.log("Login Success");
        return res.redirect("/admin/home");
    } else {
        console.log("Login Failed");
        return res.redirect("/admin/");
    }

})
function authMiddleware(req, res, next) {
  if (req.session && req.session.login_id) {
    next(); // session exists, continue
  } else {
    res.redirect("/admin"); // no session, redirect to login
  }
}
function noCache(req, res, next) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
}

route.get('/logout', function(req, res) {
  req.session.destroy(function(err) {
    if (err) {
      console.log("Error destroying session:", err);
      return res.send("Error logging out.");
    }

    res.redirect('/admin/'); // or wherever you want to send after logout
  });
});
route.get("/sinein",(req,res)=>{
  res.render("admin/sinein.ejs")
});
route.post("/save_sinein",async (req,res)=>{
  var d= req.body;
  var sql = `INSERT INTO sinein(fullname,emailPhone,password) VALUES (?,?,?)`;
  var result = await exe(sql,[d.fullname,d.emailPhone,d.password]);
  res.redirect("/admin/")


  
});


   

route.get("/Home",authMiddleware,noCache, function(req,res){
  
    res.render("admin/Home.ejs")
})
route.get("/index",(req,res)=>{
    res.render("admin/index.ejs")
})
route.get("/gallary",async (req,res)=>{
  var gallery = `SELECT * FROM gallery`;
  var result = await exe(gallery);
  res.render("admin/gallary.ejs", { gallery: result });
})
route.post("/save_gallery",async (req,res)=>{
   var d = req.body;
   var gallery_photo = "";
   if (req.files && req.files.gallery_photo) {
       var gallery_photo = new Date().getTime() + req.files.gallery_photo.name;
       req.files.gallery_photo.mv("public/upload/" + gallery_photo);
   }
   var sql = `INSERT INTO gallery (gallery_heading, gallery_description,gallery_photo) VALUES ('${d.gallery_heading}', '${d.gallery_description}', '${gallery_photo}')`;
   await exe(sql);
   res.redirect("/admin/gallary");
});
route.get("/delete_gallery/:gallery_id", async (req, res) => {
    var gallery_id = req.params.gallery_id;
    var sql = `DELETE FROM gallery WHERE gallery_id = ${gallery_id}`;
    await exe(sql);
    res.redirect("/admin/gallary");
});
route.get("/service",async (req,res)=>{
  var service  = await exe("SELECT * FROM service");
  res.render("admin/service.ejs", {  service });

   
})
route.post("/save_service",async (req,res)=>{
    var d = req.body;
    var service_photo = "";
    if (req.files && req.files.service_photo) {
        var  service_photo = new Date().getTime() + req.files.service_photo.name;
        req.files.service_photo.mv("public/upload/" + service_photo);
    }
    var sql = `INSERT INTO service (service_name, service_description, service_price, service_photo) VALUES ('${d.service_name}', '${d.service_description}', '${d.service_price}', '${service_photo}')`;
    await exe(sql);
    res.redirect("/admin/service");
});
route.get("/delete_service/:service_id", async (req, res) => {
    var service_id = req.params.service_id;
    var sql = `DELETE FROM service WHERE service_id = ${service_id}`;
    await exe(sql);
    res.redirect("/admin/service");
});
route.get("/about",async  (req,res)=>{
  var about = await exe("SELECT * FROM about");
  res.render("admin/about.ejs", { about });
 
})
route.get("/about_team",(req,res)=>{
  res.render("admin/about_team.ejs")
})
route.post("/save_about", async(req,res)=>{
  var d = req.body;
  if (req.files) {
    var about_photo = new Date().getTime()+req.files.about_photo.name;
    req.files.about_photo.mv("public/upload/"+about_photo);
    
    
  }

  var sql = `INSERT INTO about (about_photo,about_info)VALUES(?,?)`;
  var result = await exe(sql,[about_photo,d.about_info]);
  
});
route.get("/delete_about/:about_id", async (req, res) => {
    var about_id = req.params.about_id;
    var sql = `DELETE FROM about WHERE about_id = ${about_id}`;
    await exe(sql);
    res.redirect("/admin/about");
});
route.get("/edit_about/:about_id", async (req, res) => {
    var about_id = req.params.about_id;
    var sql = `SELECT * FROM about WHERE about_id = ${about_id}`;
    var result = await exe(sql);
    res.render("admin/edit_about.ejs", { "result": result[0] });
});
route.post("/update_about", async (req, res) => {
   
    var d = req.body;
   
    if (req.files && req.files.about_photo) {
        about_photo = new Date().getTime() + req.files.about_photo.name;
        req.files.about_photo.mv("public/upload/" + about_photo);
         var sql = `UPDATE about SET about_photo = '${about_photo}' WHERE about_id = '${d.about_id}'`;
        var data = await exe(sql);


    } 
      var sql = `UPDATE about SET  about_info=? WHERE about_id=${d.about_id}`;
     await exe(sql,[d.about_info]);
    res.redirect("/admin/about");
});
route.get("/booking",async (req,res)=>{
  var booking = await exe("SELECT * FROM booking");
  var obj = {"booking":booking}
  res.render("admin/booking.ejs",obj)
});
route.get("/delete_booking/:booking_id", async(req,res)=>{
  var id = req.params.booking_id;
  var sql = `DELETE FROM booking WHERE booking_id = '${id}'`;
  var result = await exe(sql);
  res.redirect("/admin/booking")

})









module.exports = route;