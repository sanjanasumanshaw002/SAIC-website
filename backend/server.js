const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });

// Feedback Schema
const feedbackSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            default: "",
        },

        email: {
            type: String,
            default: "",
        },

        graduationYear: {
            type: String,
            default: "",
        },

        category: {
            type: String,
            required: true,
        },

        rating: {
            type: Number,
            required: true,
        },

        message: {
            type: String,
            required: true,
        },

        anonymous: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Feedback Model
const Feedback = mongoose.model("Feedback", feedbackSchema);

// Test route
app.get("/", (req, res) => {
    res.send("SAIC Backend is running!");
});

// Submit Feedback
app.post("/api/feedback", async (req, res) => {
    try {
        const {
            name,
            email,
            graduationYear,
            category,
            rating,
            message,
            anonymous,
        } = req.body;

        // Basic validation
        if (!category || !rating || !message) {
            return res.status(400).json({
                message: "Please fill in all required fields.",
            });
        }

        const feedback = new Feedback({
            name: anonymous ? "" : name,
            email: anonymous ? "" : email,
            graduationYear,
            category,
            rating,
            message,
            anonymous,
        });

        await feedback.save();

        res.status(201).json({
            message: "Feedback submitted successfully!",
            feedback,
        });
    } catch (error) {
        console.error("Error submitting feedback:", error);

        res.status(500).json({
            message: "Failed to submit feedback.",
        });
    }
});

// Port
const PORT = process.env.PORT || 5000;

// Start server
console.log("FEEDBACK ROUTE LOADED");
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});