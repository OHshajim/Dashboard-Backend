const db = require("../config/db");

// Find admin by username
const findAdminByUsername = (username, callback) => {
    const query = "SELECT * FROM admin_users WHERE username = ?";
    db.query(query, [username], (err, results) => {
        if (err) return callback(err);
        callback(null, results[0]);
    });
};

// Find client by email 
const getClientByEmail = (email, callback) => {
    const query = `SELECT * FROM client_users WHERE client_user_email = ? AND client_user_status = 1`;
    db.query(query, [email], callback);
};

const updateLoginMetadata = (id, ip, callback) => {
    const query = `
        UPDATE client_users SET last_login = ?, last_login_ip = ? WHERE client_user_id = ?
    `;
    db.query(query, [new Date(), ip, id], callback);
};

module.exports = { findAdminByUsername, getClientByEmail, updateLoginMetadata };
