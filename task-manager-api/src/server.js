require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

const app = express();
connection();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: "Server Error",
        error: err.message
    })
})

app.listen(process.env.PORT, () => {
    console.log("Server running successfully");
})