const bcrypt = require("bcryptjs");
const db = require("../../../config/db");
const { getClientByEmail} = require("../../../models/UserModel");

const clientPasswordUpdate = (req, res) => {
    const { email,currentPassword, newPassword } = req.body;

    if (!email || !currentPassword) {
        return res.status(400).json({ message: "Email and password required" });
    }

    getClientByEmail(email, async (err, rows) => {
        if (err)
            return res.status(500).json({ message: "DB error", error: err });
        if (rows.length === 0)
            return res.status(404).json({ message: "Invalid email" });

        const user = rows[0];

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            user.client_user_password
        );

        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }
        db.query(
            "UPDATE client_users SET client_user_password = ?, last_password_changed = ? WHERE client_user_id = ?",
            [
                await bcrypt.hash(newPassword, 10),
                new Date(),
                user.client_user_id,
            ],
            (updateErr) => {
                if (updateErr) {
                    console.error("Failed to update password:", updateErr);
                    return res
                        .status(500)
                        .json({ message: "DB error", error: updateErr });
                }
            }
        );

        res.status(200).json({
            message: "Password changed successfully",
        });
    });
};

module.exports = clientPasswordUpdate;
