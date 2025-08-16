const db = require("../config/db");

// Get all districts
const getAllDistricts = (filter, callback) => {
    // filters can be like { district_status: 1, state_id: 5 }
    let sql = `
        SELECT 
            d.district_id,
            d.district_name,
            d.district_status,
            d.district_added_on,
            d.district_added_by,
            d.state_id,
            
            s.state_id AS s_state_id,
            s.state_name,
            s.state_status,
            s.state_added_on,
            s.state_added_by
        FROM district_master d
        LEFT JOIN state_master s ON d.state_id = s.state_id
        WHERE 1=1
    `;

    const params = [];

    if (filter.district_id !== undefined) {
        sql += " AND d.district_id = ?";
        params.push(filter.district_id);
    }
    if (filter.district_status !== undefined) {
        sql += " AND d.district_status = ?";
        params.push(filter.district_status);
    }


    db.query(sql, params, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            district_id: row.district_id,
            district_name: row.district_name,
            district_status: row.district_status,
            district_added_on: row.district_added_on,
            district_added_by: row.district_added_by,
            state_id: row.state_id,
            state: row.s_state_id
                ? {
                      state_id: row.s_state_id,
                      state_name: row.state_name,
                      state_status: row.state_status,
                      state_added_on: row.state_added_on,
                      state_added_by: row.state_added_by,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};

// Get single district
const getDistrictById = (id, callback) => {
    db.query(
        "SELECT * FROM district_master WHERE district_id = ?",
        [id],
        (err, rows) => {
            if (err) return callback(err);
            callback(null, rows[0]);
        }
    );
};

// Add a district
const addDistrict = (data, callback) => {
    const {
        district_name,
        state_id,
        district_status,
        district_added_on,
        district_added_by,
    } = data;

    db.query(
        "INSERT INTO district_master (district_name, state_id, district_status, district_added_on, district_added_by) VALUES (?, ?, ?, ?, ?)",
        [
            district_name,
            state_id,
            district_status,
            district_added_on,
            district_added_by,
        ],
        callback
    );
};

// Update district
const updateDistrict = (id, data, callback) => {
    const fields = [];
    const values = [];

    Object.entries(data).forEach(([key, value]) => {
        fields.push(`${key} = ?`);
        values.push(value);
    });

    if (fields.length === 0) {
        return callback(new Error("No valid fields provided for update"));
    }

    const sql = `UPDATE district_master SET ${fields.join(
        ", "
    )} WHERE district_id = ?`;
    values.push(id);

    db.query(sql, values, callback);
};

// Delete district
const deleteDistrict = (id, callback) => {
    db.query(
        "DELETE FROM district_master WHERE district_id = ?",
        [id],
        callback
    );
};

module.exports = {
    getAllDistricts,
    getDistrictById,
    addDistrict,
    updateDistrict,
    deleteDistrict,
};
