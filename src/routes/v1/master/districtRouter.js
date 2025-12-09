const express = require("express");
const { checkUser, checkAdmin } = require("../../../middleware/authMiddleware");
const { addDistrict, fetchDistrict, deleteDistrict } = require("../../../controller/master/districtController");
const router = express.Router();

router.post("/add",checkUser,checkAdmin, addDistrict);

router.get("/fetch",checkUser,checkAdmin, fetchDistrict);

router.delete("/delete",checkUser,checkAdmin, deleteDistrict);

module.exports = router;