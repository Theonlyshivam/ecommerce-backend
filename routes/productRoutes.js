const express = require("express");// import express
const router = express.Router();// create router


const { createProduct } = require("../controllers/productController");//this is the function that actually creates the product.

const { protect, isAdmin } = require("../middleware/authMiddleware");// import auth middleware

// CREATE PRODUCT (Admin only)
router.post("/", protect, isAdmin, createProduct);

module.exports = router;// export router


