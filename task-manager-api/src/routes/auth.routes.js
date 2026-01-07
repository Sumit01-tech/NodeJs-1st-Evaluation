const express = require("express");
const { generateApiKey } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/generate-key", generateApiKey);

module.exports = router;