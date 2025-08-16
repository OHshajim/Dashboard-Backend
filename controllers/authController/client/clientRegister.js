const bcrypt = require("bcryptjs");
const db = require("../../../config/db");
const { getClientByEmail } = require("../../../models/UserModel");
const generateToken = require("../../../utils/generateToken");


const clientRegister = (req, res) => {
    const {
        client_id,
        client_user_email,
        client_user_mobile,
        client_user_password,
        client_user_added_by,
    } = req.body;

    // 🧪 Validate required fields
    if (
        !client_id ||
        !client_user_email ||
        !client_user_password ||
        !client_user_added_by
    ) {
        return res.status(400).json({
            message:
                "client_id, client_user_email, client_user_password, and client_user_added_by are required",
        });
    }

    // 🔍 Check if user already exists
    getClientByEmail(client_user_email, async(err, existingUser) => {
        if (err) {
            console.error("❌ DB error during user check:", err);
            return res
                .status(500)
                .json({ message: "Internal server error", error: err });
        }

        if (existingUser.length > 0) {
            return res
                .status(409)
                .json({ message: "User already exists with this email" });
        }

        const now = new Date();
        const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
        const hashedPassword = await bcrypt.hash(client_user_password, 10);

        // 📦 Insert query
        const insertQuery = `
            INSERT INTO client_users (
                client_id,
                client_user_email,
                client_user_mobile,
                client_user_password,
                last_login,
                last_login_ip,
                last_password_changed,
                client_user_status,
                client_user_added_by,
                client_user_added_on
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            client_id,
            client_user_email,
            client_user_mobile,
            hashedPassword,
            now,
            ip,
            now,
            1,
            client_user_added_by,
            now,
        ];

        db.query(insertQuery, values, (err, result) => {
            if (err) {
                console.error("❌ Insert failed:", err);
                return res
                    .status(500)
                    .json({ message: "Database insert error", error: err });
            }

            // 🔐 Generate JWT
            const token = generateToken(
                {
                    client_user_id: result.insertId,
                    email: client_user_email,
                    role: "client",
                },
                "2d"
            );

            res.status(201).json({
                message: "✅ Client user registered successfully",
                client_user_id: result.insertId,
                token,
            });
        });
    });
};

module.exports = clientRegister;
