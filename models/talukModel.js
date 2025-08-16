const db = require("../config/db");

// Get all taluks
const getAllTaluks = (filter,callback) => {
    let sql = `
        SELECT 
            t.taluk_id,
            t.taluk_name,
            t.district_id,
            t.taluk_status,
            t.taluk_added_on,
            t.taluk_added_by,
            d.district_name,
            d.state_id,
            d.district_status
        FROM taluk_master AS t
        LEFT JOIN district_master AS d 
            ON t.district_id = d.district_id
    `;
    
    const params = [];

    if (filter.taluk_id !== undefined) {
        sql += " WHERE t.taluk_id = ?";
        params.push(filter.taluk_id);
    }
    if (filter.taluk_status !== undefined) {
        sql += " WHERE t.taluk_status = ?";
        params.push(filter.taluk_status);
    }

        db.query(sql, params, (err, rows) => {
        if (err) return callback(err);

        // Transform flat data → nested district object
        const formatted = rows.map(row => ({
            taluk_id: row.taluk_id,
            taluk_name: row.taluk_name,
            taluk_status: row.taluk_status,
            taluk_added_on: row.taluk_added_on,
            taluk_added_by: row.taluk_added_by,
            district: row.district_name? {
                district_id: row.district_id,
                district_name: row.district_name,
                state_id: row.state_id,
                district_status: row.district_status
            }:null
        }));

        callback(null, formatted);
    });
};


// Add taluk
const addTaluk = (data, callback) => {
    const { taluk_name, district_id, taluk_added_by, taluk_added_on, taluk_status} = data;

    // First check if district exists
    db.query(
        "SELECT * FROM district_master WHERE district_id = ?",
        [district_id],
        (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Check Error", error: err });

            if (result.length === 0) {
                return res.status(400).json({ message: "Invalid district_id" });
            }

            // Insert taluk
            const sql = `
            INSERT INTO taluk_master 
            (taluk_name, district_id, taluk_status, taluk_added_on, taluk_added_by) 
            VALUES (?, ?, ?,?, ?)
        `;

            db.query(
                sql,
                [
                    taluk_name,
                    district_id,
                    typeof taluk_status === "undefined" ? 1 : taluk_status,
                    taluk_added_on || new Date(),
                    taluk_added_by,
                ],
                callback
            );
        }
    );
};

// Update taluk
const updateTaluk = (id, data, callback) => {
    let fields = [];
    let values = [];

    for (const key in data) {
        if (data[key] !== undefined) {
            fields.push(`${key} = ?`);
            values.push(data[key]);
        }
    }

    if (fields.length === 0) {
        return callback(new Error("No fields provided to update"));
    }

    const sql = `
            UPDATE taluk_master 
            SET ${fields.join(", ")} 
            WHERE taluk_id = ?
        `;

    db.query(
        sql,
        [taluk_name, district_id, taluk_status, id],
        callback
    );
};

// Delete taluk
const deleteTaluk = (id, callback) => {
    db.query("DELETE FROM taluk_master WHERE taluk_id = ?", [id], callback);
};

module.exports = {
    getAllTaluks,
    addTaluk,
    updateTaluk,
    deleteTaluk,
};
