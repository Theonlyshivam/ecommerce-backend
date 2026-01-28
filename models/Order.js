const mongoose = require("mongoose");// import mongoose

const orderItemSchema = new mongoose.Schema({ // subdocument schema for order items
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

const orderSchema = new mongoose.Schema(  // main order schema
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    orderItems: [orderItemSchema],
    totalPrice: {
      type: Number,
      required: true
    },
    paymentMethod: {
      type: String,
      default: "mock"
    },
        
    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending"
    },
    paidAt: {
      type: Date
    },
    orderStatus: {
      type: String,
      enum: ["processing", "shipped", "delivered"],
      default: "processing"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);// export Order model
