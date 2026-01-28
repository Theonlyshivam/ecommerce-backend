const mongoose = require('mongoose'); // import mongoose
const bcrypt = require("bcryptjs");// for password hashing

//----------------------------------------------------------------------->>>


// Define a schema(basic structure) for USER
const userSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },

        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        password:{
            type: String,
            required: true,
            minlength: 6,
        },

        role:{
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
    },
    {
        timestamps: true // automatically manage createdAt and updatedAt fields

    }
);

// 🔐 Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});



// 🔐 Compare password method
userSchema.methods.matchPassword = async function (enteredPassword) { // use function to access 'this'
  return await bcrypt.compare(enteredPassword, this.password); 
}; 


// Makes User model usable anywhere in the project.
module.exports = mongoose.model('User', userSchema);

//----------------------------------------------------------------------->>>
