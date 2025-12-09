const express = require("express");
const { fetchAllUser } = require("../../controller/userController");
const { checkUser } = require("../../middleware/authMiddleware");
const router = express.Router();

// fetch all user by only admin or moderator.
router.get("/fetchAllUser",checkUser, fetchAllUser);

module.exports = router;