import jwt from 'jsonwebtoken'

const SECRET_KEY = process.env.SECRETKEY

const authUser = (req,res,next)=>{
    try{

const token = req.header("auth-token");
if(!token){
   res.json({
        success:false,
        message:"Token not found"
    })
}

const decoded=jwt.verify(token,SECRET_KEY);//payload
req.user=decoded;
next();
    }    catch(error){
        res.json({
            success:false,
            message:"Invalid token"
        })
    }
}

export default authUser;