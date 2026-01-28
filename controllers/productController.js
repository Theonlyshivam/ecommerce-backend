const Product = require("../models/Product");// import Product model

// GET ALL PRODUCTS

// CREATE PRODUCT (Admin)
const createProduct = async (req, res) => {
  try {
    // 1️⃣ Get data from request body
    const {
      name,
      description,
      price,
      countInStock,
      category,
      image
    } = req.body; //

    // 2️⃣ Basic validation
    if (!name || !description || !price || !category) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    // 3️⃣ Create product in DB
    const product = await Product.create({
      name,
      description,
      price,
      countInStock,
      category,
      image,
      user: req.user._id   // comes from auth middleware
    });

    // 4️⃣ Send response
    res.status(201).json(product);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Export controller functions
module.exports = {
  createProduct
};

