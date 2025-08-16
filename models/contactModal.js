const db = require("../config/db");

// 🔹 Create Contact
const createContact = (data, callback) => {
    const { contact_name, contact_mobile, client_id,added_on, added_by, remarks, contact_status, approve_status } = data;
    const query = `INSERT INTO contact_master (
        contact_name, contact_mobile, client_id, added_on, added_by,
        approve_status, contact_status, remarks
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [
        contact_name,
        contact_mobile,
        client_id,
        added_on,
        added_by,
        approve_status,
        typeof contact_status === "undefined" ? 1 : contact_status, // default to 1 if not provided
        remarks,
    ];

    db.query(query, values, callback);
};

// 🔹 Get Contacts with Filters
const getContacts = (filters, callback) => {
    const { contact_id, client_id, contact_name, added_by, contact_status, from, to } = filters;

    let sql = `
        SELECT 
            cm.*, 
            c.client_name, 
            c.client_email, 
            c.client_domain, 
            c.client_status, 
            c.joined_on
        FROM contact_master cm
        LEFT JOIN clients c ON cm.client_id = c.client_id
        WHERE 1=1
    `;
    const values = [];

    if (contact_id) {
        sql += " AND cm.contact_id = ?";
        values.push(contact_id);
    }
    if (client_id) {
        sql += " AND cm.client_id = ?";
        values.push(client_id);
    }

    if (contact_name) {
        sql += " AND cm.contact_name LIKE ?";
        values.push(`%${contact_name}%`);
    }

    if (added_by) {
        sql += " AND cm.added_by = ?";
        values.push(added_by);
    }

    if (contact_status) {
        sql += " AND cm.contact_status = ?";
        values.push(contact_status);
    }

    if (from && to) {
        const From = new Date(from);
        const To = new Date(to);

        From.setHours(0, 0, 0, 0);
        To.setHours(23, 59, 59, 999);

        sql += " AND cm.added_on BETWEEN ? AND ?";
        values.push(From, To);
    }

    db.query(sql, values, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            contact_id: row.contact_id,
            contact_name: row.contact_name,
            contact_mobile: row.contact_mobile,
            added_on: row.added_on,
            added_by: row.added_by,
            approve_status: row.approve_status,
            contact_status: row.contact_status,
            remarks: row.remarks,
            client: row.client_id
                ? {
                      client_id: row.client_id,
                      client_name: row.client_name,
                      client_email: row.client_email,
                      client_domain: row.client_domain,
                      client_status: row.client_status,
                      joined_on: row.joined_on,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};


// Update contact
const updateContactModal = (id, data, callback) => {
    let fields = [];
    let values = [];

    for (const key in data) {
        if (data[key] !== undefined) {
            // only include fields with values
            fields.push(`${key} = ?`);
            values.push(data[key]);
        }
    }

    if (fields.length === 0) {
        return callback(new Error("No fields provided to update"));
    }

    // Build SQL
    const sql = `
        UPDATE contact_master 
        SET ${fields.join(", ")} 
        WHERE contact_id = ?
    `;

    // Add id at the end
    values.push(id);

    db.query(sql, values, callback);
};


// Delete contact (only if status = 1)
const deleteContactModal = (id, callback) => {
    const checkSql = "SELECT contact_status FROM contact_master WHERE contact_id = ?";

    db.query(checkSql, [id], (err, result) => {
        if (err) return callback(err);

        if (result.length < 1) {
            return callback(null, { status: 404, message: "Contact not found" });
        }

        if (result[0].contact_status < 1) {
            return callback(null, { status: 400, message: "Contact cannot be deleted. Not active." });
        }

        const deleteSql = "DELETE FROM contact_master WHERE contact_id = ?";
        db.query(deleteSql, [id], (delErr, delResult) => {
            if (delErr) return callback(delErr);
            return callback(null, { status: 200, message: "Contact deleted successfully" });
        });
    });
};

module.exports = {
    createContact,
    getContacts,
    updateContactModal,
    deleteContactModal,
};

