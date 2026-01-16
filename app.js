const express = require('express');
const app = express();

function authenticate(req,res,next){
    req.user ={
        username:"ajay",
        role: "admin"
    };
    next();
}

function isAdmin(req,res,next){
    if(req.user.role==="admin"){
        next();
    } else{
        res.status(403).send("Access denied: Admin only");
    }
}

app.use(authenticate);

app.get('/profile',(req,res)=>{
    res.send("Welcome to your profile..");
});

app.get('/admin',isAdmin,(req,res)=>{
    res.send("Welcome Admin Dashboard..");
});

app.listen(3000,()=>{
    console.log("Server is running in Port 3000");
})