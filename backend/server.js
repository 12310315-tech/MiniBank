const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
// Import database connection
const db = require("./config/db");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
// Home route
app.get("/", (req, res) => {
    res.send("MiniBank Backend is running!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MiniBank API is working"
    });
});

// Test database connection
app.get("/api/db-test", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.status(200).json({
            success: true,
            message: "MySQL connected successfully"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server after checking MySQL
async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
}
    try {
        await db.query("SELECT 1");

        console.log("MySQL connected successfully!");

        app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "MySQL connection failed:",
            error.message
        );

        process.exit(1);
    }
}

startServer();