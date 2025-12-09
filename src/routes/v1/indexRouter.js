const express = require("express");

const router = express.Router();

// internal router
const masterRouter = require("./master/masterRouter");
const authRouter = require("./authRouter");
const profileRouter = require("./profileRouter");
const userRouter = require("./userRouter");
const newsRouter = require("./newsRouter");
const newsThirdPartyRouter = require("./newsThirdParty");
const notificationRouter = require("./notification");
const reporterRouter = require("./reporterRouter");
const activistRouter = require("./activistRouter");
const feedbackRouter = require("./newsFeedbackRouter");
const publicIssue = require("./publicIssue");
const citizenVoiceRouter = require("./citizenVoiceRouter");
const paymentRouter = require("./paymentRouter")


// divert all api.
router.use("/auth", authRouter);
router.use("/profile", profileRouter);
router.use("/user", userRouter);
router.use("/master", masterRouter);
router.use("/news", newsRouter);
router.use("/newsdata", newsThirdPartyRouter);
router.use("/notification", notificationRouter);
router.use("/reporter", reporterRouter);
router.use("/activist", activistRouter);
router.use("/public", publicIssue);
router.use("/voice", citizenVoiceRouter); 
router.use("/payment",paymentRouter)

module.exports = router;
