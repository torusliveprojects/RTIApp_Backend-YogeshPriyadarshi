const express = require("express");

const router = express.Router();

router.use("/language", require("./languageRouter"));

router.use("/state", require("./stateRouter"));

router.use("/district", require("./districtRouter"));

router.use("/block", require("./blockRouter"));


module.exports = router;