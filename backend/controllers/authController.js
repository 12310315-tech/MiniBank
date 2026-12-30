const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

// ============================
// REGISTER USER
// ============================

exports.register = async (req, res) => {
    const { fullName, email, password } = req.body;

    // Validate input
    if (
        typeof fullName !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !fullName.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const name = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (
        name.length > 100 ||
        normalizedEmail.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {
        return res.status(400).json({
            message: "Invalid name or email"
        });
    }

    if (
        password.length < 8 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({
            message: "Password must have at least 8 characters and at most 72 bytes"
        });
    }

    let connection;

    try {
        connection = await db.getConnection();

        await connection.beginTransaction();

        // Check if email already exists
        const [existingUsers] = await connection.execute(
            "SELECT id FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            await connection.rollback();

            return res.status(409).json({
                message: "Email already exists"
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Insert user into database
        const [result] = await connection.execute(
            `INSERT INTO users
            (full_name, email, password_hash)
            VALUES (?, ?, ?)`,
            [name, normalizedEmail, passwordHash]
        );

        const userId = result.insertId;

        // Generate bank account number
        const accountNumber = String(
            crypto.randomInt(1000000000, 10000000000)
        );

        // Create bank account with zero balance
        await connection.execute(
            `INSERT INTO accounts
            (user_id, account_number, balance)
            VALUES (?, ?, ?)`,
            [userId, accountNumber, 0]
        );

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Account created successfully",
            userId,
            accountNumber
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error(error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Duplicate email or account number. Please try again."
            });
        }

        return res.status(500).json({
            message: "Registration failed"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// ============================
// LOGIN USER
// ============================

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({
            message: "Valid email and password are required"
        });
    }

    try {
        const [users] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email.trim().toLowerCase()]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // Compare password with stored hash
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d",
                algorithm: "HS256"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.full_name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {
        console.error(error.message);

        return res.status(500).json({
            message: "Login failed"
        });
    }
};