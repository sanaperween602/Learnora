
const express=require("express");
const adminrouter=express.Router();
const {adminModel}=require("../db");
const JWT=require("jsonwebtoken");
const SECRET_ADMIN_JWT="adminpassword"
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
adminrouter.post("/course", function(req,res){

res.json({
    msg:"make courses "
})
})
adminrouter.put("/course", function(req,res){

res.json({
    msg:"change somthing in their courses "
})
})
adminrouter.get("/course/bulk", function(req,res){

res.json({
    msg:"see their courses in bulk "
})
})
module.exports={
    adminrouter:adminrouter
};