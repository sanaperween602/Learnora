
const express=require("express");
const adminrouter=express.Router();
const {adminModel, courseModel}=require("../db");
const JWT=require("jsonwebtoken");
const { SECRET_ADMIN_JWT }=require('../config');
const { adminmiddleware } = require("../middleware/admin");


adminrouter.post("/signup",async function(req,res)
{
   const {email, password ,firstname,lastname }=req.body;
   await adminModel.create({
        email,
        password,
        firstname,
        lastname
    })

res.json({
    msg:"admin signed succeeded"
})
})
adminrouter.post("/signin",async function(req,res)
{
   const {email ,password}=req.body;
   const admin= await adminModel.findOne({
        email,
        password
    })
    if(admin)
    {
        const token=JWT.sign(
            {
                id:admin._id
            },SECRET_ADMIN_JWT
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
adminrouter.post("/course", adminmiddleware ,async function(req,res){
const adminid=req.userid;
const { title, description , imageUrl,price}=req.body;
const course =await courseModel.create({
    title,
    description,
    imageUrl,
    price,
    creatorId:"adminId"
})
res.json({

    msg:"courses created",
    courseId:course._id
})
})
adminrouter.put("/course", adminmiddleware,async function(req,res){

const adminid=req.userid;
const { title, description , imageUrl,price, courseid }=req.body;
const course =await courseModel.updateOne(
       {
        _id:courseid,
        creatorid:adminid
       },
     {
    title,
    description,
    imageUrl,
    price
})
res.json({

    msg:"courses updated",
    courseId:course._id
})
})
adminrouter.get("/course/bulk",adminmiddleware,async function(req,res){
const adminid=req.userid;
const course =await courseModel.find({
creatorId:adminid
})
  
res.json({

    msg:"courses updated",
    course
})
})
module.exports={
    adminrouter:adminrouter
};