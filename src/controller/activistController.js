const Activist = require("../models/activistRTI");
const logger = require("../utils/logger");

const application = async(req, res )=>{
  try {
    const {
    name,
    DOB,
    userId,
    gender,
    email,
    phone,
    address,
    aadhar,
    pincode, 
    designation,
    experience
    } = req?.body;

    if( !name || !gender  ||   !userId || !email || !phone || !address || !aadhar ||
         !pincode  || !experience){
            return res.status(400).json({message:"All fileds are required!!"});
         }

    const photo = req.fileUrl;
    
const fileds ={ 
    name,
    DOB,
    userId,
    gender,
    email,
    phone,
    address,
    aadhar,
    photo,
    pincode, 
    designation,
    experience 
}

    const save = new Activist(fileds);
    const savedFields = save.save();

    res.status(200).json({message:"Application submitted."},savedFields);   
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving token");
  }
};

// Admin will fetch all pending reporter for changing
const fetchPending = async(req, res)=>{
  try{
    const pendingActivist = await Activist.find({});
    res.status(200).json({message:"all pending activist", pendingActivist});

  }catch(err){
    logger.error(err);
    res.status(400).json({message:"something went wrong!!!"});
  }
};

const fetchPendingByUser = async (req, res) => {
  try {
    const userId = req.body?.userId || req.user?._id;
    
    const pendingActivist = await Activist.find({
      userId: userId,
      status: "Pending"
    });

    return res.status(200).json({
      successfull: true,
      message: "Pending activist for this user",
      pendingActivist,
    });

  } catch (err) {
    logger.error(err);
    return res.status(500).json({
      successfull: false,
      message: "Something went wrong!",
    });
  }
};


// Admin will change the status of reporter.
  const changeStatus = async(req, res)=>{
  try{
    const _id = req.body?.id;
    const status=req?.body?.status;
    const activist = await Activist.findByIdAndUpdate(_id, {status}, { runValidators: true, new: true });
    console.log(activist);
    res.status(200).json({message:`status change to ${status}`,activist});

  }catch(err){
     logger.error(err);
    res.status(400).json({message:"something went wrong!!!"});
  }
};

module.exports = {application,fetchPending, changeStatus,fetchPendingByUser};