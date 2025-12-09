const User = require("../models/user");

const fetchAllUser=async(req,res)=>{
    try{
        const user = req.user;
        if(user?.role!= "Admin" && user?.role != "Moderator"){
            return res.status(401).json({
                successfull:false,
                message:"forbbiden api for general user!!!"
            })
        }
        //all user 
        const allUser = await User.find({});
        res.json({
            successfull:true,
            message:"successful",
            allUser,
        })
    }catch(err){
           res.status(500).json({
            successfull:false, 
            message:"something went wrong!!!"  });
    }
};

module.exports = {fetchAllUser};
