const express = require("express");
const { mockPayment } = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/mock", protect, mockPayment);

module.exports = router;
