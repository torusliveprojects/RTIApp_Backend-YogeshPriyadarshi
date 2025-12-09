const express = require("express");
const User = require("../../models/user");
const bcrypt =require('bcrypt');
const logger = require("../../utils/logger");
const { fetchProfile, updateProfile } = require("../../controller/profileController");
const { checkUser } = require("../../middleware/authMiddleware");

const router = express.Router();

// fetch own profile
router.get("/fetch",checkUser,fetchProfile);

// update the user datail.
router.patch("/update",checkUser,updateProfile);
 

module.exports = router;