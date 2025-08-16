const db = require("../config/db");

// Create Linked User
const createLinkedUser = (data, callback) => {
    const query = `
        INSERT INTO linked_users (
            user_id, contact_id, linked_on, linked_by, linked_status, remarks
        ) VALUES (?, ?, ?, ?, ?, ?)
    `;
    const values = [
        data.user_id,
        data.contact_id,
        data.linked_on,
        data.linked_by,
        typeof data.linked_status === "undefined" ? 1 : data.linked_status,
        data.remarks,
    ];

    db.query(query, values, callback);
};

// Get Linked Users (with optional filters)
const getLinkedUsers = (filters, callback) => {
    let query = `
        SELECT 
            lu.link_id,
            lu.user_id,
            lu.contact_id,
            lu.linked_on,
            lu.linked_by,
            lu.linked_status,
            lu.remarks,
            
            -- Contact data
            cm.contact_name,
            cm.contact_mobile,
            cm.client_id,
            cm.added_on AS contact_added_on,
            cm.added_by AS contact_added_by,
            cm.approve_status,
            cm.contact_status,

            -- Client data
            c.client_id,
            c.client_name,
            c.client_email,
            c.client_domain,
            c.client_status,
            c.joined_on AS client_joined_on
        FROM linked_users lu
        LEFT JOIN contact_master cm ON lu.contact_id = cm.contact_id
        LEFT JOIN clients c ON cm.client_id = c.client_id
        WHERE 1=1
    `;

    const values = [];

    if (filters.link_id) {
        query += " AND lu.link_id = ?";
        values.push(filters.link_id);
    }
    if (filters.user_id) {
        query += " AND lu.user_id = ?";
        values.push(filters.user_id);
    }
    if (filters.contact_id) {
        query += " AND lu.contact_id = ?";
        values.push(filters.contact_id);
    }
    if (filters.linked_status !== undefined) {
        query += " AND lu.linked_status = ?";
        values.push(filters.linked_status);
    }
    if (filters.from && filters.to) {
        const From = new Date(filters.from);
        const To = new Date(filters.to);

        From.setHours(0, 0, 0, 0);
        To.setHours(23, 59, 59, 999);

        query += " AND lu.linked_on BETWEEN ? AND ?";
        values.push(From, To);
    }

    db.query(query, values, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            link_id: row.link_id,
            user_id: row.user_id,
            contact_id: row.contact_id,
            linked_on: row.linked_on,
            linked_by: row.linked_by,
            linked_status: row.linked_status,
            remarks: row.remarks,
            contact: row.contact_name
                ? {
                      contact_name: row.contact_name,
                      contact_mobile: row.contact_mobile,
                      client_id: row.client_id,
                      added_on: row.contact_added_on,
                      added_by: row.contact_added_by,
                      approve_status: row.approve_status,
                      contact_status: row.contact_status,
                  }
                : null,
            client: row.client_name
                ? {
                      client_id: row.client_id,
                      client_name: row.client_name,
                      client_email: row.client_email,
                      client_domain: row.client_domain,
                      client_status: row.client_status,
                      joined_on: row.client_joined_on,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};

// Update Linked User
const updateLinkedUser = (id, data, callback) => {
    const fields = [];
    const values = [];

    for (let key in data) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
    }

    values.push(id);

    const query = `UPDATE linked_users SET ${fields.join(
        ", "
    )} WHERE link_id = ?`;
    db.query(query, values, callback);
};

// Delete Linked User (only if linked_status = 1)
const deleteLinkedUser = (id, callback) => {
    const checkStatus = `SELECT linked_status FROM linked_users WHERE link_id = ?`;
    db.query(checkStatus, [id], (err, results) => {
        if (err) return callback(err);
        if (!results.length) return callback({ message: "Not found" });
        if (results[0].linked_status !== 1) {
            return callback({
                message: "Cannot delete. Status is not active.",
            });
        }

        db.query(
            `DELETE FROM linked_users WHERE link_id = 1`,
            [id],
            callback
        );
    });
};

module.exports = {
    createLinkedUser,
    getLinkedUsers,
    getLinkedUserById,
    updateLinkedUser,
    deleteLinkedUser,
};
