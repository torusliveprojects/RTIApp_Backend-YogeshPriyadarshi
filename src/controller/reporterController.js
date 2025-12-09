const Reporter = require("../models/reporterRTI");
const logger = require("../utils/logger");

// a user will fill application form for being a reporter.
const application = async (req, res) => {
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
      location,
      designation,
      experience,
    } = req?.body;

    if (
      !name ||
            !userId ||
      !gender ||
      !email ||
      !phone ||

      !address ||
      !pincode ||
      !aadhar ||
      !designation ||
      !experience
    ) {
      return res.status(400).json({ message: "All fileds are required!!" });
    }

    const photo = req.fileUrl;

    const fileds = {
      name,
      DOB,
      userId,
      gender,
      email,
      phone,
      address,
      pincode,
      aadhar,
      photo,
      location,
      designation,
      experience,
    };

    const save = new Reporter(fileds);
    const savedFields = save.save();

    res.status(200).json({ message: "Application submitted." }, savedFields);
  } catch (err) {
    logger.error(err);
    res.status(500).send("something went wrong!!!");
  }
};


// Admin will fetch all pending reporter for changing
const fetchPending = async (req, res) => {
  try {
    const pendingReporter = await Reporter.find({status:"Pending"});
    res.status(200).json({ message: "all pending reporter", pendingReporter });
  } catch (err) {
    logger.error(err);
    res.status(400).json({ message: "something went wrong!!!" });
  }
};


// Get pending reporters for the logged-in user
const fetchPendingByUser = async (req, res) => {
  try {
    const userId = req.body?.userId || req.user?._id;
    
    const pendingReporter = await Reporter.find({
      userId: userId,
      status: "Pending"
    });

    return res.status(200).json({
      successfull: true,
      message: "Pending reporters for this user",
      pendingReporter,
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
const changeStatus = async (req, res) => {
  try {
    const _id = req.body?.id;
    const status = req?.body?.status;
    const reporter = await Reporter.findByIdAndUpdate(
      _id,
      { status },
      { runValidators: true, new: true }
    );
    res.status(200).json({ message: `status change to ${status}`, reporter });
  } catch (err) {
    logger.error(err);
    res.status(400).json({ message: "something went wrong!!!" });
  }
};

module.exports = {application, fetchPending, changeStatus, fetchPendingByUser};
