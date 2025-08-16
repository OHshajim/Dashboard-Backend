const bcrypt = require("bcryptjs");
const db = require("../../../config/db");
const generateToken = require("../../../utils/generateToken");
const { findAdminByUsername } = require("../../../models/UserModel");

const adminRegister = async (req, res) => {
    const {
        username,
        password,
        full_name,
        designation = "",
        emp_id,
        user_added_by,
    } = req.body;

    if (!username || !password || !full_name || !user_added_by || !emp_id) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    findAdminByUsername(username, async (err, existingUser) => {
        if (err) return res.status(500).json({ message: "DB error", err });

        if (existingUser) {
            return res.status(409).json({ message: "Username already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const now = new Date();

        const insertQuery = `
            INSERT INTO admin_users (
                role, username, password, full_name, designation,
                emp_id, user_status, last_login, last_update,
                user_added_by, user_added_on
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
             "admin",
            username,
            hashedPassword,
            full_name,
            designation,
            emp_id,
            1, // user_status
            now,
            now,
            user_added_by,
            now,
        ];

        db.query(insertQuery, values, (err, result) => {
            if (err)
                return res.status(500).json({ message: "Insert error", err });

            const token = generateToken(
                {
                    user_id: result.insertId,
                    username,
                    role,
                },
                "2d"
            );

            res.status(201).json({
                message: "User registered successfully",
                userId: result.insertId,
                token,
            });
        });
    });
};

module.exports = adminRegister;
