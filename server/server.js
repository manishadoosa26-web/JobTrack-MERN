const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Job Routes
const jobRoutes = require("./routes/jobs");
const authRoutes = require("./routes/auth");
console.log("Job routes loaded successfully!");

// Use Job Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.get("/test", (req, res) => {
    res.send("Test route is working!");
});

// Home Route
app.get("/", (req, res) => {
    res.send("JobTrack Backend is Running!");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });