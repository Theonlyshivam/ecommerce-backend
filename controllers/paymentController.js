const Order = require("../models/Order");

exports.mockPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({ message: "Order already paid" });
    }

    order.paymentStatus = "paid";
    order.paidAt = new Date();

    await order.save();

    res.status(200).json({
      message: "Payment successful (mock)",
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
