const User = require("../models/user");
const { admin } = require("../utils/firebase");
const logger = require("../utils/logger");
const jwt = require("jsonwebtoken");

const firebaseAuthPhone = async (req, res) => {
  try {
    const authHeader = req?.headers?.authorization || "";
    if (!authHeader) {
      return res.status(400).json({
        successful: false,
        message: "No Authorization header provided",
      });
    }
    const idToken = authHeader.split("Bearer ")[1];
    // ✅ Verify the Firebase ID token
    const decoded = await admin.auth().verifyIdToken(idToken);

    const phone = decoded?.phone_number;

    if (!phone) {
      return res.status(400).json({
        successful: false,
        message: "Phone number is not provided.",
      });
    }
    // 🧾 Find or create user in DB
    const user = await User.findOneAndUpdate(
      { phone }, // condition
      { $setOnInsert: { phone, oauthProvider: "firebase" } }, // data if inserting
      { new: true, upsert: true } // options
    );

    // 🎫  Generate your own JWT
    const JWTRTIToken = jwt.sign({ _id: user?._id }, process.env.JWT_SECURITY);

    res.status(200).json({
      successful: true,
      message: "Authentication successful",
      JWTRTIToken,
      user,
    });
  } catch (err) {
    console.error(err);
    logger.error(err);
    res.status(500).json({
      successful: false,
      message: "something went wrong",
    });
  }
};

const phone = async (req, res) => {
  try {
    const { phone } = req?.body;
    if (!phone) {
      return res.status(400).json({
        successful: false,
        message: "Phone number is not provided.",
      });
    }
    const user = await User.findOneAndUpdate(
      { phone }, // condition
      { $setOnInsert: { phone, oauthProvider: "not verified" } }, // data if inserting
      { new: true, upsert: true } // options
    );

    // generate jwt token.
    const token = await jwt.sign({ _id: user?._id }, process.env.JWT_SECURITY);
    logger.info("phone login done!!!");
    res.status(200).json({
      successful: true,
      message: "Authentication successful",
      token,
      user,
    });
  } catch (err) {
    console.error(err);
    logger.error(err);
    res.status(500).json({
      successful: false,
      message: "something went wrong",
    });
  }
};

module.exports = { firebaseAuthPhone, phone };
