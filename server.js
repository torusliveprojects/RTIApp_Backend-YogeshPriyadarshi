require('dotenv').config({ debug: true });
const mongoose = require('mongoose');
const app = require('./src/app');

const PORT = process.env.PORT || 8080; // Cloud Run expects PORT env
const MONGO_URI = process.env.MONGO_URI;

// Start server immediately
app.listen(PORT, '0.0.0.0', () => {    // 👈 '0.0.0.0' ensures it listens on all interfaces
  console.log(`✅ Server running on port ${PORT}`);
});
// Connect to MongoDB asynchronously
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err.message);
  });

// Optional: handle uncaught exceptions & unhandled rejections
process.on("uncaughtException", (err) => {
  console.error("🔥 Uncaught Exception:", err);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("🔥 Unhandled Rejection:", reason);
});
