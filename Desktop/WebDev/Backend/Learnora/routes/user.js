const express=require("express");
const userrouter = express.Router();
const {userModel}=require("../db");
const JWT=require("jsonwebtoken");

const { SECRET_USER_JWT }=require("../config");

userrouter.post("/signup",async function(req,res)
{
   const {email, password ,firstname,lastname }=req.body;
   await userModel.create({
        email,
        password,
        firstname,
        lastname
    })

res.json({
    msg:"user signed succeeded"
})
})
userrouter.post("/signin",async function(req,res)
{
    const {email ,password}=req.body;
   const user= await userModel.findOne({
        email,
        password
    })
    if(user)
    {
        const token=JWT.sign(
            {
                id:user._id
            },SECRET_USER_JWT
        );

res.json({
    token:token
})
    }

else{
    res.status(403).json({
        msg:"Incorrect credential"
    })
}
})
userrouter.get("/Purches", function(req,res){
//users parcheses course
res.json({
    msg:"user purches "
})
})
module.exports = {
  userrouter
};


