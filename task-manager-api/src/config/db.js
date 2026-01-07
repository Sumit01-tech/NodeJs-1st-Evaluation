const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongoose connected");
    } catch (err) {
        console.error("DB connection failed", err.message);
    }
}
module.exports = connectDB;