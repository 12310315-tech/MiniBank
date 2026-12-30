const db = require("../config/db");

// ==========================================
// 1. GET USER PROFILE
// ==========================================

exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const [users] = await db.query(
            "SELECT id, full_name AS name, email, phone, created_at FROM users WHERE id = ?",
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user: users[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get user profile"
        });
    }
};


// ==========================================
// 2. UPDATE USER PROFILE
// ==========================================

exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { fullName, phone } = req.body;

        // Validate full name
        if (
            typeof fullName !== "string" ||
            !fullName.trim() ||
            fullName.trim().length > 100
        ) {
            return res.status(400).json({
                message: "Invalid full name"
            });
        }

        // Validate phone number
        if (
            phone != null &&
            (typeof phone !== "string" ||
            !/^[0-9+()\s-]{0,30}$/.test(phone))
        ) {
            return res.status(400).json({
                message: "Invalid phone number"
            });
        }

        // Update user information
        const [result] = await db.query(
            "UPDATE users SET full_name = ?, phone = ? WHERE id = ?",
            [fullName.trim(), phone?.trim() || null, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update profile"
        });
    }
};


// ==========================================
// 3. DELETE USER PROFILE
// ==========================================

exports.deleteProfile = async (req, res) => {
    let connection;

    try {
        const userId = req.user.id;

        connection = await db.getConnection();
        await connection.beginTransaction();

        // Find and lock the user's bank account
        const [accounts] = await connection.query(
            "SELECT id, balance FROM accounts WHERE user_id = ? FOR UPDATE",
            [userId]
        );

        if (accounts.length === 0) {
            await connection.rollback();

            return res.status(404).json({
                message: "Account not found"
            });
        }

        const account = accounts[0];

        // Prevent deletion if the account has money
        if (Number(account.balance) !== 0) {
            await connection.rollback();

            return res.status(409).json({
                message: "Account balance must be zero"
            });
        }

        // Check transaction history
        const [transactions] = await connection.query(
            `SELECT id FROM transactions
             WHERE account_id = ?
             OR recipient_account_id = ?
             LIMIT 1`,
            [account.id, account.id]
        );

        if (transactions.length > 0) {
            await connection.rollback();

            return res.status(409).json({
                message: "Account has transaction history"
            });
        }

        // Delete bank account
        await connection.query(
            "DELETE FROM accounts WHERE id = ?",
            [account.id]
        );

        // Delete user
        await connection.query(
            "DELETE FROM users WHERE id = ?",
            [userId]
        );

        await connection.commit();

        res.status(200).json({
            success: true,
            message: "Account deleted successfully"
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error(error);

        res.status(500).json({
            message: "Failed to delete account"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};