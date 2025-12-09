// routes/citizenVoiceRouter.js
const express = require("express");
const multer = require("multer"); // for file uploads
const CitizenVoiceController = require("../../controller/citizenVoiceController");

const router = express.Router();

// configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Submit report
router.post("/submit", upload.fields([
    { name: "media", maxCount: 1 },
    { name: "audio", maxCount: 1 }
  ]), CitizenVoiceController.submitReport);

// Track report by ticket number
router.get("/track/:ticketNumber", CitizenVoiceController.trackReport);

// Admin: Get all reports
router.get("/all", CitizenVoiceController.getAllReports);

// Admin: Update status
router.patch("/update-status/:id", CitizenVoiceController.updateStatus);

// Get reports by user ID
router.get("/track-all/:userId", CitizenVoiceController.getReportsByUser);


module.exports = router;
