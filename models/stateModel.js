const db = require("../config/db");

// Get all states
const getAllStates = (filter, callback) => {
    const conditions = [];
    const values = [];

    if (filter.state_status !== undefined) {
        conditions.push("state_status = ?");
        values.push(filter.state_status);
    }

    if (filter.state_id !== undefined) {
        conditions.push("state_id = ?");
        values.push(filter.state_id);
    }

    let sql = "SELECT * FROM state_master";
    if (conditions.length > 0) {
        sql += " WHERE " + conditions.join(" AND ");
    }

    db.query(sql, values, callback);
};

// Get state by ID
const getStateById = (id, callback) => {
    db.query(
        "SELECT * FROM state_master WHERE state_id = ?",
        [id],
        (err, rows) => {
            if (err) return callback(err);
            callback(null, rows[0]);
        }
    );
};

// Add a new state
const addState = (data, callback) => {
    const {
        state_name,
        state_status,
        state_added_on,
        state_added_by,
    } = data;
    db.query(
        "INSERT INTO state_master (state_name, state_status, state_added_on, state_added_by) VALUES (?, ?, ?, ?)",
        [state_name, state_status, state_added_on, state_added_by],
        callback
    );
};

// Update state
const updateState = (id, data, callback) => {
    const fields = [];
    const values = [];

    Object.entries(data).forEach(([key, value]) => {
        fields.push(`${key} = ?`);
        values.push(value);
    });

    if (fields.length === 0) {
        return callback(new Error("No valid fields provided for update"));
    }

    const sql = `UPDATE state_master SET ${fields.join(
        ", "
    )} WHERE state_id = ?`;
    values.push(id);

    db.query(sql, values, callback);
};

// Delete state
const deleteState = (id, callback) => {
    db.query("DELETE FROM state_master WHERE state_id = ?", [id], callback);
};

module.exports = {
    getAllStates,
    getStateById,
    addState,
    updateState,
    deleteState,
};
