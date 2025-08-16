const db = require("../config/db");

// CREATE a new designation
const createDesignation = (data, callback) => {
    db.query(
        "INSERT INTO designation_master (designation_name, dm_status) VALUES (?, ?)",
        [data.designation_name, data.dm_status],
        callback
    );
};

// READ all designations
const getAllDesignations = (filter, callback) => {
    const conditions = [];
    const values = [];

    if (filter.dm_status !== undefined) {
        conditions.push("dm_status = ?");
        values.push(filter.dm_status);
    }

    if (filter.dm_id !== undefined) {
        conditions.push("dm_id = ?");
        values.push(filter.dm_id);
    }

    let sql = "SELECT * FROM designation_master";
    if (conditions.length > 0) {
        sql += " WHERE " + conditions.join(" AND ");
    }

    db.query(sql, values, callback);
};

// UPDATE designation with dynamic fields
const updateDesignation = (id, data, callback) => {
    const fields = [];
    const values = [];

    // Check which fields are provided for update
    if (data.designation_name !== undefined && data.designation_name.length > 0) {
        fields.push("designation_name = ?");
        values.push(data.designation_name);
    }

    if (data.dm_status !== undefined && data.dm_status !== null) {
        fields.push("dm_status = ?");
        values.push(data.dm_status);
    }

    // If no fields to update, return early
    if (fields.length === 0) {
        return callback(null, { affectedRows: 0 });
    }

    const query = `UPDATE designation_master SET ${fields.join(
        ", "
    )} WHERE dm_id = ?`;
    values.push(id);

    db.query(query, values, callback);
};

// DELETE a designation
const deleteDesignation = (id, callback) => {
    db.query("DELETE FROM designation_master WHERE dm_id = ?", [id], callback);
};

module.exports = {
    createDesignation,
    getAllDesignations,
    updateDesignation,
    deleteDesignation,
};
