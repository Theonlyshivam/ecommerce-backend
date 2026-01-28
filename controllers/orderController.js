const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {  // Create a new order
  try {
    const { orderItems } = req.body;

    if (!orderItems || orderItems.length === 0) {// Validate order items
      return res.status(400).json({ message: "Order items required" });
    }

    let totalPrice = 0;

    for (let item of orderItems) {// Calculate total price
      const product = await Product.findById(item.product);

      if (!product) {// Validate product existence
        return res.status(404).json({ message: "Product not found" });
      }

      if (item.quantity <= 0) {// Validate quantity
        return res.status(400).json({ message: "Invalid quantity" });
      }

      totalPrice += product.price * item.quantity;
    }

    const order = await Order.create({// Create order in DB
      user: req.user.id,
      orderItems,
      totalPrice,
      status: "PENDING"
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET LOGGED-IN USER ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("orderItems.product", "name price");

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SINGLE ORDER BY ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("orderItems.product", "name price");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // authorization check
    if (order.user._id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE ORDER STATUS (ADMIN / FUTURE USE)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

