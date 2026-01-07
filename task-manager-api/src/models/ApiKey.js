const mongoose = require("mongoose");

const apiKeySchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    apiKey: {
        type: String,
        required: true,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})
module.exports = mongoose.model("ApiKey", apiKeySchema);