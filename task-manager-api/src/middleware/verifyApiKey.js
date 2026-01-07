const ApiKey = require("../models/ApiKey");

const verifyApiKey = async (req, res, next) => {
    const apiKey = req.query.apikey;
    if (!apiKey) {
        return res.status(401).json({
            success: false,
            message: "Unauthorised access, Valid API key required",
            error: "Invalid or missing API ApiKey"
        })
    }
    const validKey = await ApiKey.findOne({ apiKey });
    if (!validKey) {
        return res.status(401).json({
            success: false,
            message: "Unauthorised access, Valid API key required",
            error: "Invalid or missing API Key"
        })
    }
    next();
};
module.exports = verifyApiKey;