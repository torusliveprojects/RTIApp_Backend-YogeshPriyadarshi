const mongoose = require("mongoose");

const citizenVoiceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
  userName: { type: String },
  anonymous: { type: Boolean, default: false },
  category: { type: String, required: true },
  location: { type: Object, required: true }, // { latitude, longitude }
  locationAddress: { type: String },
  status: {
    type: String,
    enum: ["Submitted", "In Review", "Resolved", "Rejected"],
    default: "Submitted",
  },
  media: { type: String }, // image/video file path or URL
  audio: { type: String }, // audio file path or URL
  ticketNumber: { type: String, unique: true },
}, { timestamps: true });

// 👇 Force collection name to be 'ncitizenvoice'
const CitizenVoice = mongoose.model("CitizenVoice", citizenVoiceSchema, "ncitizenvoice");

module.exports = CitizenVoice;
