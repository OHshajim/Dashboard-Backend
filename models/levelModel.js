const db = require("../config/db");

// get all levels
const getAllLevels = (filter, callback) => {
    const conditions = [];
    const values = [];

    if (filter.level_status !== undefined) {
        conditions.push("level_status = ?");
        values.push(filter.level_status);
    }

    if (filter.level_id !== undefined) {
        conditions.push("level_id = ?");
        values.push(filter.level_id);
    }

    let sql = "SELECT * FROM levels";
    if (conditions.length > 0) {
        sql += " WHERE " + conditions.join(" AND ");
    }

    db.query(sql, values, callback);
};

// add a new level
const createLevel = (data, callback) => {
    const { level_name, level_status } = data;
    db.query(
        "INSERT INTO levels (level_name, level_status) VALUES (?, ?)",
        [level_name, level_status],
        callback
    );
};

// edit an existing level
const updateLevel = (id, data, callback) => {
    const fields = [];
    const values = [];

    // Check which fields are provided for update
    if (data.level_name !== undefined && data.level_name.length > 0) {
        fields.push("level_name = ?");
        values.push(data.level_name);
    }

    if (data.level_status !== undefined) {
        fields.push("level_status = ?");
        values.push(data.level_status);
    }

    // If no fields to update, return early
    if (fields.length === 0) {
        return callback(null, { affectedRows: 0 });
    }

    // Construct the query
    const query = `UPDATE levels SET ${fields.join(", ")} WHERE level_id = ?`;
    values.push(id);

    db.query(query, values, callback);
};

// remove a level
const deleteLevel = (id, callback) => {
    db.query("DELETE FROM levels WHERE level_id = ?", [id], callback);
};

module.exports = {
    getAllLevels,
    createLevel,
    updateLevel,
    deleteLevel,
};
