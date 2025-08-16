const bcrypt = require("bcryptjs");
const { findAdminByUsername } = require("../../../models/UserModel");
const generateToken = require("../../../utils/generateToken");
const db = require("../../../config/db");

const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res
                .status(400)
                .json({ message: "Username and password are required" });
        }

        findAdminByUsername(username, async (err, user) => {
            if (err) {
                console.error("DB error:", err);
                return res
                    .status(500)
                    .json({ message: "Internal server error" });
            }

            if (!user) {
                return res
                    .status(401)
                    .json({ message: "Invalid username or password" });
            }

            const isPasswordValid = await bcrypt.compare(
                password,
                user.password
            );
            if (!isPasswordValid) {
                return res
                    .status(401)
                    .json({ message: "Invalid username or password" });
            }

            // ✅ Update last_login timestamp
            db.query(
                "UPDATE admin_users SET last_login = NOW() WHERE admin_user_id = ?",
                [user.admin_user_id],
                (updateErr) => {
                    if (updateErr) {
                        console.error(
                            "Failed to update last_login:",
                            updateErr
                        );
                    }
                }
            );

            // ✅ Generate JWT token
            const token = generateToken(
                {
                    id: user.admin_user_id,
                    username: user.username,
                    role: user.role,
                },
                "2d" // Token expiration time
            );

            return res.status(200).json({
                message: "Login successful",
                token,
                user: {
                    id: user.admin_user_id,
                    username: user.username,
                    full_name: user.full_name,
                    role: user.role,
                },
            });
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

module.exports = adminLogin;
