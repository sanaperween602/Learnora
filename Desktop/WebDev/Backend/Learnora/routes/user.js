const express=require("express");
const userrouter = express.Router();
const {userModel, purchesModel, courseModel}=require("../db");
const JWT=require("jsonwebtoken");

const { SECRET_USER_JWT }=require("../config");
const { usermiddleware } = require("../middleware/user");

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
userrouter.get("/Purchases",usermiddleware, async function(req,res){
//users parcheses course
const userid=req.userid;
const purchases=await purchesModel.find({
    userid
})
const courseData=await courseModel.find({
    _id:{$in: purchases.map(x=> x.courseid)}
})
res.json({
    purchases,
    courseData
})
})
module.exports = {
  userrouter
};


