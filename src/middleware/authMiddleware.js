const jwt = require("jsonwebtoken");
const User = require("../models/user");

const checkUser= async(req, res, next)=>{
    try{
       const authHeader = req?.headers?.authorization;
       if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(400).json({
            successfull:false,
            message:"token is not available!!!"
        })
  }
    const token = authHeader.split(" ")[1]; // remove "Bearer"
    const decoded = jwt.verify(token, process.env.JWT_SECURITY);
    const user = await User.findOne({_id:decoded});
       // user is not available with this token
      if(!user){
         return res.status(400).json({
          successfull: false,
          message:"user is not available!"
         })
      }
    req.user = user; // attach user to request
    next();
    }catch(err){
         return res.status(500).json({ 
        successfull: "false",
        message: "Invalid or expired token" });
         }
};

const checkAdminOrModerator = async(req, res, next)=>{
        if(req?.user?.role!='Admin' && req?.user?.role !="Moderator" ){
            return res.status(400).json({
                successfull:false,
                message:"User is neither Admin nor Moderator"
            })
        }
       next();
}

const checkModerator = async(req, res, next)=>{
        if(req?.user?.role!='Moderator'){
            return res.status(400).json({
                successfull:false,
                message:"User is not Moderator"
            })
        }
       next();
}
const checkAdmin = async(req, res, next)=>{
        if(req?.user?.role!='Admin'){
            return res.status(400).json({
                successfull:false,
                message:"User is not Admin"
            })
        }
       next();
}

module.exports = {checkUser,checkAdminOrModerator,checkModerator,checkAdmin};