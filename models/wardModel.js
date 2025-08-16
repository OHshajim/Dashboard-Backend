const db = require("../config/db");

// Add new Ward
const addWard = (data, callback) => {
    const {
        ward_name,
        client_id,
        gp_id,
        ward_status,
        ward_added_on,
        ward_added_by,
    } = data;
    const query = `
        INSERT INTO ward_master (ward_name, client_id, gp_id, ward_status, ward_added_on, ward_added_by)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.query(
        query,
        [
            ward_name,
            client_id,
            gp_id,
            typeof ward_status === "undefined" ? 1 : ward_status,
            ward_added_on || new Date(),
            ward_added_by,
        ],
        callback
    );
};

// Get all Wards
const getAllWards = (data, callback) => {
    let query = `
        SELECT 
            w.ward_id,
            w.ward_name,
            w.ward_status,
            w.ward_added_on,
            w.ward_added_by,

            c.client_id,
            c.client_name,
            c.client_email,
            c.client_domain,
            c.client_status,
            c.joined_on,

            g.gp_id,
            g.gp_name,
            g.gp_status,
            g.taluk_id,
            g.gp_added_by,
            g.gp_added_on

        FROM ward_master w
        LEFT JOIN clients c ON w.client_id = c.client_id
        LEFT JOIN gp_master g ON w.gp_id = g.gp_id;

    `;

    const values = [];

    if (data.ward_id !== undefined) {
        query += ` WHERE w.ward_id = ?`;
        values.push(data.ward_id);
    }
    if (data.ward_status !== undefined) {
        query += ` WHERE w.ward_status = ?`;
        values.push(data.ward_status);
    }

    db.query(query, values, (err, results) => {
        if (err) return callback(err);

        const formatted = results.map((row) => ({
            ward: {
                ward_id: row.ward_id,
                ward_name: row.ward_name,
                ward_status: row.ward_status,
                ward_added_on: row.ward_added_on,
                ward_added_by: row.ward_added_by,
                gp_id: row.gp_id,
                client_id: row.client_id,
                gp: row.gp_name
                    ? {
                            gp_id: row.gp_id,
                            gp_name: row.gp_name,
                            gp_status: row.gp_status,
                            gp_added_by: row.gp_added_by,
                            gp_added_on: row.gp_added_on,
                            taluk_id: row.taluk_id,
                    }
                    : null,
                client: row.client_name
                    ? {
                            client_id: row.client_id,
                            client_name: row.client_name,
                            client_email: row.client_email,
                            client_domain: row.client_domain,
                            client_status: row.client_status,
                            joined_on: row.joined_on,
                    }
                    : null,
            },
        }));

        callback(null, formatted);
    });
};

// Update Ward
const updateWard = (id, data, callback) => {
    const fields = [];
    const values = [];

    Object.entries(data).forEach(([key, value]) => {
        fields.push(`${key} = ?`);
        values.push(value);
    });

    if (fields.length === 0) {
        return callback(new Error("No fields provided for update"));
    }

    const sql = `UPDATE ward_master SET ${fields.join(", ")} WHERE ward_id = ?`;
    values.push(id);

    db.query(sql, values, callback);
};

// Delete Ward (soft delete)
const deleteWard = (id, callback) => {
    db.query(
        "UPDATE ward_master SET ward_status = 0 WHERE ward_id = ?",
        [id],
        callback
    );
};

module.exports = {
    addWard,
    getAllWards,
    updateWard,
    deleteWard,
};
