const jwt=require("jsonwebtoken");
const { SECRET_USER_JWT  }=require("../config");
function usermiddleware(req,res,next)
{
    const token =req.header.token;
    const decoder=jwt.verify(token,SECRET_USER_JWT);
    if(decoder)
    {
        req.userId=decoder.id;
        next()
    }
    else{
        res.status(403).json({
            msg:"you are not signned"
        })
    }
}
module.exports={
    usermiddleware:usermiddleware
}