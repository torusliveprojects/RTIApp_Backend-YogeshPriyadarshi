const express = require("express");
const Activist = require("../../models/activistRTI");
const logger = require("../../utils/logger");
const { uploadGCP, uploadMedia } = require("../../middleware/uploadMediaOnGCP");
const { application, fetchPending, changeStatus, fetchPendingByUser } = require("../../controller/activistController");
const { checkUser } = require("../../middleware/authMiddleware");

const router = express.Router();

router.post("/application",uploadGCP.single('media'),uploadMedia, application );
// Admin will fetch all pending reporter for changing 
router.get("/fetchpending",checkUser, fetchPending );

router.post("/pending", checkUser, fetchPendingByUser);

// Admin will change the status of reporter.
router.patch("/changestatus",checkUser, changeStatus);
module.exports= router;
