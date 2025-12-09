// controllers/paymentController.js
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/Payment");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Order
exports.createOrder = async (req, res) => {
  const { amount, currency = "INR", receipt, userId, notes } = req.body;

  try {
    // Create order in Razorpay
    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt,
    });

    // Save order in DB
    const payment = new Payment({
      userId,
      orderId: order.id,
      amount,
      currency,
      status: "Created",
      notes,
    });

    await payment.save();

    res.json(order);
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ error: "Unable to create order" });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  const payment = await Payment.findOne({ orderId: razorpay_order_id });

  if (!payment) {
    return res.status(404).json({ success: false, message: "Payment not found" });
  }

  if (generatedSignature === razorpay_signature) {
    payment.paymentId = razorpay_payment_id;
    payment.signature = razorpay_signature;
    payment.status = "Paid";
    await payment.save();
    res.json({ success: true });
  } else {
    payment.status = "Failed";
    await payment.save();
    res.json({ success: false, message: "Payment verification failed" });
  }
};

// Get Payments for a User (Optional)
exports.getUserPayments = async (req, res) => {
  const { userId } = req.params;
  try {
    const payments = await Payment.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch payments" });
  }
};