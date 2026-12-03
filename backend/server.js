
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

const measurementsRoute = require("./routes/measurements");
const connectDB = require("./database");

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/measurements", measurementsRoute);

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Virtual Clothing Try-On Backend is running!",
        status: "healthy"
    });
});

// Connect to MongoDB and start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
};

startServer();
