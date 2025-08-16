const bcrypt = require("bcryptjs");

const {
    getClientByEmail,
    updateLoginMetadata,
} = require("../../../models/UserModel");
const generateToken = require("../../../utils/generateToken");

const clientLogin = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
    }

    getClientByEmail(email, async(err, rows) => {

        if (err) return res.status(500).json({ message: "DB error", error: err });
        if (rows.length === 0) return res.status(404).json({ message: "Invalid email" });

        const user = rows[0];
        
        const passwordMatch = await bcrypt.compare(
            password,
            user.client_user_password
        );

        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        // Update last login metadata
        updateLoginMetadata(user.client_user_id, req.ip, () => {});

        // Create JWT
        const token = generateToken(
            {
                client_user_id: user.client_user_id,
                email: user.client_user_email,
                role: "client",
            },
            "2d"
        );

        res.status(200).json({
            message: "Login successful",
            client_user_id: user.client_user_id,
            token,
        });
    });
}

module.exports = clientLogin;
