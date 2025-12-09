const express = require("express");
const { checkUser, checkAdmin } = require("../../../middleware/authMiddleware");
const { fetchLanguage, addLanguage, deleteLanguage } = require("../../../controller/master/languageController");
const router = express.Router();

router.post("/add",checkUser,checkAdmin, addLanguage);

router.get("/fetch",checkUser,checkAdmin, fetchLanguage);

router.delete("/delete",checkUser,checkAdmin,deleteLanguage);

module.exports = router;