const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Create order
router.post("/", protect, createOrder);

// Get logged-in user orders
router.get("/my", protect, getMyOrders);

// Get single order
router.get("/:id", protect, getOrderById);

// Update order status
router.put("/:id/status", protect, updateOrderStatus);

module.exports = router;

