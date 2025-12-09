const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true, // ISO code, e.g., "en", "hi", "fr"
    },
    name: {
      type: String,
      required: true, // English name, e.g., "Hindi"
    },
    nativeName: {
      type: String,
      required: true, // Native name, e.g., "हिन्दी"
    },
    direction: {
      type: String,
      enum: ["ltr", "rtl"],
      default: "ltr"      // Text direction: left to right (ltr).
    },
    isActive: {
      type: Boolean,
      default: true,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Language", languageSchema);
