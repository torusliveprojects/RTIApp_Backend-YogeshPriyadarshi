const express = require("express");
const { checkUser, checkAdmin } = require("../../../middleware/authMiddleware");
const { addState, fetchState, deleteState } = require("../../../controller/master/stateController");
const router = express.Router();

router.post("/add",checkUser,checkAdmin, addState);

router.get("/fetch",checkUser,checkAdmin, fetchState);

router.delete("/delete",checkUser,checkAdmin, deleteState);

module.exports = router;