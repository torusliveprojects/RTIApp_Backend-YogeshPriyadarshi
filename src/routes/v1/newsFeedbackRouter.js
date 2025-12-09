const express = require("express");
const Feedback = require("../../models/newsFeedback");
const { add } = require("../../controller/news/newsFeedbackController");
const { fetch } = require("../../controller/news/newsFetchingController");
const { checkUser } = require("../../middleware/authMiddleware");

const router = express.Router();

router.post("/add",checkUser, add)

router.get("/fetch",checkUser, fetch );
module.exports = router;