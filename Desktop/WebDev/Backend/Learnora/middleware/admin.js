const jwt=require("jsonwebtoken");
const { SECRET_ADMIN_JWT  }=require("../config");
function adminmiddleware(req,res,next)
{
    const token =req.headers.token;
    const decoder=jwt.verify(token,SECRET_ADMIN_JWT);
    if(decoder)
    {
        req.adminid=decoder.id;
        next()
    }
    else{
        res.status(403).json({
            msg:"you are not signned"
        })
    }
}
module.exports={
    adminmiddleware:adminmiddleware
}