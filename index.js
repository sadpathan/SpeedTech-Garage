
const express = require("express");
const bodyParser = require("body-parser");
const upload = require("express-fileupload");
const session =  require("express-session");
const admin_route = require("./routes/admin");
const user_route = require("./routes/user");

const app = express();

app.use(session({
    secret:"dsggfdsvxv",
    resave:true,
    saveUninitialized:true
}));

app.use(express.urlencoded({extended:true}));
app.use(express.static("public/upload/"));
app.use(upload());
app.use("/admin",admin_route);
app.use("/",user_route);
// app.get("/",function(req,res){
//     res.send("Welcome Back Admin ")
// });

app.listen(1000);


