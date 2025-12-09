const express = require("express");
const { checkUser, checkAdmin } = require("../../../middleware/authMiddleware");
const { addBlock, fetchBlock, deleteBlock } = require("../../../controller/master/blockController");
const router = express.Router();

router.post("/add",checkUser,checkAdmin, addBlock);

router.get("/fetch",checkUser,checkAdmin, fetchBlock);

router.delete("/delete",checkUser,checkAdmin, deleteBlock);

module.exports = router;