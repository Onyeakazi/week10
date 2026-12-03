const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter a name"],
        trim: true,
        minLength: [3, "Name most be more than 3 characters"]
    },
    email: {
        type: String,
        required: [true, "Please enter an email."],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "Please enter a password."],
        min: [3, "Password most be more than 3 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age most be more than 18"]
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Value MUST be one of these two
        default: 'user'
    }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);