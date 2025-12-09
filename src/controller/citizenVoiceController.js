const CitizenVoice = require("../models/ncitizenvoice");

// 🎫 Generate ticket number
const generateTicketNumber = () => {
  return "TICKET-" + Math.floor(100000 + Math.random() * 900000);
};

// 📌 Submit new citizen report
exports.submitReport = async (req, res) => {
  try {
    const { category, location, locationAddress, userId, userName, anonymous } =
      req.body;

    const report = new CitizenVoice({
      category,
      location,
      locationAddress,
      userId,
      userName,
      anonymous,
      media: req.files?.media
        ? `/uploads/${req.files.media[0].filename}`
        : null,
      audio: req.files?.audio
        ? `/uploads/${req.files.audio[0].filename}`
        : null,

      ticketNumber: generateTicketNumber(),
    });

    await report.save();
    res.status(201).json({
      success: true,
      message: "Report submitted successfully",
      ticketNumber: report.ticketNumber,
    });
  } catch (err) {
    console.error("Submit Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 📌 Track report by ticket number
exports.trackReport = async (req, res) => {
  try {
    const report = await CitizenVoice.findOne({
      ticketNumber: req.params.ticketNumber,
    });
    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "Report not found" });
    }
    res.json({ success: true, report });
  } catch (err) {
    console.error("Track Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 📌 Admin: Get all reports
exports.getAllReports = async (req, res) => {
  try {
    const reports = await CitizenVoice.find().sort({ createdAt: -1 });
    res.json({ success: true, reports });
  } catch (err) {
    console.error("Get All Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 📌 Get reports by user ID (User Dashboard)
exports.getReportsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const reports = await CitizenVoice.find({ userId }).sort({ createdAt: -1 });

    if (!reports || reports.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No reports found for this user",
      });
    }

    res.json({ success: true, reports });
  } catch (err) {
    console.error("Get Reports By User Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// 📌 Admin: Update status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const report = await CitizenVoice.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "Report not found" });
    }

    res.json({ success: true, message: "Status updated", report });
  } catch (err) {
    console.error("Update Status Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
