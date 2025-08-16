const jwt = require("jsonwebtoken");

const authWithRole = (...allowedRoles) => {
    return (req, res, next) => {
        const authHeader = req.headers["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(403).json({ message: "Access denied" });
        }

        try {
            // Verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;

            // Check if the user's role is allowed
            if (
                allowedRoles.length > 0 &&
                (!decoded.role || !allowedRoles.includes(decoded.role))
            ) {
                return res.status(403).json({ message: "Access denied" });
            }

            next();
        } catch (err) {
            return res.status(403).json({ message: "Access denied" });
        }
    };
};

module.exports = authWithRole;
