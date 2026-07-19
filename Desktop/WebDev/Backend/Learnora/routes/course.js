const express=require("express");

const courserouter = express.Router();

courserouter.post("/purchase",function(req,res){
//pay and purches
res.json({
    msg:"pay and  parches course"
})
})
courserouter.get("/course",function(req,res){
//see all the available course
res.json({
    msg:"available course"
})
})
module.exports = {
  courserouter
};