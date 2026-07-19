const express=require("express");
const { purchesModel, courseModel } = require("../db");
const {usermiddleware}=require("..middleware/user");
const courserouter = express.Router();

courserouter.post("/purchase",usermiddleware, async function(req,res){
//pay and purches
const userid=req.userid;
const courseid=req.body.courseid;

await purchesModel.create({
    userid,
    courseid
})
res.json({
    msg:"you have successfully bought"
})
})
courserouter.get("/course",function(req,res){
//see all the available course

const course=await courseModel({});
res.json({
    msg:" courses"
})
})
module.exports = {
  courserouter
};