// routes/paymentRouter.js
const express = require("express");
const router = express.Router();
const paymentController = require("../../controller/paymentController");

// Create Razorpay order
router.post("/create-order", paymentController.createOrder);

// Verify Razorpay payment
router.post("/verify", paymentController.verifyPayment);

// Optional: Get payments by user
router.get("/user/:userId", paymentController.getUserPayments);

module.exports = router;