const express = require("express");
const { firebaseAuthPhone, phone } = require("../../controller/authController");

const router = express.Router();

router.post("/firebasePhone",firebaseAuthPhone);

router.post("/phone",phone);

module.exports = router;