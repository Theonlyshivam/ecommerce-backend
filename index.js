const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();




app.use(express.json());// Middleware to parse JSON request bodies

const authRoutes = require("./routes/authRoutes");// Import auth routes
app.use("/api/auth", authRoutes);// Use auth routes

const userRoutes = require("./routes/userRoutes");// Import user routes
app.use("/api/users", userRoutes); // Use user routes

const productRoutes = require("./routes/productRoutes");// Import product routes
app.use("/api/products", productRoutes);// Use product routes

const orderRoutes = require("./routes/orderRoutes");// Import order routes
app.use("/api/orders", orderRoutes);// Use order routes

app.use("/api/payment", require("./routes/paymentRoutes")); // Import and use payment routes





//----------------------------------------------------------------------->>>

// Connect to MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });
//----------------------------------------------------------------------->>>

// Create testing route
app.get("/", (req,res) => {
    res.send("Backend is running");
    });
//----------------------------------------------------------------------->>>    


// Start the servers    
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
//----------------------------------------------------------------------->>>  

 
