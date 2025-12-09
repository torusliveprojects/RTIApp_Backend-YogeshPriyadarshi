const express = require("express");
const Reporter = require("../../models/reporterRTI");
const logger = require("../../utils/logger");
const { uploadGCP, uploadMedia } = require("../../middleware/uploadMediaOnGCP");
const { application, fetchPending, changeStatus, fetchPendingByUser } = require("../../controller/reporterController");
const { checkUser } = require("../../middleware/authMiddleware");

const router = express.Router();

// a user will fill application form for being a reporter.
router.post("/application", uploadGCP.single('media'), uploadMedia, application);


// Admin will fetch all pending reporter for changing 
router.get("/fetchPending",checkUser, fetchPending );

router.post("/pending", checkUser, fetchPendingByUser);

// Admin will change the status of reporter.
router.patch("/changeStatus",checkUser, changeStatus);


module.exports= router;

