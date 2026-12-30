const express = require("express");
const router = express.Router();

const {
    getProfile,
    updateProfile,
    deleteProfile
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

// Get user profile
router.get("/profile", authMiddleware, getProfile);

// Update user profile
router.put("/profile", authMiddleware, updateProfile);

// Delete user account
router.delete("/profile", authMiddleware, deleteProfile);

module.exports = router;