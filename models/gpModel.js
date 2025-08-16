const db = require("../config/db");

// Add new GP
const addGp = (data, callback) => {
    const { gp_name, taluk_id, gp_status, gp_added_on, gp_added_by } = data;
    const query = `
        INSERT INTO gp_master (gp_name, taluk_id, gp_status, gp_added_on, gp_added_by)
        VALUES (?, ?, ?, ?, ?)
    `;
    db.query(
        query,
        [gp_name, taluk_id, typeof gp_status === "undefined" ? 1 : gp_status, gp_added_on, gp_added_by],
        callback
    );
};

// Get all GPs
const getAllGps = (filter, callback) => {
    let sql = `
        SELECT 
            g.gp_id,
            g.gp_name,
            g.taluk_id,
            g.gp_status,
            g.gp_added_on,
            g.gp_added_by,
            t.taluk_id AS taluk_id,
            t.taluk_name,
            t.taluk_status,
            t.taluk_added_on,
            t.taluk_added_by,
            t.district_id
        FROM gp_master g
        LEFT JOIN taluk_master t ON g.taluk_id = t.taluk_id
    `;

    const params = [];

    if (filter.gp_id !== undefined) {
        sql += " WHERE g.gp_id = ?";
        params.push(filter.gp_id);
    }
    if (filter.gp_status !== undefined) {
        sql += " WHERE g.gp_status = ?";
        params.push(filter.gp_status);
    }


    db.query(sql, params, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            gp_id: row.gp_id,
            gp_name: row.gp_name,
            gp_status: row.gp_status,
            gp_added_on: row.gp_added_on,
            gp_added_by: row.gp_added_by,
            taluk: row.taluk_id
                ? {
                      taluk_id: row.taluk_id,
                      taluk_name: row.taluk_name,
                      taluk_status: row.taluk_status,
                      taluk_added_on: row.taluk_added_on,
                      taluk_added_by: row.taluk_added_by,
                      district_id: row.district_id,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};


// Update GP
const updateGp = (id, data, callback) => {
    const fields = [];
    const values = [];

    Object.entries(data).forEach(([key, value]) => {
        fields.push(`${key} = ?`);
        values.push(value);
    });

    if (fields.length === 0) {
        return callback(new Error("No valid fields provided for update"));
    }

    const sql = `UPDATE gp_master SET ${fields.join(", ")} WHERE gp_id = ?`;
    values.push(id);

    db.query(sql, values, callback);
};


// Delete GP (soft delete)
const deleteGp = (id, callback) => {
    db.query(
        "UPDATE gp_master SET gp_status = 0 WHERE gp_id = ?",
        [id],
        callback
    );
};

module.exports = {
    addGp,
    getAllGps,
    updateGp,
    deleteGp,
};
